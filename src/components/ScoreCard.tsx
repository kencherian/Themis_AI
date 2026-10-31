import React from 'react';
import { ShieldAlert, TrendingUp, TrendingDown, Info, Activity, Users, Scale, Gavel } from 'lucide-react';
import { EvaluatorMode } from '../types';

interface ScoreCardProps {
  score: number;
  scoreHistory: number[];
  latestImpact?: number;
  reasoning?: string;
  isDark?: boolean;
  evaluatorMode?: EvaluatorMode;
}

export const ScoreCard: React.FC<ScoreCardProps> = ({
  score,
  scoreHistory,
  latestImpact,
  reasoning,
  isDark = false,
  evaluatorMode = 'strict_bench',
}) => {
  const isJury = evaluatorMode === 'jury_simulation';

  // Dynamic Score color based on mode and value
  const getScoreColor = (val: number) => {
    if (isJury) {
      if (val >= 70) return isDark ? 'text-indigo-400' : 'text-indigo-600';
      if (val >= 45) return isDark ? 'text-blue-400' : 'text-blue-600';
      return isDark ? 'text-rose-400' : 'text-rose-600';
    } else {
      if (val >= 70) return isDark ? 'text-emerald-400' : 'text-emerald-600';
      if (val >= 45) return isDark ? 'text-amber-400' : 'text-amber-600';
      return isDark ? 'text-stone-100' : 'text-slate-900';
    }
  };

  // Dynamic Progress bar gradient/color based on mode
  const getBarColor = (val: number) => {
    if (isJury) {
      if (val >= 70) return 'bg-gradient-to-r from-indigo-500 to-violet-500';
      if (val >= 45) return 'bg-gradient-to-r from-blue-500 to-indigo-500';
      return 'bg-gradient-to-r from-rose-500 to-amber-500';
    } else {
      if (val >= 70) return 'bg-emerald-600 dark:bg-emerald-500';
      if (val >= 45) return 'bg-amber-600 dark:bg-amber-500';
      return 'bg-slate-700 dark:bg-stone-600';
    }
  };

  return (
    <div
      id="evaluator-score-card"
      className={`border rounded-2xl p-4 relative overflow-hidden group transition-all duration-300 ${
        isJury
          ? isDark
            ? 'bg-gradient-to-b from-[#18162d] via-stone-900 to-[#12111d] border-indigo-500/40 text-stone-100 shadow-lg shadow-indigo-950/20'
            : 'bg-gradient-to-b from-indigo-50/70 via-white to-purple-50/30 border-indigo-200 text-[#0F172A] shadow-sm'
          : isDark
          ? 'bg-stone-900 border-stone-800 text-stone-100 shadow-md'
          : 'bg-white border-[#E5E5E0] text-[#0F172A] shadow-xs'
      }`}
    >
      {/* Top row label + badge */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {isJury ? (
            <Users className={`w-3.5 h-3.5 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
          ) : (
            <Scale className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
          )}
          <span
            className={`text-[10px] font-semibold tracking-wider uppercase font-sans ${
              isJury
                ? isDark
                  ? 'text-indigo-300'
                  : 'text-indigo-700'
                : isDark
                ? 'text-stone-400'
                : 'text-slate-500'
            }`}
          >
            {isJury ? 'JURY PERSUASION SCORE' : 'COURT CREDIBILITY SCORE'}
          </span>
        </div>

        {/* Live Evaluator Badge */}
        <span
          id="live-evaluator-badge"
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono font-medium tracking-wide transition-colors ${
            isJury
              ? isDark
                ? 'bg-indigo-950/90 text-indigo-300 border border-indigo-700/80 shadow-xs'
                : 'bg-indigo-100 text-indigo-800 border border-indigo-300'
              : isDark
              ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/80'
              : 'bg-[#E6F4EA] text-[#065F46] border border-[#A7F3D0]'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full animate-pulse ${
              isJury ? 'bg-indigo-400' : 'bg-emerald-500'
            }`}
          ></span>
          {isJury ? 'Jury Deliberation (12 Peers)' : 'Live Evaluator'}
        </span>
      </div>

      {/* Main Score Display */}
      <div className="flex items-baseline gap-2 my-2">
        <span className={`font-serif text-4xl font-bold tracking-tight ${getScoreColor(score)} transition-all duration-300`}>
          {score}
        </span>
        <span className={`text-sm font-sans font-normal ${
          isJury
            ? isDark ? 'text-indigo-300/60' : 'text-indigo-900/60'
            : isDark ? 'text-stone-400' : 'text-slate-500'
        }`}>
          / 100
        </span>

        {/* Delta badge if score changed */}
        {latestImpact !== undefined && latestImpact !== 0 && (
          <span className={`ml-auto text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
            latestImpact > 0
              ? isJury
                ? isDark
                  ? 'bg-indigo-950 text-indigo-300 border border-indigo-800'
                  : 'bg-indigo-100 text-indigo-800 border border-indigo-300'
                : isDark
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  : 'bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]'
              : isDark
                ? 'bg-red-950 text-red-400 border border-red-800'
                : 'bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5]'
          }`}>
            {latestImpact > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {latestImpact > 0 ? `+${latestImpact}` : latestImpact} pts
          </span>
        )}
      </div>

      {/* Progress Bar Container */}
      <div className={`w-full h-2 rounded-full overflow-hidden mt-3 relative ${
        isJury
          ? isDark ? 'bg-indigo-950/60' : 'bg-indigo-100'
          : isDark ? 'bg-stone-800' : 'bg-slate-100'
      }`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${getBarColor(score)}`}
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>

      {/* Receptivity / Sentiment Row */}
      <div
        id="evaluator-sentiment-row"
        className={`flex items-center justify-between text-[11px] mt-2.5 pt-2 border-t ${
          isJury
            ? isDark
              ? 'text-indigo-300/80 border-indigo-900/40'
              : 'text-indigo-900/80 border-indigo-100'
            : isDark
            ? 'text-stone-400 border-stone-800'
            : 'text-slate-600 border-slate-100'
        }`}
      >
        <span className="flex items-center gap-1.5 font-medium">
          {isJury ? (
            <>
              <Users className="w-3.5 h-3.5 text-indigo-400" />
              <span>Jury Sentiment</span>
            </>
          ) : (
            <>
              <Scale className="w-3.5 h-3.5 text-amber-500" />
              <span>Bench Receptivity</span>
            </>
          )}
        </span>
        <span
          className={`font-mono font-semibold ${
            isJury
              ? isDark
                ? 'text-indigo-300'
                : 'text-indigo-700'
              : isDark
              ? 'text-amber-300'
              : 'text-slate-900'
          }`}
        >
          {isJury
            ? score < 40
              ? 'Skeptical / Resistant'
              : score < 70
              ? 'Undecided / Leaning'
              : 'Highly Persuaded'
            : score < 40
            ? 'Skeptical'
            : score < 70
            ? 'Neutral'
            : 'Favorable'}
        </span>
      </div>

      {/* Reasoning note if available */}
      {reasoning && (
        <p
          className={`text-[11px] mt-2 leading-snug line-clamp-2 pt-1.5 border-t flex items-start gap-1.5 ${
            isJury
              ? isDark
                ? 'text-indigo-200/70 border-indigo-900/30'
                : 'text-indigo-900/70 border-indigo-50'
              : isDark
              ? 'text-stone-400 border-stone-800'
              : 'text-slate-600 border-slate-100'
          }`}
        >
          <Info className={`w-3 h-3 shrink-0 mt-0.5 ${isJury ? 'text-indigo-400' : isDark ? 'text-stone-500' : 'text-slate-400'}`} />
          <span>{reasoning}</span>
        </p>
      )}
    </div>
  );
};
