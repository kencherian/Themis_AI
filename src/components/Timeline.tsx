import React, { useState } from 'react';
import { TimelineItem } from '../types';
import { Calendar, Filter, FileText, CheckCircle, AlertTriangle, MessageSquare, Check, Clock } from 'lucide-react';

interface TimelineProps {
  items: TimelineItem[];
  onCiteEvent?: (item: TimelineItem) => void;
}

export const Timeline: React.FC<TimelineProps> = ({ items, onCiteEvent }) => {
  const [filter, setFilter] = useState<'all' | 'disputed' | 'admitted' | 'critical'>('all');
  const [citedId, setCitedId] = useState<string | null>(null);

  const filteredItems = items.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const handleCite = (item: TimelineItem) => {
    setCitedId(item.id);
    if (onCiteEvent) {
      onCiteEvent(item);
    }
    setTimeout(() => setCitedId(null), 2000);
  };

  return (
    <div className="w-full bg-[#F9F9F7] border border-[#E5E5E0] rounded-2xl p-5 shadow-2xs">
      {/* Header & Status Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#E5E5E0]">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#111111] text-white rounded-lg">
              <Calendar className="w-4 h-4" />
            </span>
            <h3 className="font-serif text-lg font-bold text-[#111111] tracking-tight">
              Chronological Fact & Audit Timeline
            </h3>
          </div>
          <p className="text-xs text-stone-500 mt-1 font-sans">
            Sequential timeline of contemporaneous communications, inspection reports, and notices.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 bg-white border border-[#E5E5E0] p-1 rounded-xl shadow-2xs text-xs font-medium">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              filter === 'all'
                ? 'bg-[#111111] text-white'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            All ({items.length})
          </button>
          <button
            onClick={() => setFilter('disputed')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              filter === 'disputed'
                ? 'bg-[#92400E] text-white'
                : 'text-[#92400E] hover:bg-[#FEF3C7]'
            }`}
          >
            Disputed
          </button>
          <button
            onClick={() => setFilter('admitted')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              filter === 'admitted'
                ? 'bg-[#166534] text-white'
                : 'text-[#166534] hover:bg-[#DCFCE7]'
            }`}
          >
            Admitted
          </button>
          <button
            onClick={() => setFilter('critical')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              filter === 'critical'
                ? 'bg-[#991B1B] text-white'
                : 'text-[#991B1B] hover:bg-[#FEE2E2]'
            }`}
          >
            Critical
          </button>
        </div>
      </div>

      {/* Vertical Timeline List */}
      <div className="relative pl-4 space-y-6">
        {/* Vertical Line */}
        <div className="absolute left-[26px] top-3 bottom-4 w-0.5 bg-stone-300" />

        {filteredItems.map((item) => {
          const isCritical = item.status === 'critical';
          const isDisputed = item.status === 'disputed';
          const isAdmitted = item.status === 'admitted';

          return (
            <div key={item.id} className="relative z-10 flex items-start gap-4 group">
              {/* Node Icon Circle */}
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-2xs border-2 ${
                  isCritical
                    ? 'bg-red-600 text-white border-red-200'
                    : isDisputed
                    ? 'bg-amber-500 text-white border-amber-200'
                    : 'bg-emerald-600 text-white border-emerald-200'
                }`}
              >
                {isCritical ? (
                  <AlertTriangle className="w-3 h-3" />
                ) : isAdmitted ? (
                  <CheckCircle className="w-3 h-3" />
                ) : (
                  <Clock className="w-3 h-3" />
                )}
              </div>

              {/* Event Content Card */}
              <div className="flex-1 bg-white border border-[#E5E5E0] hover:border-stone-400 rounded-2xl p-4 sm:p-5 transition-all shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-stone-700 bg-stone-100 px-2.5 py-1 rounded-md border border-stone-200">
                    {item.dateTag}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${
                        isCritical
                          ? 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]'
                          : isDisputed
                          ? 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
                          : 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                      }`}
                    >
                      {item.badgeTag}
                    </span>
                    <span className="text-[10px] text-stone-400 font-mono bg-stone-50 px-2 py-0.5 rounded border border-stone-100">
                      {item.sourceDoc}
                    </span>
                  </div>
                </div>

                <h4 className="font-serif font-bold text-base text-[#111111] mb-1">
                  {item.title}
                </h4>

                <p className="text-xs text-stone-600 leading-relaxed font-sans mb-3">
                  {item.description}
                </p>

                {/* Footer Action */}
                <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-[10px] text-stone-400 font-mono">
                    Source: {item.sourceDoc}
                  </span>
                  <button
                    onClick={() => handleCite(item)}
                    className={`text-xs px-3 py-1 rounded-lg font-medium transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer ${
                      citedId === item.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                    }`}
                  >
                    {citedId === item.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Cited in Defense</span>
                      </>
                    ) : (
                      <>
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Cite Fact</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
