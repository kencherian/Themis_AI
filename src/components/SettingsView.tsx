import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Database, 
  Cpu, 
  CheckCircle2, 
  AlertCircle, 
  Scale, 
  Layers, 
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { StatutoryValidator } from '../services/ipcBnsValidator';
import { SectionValidationResult } from '../types/legal';
import { IPC_SECTIONS_DATABASE } from '../data/ipcSections';
import { BNS_SECTIONS_DATABASE } from '../data/bnsSections';

export const SettingsView: React.FC = () => {
  const [testSectionInput, setTestSectionInput] = useState('420 IPC');
  const [testResult, setTestResult] = useState<SectionValidationResult>(
    StatutoryValidator.validateSection('420 IPC')
  );

  const handleTestSection = () => {
    if (!testSectionInput.trim()) return;
    const res = StatutoryValidator.validateSection(testSectionInput);
    setTestResult(res);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-6 space-y-8 bg-white text-black">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono uppercase text-black/70">LEGAL COMPLIANCE & REPOSITORIES</span>
          <span className="text-[10px] bg-white border border-black text-black px-2 py-0.5 rounded font-mono">
            IPC 1860 • BNS 2023
          </span>
        </div>
        <h1 className="text-2xl font-display-legal font-bold text-black tracking-tight mt-1">
          Statutory Verification & System Architecture
        </h1>
        <p className="text-xs text-black/70">
          Inspect reference datasets, test IPC/BNS statutory mapping crosswalk, and review extraction engines.
        </p>
      </div>

      {/* Interactive IPC ↔ BNS Live Provision Crosswalk Tester */}
      <div className="p-6 rounded-xl bg-white border border-neutral-300 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-black font-mono flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-black" />
              IPC (1860) ↔ BNS (2023) Statutory Crosswalk Tester
            </h2>
            <p className="text-xs text-black/70 mt-0.5">
              Type any penal section mention (e.g., "Section 420 IPC", "103(1) BNS", "302", "120B", "376", "498A", "138 NI Act")
            </p>
          </div>
          <span className="text-[11px] text-black/70 font-mono">
            {Object.keys(IPC_SECTIONS_DATABASE).length} IPC & {Object.keys(BNS_SECTIONS_DATABASE).length} BNS Entries
          </span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={testSectionInput}
            onChange={(e) => setTestSectionInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleTestSection()}
            placeholder="Enter section (e.g. 420 IPC, 302, 103(1) BNS, 138 NI Act)..."
            className="flex-1 bg-white border border-neutral-400 rounded-lg px-3.5 py-2.5 text-xs text-black placeholder-black/50 focus:outline-none focus:border-black font-mono"
          />
          <button
            onClick={handleTestSection}
            className="px-4 py-2.5 rounded-lg bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Validate</span>
          </button>
        </div>

        {/* Validation Result Box */}
        {testResult && (
          <div className="p-4 rounded-xl bg-white border border-black space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-black font-mono">
                  {testResult.normalizedSection}
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                  testResult.status === 'VALID'
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-black border-black'
                }`}>
                  {testResult.status}
                </span>
              </div>

              {testResult.bnsEquivalent && (
                <span className="text-xs font-mono text-black bg-white px-2.5 py-1 rounded border border-black">
                  BNS 2023: {testResult.bnsEquivalent}
                </span>
              )}
              {testResult.ipcEquivalent && (
                <span className="text-xs font-mono text-black bg-white px-2.5 py-1 rounded border border-black">
                  IPC 1860: {testResult.ipcEquivalent}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              {testResult.punishment && (
                <div className="col-span-2 p-2.5 rounded bg-white border border-neutral-300">
                  <span className="text-[10px] text-black/70 uppercase font-mono block">Statutory Maximum Punishment</span>
                  <span className="text-black font-medium">{testResult.punishment}</span>
                </div>
              )}
              {testResult.bailable !== undefined && (
                <div className="p-2.5 rounded bg-white border border-neutral-300">
                  <span className="text-[10px] text-black/70 uppercase font-mono block">Bail Classification</span>
                  <span className="font-semibold font-mono text-black">
                    {testResult.bailable ? 'BAILABLE' : 'NON-BAILABLE'}
                  </span>
                </div>
              )}
              {testResult.cognizable !== undefined && (
                <div className="p-2.5 rounded bg-white border border-neutral-300">
                  <span className="text-[10px] text-black/70 uppercase font-mono block">Arrest Power</span>
                  <span className="font-semibold text-black font-mono">
                    {testResult.cognizable ? 'COGNIZABLE' : 'NON-COGNIZABLE'}
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs text-black/80 leading-relaxed pt-1">
              {testResult.notes}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
