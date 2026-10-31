import React, { useEffect, useState } from 'react';
import { 
  CheckCircle2, 
  Loader2, 
  FileSearch, 
  Scale, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  FileText, 
  FileJson,
  ScanLine
} from 'lucide-react';

interface ProcessingViewProps {
  fileName: string;
  onComplete?: () => void;
}

interface StepItem {
  id: number;
  label: string;
  subtext: string;
  icon: React.ElementType;
}

const PIPELINE_STEPS: StepItem[] = [
  { id: 1, label: "Document Validation & Ingestion", subtext: "Verifying file integrity, MIME header, and size boundaries", icon: FileText },
  { id: 2, label: "PDF Extraction & Layout Processing", subtext: "pdfplumber text stream extraction & page coordinate mapping", icon: FileSearch },
  { id: 3, label: "Optical Character Recognition (OCR)", subtext: "Tesseract fallback engine confidence evaluation (>95%)", icon: ScanLine },
  { id: 4, label: "Legal Document Classification", subtext: "Categorizing FIR, Charge Sheet, Bail, Notice, or Judgment", icon: Layers },
  { id: 5, label: "Legal Entity & Issue Extraction", subtext: "Extracting parties, bench, dates, issues, citations, and orders", icon: Cpu },
  { id: 6, label: "IPC & BNS Statutory Cross-Validation", subtext: "Validating against IPC 1860 & BNS 2023 tables and schedules", icon: ShieldCheck },
  { id: 7, label: "Multi-Document & Inconsistency Linkage", subtext: "Connecting case documents, detecting charge escalations", icon: Scale },
  { id: 8, label: "Source Grounding & Legal Dossier", subtext: "Generating JSON dossier and linking exact evidence citations", icon: FileJson },
];

export const ProcessingView: React.FC<ProcessingViewProps> = ({ fileName, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < PIPELINE_STEPS.length) {
          return prev + 1;
        } else {
          clearInterval(interval);
          if (onComplete) {
            setTimeout(onComplete, 400);
          }
          return prev;
        }
      });
    }, 450);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="max-w-2xl mx-auto px-6 py-12 space-y-8 bg-white text-black">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-xl bg-white border border-black flex items-center justify-center mx-auto text-black">
          <Loader2 className="w-6 h-6 animate-spin text-black" />
        </div>
        <h2 className="text-xl font-display-legal font-bold text-black tracking-wide">
          Executing Legal Analysis Pipeline
        </h2>
        <p className="text-xs text-black/70 font-mono truncate max-w-md mx-auto">
          Processing: {fileName}
        </p>
      </div>

      {/* Pipeline Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-[11px] text-black font-mono">
          <span>PROGRESS</span>
          <span>{Math.round((currentStep / PIPELINE_STEPS.length) * 100)}%</span>
        </div>
        <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-black transition-all duration-300 ease-out"
            style={{ width: `${(currentStep / PIPELINE_STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Steps List */}
      <div className="bg-white border border-neutral-300 rounded-xl p-4 space-y-3">
        {PIPELINE_STEPS.map((step) => {
          const isDone = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          const StepIcon = step.icon;

          return (
            <div
              key={step.id}
              className={`flex items-center justify-between p-2.5 rounded-lg border transition-all ${
                isCurrent
                  ? 'bg-neutral-100 border-black text-black shadow-sm'
                  : isDone
                  ? 'bg-white border-neutral-200 text-black'
                  : 'bg-white border-transparent text-black/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded border ${
                  isCurrent ? 'bg-black text-white border-black' : isDone ? 'bg-white text-black border-black' : 'bg-white text-black/50 border-neutral-300'
                }`}>
                  <StepIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className={`text-xs font-semibold ${isCurrent || isDone ? 'text-black' : 'text-black/50'}`}>
                    {step.label}
                  </p>
                  <p className="text-[11px] text-black/70 font-normal">
                    {step.subtext}
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-black" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 animate-spin text-black" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-neutral-300 block mr-1" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust Notice */}
      <p className="text-center text-[11px] text-black/70">
        Deterministic validation against Supreme Court authoritative citations and official IPC/BNS schedules.
      </p>
    </div>
  );
};
