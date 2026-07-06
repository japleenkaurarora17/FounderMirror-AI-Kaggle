import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import PageHeader from '../components/PageHeader';
import SearchBar from '../components/SearchBar';
import FilterChips from '../components/FilterChips';
import TimelineCard from '../components/TimelineCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { History, BookOpen, Layers } from 'lucide-react';

export default function DecisionJournal() {
  const [decisions, setDecisions] = useState([]);
  const [filteredDecisions, setFilteredDecisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Filter chips options
  const filterOptions = [
    { label: "All Decisions", value: "ALL" },
    { label: "Strategic", value: "STRATEGIC" },
    { label: "Pricing", value: "PRICING" },
    { label: "Growth", value: "GROWTH" },
    { label: "Engineering", value: "ENGINEERING" }
  ];
  const [selectedFilter, setSelectedFilter] = useState("ALL");

  useEffect(() => {
    async function loadJournal() {
      try {
        const data = await api.getJournal();
        setDecisions(data);
        setFilteredDecisions(data);
      } catch (err) {
        console.error("Error fetching decision journal:", err);
      } finally {
        setLoading(false);
      }
    }
    loadJournal();
  }, []);

  // Filter and search logic
  useEffect(() => {
    let result = [...decisions];

    // Apply Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (dec) => 
          dec.decision.toLowerCase().includes(query) || 
          (dec.recommendation && dec.recommendation.toLowerCase().includes(query))
      );
    }

    // Apply Filter Chips (simulating tags on records)
    if (selectedFilter !== "ALL") {
      // In a real database we query by tag; here we simulate by matches or tags
      result = result.filter((dec) => {
        const text = (dec.decision + " " + (dec.recommendation || "")).toUpperCase();
        return text.includes(selectedFilter);
      });
    }

    setFilteredDecisions(result);
  }, [searchQuery, selectedFilter, decisions]);

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[500px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex-grow p-6 sm:p-8 animate-fade-in">
      {/* Header */}
      <PageHeader
        title="Decision Journal"
        subtitle="Review the chronological historical record of your startup's strategic choices, trade-off analysis, and advisor recommendations."
      />

      {/* Search and Filters Controls */}
      <div className="glass-panel p-5 border-border-dark/40 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onClear={() => setSearchQuery("")}
          placeholder="Search journaled decisions..."
        />
        
        <FilterChips
          options={filterOptions}
          selectedOption={selectedFilter}
          onSelect={setSelectedFilter}
        />
      </div>

      {/* Timeline Layout */}
      {filteredDecisions.length > 0 ? (
        <div className="max-w-4xl mx-auto py-4">
          {filteredDecisions.map((dec, idx) => (
            <TimelineCard
              key={dec.id || idx}
              decisionData={{
                id: dec.id,
                decision: dec.decision,
                pros: dec.pros,
                cons: dec.cons,
                risks: dec.risks,
                recommendation: dec.recommendation,
                created_at: dec.created_at,
                // Assign realistic tags depending on contents for UI mockup variety
                tags: dec.decision.toLowerCase().includes('price') || dec.decision.toLowerCase().includes('billing')
                  ? ['Pricing', 'Strategic'] 
                  : dec.decision.toLowerCase().includes('design') || dec.decision.toLowerCase().includes('frontend')
                  ? ['Engineering', 'Design']
                  : ['Strategic', 'Growth']
              }}
            />
          ))}
        </div>
      ) : (
        <div className="max-w-md mx-auto py-12">
          <EmptyState
            title="No Decisions Found"
            description={
              searchQuery || selectedFilter !== "ALL"
                ? "Try clearing your search or filters to browse all historical records."
                : "Your strategic decisions timeline is empty. Head to the Decision Coach workspace to analyze your first prompt."
            }
            icon={BookOpen}
          />
        </div>
      )}
    </div>
  );
}
