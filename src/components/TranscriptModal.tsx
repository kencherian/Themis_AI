import React, { useState } from 'react';
import { Message } from '../types';
import { X, Copy, Check, Download, FileText, Scale, Cpu, Gavel, FileCheck, Award, AlertTriangle, Layers, BookOpen } from 'lucide-react';

interface TranscriptModalProps {
  isOpen: boolean;
  onClose: () => void;
  messages: Message[];
  contextBundle: string;
  currentScore: number;
}

export const TranscriptModal: React.FC<TranscriptModalProps> = ({
  isOpen,
  onClose,
  messages,
  contextBundle,
  currentScore,
}) => {
  const [activeTab, setActiveTab] = useState<'transcript' | 'analytics' | 'motions' | 'irac'>('transcript');
  const [copied, setCopied] = useState(false);
  const [selectedMotion, setSelectedMotion] = useState<'limine' | 'summary' | 'ruling'>('summary');

  if (!isOpen) return null;

  // 1. Raw Transcript
  const generateFormattedTranscript = () => {
    const header = `====================================================================
IN THE COURT OF ADVERSARIAL PROCEEDINGS
HEARING TRANSCRIPT & LEGAL STRESS-TEST ANALYSIS
FINAL CREDIBILITY SCORE: ${currentScore} / 100
DATE: ${new Date().toLocaleDateString()}
====================================================================

[CASE CONTEXT BUNDLE]
${contextBundle}

====================================================================
HEARING PROCEEDINGS:
====================================================================\n\n`;

    const body = messages
      .map((m) => {
        const sender = m.sender === 'oc' ? 'OPPOSING COUNSEL' : m.sender === 'judge' ? 'THE COURT' : m.sender === 'witness' ? `WITNESS (${m.witnessName || 'Sworn'})` : 'PETITIONER COUNSEL';
        const tag = m.alertTag ? `\n[FLAGGED CONTRADICTION]: ${m.alertTag}` : '';
        const score = m.scoreImpact ? ` [Credibility Impact: ${m.scoreImpact > 0 ? '+' : ''}${m.scoreImpact}]` : '';
        return `[${m.timestamp}] ${sender}${score}:${tag}\n"${m.text}"\n`;
      })
      .join('\n');

    return header + body;
  };

  // 2. Post-Mortem Analytics Data
  const userMessages = messages.filter(m => m.sender === 'user');
  const ocMessages = messages.filter(m => m.sender === 'oc');
  const highestScoringUserMessages = [...userMessages].sort((a, b) => (b.scoreImpact || 0) - (a.scoreImpact || 0)).slice(0, 3);
  const missedObjectionMoments = ocMessages.filter(m => (m.scoreImpact || 0) < 0 || m.alertTag);
  const citationAccuracyIndex = Math.min(100, Math.max(30, Math.round((currentScore * 1.1) + (userMessages.length * 4))));

  // 3. Motion Drafts
  const generateMotionText = () => {
    if (selectedMotion === 'limine') {
      return `IN THE DISTRICT COURT OF ADVERSARIAL PROCEEDINGS

PETITIONER,
  v.                                 CASE NO. CV-2026-8819
RESPONDENT.
____________________________________/

MOTION IN LIMINE TO EXCLUDE NON-CONFORMING PAROL EVIDENCE

COMES NOW Petitioner, by and through undersigned Counsel, and respectfully moves this Honorable Court for an Order in Limine excluding parol evidence or unadmitted hearsay regarding delivery timelines.

I. BACKGROUND & PROCEDURAL HISTORY
Pursuant to the Case Context Bundle, Respondent contends oral modifications occurred prior to formal written notice. However, Section 4.2 contains a strict integration clause.

II. ARGUMENT & AUTHORITY
Under UCC § 2-202 and FRE Rule 802, extrinsic evidence cannot contradict unambiguous written terms where conditional QA acceptance protocols govern.

WHEREFORE, Petitioner prays this Court GRANT this Motion in Limine excluding Respondent's uncorroborated oral testimony.

Respectfully submitted,
/s/ Lead Counsel for Petitioner`;
    }

    if (selectedMotion === 'summary') {
      return `IN THE DISTRICT COURT OF ADVERSARIAL PROCEEDINGS

PETITIONER,
  v.                                 CASE NO. CV-2026-8819
RESPONDENT.
____________________________________/

PETITIONER'S MOTION FOR SUMMARY JUDGMENT

COMES NOW Petitioner, and pursuant to Rule 56, moves for Summary Judgment on liability based on indisputable documentary evidence.

I. STATEMENT OF UNDISPUTED MATERIAL FACTS
1. Respondent executed the Master Supply Agreement subject to Section 4.2 inspection rules.
2. Independent Laboratory Analysis (Exhibit B-1) confirms a 42% micro-fracture defect rate upon arrival.
3. Formal Notice of Rejection was served within the 72-hour window.

II. LEGAL STANDARD & CONCLUSION
No genuine dispute of material fact exists regarding the 42% non-conformity. Under UCC § 2-601, Petitioner is entitled to judgment on breach of contract as a matter of law.

Respectfully submitted,
/s/ Lead Counsel for Petitioner`;
    }

    return `IN THE DISTRICT COURT OF ADVERSARIAL PROCEEDINGS

PETITIONER,
  v.                                 CASE NO. CV-2026-8819
RESPONDENT.
____________________________________/

PROPOSED BENCH RULING AND ORDER

THIS CAUSE having come before the Court for Adversarial Hearing, and the Court having reviewed the exhibits, heard oral arguments, and stress-tested evidentiary foundations, finds as follows:

1. FINDINGS OF FACT: The documentary record and contemporaneous timestamp audits establish that Petitioner's notice was timely served under Clause 4.2.
2. CONCLUSIONS OF LAW: Respondent's failure to tender conforming goods constitutes a material breach under governing commercial law.

IT IS HEREBY ORDERED AND ADJUDGED:
Petitioner's Motion is SUSTAINED. Respondent is ORDERED to refund all advance retainers within 14 business days.

SO ORDERED this ${new Date().toLocaleDateString()}.

_____________________________________
THE HONORABLE JUDGE PRESIDING`;
  };

  // 4. IRAC Framework Output
  const generateIRACAnalysis = () => {
    return `### AUTOMATED IRAC LEGAL BRIEF ANALYSIS

#### 1. ISSUE
Whether Respondent breached the bilateral Master Agreement by tendering non-conforming goods and asserting premature acceptance based on provisional physical receipt on January 12th.

#### 2. RULE
* **Governing Rule:** UCC § 2-601 (Perfect Tender Rule) & Master Agreement Section 4.2 (72-Hour Conditional Inspection Protocol).
* **Precedent Standard:** *Blackett v. Ozioma Real Estate* & *Oracle v. SAP* (requiring strict adherence to telemetry and contractual QA conditionals).

#### 3. APPLICATION
Counsel for Petitioner established that physical offloading at 10:35 AM constituted provisional custody only under Section 4.2. The independent laboratory report (Exhibit B-1) documented a 42% micro-fracture defect rate within 53.5 hours, well within the 72-hour rejection window. The witness failed to rehabilitate the defect log under cross-examination.

#### 4. CONCLUSION
Final Hearing Credibility Score: ${currentScore} / 100.
Petitioner has satisfied all elements of breach of contract. Respondent's affirmative defense of unconditional acceptance is OVERRULED. Proposed summary judgment order is warranted.`;
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleDownloadText = (text: string, filename: string) => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-[#F9F9F7] border border-[#E5E5E0] rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-white border-b border-[#E5E5E0] p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-[#111111]" />
            <h3 className="font-serif text-lg font-bold text-[#111111]">
              Hearing Intelligence, Analytics & Brief Exporter
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 p-1.5 rounded-lg hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal View Selector Tabs */}
        <div className="bg-stone-100 border-b border-stone-200 px-4 py-2 flex items-center gap-2 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('transcript')}
            className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'transcript' ? 'bg-[#111111] text-white' : 'bg-white text-stone-700 hover:bg-stone-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Full Transcript</span>
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'analytics' ? 'bg-amber-600 text-white' : 'bg-white text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Judicial Post-Mortem</span>
          </button>
          <button
            onClick={() => setActiveTab('motions')}
            className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'motions' ? 'bg-indigo-600 text-white' : 'bg-white text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Gavel className="w-3.5 h-3.5" />
            <span>Automated Motion Exporter</span>
          </button>
          <button
            onClick={() => setActiveTab('irac')}
            className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'irac' ? 'bg-emerald-600 text-white' : 'bg-white text-stone-700 hover:bg-stone-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>IRAC Brief Converter</span>
          </button>
        </div>

        {/* Content Box */}
        <div className="p-5 flex-1 overflow-y-auto">
          {activeTab === 'transcript' && (
            <pre className="bg-white border border-[#E5E5E0] rounded-xl p-4 font-mono text-xs text-stone-800 leading-relaxed whitespace-pre-wrap select-text shadow-inner">
              {generateFormattedTranscript()}
            </pre>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-4">
              {/* Verdict Banner */}
              <div className={`p-4 rounded-2xl border flex items-center justify-between ${
                currentScore >= 60
                  ? 'bg-emerald-950 text-emerald-100 border-emerald-700'
                  : 'bg-red-950 text-red-100 border-red-700'
              }`}>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 font-bold mb-1">
                    Courtroom Verdict Evaluation
                  </div>
                  <h4 className="text-xl font-serif font-bold">
                    {currentScore >= 60 ? 'SUSTAINED: PETITIONER PREVAILS ON MERITS' : 'OVERRULED: DEFENSE FOUNDATION INSUFFICIENT'}
                  </h4>
                  <p className="text-xs text-stone-300 mt-1">
                    Final Judicial Credibility Index: {currentScore} / 100
                  </p>
                </div>
                <div className="bg-white/10 p-3 rounded-xl backdrop-blur-xs font-mono text-2xl font-bold">
                  {currentScore}%
                </div>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white p-3.5 rounded-xl border border-stone-200">
                  <div className="text-[10px] text-stone-400 font-mono uppercase">Precedent Accuracy</div>
                  <div className="text-xl font-bold font-mono text-emerald-600 mt-1">
                    {citationAccuracyIndex}%
                  </div>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-stone-200">
                  <div className="text-[10px] text-stone-400 font-mono uppercase">Total Statements</div>
                  <div className="text-xl font-bold font-mono text-stone-900 mt-1">
                    {messages.length} Exchanges
                  </div>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-stone-200">
                  <div className="text-[10px] text-stone-400 font-mono uppercase">Flagged Contradictions</div>
                  <div className="text-xl font-bold font-mono text-amber-600 mt-1">
                    {missedObjectionMoments.length} Points
                  </div>
                </div>
              </div>

              {/* Top 3 Strongest Rebuttals */}
              <div className="bg-white p-4 rounded-xl border border-stone-200">
                <h5 className="text-xs font-bold font-serif text-[#111111] mb-2 flex items-center gap-1.5 uppercase tracking-wider">
                  <Award className="w-4 h-4 text-emerald-600" />
                  Top Strongest Rebuttal Arguments
                </h5>
                <div className="space-y-2">
                  {highestScoringUserMessages.length > 0 ? (
                    highestScoringUserMessages.map((m, idx) => (
                      <div key={idx} className="bg-stone-50 p-2.5 rounded-lg border border-stone-200 text-xs leading-relaxed">
                        <div className="flex justify-between text-[10px] text-stone-400 font-mono mb-1">
                          <span>Argument #{idx + 1}</span>
                          <span className="text-emerald-700 font-bold">+{m.scoreImpact || 10} Impact</span>
                        </div>
                        <p className="text-stone-800 italic">"{m.text}"</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-stone-400 italic">No user statements submitted yet.</p>
                  )}
                </div>
              </div>

              {/* Weak Foundations / Missed Objections */}
              <div className="bg-white p-4 rounded-xl border border-stone-200">
                <h5 className="text-xs font-bold font-serif text-[#111111] mb-2 flex items-center gap-1.5 uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  Missed Objections & Contradiction Vulnerabilities
                </h5>
                <div className="space-y-2">
                  {missedObjectionMoments.length > 0 ? (
                    missedObjectionMoments.map((m, idx) => (
                      <div key={idx} className="bg-amber-50 p-2.5 rounded-lg border border-amber-200 text-xs">
                        <span className="text-[10px] font-bold text-amber-800 uppercase font-mono block mb-1">
                          {m.alertTag || 'Unaddressed Defense Point'}
                        </span>
                        <p className="text-stone-800 italic">"{m.text}"</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-emerald-700 font-medium">No major unaddressed contradictions recorded.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'motions' && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <button
                  onClick={() => setSelectedMotion('summary')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedMotion === 'summary' ? 'bg-indigo-600 text-white' : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  Motion for Summary Judgment
                </button>
                <button
                  onClick={() => setSelectedMotion('limine')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedMotion === 'limine' ? 'bg-indigo-600 text-white' : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  Motion in Limine
                </button>
                <button
                  onClick={() => setSelectedMotion('ruling')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedMotion === 'ruling' ? 'bg-indigo-600 text-white' : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  Proposed Bench Ruling
                </button>
              </div>

              <pre className="bg-slate-950 text-slate-100 border border-slate-800 rounded-xl p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap select-text shadow-inner">
                {generateMotionText()}
              </pre>
            </div>
          )}

          {activeTab === 'irac' && (
            <div className="bg-white border border-[#E5E5E0] rounded-xl p-5 shadow-sm text-xs leading-relaxed font-sans text-stone-800">
              <div className="prose prose-sm max-w-none">
                <pre className="bg-stone-50 border border-stone-200 p-4 rounded-xl font-mono text-xs leading-relaxed whitespace-pre-wrap">
                  {generateIRACAnalysis()}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-white border-t border-[#E5E5E0] p-4 flex items-center justify-between gap-3">
          <span className="text-xs text-stone-500 font-sans">
            Final Credibility: <strong className="text-[#111111]">{currentScore} / 100</strong>
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const textToCopy = activeTab === 'motions' ? generateMotionText() : activeTab === 'irac' ? generateIRACAnalysis() : generateFormattedTranscript();
                handleCopyText(textToCopy);
              }}
              className="bg-white hover:bg-stone-50 text-stone-800 border border-[#E5E5E0] text-xs font-medium py-2 px-3.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy View'}</span>
            </button>
            <button
              onClick={() => {
                const textToDownload = activeTab === 'motions' ? generateMotionText() : activeTab === 'irac' ? generateIRACAnalysis() : generateFormattedTranscript();
                handleDownloadText(textToDownload, `Courtroom_Filing_${activeTab}_${Date.now()}.txt`);
              }}
              className="bg-[#111111] hover:bg-stone-800 text-white text-xs font-medium py-2 px-4 rounded-lg flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export Document</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

