import React, { useState, useMemo } from 'react';
import { Send, Sparkles, ChevronRight, Eye, EyeOff, Gavel, HelpCircle, Zap, UserCheck, Scale } from 'lucide-react';
import { StrategySuggestion, SimulationMode } from '../types';

interface InputBoxProps {
  onSendMessage: (text: string) => void;
  disabled: boolean;
  suggestions?: StrategySuggestion[];
  isDark?: boolean;
  simulationMode?: SimulationMode;
  activeWitnessName?: string;
}

const TARGET_CATEGORIES = ['Objection', 'Go Deeper', 'Take Action', 'Strategic Pivot'] as const;

export const InputBox: React.FC<InputBoxProps> = ({
  onSendMessage,
  disabled,
  suggestions = [],
  isDark = false,
  simulationMode = 'cross_exam',
  activeWitnessName,
}) => {
  const [inputText, setInputText] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [showStrategies, setShowStrategies] = useState(true);

  const categories = ['All', ...TARGET_CATEGORIES];

  // Enforce strict limit of maximum 1 suggestion chip per category section
  const limitedSuggestions = useMemo(() => {
    const result: StrategySuggestion[] = [];
    for (const cat of TARGET_CATEGORIES) {
      const perCat = suggestions.filter((s) => s.category === cat).slice(0, 1);
      result.push(...perCat);
    }
    return result;
  }, [suggestions]);

  const filteredSuggestions = limitedSuggestions.filter((s) => {
    if (activeCategory === 'All') return true;
    return s.category === activeCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Objection':
        return <Gavel className="w-3 h-3 text-amber-600 dark:text-amber-400 shrink-0" />;
      case 'Go Deeper':
        return <HelpCircle className="w-3 h-3 text-blue-600 dark:text-blue-400 shrink-0" />;
      case 'Take Action':
        return <Zap className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />;
      case 'Strategic Pivot':
        return <Sparkles className="w-3 h-3 text-purple-600 dark:text-purple-400 shrink-0" />;
      default:
        return <Sparkles className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />;
    }
  };

  const getPlaceholder = () => {
    if (simulationMode === 'oral_argument') {
      return "Present oral argument to the Court... (e.g. 'May it please the Court, under Section 14.1...')";
    }
    if (simulationMode === 'witness_deposition') {
      return `Direct sworn question to ${activeWitnessName || 'the witness'}... (e.g. 'Did you inspect batch 401A on Jan 12th?')`;
    }
    return "Cross-examine witness or respond to Opposing Counsel's objection...";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || disabled) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleSelectStrategy = (text: string) => {
    setInputText(text);
  };

  return (
    <div className={`p-4 md:p-5 border-t shrink-0 transition-colors ${
      isDark ? 'bg-[#121214] border-stone-800' : 'bg-[#F9F9F7] border-[#E5E5E0]'
    }`}>
      {/* Quick Strategy Suggestion & Response Elicitation Chips */}
      {suggestions.length > 0 && (
        <div className="mb-3">
          {/* Header Row - Always Visible */}
          <div className="flex items-center justify-between mb-2 select-none gap-2">
            <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider flex items-center gap-1.5 font-sans truncate">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>TACTICAL REBUTTAL SHORTCUTS & ELICITATION CHIPS</span>
            </span>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* Category Filter Pills (Visible when open on desktop) */}
              {showStrategies && (
                <div className="hidden sm:flex items-center gap-1 bg-stone-200/50 dark:bg-stone-800 p-0.5 rounded-lg text-[10px] font-medium">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        activeCategory === cat
                          ? 'bg-emerald-600 text-white font-semibold'
                          : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}

              {/* Dual-State Toggle Button */}
              <button
                type="button"
                onClick={() => setShowStrategies(!showStrategies)}
                className="inline-flex items-center gap-1 text-[10px] font-medium px-2.5 py-1 rounded-md bg-stone-200/60 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-300/60 dark:hover:bg-stone-700 transition-colors cursor-pointer shadow-2xs"
                title={showStrategies ? 'Hide Shortcuts' : 'Show Shortcuts'}
              >
                {showStrategies ? (
                  <>
                    <EyeOff className="w-3 h-3 text-stone-500 dark:text-stone-400 shrink-0" />
                    <span>Hide</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="font-semibold text-emerald-700 dark:text-emerald-300">Show Shortcuts</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Tray Content with Smooth Expand/Fade-In */}
          {showStrategies && (
            <div className="space-y-2 animate-in fade-in duration-200">
              {/* Mobile Category Filters */}
              <div className="flex sm:hidden items-center gap-1 overflow-x-auto pb-1 no-scrollbar bg-stone-200/40 dark:bg-stone-800/60 p-1 rounded-lg text-[10px] font-medium">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      activeCategory === cat
                        ? 'bg-emerald-600 text-white font-semibold'
                        : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Shortcut Chips in a Single Continuous Horizontally Scrolling Row */}
              <div className="flex flex-row overflow-x-auto whitespace-nowrap gap-2 pb-1.5 pt-0.5">
                {filteredSuggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectStrategy(item.promptText)}
                    disabled={disabled}
                    className={`shrink-0 border text-xs py-1.5 px-3 rounded-full transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50 font-sans whitespace-nowrap ${
                      isDark
                        ? 'bg-stone-900 hover:bg-stone-800 text-stone-200 border-stone-700 hover:border-stone-500'
                        : 'bg-white hover:bg-stone-50 text-stone-800 border-[#E5E5E0] hover:border-stone-400'
                    }`}
                  >
                    {getCategoryIcon(item.category)}
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">[{item.category}]</span>
                    <span>{item.label}</span>
                    <ChevronRight className="w-3 h-3 text-stone-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mode Target Persona Indicator Bar */}
      <div className="flex items-center justify-between mb-2 px-1 text-[11px] font-mono">
        {simulationMode === 'oral_argument' && (
          <span className="text-purple-400 flex items-center gap-1.5 font-bold">
            <Gavel className="w-3.5 h-3.5 text-purple-400" />
            <span>Exclusively Interacting with The Honorable Bench (Oral Argument)</span>
          </span>
        )}
        {simulationMode === 'witness_deposition' && (
          <span className="text-blue-400 flex items-center gap-1.5 font-bold">
            <UserCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Deposition Examination: Sworn Witness {activeWitnessName ? `(${activeWitnessName})` : ''}</span>
          </span>
        )}
        {simulationMode === 'cross_exam' && (
          <span className="text-emerald-400 flex items-center gap-1.5 font-bold">
            <Scale className="w-3.5 h-3.5 text-emerald-400" />
            <span>Trial Cross-Examination: Balancing Witness Testimony & Opposing Counsel</span>
          </span>
        )}
      </div>

      {/* Main Input Form */}
      <form onSubmit={handleSubmit} className="relative">
        <div className={`border rounded-xl shadow-xs transition-all p-2 flex items-center gap-2 ${
          isDark
            ? 'bg-stone-900 border-stone-800 focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-950'
            : 'bg-white border-[#E5E5E0] focus-within:border-stone-400 focus-within:ring-2 focus-within:ring-stone-200'
        }`}>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={disabled}
            placeholder={getPlaceholder()}
            className={`flex-1 bg-transparent border-0 px-3 py-2 text-sm placeholder-stone-400 focus:outline-none focus:ring-0 font-sans ${
              isDark ? 'text-stone-100' : 'text-[#111111]'
            }`}
          />
          <button
            type="submit"
            disabled={!inputText.trim() || disabled}
            className={`text-white rounded-lg p-2.5 flex items-center justify-center transition-colors shadow-2xs cursor-pointer shrink-0 ${
              simulationMode === 'oral_argument'
                ? 'bg-purple-600 hover:bg-purple-700 disabled:bg-stone-400 dark:disabled:bg-stone-800'
                : simulationMode === 'witness_deposition'
                ? 'bg-blue-600 hover:bg-blue-700 disabled:bg-stone-400 dark:disabled:bg-stone-800'
                : 'bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-400 dark:disabled:bg-stone-800'
            }`}
            title="Send Argument Defense"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
