import React from 'react';
import { 
  FileText, 
  FolderGit2, 
  PenTool, 
  Settings, 
  Plus, 
  Scale, 
  Clock 
} from 'lucide-react';
import { ScaleJusticeButton } from './ScaleJusticeButton';
import { DocumentType } from '../types/legal';

export type ActiveView = 
  | 'new-analysis' 
  | 'processing' 
  | 'dossier' 
  | 'case-workspace' 
  | 'drafting' 
  | 'library' 
  | 'settings';

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  recentCases: { id: string; title: string; type: DocumentType; date: string }[];
  onSelectRecentCase: (id: string) => void;
  activeCaseCount: number;
  onOpenLegalModal?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  setActiveView,
  recentCases,
  onSelectRecentCase,
  activeCaseCount,
  onOpenLegalModal
}) => {
  return (
    <aside className="w-64 h-screen bg-white border-r border-neutral-300 flex flex-col justify-between select-none shrink-0 text-black">
      {/* Brand Header */}
      <div>
        <div className="p-4 border-b border-neutral-300 flex items-center justify-between">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ScaleJusticeButton
              size="md"
              onClick={onOpenLegalModal || (() => setActiveView('new-analysis'))}
              ariaLabel="Themis legal assistant menu"
              title="Themis Legal Intelligence - Click to view legal info and navigation menu"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display-legal font-bold text-sm tracking-wider text-black">Themis</span>
                <span className="text-[10px] tracking-widest text-black font-semibold border border-black px-1 py-0.2 rounded">IND</span>
              </div>
              <p className="text-[11px] text-black/70 tracking-tight">Legal Intelligence</p>
            </div>
          </div>
        </div>

        {/* Primary Action Button */}
        <div className="p-3">
          <button
            onClick={() => setActiveView('new-analysis')}
            className={`w-full py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeView === 'new-analysis'
                ? 'bg-black text-white shadow-sm'
                : 'bg-white hover:bg-neutral-100 text-black border border-black'
            }`}
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>New Analysis</span>
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="px-3 py-1 space-y-1">
          <button
            onClick={() => setActiveView('dossier')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
              activeView === 'dossier'
                ? 'bg-neutral-100 text-black font-semibold border border-black'
                : 'text-black/80 hover:text-black hover:bg-neutral-100 border border-transparent'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-black" />
              <span>Document Dossier</span>
            </div>
          </button>

          <button
            onClick={() => setActiveView('case-workspace')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
              activeView === 'case-workspace'
                ? 'bg-neutral-100 text-black font-semibold border border-black'
                : 'text-black/80 hover:text-black hover:bg-neutral-100 border border-transparent'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <FolderGit2 className="w-4 h-4 text-black" />
              <span>Case Workspace</span>
            </div>
            {activeCaseCount > 0 && (
              <span className="text-[10px] bg-white text-black px-1.5 py-0.5 rounded border border-black font-mono">
                {activeCaseCount} docs
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveView('drafting')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
              activeView === 'drafting'
                ? 'bg-neutral-100 text-black font-semibold border border-black'
                : 'text-black/80 hover:text-black hover:bg-neutral-100 border border-transparent'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <PenTool className="w-4 h-4 text-black" />
              <span>Drafting Studio</span>
            </div>
          </button>

          <button
            onClick={() => setActiveView('settings')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
              activeView === 'settings'
                ? 'bg-neutral-100 text-black font-semibold border border-black'
                : 'text-black/80 hover:text-black hover:bg-neutral-100 border border-transparent'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Settings className="w-4 h-4 text-black" />
              <span>System & IPC/BNS</span>
            </div>
          </button>
        </nav>

        {/* Recent Cases Section */}
        <div className="mt-6 px-4">
          <div className="flex items-center justify-between text-[11px] font-semibold text-black uppercase tracking-wider mb-2">
            <span>Recent Analysed Docs</span>
            <Clock className="w-3 h-3 text-black" />
          </div>
          <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
            {recentCases.length === 0 ? (
              <p className="text-[11px] text-black/60 py-1.5 px-2.5 font-mono">
                No documents yet
              </p>
            ) : (
              recentCases.map((c) => (
                <button
                  key={c.id}
                  onClick={() => onSelectRecentCase(c.id)}
                  className="w-full text-left px-2.5 py-1.5 rounded text-[11px] text-black hover:bg-neutral-100 transition-colors flex flex-col gap-0.5 group border border-transparent hover:border-neutral-300"
                >
                  <span className="truncate font-semibold text-black">{c.title}</span>
                  <div className="flex items-center justify-between text-[10px] text-black/70">
                    <span>{c.type}</span>
                    <span>{c.date}</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </aside>
  );
};
