import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Search, FileText, CheckCircle2, ShieldCheck, Copy } from 'lucide-react';
import { LegalDossier, SourceCitation } from '../types/legal';

interface SourceViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  dossier: LegalDossier | null;
  activeCitation?: SourceCitation | null;
}

export const SourceViewerModal: React.FC<SourceViewerModalProps> = ({
  isOpen,
  onClose,
  dossier,
  activeCitation
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (activeCitation) {
      setCurrentPage(activeCitation.pageNumber);
    } else {
      setCurrentPage(1);
    }
  }, [activeCitation]);

  if (!isOpen || !dossier) return null;

  const totalPages = dossier.extractedPages?.length || dossier.pageCount || 1;
  const pageObj = dossier.extractedPages?.find(p => p.pageNumber === currentPage);
  const pageText = pageObj ? pageObj.text : "No text available for this page.";

  const highlightText = activeCitation?.highlightText;

  const copySnippet = () => {
    if (activeCitation?.snippet) {
      navigator.clipboard.writeText(activeCitation.snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 sm:p-6 animate-in fade-in duration-150">
      <div className="bg-white border border-black rounded-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden shadow-2xl text-black">
        {/* Modal Header */}
        <div className="p-4 border-b border-neutral-300 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-white text-black border border-black">
              <FileText className="w-4 h-4 text-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-black font-mono truncate max-w-md">
                  {dossier.fileName}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-black border border-black">
                  {dossier.documentType}
                </span>
              </div>
              <p className="text-xs text-black/70">
                Source Document Grounding View • Page {currentPage} of {totalPages}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Page Navigation */}
            <div className="flex items-center gap-1 bg-white border border-black rounded-lg p-1">
              <button
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                className="p-1 rounded text-black hover:bg-neutral-100 disabled:opacity-30 transition-colors"
                title="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono px-2 text-black font-semibold">
                {currentPage} / {totalPages}
              </span>
              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                className="p-1 rounded text-black hover:bg-neutral-100 disabled:opacity-30 transition-colors"
                title="Next Page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white hover:bg-neutral-100 text-black border border-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Grounded Citation Banner if opened from a specific citation */}
        {activeCitation && (
          <div className="px-5 py-3 bg-neutral-100 border-b border-neutral-300 flex items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <ShieldCheck className="w-4 h-4 text-black shrink-0" />
              <div className="truncate">
                <span className="text-black/70 font-mono text-[10px] uppercase block">
                  Grounding Anchor on Page {activeCitation.pageNumber}:
                </span>
                <span className="text-black font-mono font-semibold truncate">
                  "{activeCitation.highlightText}"
                </span>
              </div>
            </div>
            <button
              onClick={copySnippet}
              className="px-2.5 py-1 rounded bg-white hover:bg-neutral-200 text-black border border-black text-[11px] font-medium transition-colors flex items-center gap-1 shrink-0"
            >
              <Copy className="w-3 h-3" />
              <span>{copied ? "Copied" : "Copy Quote"}</span>
            </button>
          </div>
        )}

        {/* Page Content Render */}
        <div className="flex-1 overflow-y-auto p-6 bg-white">
          <div className="max-w-3xl mx-auto bg-white border border-neutral-300 rounded-xl p-8 text-black font-mono-legal text-xs leading-relaxed whitespace-pre-wrap selection:bg-black selection:text-white shadow-sm">
            {highlightText && pageText.toLowerCase().includes(highlightText.toLowerCase()) ? (
              // Highlight matched text
              (() => {
                const lowerText = pageText.toLowerCase();
                const lowerTarget = highlightText.toLowerCase();
                const idx = lowerText.indexOf(lowerTarget);
                const before = pageText.substring(0, idx);
                const match = pageText.substring(idx, idx + highlightText.length);
                const after = pageText.substring(idx + highlightText.length);

                return (
                  <>
                    {before}
                    <mark className="bg-black text-white font-bold px-1 py-0.5 rounded shadow-sm">
                      {match}
                    </mark>
                    {after}
                  </>
                );
              })()
            ) : (
              pageText
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-neutral-300 bg-white flex items-center justify-between text-[11px] text-black/70 font-mono px-6">
          <span>OCR / Raw Text Extracted Coordinate System</span>
          <span>Authentic Document Reproduction • Confidential</span>
        </div>
      </div>
    </div>
  );
};
