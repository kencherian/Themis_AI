import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Scale, 
  ChevronRight, 
  ExternalLink, 
  ArrowRight,
  Sparkles,
  Calendar,
  Layers
} from 'lucide-react';
import { ALL_150_SUPREME_COURT_JUDGMENTS } from '../data/supremeCourtDataset';
import { SupremeCourtJudgment } from '../types/legal';

interface LibraryViewProps {
  onAnalyzeJudgment: (judgment: SupremeCourtJudgment) => void;
}

const CATEGORIES = [
  "All",
  "Constitutional",
  "Criminal Law",
  "Bail & Procedure",
  "Fundamental Rights",
  "Arbitration",
  "Civil & Commercial"
];

export const LibraryView: React.FC<LibraryViewProps> = ({ onAnalyzeJudgment }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedJudgment, setSelectedJudgment] = useState<SupremeCourtJudgment | null>(ALL_150_SUPREME_COURT_JUDGMENTS[0]);

  const filteredJudgments = useMemo(() => {
    return ALL_150_SUPREME_COURT_JUDGMENTS.filter(j => {
      const matchCategory = selectedCategory === 'All' || j.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchYear = selectedYear === 'All' || j.year.toString() === selectedYear;
      const q = searchQuery.toLowerCase();
      const matchSearch = !searchQuery || 
        j.title.toLowerCase().includes(q) ||
        j.citation.toLowerCase().includes(q) ||
        j.summary.toLowerCase().includes(q) ||
        j.holding.toLowerCase().includes(q) ||
        j.sections.some(s => s.toLowerCase().includes(q));

      return matchCategory && matchYear && matchSearch;
    });
  }, [searchQuery, selectedCategory, selectedYear]);

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(ALL_150_SUPREME_COURT_JUDGMENTS.map(j => j.year))).sort((a, b) => b - a);
    return ['All', ...years.map(String)];
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6 bg-white text-black">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase text-black/70">PRIMARY CASE LAW REPOSITORY</span>
            <span className="text-[10px] bg-white border border-black text-black px-2 py-0.5 rounded font-mono">
              150 LANDMARK JUDGMENTS
            </span>
          </div>
          <h1 className="text-2xl font-display-legal font-bold text-black tracking-tight mt-1">
            Supreme Court Landmark Judgments Library
          </h1>
          <p className="text-xs text-black/70">
            Authoritative precedent database covering landmark constitutional, criminal, bail, and corporate rulings.
          </p>
        </div>

        <div className="text-xs text-black/70 font-mono">
          Showing <span className="text-black font-bold">{filteredJudgments.length}</span> of 150 Decisions
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="p-4 rounded-xl bg-white border border-neutral-300 space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-black absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by case title, citation (e.g. '(1973) 4 SCC 225'), IPC section, or legal topic..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-white border border-neutral-400 text-xs text-black placeholder-black/50 focus:outline-none focus:border-black"
            />
          </div>

          {/* Year Filter */}
          <div className="flex items-center gap-2 shrink-0">
            <Calendar className="w-4 h-4 text-black" />
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-white border border-neutral-400 rounded-lg px-2.5 py-2 text-xs text-black focus:outline-none focus:border-black"
            >
              {availableYears.map(yr => (
                <option key={yr} value={yr}>Year: {yr}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-black text-white font-semibold'
                  : 'bg-white text-black hover:bg-neutral-100 border border-neutral-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: List + Detail Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Judgment Cards */}
        <div className="lg:col-span-7 space-y-2.5 max-h-[68vh] overflow-y-auto pr-2">
          {filteredJudgments.length === 0 ? (
            <div className="p-12 text-center text-xs text-black/70 border border-neutral-300 rounded-xl bg-white">
              No landmark decisions match your criteria.
            </div>
          ) : (
            filteredJudgments.map(j => {
              const isSelected = selectedJudgment?.id === j.id;
              return (
                <div
                  key={j.id}
                  onClick={() => setSelectedJudgment(j)}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer group ${
                    isSelected
                      ? 'bg-neutral-100 border-2 border-black text-black shadow-sm'
                      : 'bg-white hover:bg-neutral-50 border-neutral-300 text-black'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-black border border-black">
                          {j.category}
                        </span>
                        <span className="text-xs font-mono text-black/70">
                          {j.year} • {j.bench}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-black mt-1">
                        {j.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-black font-medium shrink-0 bg-white px-2 py-1 rounded border border-neutral-300">
                      {j.citation}
                    </span>
                  </div>

                  <p className="text-xs text-black/70 line-clamp-2 mt-2 leading-relaxed">
                    {j.summary}
                  </p>

                  <div className="mt-3 pt-2 border-t border-neutral-200 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {j.sections.slice(0, 3).map((sec, i) => (
                        <span key={i} className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white text-black border border-neutral-300">
                          {sec}
                        </span>
                      ))}
                    </div>
                    <span className="text-[11px] text-black flex items-center gap-1 font-semibold group-hover:underline">
                      <span>View Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Column: Selected Judgment Full Inspector */}
        <div className="lg:col-span-5">
          {selectedJudgment ? (
            <div className="p-6 rounded-xl bg-white border border-black space-y-4 sticky top-20 shadow-sm">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white text-black border border-black">
                    {selectedJudgment.category}
                  </span>
                  <span className="text-xs font-mono text-black/70">
                    {selectedJudgment.citation}
                  </span>
                </div>
                <h2 className="text-lg font-display-legal font-bold text-black mt-1">
                  {selectedJudgment.title}
                </h2>
                <p className="text-xs text-black/70 font-mono">
                  Year: {selectedJudgment.year} • Coram: {selectedJudgment.bench}
                </p>
              </div>

              {/* Action Button: Run Full Analysis */}
              <button
                onClick={() => onAnalyzeJudgment(selectedJudgment)}
                className="w-full py-2.5 px-3 rounded-lg bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <Scale className="w-3.5 h-3.5 stroke-[2.2]" />
                <span>Open in Legal Analyzer & Dossier</span>
              </button>

              {/* Holding & Legal Principle */}
              <div className="space-y-1.5">
                <h4 className="text-[11px] font-mono uppercase text-black/70 tracking-wider">
                  Holding & Judicial Principle
                </h4>
                <div className="p-3.5 rounded-lg bg-white border border-neutral-300 text-xs text-black leading-relaxed font-serif-legal text-[14px]">
                  {selectedJudgment.holding}
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-1">
                <h4 className="text-[11px] font-mono uppercase text-black/70 tracking-wider">
                  Case Background
                </h4>
                <p className="text-xs text-black/80 leading-relaxed font-sans">
                  {selectedJudgment.summary}
                </p>
              </div>

              {/* Statutory Provisions */}
              <div className="space-y-1.5 pt-2 border-t border-neutral-200">
                <h4 className="text-[11px] font-mono uppercase text-black/70 tracking-wider">
                  Key Acts & Provisions
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedJudgment.sections.map((sec: string, idx: number) => (
                    <span key={idx} className="text-xs font-mono px-2 py-0.5 rounded bg-white text-black border border-black">
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-xs text-black/70 border border-neutral-300 rounded-xl bg-white">
              Select a judgment to inspect details
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
