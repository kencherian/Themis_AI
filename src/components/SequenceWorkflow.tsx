import React, { useState } from 'react';
import { WorkflowStep } from '../types';
import { CheckCircle2, Circle, Clock, ArrowRight, Sparkles, Check, Play, ShieldAlert, ListOrdered } from 'lucide-react';

interface SequenceWorkflowProps {
  steps: WorkflowStep[];
  onExecuteShortcut?: (shortcutText: string) => void;
}

export const SequenceWorkflow: React.FC<SequenceWorkflowProps> = ({ steps, onExecuteShortcut }) => {
  const [workflowState, setWorkflowState] = useState<WorkflowStep[]>(steps);
  const [activeStepId, setActiveStepId] = useState<string>(steps[0]?.id || '');
  const [executedId, setExecutedId] = useState<string | null>(null);

  const completedCount = workflowState.filter((s) => s.completed).length;
  const progressPercent = Math.round((completedCount / workflowState.length) * 100);

  const handleToggleComplete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWorkflowState((prev) =>
      prev.map((s) => (s.id === id ? { ...s, completed: !s.completed } : s))
    );
  };

  const handleRunAction = (shortcutText: string, stepId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExecutedId(stepId);
    if (onExecuteShortcut) {
      onExecuteShortcut(shortcutText);
    }
    setTimeout(() => setExecutedId(null), 2000);
  };

  return (
    <div className="w-full bg-[#F9F9F7] border border-[#E5E5E0] rounded-2xl p-5 shadow-2xs">
      {/* Header & Progress Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#E5E5E0]">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#111111] text-white rounded-lg">
              <ListOrdered className="w-4 h-4" />
            </span>
            <h3 className="font-serif text-lg font-bold text-[#111111] tracking-tight">
              Guided Strategy Sequence Workflow
            </h3>
          </div>
          <p className="text-xs text-stone-500 mt-1 font-sans">
            Structured step-by-step hearing prep & cross-examination execution plan.
          </p>
        </div>

        {/* Completion Progress Badge */}
        <div className="flex items-center gap-3 bg-white border border-[#E5E5E0] px-3.5 py-2 rounded-xl shadow-2xs">
          <div className="text-right">
            <div className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider">
              Sequence Readiness
            </div>
            <div className="text-sm font-bold font-mono text-[#111111]">
              {completedCount} of {workflowState.length} Steps ({progressPercent}%)
            </div>
          </div>
          <div className="w-12 h-1.5 bg-stone-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Step Sequence List */}
      <div className="relative pl-3 space-y-4">
        {/* Continuous Vertical Connector Line */}
        <div className="absolute left-[27px] top-4 bottom-6 w-0.5 bg-stone-200 -z-0" />

        {workflowState.map((step, idx) => {
          const isActive = step.id === activeStepId;
          return (
            <div
              key={step.id}
              onClick={() => setActiveStepId(step.id)}
              className={`relative z-10 rounded-2xl p-4 sm:p-5 transition-all border cursor-pointer ${
                isActive
                  ? 'bg-white border-[#111111] shadow-md ring-1 ring-[#111111]/10'
                  : 'bg-white/80 hover:bg-white border-[#E5E5E0] hover:border-stone-400 shadow-2xs'
              }`}
            >
              <div className="flex items-start gap-3.5">
                {/* Step Toggle Indicator Circle */}
                <button
                  onClick={(e) => handleToggleComplete(step.id, e)}
                  className="mt-0.5 text-stone-400 hover:text-emerald-600 transition-colors cursor-pointer shrink-0"
                  title={step.completed ? 'Mark incomplete' : 'Mark complete'}
                >
                  {step.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 fill-emerald-50" />
                  ) : (
                    <Circle className="w-6 h-6 text-stone-300" />
                  )}
                </button>

                {/* Step Main Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="font-serif font-bold text-base text-[#111111] flex items-center gap-2">
                      <span className="text-xs font-mono font-bold bg-stone-100 px-2 py-0.5 rounded border border-stone-200">
                        STEP {step.stepNumber}
                      </span>
                      {step.title}
                    </span>
                    <span className="text-[11px] font-mono text-stone-500 bg-stone-100/70 px-2.5 py-1 rounded-full flex items-center gap-1 border border-stone-200/50">
                      <Clock className="w-3 h-3 text-stone-400" />
                      {step.subtitle}
                    </span>
                  </div>

                  {/* Step Description */}
                  <p className="text-xs text-stone-600 font-sans leading-relaxed my-2">
                    {step.details}
                  </p>

                  {/* Key Takeaway Box */}
                  <div className="bg-[#FAF9F5] border border-stone-200 rounded-xl p-3 text-xs text-stone-800 flex items-start gap-2 my-3">
                    <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-stone-900">Key Tactical Takeaway: </span>
                      {step.keyTakeaway}
                    </div>
                  </div>

                  {/* Action Shortcut Button */}
                  {step.actionShortcutText && (
                    <div className="flex items-center justify-between pt-2.5 border-t border-stone-100 mt-2">
                      <span className="text-[11px] text-stone-400 font-mono">
                        Available Rebuttal Action
                      </span>
                      <button
                        onClick={(e) => handleRunAction(step.actionShortcutText!, step.id, e)}
                        className={`text-xs px-3.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer ${
                          executedId === step.id
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#111111] hover:bg-stone-800 text-white'
                        }`}
                      >
                        {executedId === step.id ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Action Loaded</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" />
                            <span>Execute Strategy Step</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
