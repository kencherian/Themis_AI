import React, { useState } from 'react';
import { Message } from '../types';
import { FollowUpChips } from './FollowUpChips';
import { AlertCircle, Copy, Check, Volume2, Sparkles, User, AlertOctagon, Quote, ChevronRight, Gavel, Scale, UserCheck, ShieldAlert } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
  onSpeak?: (text: string) => void;
  onSelectSuggestion?: (promptText: string) => void;
  isDark?: boolean;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  onSpeak,
  onSelectSuggestion,
  isDark = false,
}) => {
  const [copied, setCopied] = useState(false);
  const isOC = message.sender === 'oc';
  const isJudge = message.sender === 'judge';
  const isWitness = message.sender === 'witness';
  const isUser = message.sender === 'user';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={`flex gap-3.5 my-4 ${isUser ? 'justify-end' : 'justify-start'} group`}>
      {/* Avatar for Opposing Counsel */}
      {isOC && (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs font-sans mt-0.5 ${
          isDark ? 'bg-stone-800 text-stone-100 border border-stone-700' : 'bg-[#111111] text-white'
        }`}>
          OC
        </div>
      )}

      {/* Avatar for Honorable Judge */}
      {isJudge && (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs font-sans mt-0.5 ${
          isDark
            ? 'bg-amber-950 text-amber-300 border border-amber-600'
            : 'bg-[#1E1B4B] text-amber-400 border border-amber-500'
        }`}>
          <Gavel className="w-4 h-4 text-amber-400" />
        </div>
      )}

      {/* Avatar for Sworn Witness */}
      {isWitness && (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs font-sans mt-0.5 ${
          isDark
            ? 'bg-blue-950 text-blue-300 border border-blue-600'
            : 'bg-indigo-900 text-blue-200 border border-indigo-600'
        }`}>
          <UserCheck className="w-4 h-4 text-blue-400" />
        </div>
      )}

      <div className={`flex flex-col max-w-[92%] sm:max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
        
        {/* Inline Alert Banner for Opposing Counsel */}
        {isOC && message.alertTag && (
          <div className="bg-[#FEF2F2] dark:bg-red-950/80 text-[#7F1D1D] dark:text-red-300 text-xs font-semibold px-3 py-1.5 rounded-full border border-[#FCA5A5] dark:border-red-800 inline-flex items-center gap-1.5 mb-2 shadow-2xs">
            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-[#7F1D1D] dark:text-red-400" />
            <span>{message.alertTag}</span>
          </div>
        )}

        {/* Inline Alert Banner for Judge Ruling */}
        {isJudge && message.alertTag && (
          <div className="bg-amber-500/15 dark:bg-amber-950/90 text-amber-900 dark:text-amber-200 text-xs font-semibold px-3 py-1.5 rounded-full border border-amber-500/50 inline-flex items-center gap-1.5 mb-2 shadow-2xs">
            <Gavel className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>{message.alertTag}</span>
          </div>
        )}

        {/* Impeachment Achieved Banner */}
        {message.impeachmentAlert?.achieved && (
          <div className="w-full bg-red-950/90 border-2 border-red-500 text-red-100 p-3.5 rounded-2xl mb-2.5 shadow-xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-bold text-red-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <AlertOctagon className="w-4 h-4 text-red-500 shrink-0" />
                IMPEACHMENT ACHIEVED: Sworn Affidavit Contradicted
              </span>
              <span className="text-[10px] font-mono bg-red-900 text-red-200 px-2 py-0.5 rounded font-bold">
                -{message.impeachmentAlert.pointsDeducted} Witness Credibility
              </span>
            </div>
            <p className="text-xs text-red-200/90 italic font-serif leading-relaxed">
              Prior Affidavit: "{message.impeachmentAlert.contradictoryAffidavitText}"
            </p>
          </div>
        )}

        {/* Objection Interjection Radar Box */}
        {message.objectionInterjection && (
          <div className="w-full bg-slate-950 border-2 border-amber-500/80 text-amber-100 p-4 rounded-2xl mb-3 shadow-lg">
            <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-amber-800/40">
              <span className="font-bold text-amber-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Gavel className="w-4 h-4 text-amber-400 shrink-0" />
                OBJECTION INTERJECTION: {message.objectionInterjection.type}
              </span>
              <span className="text-[10px] font-mono bg-amber-900/60 text-amber-300 px-2 py-0.5 rounded border border-amber-600/50 font-bold">
                By {message.objectionInterjection.objector === 'judge' ? 'The Court' : 'Opposing Counsel'}
              </span>
            </div>
            <p className="text-xs text-amber-200/90 leading-relaxed mb-3">
              "{message.objectionInterjection.basis}"
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onSelectSuggestion && onSelectSuggestion(`Your Honor, I defend the basis for this question under FRE Rule 607 as direct impeachment.`)}
                className="text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-xl shadow-2xs transition-colors cursor-pointer"
              >
                [Defend Question Basis]
              </button>
              <button
                onClick={() => onSelectSuggestion && onSelectSuggestion(`I will rephrase the question for the witness, Your Honor.`)}
                className="text-xs bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-600/60 font-semibold px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
              >
                [Rephrase Question]
              </button>
            </div>
          </div>
        )}

        {/* Message Container Card */}
        <div
          className={`rounded-2xl p-4 sm:p-5 text-[15px] leading-relaxed transition-all shadow-2xs relative w-full ${
            isJudge
              ? isDark
                ? 'bg-slate-950 border-2 border-amber-600/70 text-amber-50 font-sans shadow-md'
                : 'bg-[#1E1B4B] border-2 border-amber-600 text-stone-100 font-sans shadow-md'
              : isWitness
              ? isDark
                ? 'bg-slate-900 border-2 border-blue-600/70 text-slate-100 font-sans shadow-md'
                : 'bg-[#0F172A] border-2 border-indigo-500 text-slate-100 font-sans shadow-md'
              : isOC
              ? isDark
                ? 'bg-stone-900 border border-stone-800 text-stone-100 font-sans'
                : 'bg-white border border-[#E5E5E0] text-[#111111] font-sans'
              : isDark
              ? 'bg-emerald-950 border border-emerald-800 text-emerald-100 font-sans'
              : 'bg-[#111111] text-stone-100 border border-stone-800 font-sans'
          }`}
        >
          {/* Sender label */}
          <div className="flex items-center justify-between gap-3 mb-2 pb-1.5 border-b border-stone-200/40 dark:border-stone-800">
            <span className={`text-[11px] font-semibold tracking-wider uppercase font-sans flex items-center gap-1.5 ${
              isJudge
                ? 'text-amber-400 font-bold'
                : isWitness
                ? 'text-blue-400 font-bold'
                : isOC
                ? isDark ? 'text-stone-400' : 'text-stone-500'
                : isDark ? 'text-emerald-300' : 'text-stone-400'
            }`}>
              {isJudge && <Gavel className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
              {isWitness && <UserCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" />}
              {isWitness
                ? `Witness: ${message.witnessName || 'Sworn Witness'} (${message.witnessRole || 'Testifying'})`
                : isJudge
                ? 'The Honorable Judge Presiding'
                : isOC
                ? 'Opposing Counsel Rebuttal'
                : 'Counsel Defense'}
            </span>
            <span className={`text-[10px] font-mono ${isJudge ? 'text-amber-300/70' : isWitness ? 'text-blue-300/70' : 'text-stone-400'}`}>
              {message.timestamp}
            </span>
          </div>

          {/* Witness Credibility Meter if present */}
          {isWitness && message.witnessCredibilityScore !== undefined && (
            <div className="mb-3 bg-slate-950/80 p-2 rounded-xl border border-blue-900/50 flex items-center justify-between gap-3">
              <span className="text-[10px] font-mono text-blue-300 uppercase tracking-wider">
                Witness Credibility Score:
              </span>
              <div className="flex items-center gap-2 flex-1 max-w-[160px]">
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      message.witnessCredibilityScore > 70
                        ? 'bg-blue-500'
                        : message.witnessCredibilityScore > 40
                        ? 'bg-amber-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${message.witnessCredibilityScore}%` }}
                  />
                </div>
                <span className="text-xs font-mono font-bold text-blue-300">
                  {message.witnessCredibilityScore}%
                </span>
              </div>
            </div>
          )}

          {/* Text Content */}
          <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>

          {/* Blockquote Callout inside message if attached */}
          {message.callout && (
          <blockquote className="my-3 p-3.5 rounded-xl bg-[#FEF3C7] dark:bg-amber-950/50 border-l-4 border-[#D97706] text-[#78350F] dark:text-amber-200 text-xs font-serif italic">
            <div className="font-sans font-bold not-italic text-[11px] uppercase tracking-wider mb-1 text-[#92400E] dark:text-amber-300 flex items-center gap-1">
              <Quote className="w-3.5 h-3.5 text-[#D97706] dark:text-amber-400" />
              {message.callout.title}
            </div>
            <span className="text-[#78350F] dark:text-amber-200">
              "{message.callout.quote.replace(/^["' ]+|["' ]+$/g, '')}"
            </span>
          </blockquote>
          )}

          {/* Reasoning / Score Impact note if present */}
          {message.reasoning && (
            <div className={`mt-3 pt-2.5 border-t text-xs italic flex items-center gap-1.5 ${
              isJudge
                ? 'border-amber-900/40 text-amber-200/80'
                : isWitness
                ? 'border-blue-900/40 text-blue-200/80'
                : 'border-stone-100 dark:border-stone-800 text-stone-400'
            }`}>
              <Sparkles className={`w-3.5 h-3.5 shrink-0 ${isJudge ? 'text-amber-400' : isWitness ? 'text-blue-400' : 'text-emerald-500'}`} />
              <span>{message.reasoning}</span>
            </div>
          )}

          {/* Card Footer Actions */}
          <div className="flex items-center justify-between mt-3 pt-2 text-xs text-stone-400 opacity-80 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-1">
              <button
                onClick={handleCopy}
                className="hover:text-stone-700 dark:hover:text-stone-200 p-1 rounded transition-colors cursor-pointer"
                title="Copy statement"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              {onSpeak && (isOC || isJudge || isWitness) && (
                <button
                  onClick={() => onSpeak(message.text)}
                  className="hover:text-stone-700 dark:hover:text-stone-200 p-1 rounded transition-colors cursor-pointer"
                  title="Read aloud"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {message.scoreImpact !== undefined && message.scoreImpact !== 0 && (
              <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded ${
                message.scoreImpact > 0
                  ? 'bg-[#DCFCE7] text-[#166534] border border-[#86EFAC] dark:bg-emerald-900 dark:text-emerald-200 dark:border-emerald-700'
                  : 'bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5] dark:bg-red-900 dark:text-red-200 dark:border-red-700'
              }`}>
                {message.scoreImpact > 0 ? `+${message.scoreImpact}` : message.scoreImpact} Credibility Pts
              </span>
            )}
          </div>
        </div>

        {/* Dynamic Follow-Up Chips embedded directly under message */}
        {(isOC || isJudge || isWitness) && message.suggestedFollowUps && message.suggestedFollowUps.length > 0 && (
          <div className="mt-2.5 w-full">
            <FollowUpChips
              suggestions={message.suggestedFollowUps}
              onSelectSuggestion={(promptText) => onSelectSuggestion && onSelectSuggestion(promptText)}
            />
          </div>
        )}
      </div>

      {/* Avatar for User / Counsel Defense */}
      {isUser && (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs mt-0.5 border ${
          isDark
            ? 'bg-stone-800 text-stone-200 border-stone-700'
            : 'bg-stone-200 text-stone-800 border-stone-300'
        }`}>
          <User className="w-4 h-4" />
        </div>
      )}
    </div>
  );
};

