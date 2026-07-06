import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { useToast } from '../hooks/useToast';
import { 
  Settings as SettingsIcon, 
  Cpu, 
  Database, 
  Sparkles, 
  Layers, 
  User, 
  Bell, 
  Terminal 
} from 'lucide-react';

export default function Settings() {
  const { toast } = useToast();
  const [profile, setProfile] = useState({
    name: "Alex Rivers",
    email: "alex@swiftsaas.io",
    role: "Founder"
  });

  const [notificationConfig, setNotificationConfig] = useState({
    emailSummary: true,
    agentAlerts: true
  });

  const handleSaveSettings = (e) => {
    e.preventDefault();
    toast({
      title: "Settings Saved",
      description: "Your local dashboard configurations have been updated.",
      type: "success"
    });
  };

  return (
    <div className="flex-grow p-6 sm:p-8 animate-fade-in">
      <PageHeader
        title="Settings"
        subtitle="Manage your co-founder profiles, notifications, and AI integrations."
      />

      <div className="max-w-4xl space-y-8">
        {/* AI Integrations Section (Required for Kaggle) */}
        <div className="glass-panel p-6 border-border-dark/50">
          <div className="flex items-center gap-2 pb-3 border-b border-border-dark/30 mb-6">
            <Cpu size={18} className="text-secondary" />
            <h3 className="text-sm font-semibold font-display uppercase tracking-wider text-white">AI Integrations</h3>
          </div>

          <div className="space-y-5">
            {/* Gemini Status */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-card-dark border border-border-dark/60">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 border border-primary/20 rounded-lg text-primary mt-0.5">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Google Gemini LLM Engine</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">
                    Provides multi-agent reasoning capabilities, structured outputs, and trade-off analysis.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[10px] text-gray-500 font-mono">TODO: FUTURE GEMINI SDK INTEGRATION</span>
                <Badge variant="primary">PENDING</Badge>
              </div>
            </div>

            {/* MCP Status */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-card-dark border border-border-dark/60">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-400 mt-0.5">
                  <Database size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Model Context Protocol (MCP)</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">
                    Exposes host filesystems, search tools, and document parsers directly to the agent reasoning logs.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[10px] text-gray-500 font-mono">TODO: FUTURE MCP INTEGRATION</span>
                <Badge variant="primary">PENDING</Badge>
              </div>
            </div>

            {/* ADK Status */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-card-dark border border-border-dark/60">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 mt-0.5">
                  <Layers size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">ADK Multi-Agent Orchestrator</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">
                    Manages parallel execution states, log streaming threads, and Coordinator summaries.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[10px] text-gray-500 font-mono">TODO: FUTURE ADK PIPELINE</span>
                <Badge variant="primary">PENDING</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* User Profile Form */}
        <div className="glass-panel p-6 border-border-dark/50">
          <div className="flex items-center gap-2 pb-3 border-b border-border-dark/30 mb-6">
            <User size={18} className="text-primary" />
            <h3 className="text-sm font-semibold font-display uppercase tracking-wider text-white">Founder Profile</h3>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest block mb-1">Founder Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-bg-dark border border-border-dark text-xs text-white focus:outline-none focus:border-primary/50 transition"
                />
              </div>
              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest block mb-1">Email Address</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-bg-dark border border-border-dark text-xs text-white focus:outline-none focus:border-primary/50 transition"
                />
              </div>
            </div>
            
            <div className="flex justify-end pt-2">
              <Button type="submit" variant="outline" size="sm">
                Update Profile
              </Button>
            </div>
          </form>
        </div>

        {/* Notifications & Themes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Notifications Card */}
          <div className="glass-panel p-6 border-border-dark/50">
            <div className="flex items-center gap-2 pb-3 border-b border-border-dark/30 mb-4">
              <Bell size={16} className="text-gray-400" />
              <h3 className="text-sm font-semibold font-display uppercase tracking-wider text-white">Notifications</h3>
            </div>

            <div className="space-y-3.5 text-xs">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-gray-400">Weekly Summary Emails</span>
                <input
                  type="checkbox"
                  checked={notificationConfig.emailSummary}
                  onChange={(e) => setNotificationConfig(prev => ({ ...prev, emailSummary: e.target.checked }))}
                  className="accent-primary rounded bg-bg-dark"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-gray-400">Live Agent Stream Alerts</span>
                <input
                  type="checkbox"
                  checked={notificationConfig.agentAlerts}
                  onChange={(e) => setNotificationConfig(prev => ({ ...prev, agentAlerts: e.target.checked }))}
                  className="accent-primary rounded bg-bg-dark"
                />
              </label>
            </div>
          </div>

          {/* Platform Version Metadata */}
          <div className="glass-panel p-6 border-border-dark/50 flex flex-col justify-between">
            <div className="flex items-center gap-2 pb-3 border-b border-border-dark/30 mb-4">
              <Terminal size={16} className="text-gray-400" />
              <h3 className="text-sm font-semibold font-display uppercase tracking-wider text-white">Platform Version</h3>
            </div>

            <div className="space-y-2 text-xs leading-relaxed text-gray-400">
              <div>
                <span className="font-semibold text-white">FounderMirror AI Shell</span>
                <span className="text-[10px] font-mono block text-gray-500">v1.0.0-mvp.alpha</span>
              </div>
              <div>
                <span className="font-semibold text-white">Database Core</span>
                <span className="text-[10px] font-mono block text-gray-500">SQLite + SQLAlchemy v2.0</span>
              </div>
              <div>
                <span className="font-semibold text-white">UI Framework</span>
                <span className="text-[10px] font-mono block text-gray-500">React + Vite + Tailwind CSS v4</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
