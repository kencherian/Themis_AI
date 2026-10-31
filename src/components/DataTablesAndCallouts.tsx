import React from 'react';
import { DataTableConfig, HighlightCallout } from '../types';
import { Table, ShieldAlert, Sparkles, Scale, AlertOctagon, BookOpen, Quote } from 'lucide-react';

interface DataTablesAndCalloutsProps {
  tableConfig: DataTableConfig;
  highlightCallouts: HighlightCallout[];
}

export const DataTablesAndCallouts: React.FC<DataTablesAndCalloutsProps> = ({
  tableConfig,
  highlightCallouts,
}) => {
  return (
    <div className="w-full space-y-6">
      {/* 1. HIGHLIGHT CALLOUT CARDS (Blockquote Cards) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="p-1.5 bg-[#0F172A] text-white rounded-lg shadow-2xs">
            <Quote className="w-4 h-4" />
          </span>
          <h3 className="font-serif text-lg font-bold text-[#0F172A] tracking-tight">
            Judicial Risk & Precedent Highlight Callouts
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {highlightCallouts.map((callout) => {
            const isWarning = callout.type === 'warning' || callout.type === 'alert';
            const cleanQuote = callout.quote.replace(/^["'“”]+|["'“”]+$/g, '');
            return (
              <blockquote
                key={callout.id}
                className={`relative rounded-2xl p-5 border-l-4 shadow-2xs transition-all ${
                  isWarning
                    ? 'bg-[#FEF2F2] border-l-[#DC2626] border-y border-r border-[#FCA5A5] text-[#991B1B]'
                    : 'bg-[#FEF3C7] border-l-[#D97706] border-y border-r border-[#FDE68A] text-[#78350F]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 font-sans">
                    {isWarning ? (
                      <AlertOctagon className="w-4 h-4 text-[#991B1B] shrink-0" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-[#D97706] shrink-0" />
                    )}
                    <span className={isWarning ? 'text-[#991B1B]' : 'text-[#92400E]'}>
                      {callout.title}
                    </span>
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                      callout.impactLevel === 'Critical'
                        ? 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]'
                        : 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                    }`}
                  >
                    {callout.impactLevel} Impact
                  </span>
                </div>

                <p className={`font-serif text-sm italic leading-relaxed my-2 ${
                  isWarning ? 'text-[#7F1D1D]' : 'text-[#78350F]'
                }`}>
                  "{cleanQuote}"
                </p>

                <cite className="block text-[11px] font-mono text-[#475569] font-medium not-italic pt-2 border-t border-slate-200/80 mt-3">
                  — Source: {callout.authorOrSource}
                </cite>
              </blockquote>
            );
          })}
        </div>
      </div>

      {/* 2. POLISHED DATA COMPARISON TABLE */}
      <div className="bg-white border border-[#CBD5E1] rounded-2xl p-5 shadow-2xs overflow-hidden">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-[#0F172A] text-white rounded-lg shadow-2xs">
                <Table className="w-4 h-4" />
              </span>
              <h3 className="font-serif text-lg font-bold text-[#0F172A] tracking-tight">
                {tableConfig.tableName}
              </h3>
            </div>
            <p className="text-xs text-slate-600 mt-1 font-sans">
              {tableConfig.description}
            </p>
          </div>
          <span className="text-xs font-mono bg-slate-100 text-slate-800 border border-slate-200 px-3 py-1 rounded-full font-semibold">
            {tableConfig.rows.length} Claim Elements
          </span>
        </div>

        {/* Responsive Table Wrapper */}
        <div className="overflow-x-auto rounded-xl border border-[#CBD5E1] bg-white">
          <table className="w-full text-left text-xs font-sans border-collapse">
            <thead>
              <tr className="bg-[#F1F5F9] text-[#0F172A] font-serif font-bold border-b border-[#CBD5E1]">
                <th className="p-3.5 pl-4 uppercase tracking-wider">Claim Element</th>
                <th className="p-3.5 uppercase tracking-wider">Petitioner Stance</th>
                <th className="p-3.5 uppercase tracking-wider">Respondent Defense</th>
                <th className="p-3.5 uppercase tracking-wider">Evidential Weight</th>
                <th className="p-3.5 pr-4 uppercase tracking-wider">Governing Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {tableConfig.rows.map((row, idx) => (
                <tr
                  key={row.id}
                  className={`transition-colors hover:bg-slate-50/80 ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'
                  }`}
                >
                  <td className="p-3.5 pl-4 font-bold text-[#0F172A] font-serif">
                    {row.claimElement}
                  </td>
                  <td className="p-3.5 text-slate-700 leading-relaxed max-w-[200px]">
                    {row.petitionerStance}
                  </td>
                  <td className="p-3.5 text-slate-700 leading-relaxed max-w-[200px]">
                    {row.respondentDefense}
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`font-mono text-[11px] font-bold px-2.5 py-1 rounded-md border ${
                        row.evidentialWeight === 'Overwhelming'
                          ? 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                          : row.evidentialWeight === 'Contested'
                          ? 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
                          : 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]'
                      }`}
                    >
                      {row.evidentialWeight}
                    </span>
                  </td>
                  <td className="p-3.5 pr-4 font-mono text-[11px] text-slate-600 bg-slate-50">
                    {row.governingRule}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
