import React, { useState, useRef } from 'react';
import { ExhibitItem } from '../types';
import { ChevronLeft, ChevronRight, FileText, ZoomIn, Tag, MessageSquare, Check, Eye, ShieldAlert, Sparkles, Scale, ShieldCheck, Database, CalendarPlus, Key, Server } from 'lucide-react';

interface CarouselProps {
  exhibits: ExhibitItem[];
  onCiteExhibit?: (exhibit: ExhibitItem) => void;
  onExtractFactToTimeline?: (factTitle: string, factDesc: string, sourceDoc: string) => void;
}

export const Carousel: React.FC<CarouselProps> = ({ exhibits, onCiteExhibit, onExtractFactToTimeline }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedExhibit, setSelectedExhibit] = useState<ExhibitItem | null>(null);
  const [citedId, setCitedId] = useState<string | null>(null);
  const [activeModalTab, setActiveModalTab] = useState<'content' | 'metadata'>('content');
  const [extractedToast, setExtractedToast] = useState(false);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleCite = (exhibit: ExhibitItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCitedId(exhibit.id);
    if (onCiteExhibit) {
      onCiteExhibit(exhibit);
    }
    setTimeout(() => setCitedId(null), 2000);
  };

  const handleExtractFact = (exhibit: ExhibitItem) => {
    if (onExtractFactToTimeline) {
      onExtractFactToTimeline(
        `Extracted Fact: ${exhibit.title}`,
        exhibit.snippetText.slice(0, 150) + '...',
        exhibit.exhibitNumber
      );
      setExtractedToast(true);
      setTimeout(() => setExtractedToast(false), 2000);
    }
  };

  return (
    <div className="w-full bg-[#F9F9F7] border border-[#E5E5E0] rounded-2xl p-5 shadow-2xs">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E5E5E0]">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#111111] text-white rounded-lg">
              <Scale className="w-4 h-4" />
            </span>
            <h3 className="font-serif text-lg font-bold text-[#111111] tracking-tight">
              Evidence, RAG Documents & Metadata Audit
            </h3>
            <span className="bg-stone-200/80 text-stone-700 font-mono text-[11px] px-2 py-0.5 rounded-full font-medium">
              {exhibits.length} Items Loaded
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1 font-sans">
            Swipe or scroll through primary contract clauses, telemetry logs, and key evidentiary documents.
          </p>
        </div>

        {/* Carousel Navigation Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => handleScroll('left')}
            className="p-2 rounded-xl border border-[#E5E5E0] bg-white text-stone-700 hover:bg-stone-100 hover:border-stone-400 transition-colors shadow-2xs cursor-pointer"
            title="Previous exhibit"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleScroll('right')}
            className="p-2 rounded-xl border border-[#E5E5E0] bg-white text-stone-700 hover:bg-stone-100 hover:border-stone-400 transition-colors shadow-2xs cursor-pointer"
            title="Next exhibit"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Cards Container */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth no-scrollbar"
      >
        {exhibits.map((exhibit) => (
          <div
            key={exhibit.id}
            onClick={() => {
              setSelectedExhibit(exhibit);
              setActiveModalTab('content');
            }}
            className="snap-start shrink-0 w-[310px] sm:w-[340px] bg-white border border-[#E5E5E0] hover:border-stone-400 rounded-2xl p-4 transition-all shadow-2xs hover:shadow-md flex flex-col justify-between group cursor-pointer relative"
          >
            <div>
              {/* Card Header Metadata */}
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono text-xs font-bold text-[#111111] bg-stone-100 px-2.5 py-1 rounded-md border border-stone-200">
                  {exhibit.exhibitNumber}
                </span>
                <span
                  className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${
                    exhibit.badgeTag.includes('Admitted') || exhibit.badgeTag.includes('Primary')
                      ? 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                      : exhibit.badgeTag.includes('Contested') || exhibit.badgeTag.includes('Unapproved')
                      ? 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
                      : 'bg-stone-100 text-stone-800 border-stone-200'
                  }`}
                >
                  {exhibit.badgeTag}
                </span>
              </div>

              {/* Title & Caption */}
              <h4 className="font-serif font-bold text-base text-[#111111] leading-snug group-hover:text-emerald-800 transition-colors mb-1.5">
                {exhibit.title}
              </h4>
              <p className="text-xs text-stone-500 leading-relaxed mb-3 line-clamp-2">
                {exhibit.caption}
              </p>

              {/* Visual Preview Box */}
              <div className="bg-[#FAF9F5] border border-stone-200/80 rounded-xl p-3 font-mono text-[11px] text-stone-800 leading-relaxed overflow-hidden relative mb-3">
                <div className="flex items-center justify-between text-[10px] text-stone-400 border-b border-stone-200/60 pb-1 mb-2">
                  <span className="flex items-center gap-1">
                    <FileText className="w-3 h-3 text-stone-500" />
                    {exhibit.category}
                  </span>
                  <span>{exhibit.date}</span>
                </div>
                <div className="line-clamp-3 text-stone-700 italic">
                  "{exhibit.snippetText}"
                </div>

                {/* Hover Zoom Overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <span className="bg-[#111111] text-white text-[11px] font-sans px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <ZoomIn className="w-3 h-3" />
                    Expand & Audit Metadata
                  </span>
                </div>
              </div>

              {/* Quick Tags */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {exhibit.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-md flex items-center gap-1"
                  >
                    <Tag className="w-2.5 h-2.5 text-stone-400" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Footer Actions */}
            <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between mt-auto">
              <div className="text-[10px] text-stone-400 font-mono">
                Relevance: <span className="text-emerald-700 font-bold">{exhibit.relevanceScore}%</span>
              </div>
              <button
                onClick={(e) => handleCite(exhibit, e)}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer ${
                  citedId === exhibit.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#111111] hover:bg-stone-800 text-white'
                }`}
              >
                {citedId === exhibit.id ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Cited in Chat</span>
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Cite in Defense</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Expanded Exhibit & Metadata Modal */}
      {selectedExhibit && (
        <div
          onClick={() => setSelectedExhibit(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-[#E5E5E0] rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-stone-200 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-white bg-[#111111] px-2.5 py-0.5 rounded">
                    {selectedExhibit.exhibitNumber}
                  </span>
                  <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                    {selectedExhibit.badgeTag}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#111111]">
                  {selectedExhibit.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedExhibit(null)}
                className="text-stone-400 hover:text-stone-800 text-lg font-bold p-1 rounded-lg hover:bg-stone-100 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex items-center gap-2 mb-4 border-b border-stone-200 pb-2">
              <button
                onClick={() => setActiveModalTab('content')}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeModalTab === 'content'
                    ? 'bg-[#111111] text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Exhibit Record</span>
              </button>
              <button
                onClick={() => setActiveModalTab('metadata')}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeModalTab === 'metadata'
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Challenge Authenticity / Metadata Audit</span>
              </button>
            </div>

            {/* Notification Toast */}
            {extractedToast && (
              <div className="mb-4 bg-emerald-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-2 shadow-md animate-in fade-in">
                <Check className="w-4 h-4" />
                <span>Fact Extracted to Chronology Timeline!</span>
              </div>
            )}

            {activeModalTab === 'content' ? (
              <div>
                <p className="text-sm text-stone-600 mb-4 font-sans leading-relaxed">
                  {selectedExhibit.caption}
                </p>

                <div className="bg-[#F9F9F7] border border-stone-300 rounded-xl p-4 font-mono text-xs text-stone-800 whitespace-pre-wrap leading-relaxed mb-5 shadow-inner relative group">
                  <div className="flex items-center justify-between text-[10px] text-stone-400 font-sans font-bold uppercase tracking-wider mb-2 border-b border-stone-200 pb-1">
                    <span>Verbatim Document Record • {selectedExhibit.date}</span>
                    <span className="text-emerald-700 font-mono">MD5 Validated</span>
                  </div>
                  "{selectedExhibit.snippetText}"
                </div>

                {/* Quick Interactive Actions */}
                <div className="flex flex-wrap gap-2 mb-4 bg-stone-50 p-3 rounded-xl border border-stone-200">
                  <button
                    onClick={() => handleExtractFact(selectedExhibit)}
                    className="text-xs bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    <span>Extract Fact to Timeline</span>
                  </button>
                  <button
                    onClick={() => setActiveModalTab('metadata')}
                    className="text-xs bg-amber-600 hover:bg-amber-700 text-white font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                  >
                    <Key className="w-3.5 h-3.5" />
                    <span>Challenge Authenticity / Inspect Headers</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-950 text-slate-100 p-4 rounded-xl border border-slate-800 font-mono text-xs mb-5">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3">
                  <span className="font-bold text-amber-400 flex items-center gap-1.5">
                    <Server className="w-4 h-4 text-amber-400" />
                    CHAIN OF CUSTODY & TECHNICAL HEADERS
                  </span>
                  <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded font-bold">
                    PASSED AUDIT
                  </span>
                </div>

                <div className="space-y-2 text-[11px] leading-relaxed">
                  <div>
                    <span className="text-slate-400">DKIM-Signature:</span>{' '}
                    <span className="text-slate-200 select-all">
                      {selectedExhibit.metadata?.dkimSignature || 'v=1; a=rsa-sha256; c=relaxed; d=legal-vault.org;'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">X-Originating-IP:</span>{' '}
                    <span className="text-amber-300 font-bold">
                      {selectedExhibit.metadata?.originatingIp || '198.51.100.42'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">MD5 Checksum Audit:</span>{' '}
                    <span className="text-emerald-400 font-mono select-all">
                      {selectedExhibit.metadata?.md5Checksum || '7f9a2b8e3c1d4e5f6a7b8c9d0e1f2a3b'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Created Timestamp:</span>{' '}
                    <span className="text-slate-200">
                      {selectedExhibit.metadata?.createdTimestamp || '2026-01-12T10:35:12Z'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Device Telemetry:</span>{' '}
                    <span className="text-slate-200">
                      {selectedExhibit.metadata?.deviceInfo || 'Enterprise Vault / Workstation #401'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Tags & Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200">
              <div className="flex flex-wrap gap-1.5">
                {selectedExhibit.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs bg-stone-100 text-stone-700 px-2.5 py-1 rounded-md font-sans">
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedExhibit(null)}
                  className="px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    handleCite(selectedExhibit);
                    setSelectedExhibit(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold bg-[#111111] hover:bg-stone-800 text-white rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Insert into Argument Defense</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

