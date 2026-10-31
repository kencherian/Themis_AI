import React, { useState } from 'react';
import { ScoreCard } from './ScoreCard';
import { CASE_PRESETS } from '../data/presets';
import { FileText, Copy, Check, RotateCcw, ShieldCheck, ChevronDown, Sparkles, Layers, ListOrdered, Calendar } from 'lucide-react';
import { EvaluatorMode } from '../types';

interface SidebarProps {
  contextBundle: string;
  onContextChange: (text: string) => void;
  selectedPresetId: string;
  onSelectPreset: (presetId: string) => void;
  currentScore: number;
  scoreHistory: number[];
  latestImpact?: number;
  latestReasoning?: string;
  onResetContext: () => void;
  isDark?: boolean;
  evaluatorMode?: EvaluatorMode;
}

export const Sidebar: React.FC<SidebarProps> = ({
  contextBundle,
  onContextChange,
  selectedPresetId,
  onSelectPreset,
  currentScore,
  scoreHistory,
  latestImpact,
  latestReasoning,
  onResetContext,
  isDark = false,
  evaluatorMode = 'strict_bench',
}) => {
  const [copied, setCopied] = useState(false);
  const [showPresets, setShowPresets] = useState(false);

  const currentPreset = CASE_PRESETS.find(p => p.id === selectedPresetId) || CASE_PRESETS[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(contextBundle);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <aside className={`w-full md:w-[320px] shrink-0 border-r flex flex-col h-full overflow-y-auto p-4 md:p-5 select-none transition-colors ${
      isDark
        ? 'bg-[#121214] border-stone-800 text-stone-100'
        : 'bg-[#F9F9F7] border-[#E5E5E0] text-[#111111]'
    }`}>
      {/* 1. Header */}
      <div className="flex items-center justify-between pb-4 border-b border-stone-200/50 dark:border-stone-800 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="bg-emerald-600 text-white font-bold h-7 w-7 rounded-md flex items-center justify-center text-sm shadow-xs font-serif">
            T
          </div>
          <h1 className="font-serif text-xl font-bold tracking-tight">
            Themis AI
          </h1>
        </div>
        <span className="inline-flex items-center justify-center text-center font-bold text-[10px] leading-tight px-3 py-1 rounded-full tracking-wide uppercase border shadow-2xs bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0] dark:bg-[#064E3B] dark:text-[#A7F3D0] dark:border-emerald-700">
          {currentPreset.module}
        </span>
      </div>

      {/* Preset Selector Dropdown */}
      <div className="relative mb-4">
        <button
          onClick={() => setShowPresets(!showPresets)}
          className={`w-full border rounded-xl p-2.5 text-left text-xs font-medium flex items-center justify-between transition-colors shadow-2xs cursor-pointer ${
            isDark
              ? 'bg-stone-900 border-stone-800 hover:border-stone-700 text-stone-100'
              : 'bg-white border-[#E5E5E0] hover:border-stone-400 text-[#111111]'
          }`}
        >
          <div className="flex items-center gap-2 truncate">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="truncate">{currentPreset.title}</span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
        </button>

        {showPresets && (
          <div className={`absolute top-full left-0 right-0 mt-1 border rounded-xl shadow-xl z-30 py-1.5 overflow-hidden ${
            isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-[#E5E5E0]'
          }`}>
            <div className="px-3 py-1 text-[10px] font-semibold text-stone-400 uppercase tracking-wider">
              Hearing Scenarios
            </div>
            {CASE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => {
                  onSelectPreset(preset.id);
                  setShowPresets(false);
                }}
                className={`w-full text-left px-3 py-2 text-xs transition-colors flex items-center justify-between cursor-pointer ${
                  preset.id === selectedPresetId
                    ? isDark ? 'bg-stone-800 font-semibold text-white' : 'bg-stone-100 font-semibold text-[#111111]'
                    : isDark ? 'text-stone-300 hover:bg-stone-800/60' : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                <span>{preset.title}</span>
                <span className="text-[10px] text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded">
                  {preset.module.split('•')[0]}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Case Quick Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className={`p-2 rounded-xl border text-center ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-[#E5E5E0]'
        }`}>
          <div className="text-[10px] text-stone-400 font-mono">Exhibits</div>
          <div className="text-sm font-bold font-mono text-emerald-500">
            {currentPreset.exhibits.length} Cards
          </div>
        </div>

        <div className={`p-2 rounded-xl border text-center ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-[#E5E5E0]'
        }`}>
          <div className="text-[10px] text-stone-400 font-mono">Workflow</div>
          <div className="text-sm font-bold font-mono text-emerald-500">
            {currentPreset.workflowSteps.length} Steps
          </div>
        </div>

        <div className={`p-2 rounded-xl border text-center ${
          isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-[#E5E5E0]'
        }`}>
          <div className="text-[10px] text-stone-400 font-mono">Timeline</div>
          <div className="text-sm font-bold font-mono text-emerald-500">
            {currentPreset.timeline.length} Events
          </div>
        </div>
      </div>

      {/* 2. Context Box */}
      <div className="flex-1 flex flex-col mb-5">
        <div className="flex items-center justify-between mb-2">
          <label className="text-[11px] font-semibold text-stone-400 tracking-wider uppercase flex items-center gap-1.5 font-sans">
            <FileText className="w-3.5 h-3.5 text-stone-500" />
            CASE CONTEXT BUNDLE
          </label>
          <div className="flex items-center gap-1">
            <button
              onClick={handleCopy}
              title="Copy Context"
              className="text-stone-400 hover:text-stone-200 p-1 rounded hover:bg-stone-800 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={onResetContext}
              title="Reset Context"
              className="text-stone-400 hover:text-stone-200 p-1 rounded hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className={`relative flex-1 min-h-[160px] border rounded-xl p-3 shadow-2xs transition-colors flex flex-col ${
          isDark
            ? 'bg-stone-900 border-stone-800 focus-within:border-stone-600'
            : 'bg-white border-[#E5E5E0] focus-within:border-stone-400'
        }`}>
          <textarea
            value={contextBundle}
            onChange={(e) => onContextChange(e.target.value)}
            className={`w-full flex-1 bg-transparent border-0 resize-none font-mono text-xs focus:ring-0 focus:outline-none leading-relaxed overflow-y-auto ${
              isDark ? 'text-stone-200' : 'text-stone-800'
            }`}
            placeholder="Paste case brief, exhibit notes, or contract excerpt..."
          />
          <div className="text-[10px] text-stone-400 font-mono text-right pt-1.5 border-t border-stone-200/40 dark:border-stone-800 select-none">
            {contextBundle.length} chars
          </div>
        </div>
      </div>

      {/* 3. Score Card */}
      <div className="mb-5">
        <ScoreCard
          score={currentScore}
          scoreHistory={scoreHistory}
          latestImpact={latestImpact}
          reasoning={latestReasoning}
          isDark={isDark}
          evaluatorMode={evaluatorMode}
        />
      </div>

      {/* 4. Footer Note */}
      <div className="pt-3 border-t border-stone-200/50 dark:border-stone-800 flex items-center gap-2.5 text-stone-400 select-none">
        <div className="bg-emerald-600 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 shadow-2xs">
          N
        </div>
        <div className="text-[11px] leading-tight flex-1">
          <div className="flex items-center gap-1 font-medium text-stone-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 inline" />
            Zero Data Retention
          </div>
          <p className="text-stone-500 text-[10px]">Grounded via Gemini 3.6 Flash.</p>
        </div>
      </div>
    </aside>
  );
};
