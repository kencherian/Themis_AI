import React, { useState, useMemo } from 'react';
import { StrategySuggestion } from '../types';
import { Sparkles, Gavel, Zap, ChevronRight, HelpCircle } from 'lucide-react';

interface FollowUpChipsProps {
  suggestions: StrategySuggestion[];
  onSelectSuggestion: (promptText: string) => void;
  disabled?: boolean;
}

const TARGET_CATEGORIES = ['Objection', 'Go Deeper', 'Take Action', 'Strategic Pivot'] as const;

export const FollowUpChips: React.FC<FollowUpChipsProps> = ({
  suggestions,
  onSelectSuggestion,
  disabled = false,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...TARGET_CATEGORIES];

  // Enforce strict limit of maximum of only 1 suggestion chip per category sub-section
  const suggestionsByCategory = useMemo(() => {
    const map: Record<string, StrategySuggestion[]> = {
      'Objection': [],
      'Go Deeper': [],
      'Take Action': [],
      'Strategic Pivot': [],
    };
    for (const cat of TARGET_CATEGORIES) {
      map[cat] = suggestions.filter((s) => s.category === cat).slice(0, 1);
    }
    return map;
  }, [suggestions]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Objection':
        return <Gavel className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />;
      case 'Go Deeper':
        return <HelpCircle className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />;
      case 'Take Action':
        return <Zap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />;
      case 'Strategic Pivot':
        return <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />;
    }
  };

  return (
    <div className="w-full bg-white/90 dark:bg-stone-900/90 border border-[#E5E5E0] dark:border-stone-800 rounded-xl p-3 shadow-2xs my-2">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-1.5 border-b border-stone-100 dark:border-stone-800">
        <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider flex items-center gap-1.5 font-sans">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          DYNAMIC REBUTTAL ELICITATION CHIPS
        </span>

        {/* Category Tabs */}
        <div className="flex items-center gap-1 bg-stone-100 dark:bg-stone-800 p-0.5 rounded-lg text-[10px] font-medium">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#111111] dark:bg-emerald-600 text-white font-semibold'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Suggestion Chips Sub-Sections */}
      {activeCategory === 'All' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {TARGET_CATEGORIES.map((cat) => {
            const chips = suggestionsByCategory[cat] || [];
            if (chips.length === 0) return null;
            return (
              <div key={cat} className="space-y-1.5 flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                  {getCategoryIcon(cat)}
                  <span>{cat}</span>
                  <span className="text-[9px] text-stone-400 dark:text-stone-500 font-mono font-semibold">({chips.length}/1)</span>
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  {chips.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectSuggestion(item.promptText)}
                      disabled={disabled}
                      className="w-full bg-[#FAF9F5] hover:bg-stone-100 dark:bg-stone-800/90 dark:hover:bg-stone-800 border border-[#E5E5E0] dark:border-stone-700 hover:border-stone-400 dark:hover:border-stone-500 text-stone-800 dark:text-stone-200 text-xs py-2 px-3 rounded-xl transition-all shadow-2xs flex items-center justify-between gap-2 cursor-pointer disabled:opacity-50 text-left group font-sans"
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        {getCategoryIcon(item.category)}
                        <span className="font-medium truncate">{item.label}</span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
            {getCategoryIcon(activeCategory)}
            <span>{activeCategory}</span>
            <span className="text-[9px] text-stone-400 dark:text-stone-500 font-mono font-semibold">
              ({(suggestionsByCategory[activeCategory] || []).length}/1)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {(suggestionsByCategory[activeCategory] || []).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSuggestion(item.promptText)}
                disabled={disabled}
                className="w-full bg-[#FAF9F5] hover:bg-stone-100 dark:bg-stone-800/90 dark:hover:bg-stone-800 border border-[#E5E5E0] dark:border-stone-700 hover:border-stone-400 dark:hover:border-stone-500 text-stone-800 dark:text-stone-200 text-xs py-2 px-3 rounded-xl transition-all shadow-2xs flex items-center justify-between gap-2 cursor-pointer disabled:opacity-50 text-left group font-sans"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  {getCategoryIcon(item.category)}
                  <span className="font-medium truncate">{item.label}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

