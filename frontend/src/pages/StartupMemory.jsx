import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import PageHeader from '../components/PageHeader';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import { useToast } from '../hooks/useToast';
import { Database, Save, RotateCcw } from 'lucide-react';

export default function StartupMemory() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    business_name: "",
    industry: "",
    target_audience: "",
    goal: "",
    products: "",
    current_challenge: "",
    description: ""
  });

  useEffect(() => {
    async function loadStartupProfile() {
      try {
        const data = await api.getStartupProfile();
        if (data) {
          setFormData({
            business_name: data.business_name || "",
            industry: data.industry || "",
            target_audience: data.target_audience || "",
            goal: data.goal || "",
            products: data.products || "",
            current_challenge: data.current_challenge || "",
            description: data.description || ""
          });
        }
      } catch (e) {
        console.error("Error loading profile context:", e);
      } finally {
        setLoading(false);
      }
    }
    loadStartupProfile();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.business_name.trim()) {
      toast({
        title: "Validation Error",
        description: "Business name is required.",
        type: "error"
      });
      return;
    }
    
    setSaving(true);
    try {
      await api.saveStartupProfile(formData);
      toast({
        title: "Memory Profile Saved",
        description: "Your business metrics have been stored. Co-founder agents will read this when analyzing decisions.",
        type: "success"
      });
    } catch (err) {
      toast({
        title: "Save Failure",
        description: "Failed to persist profile updates to database.",
        type: "error"
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setFormData({
      business_name: "",
      industry: "",
      target_audience: "",
      goal: "",
      products: "",
      current_challenge: "",
      description: ""
    });
    toast({
      title: "Form Cleared",
      description: "Inputs have been cleared. No changes were committed to database.",
      type: "info"
    });
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[500px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex-grow p-6 sm:p-8 animate-fade-in">
      <PageHeader
        title="Startup Memory"
        subtitle="Configure your startup context model. Co-founder agents query these parameters to align predictions with your audience and challenges."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Memory configuration Form (8 columns) */}
        <div className="lg:col-span-8">
          <form onSubmit={handleSubmit} className="glass-panel p-6 sm:p-8 border-border-dark/50 space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-border-dark/30">
              <Database size={18} className="text-primary" />
              <h3 className="text-sm font-semibold font-display uppercase tracking-wider text-white">Database Context Parameters</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="Business Name"
                name="business_name"
                value={formData.business_name}
                onChange={handleInputChange}
                placeholder="e.g., SwiftSaaS Analytics"
                required
                disabled={saving}
              />
              <Input
                label="Industry Segment"
                name="industry"
                value={formData.industry}
                onChange={handleInputChange}
                placeholder="e.g., Developer Tools / B2B SaaS"
                disabled={saving}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="Target Audience"
                name="target_audience"
                value={formData.target_audience}
                onChange={handleInputChange}
                placeholder="e.g., Independent developers and small startups"
                disabled={saving}
              />
              <Input
                label="Primary Business Goal"
                name="goal"
                value={formData.goal}
                onChange={handleInputChange}
                placeholder="e.g., Reach $20k monthly recurring revenue (MRR)"
                disabled={saving}
              />
            </div>

            <Input
              label="Products / Core Offering"
              name="products"
              value={formData.products}
              onChange={handleInputChange}
              placeholder="e.g., A 1-click analytics integration tool for Vercel, Stripe, and Posthog"
              disabled={saving}
            />

            <Textarea
              label="Current Strategic Challenge"
              name="current_challenge"
              value={formData.current_challenge}
              onChange={handleInputChange}
              placeholder="e.g., High churn rates in our basic self-serve tiers, stagnation in organic user acquisition"
              rows={3}
              disabled={saving}
            />

            <Textarea
              label="General Business Description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Provide a general description of the startup. What value does it deliver?"
              rows={4}
              disabled={saving}
            />

            {/* Actions panel */}
            <div className="flex items-center justify-between pt-4 border-t border-border-dark/30">
              <span className="text-[10px] text-gray-500 font-mono tracking-wider">
                TODO: FUTURE MEMORY RETRIEVAL AGENT HOOK
              </span>
              
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={handleReset}
                  disabled={saving}
                  icon={RotateCcw}
                >
                  Clear Fields
                </Button>
                <Button
                  type="submit"
                  variant="secondary"
                  loading={saving}
                  icon={Save}
                >
                  Save Startup Memory
                </Button>
              </div>
            </div>
          </form>
        </div>

        {/* Right Side: Information / Guidelines sidebar (4 columns) */}
        <div className="lg:col-span-4">
          <div className="glass-panel p-6 border-border-dark/50 bg-[#0A0F1D]/45 space-y-6">
            <h4 className="text-sm font-semibold font-display text-white uppercase tracking-wider">How Startup Memory Grounding Works</h4>
            
            <div className="space-y-4 text-xs text-gray-400 leading-relaxed">
              <div>
                <h5 className="font-semibold text-white mb-1">1. Retrieval-Augmented Generation (RAG)</h5>
                <p>
                  Whenever you submit a prompt to the Decision Coach, the **Memory Agent** intercepts it first. It queries these SQLite table fields and attaches them as structured prompt injects.
                </p>
              </div>

              <div>
                <h5 className="font-semibold text-white mb-1">2. Eliminating Repetition</h5>
                <p>
                  You don't need to write "I am building a developer analytics tool..." in every prompt. The co-founder agents always remain aware of your product, target metrics, and user segments.
                </p>
              </div>

              <div className="bg-primary/5 border border-primary/20 p-3.5 rounded-xl text-[11px] text-gray-300">
                <span className="font-bold text-secondary uppercase block mb-1">Kaggle Schema Info</span>
                This form updates the SQLite `businesses` database table. A SQLAlchemy connection manages updates instantly, making them accessible to any future agent.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
