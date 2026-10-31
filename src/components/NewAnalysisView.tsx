import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  AlertCircle, 
  FileCheck2, 
  ArrowRight,
  Scale
} from 'lucide-react';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';
import { DocumentType } from '../types/legal';

interface NewAnalysisViewProps {
  onStartAnalysis: (payload: { fileName: string; content?: string; sampleId?: string; forceOcr: boolean }) => void;
}

export const NewAnalysisView: React.FC<NewAnalysisViewProps> = ({
  onStartAnalysis
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [forceOcr, setForceOcr] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [customText, setCustomText] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setCustomText(text || '');
    };
    reader.readAsText(file);
  };

  const handleSubmitCustom = () => {
    if (!selectedFile && !customText.trim()) return;
    onStartAnalysis({
      fileName: selectedFile ? selectedFile.name : "Custom_Indian_Legal_Document.pdf",
      content: customText,
      forceOcr
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-8 bg-white text-black">
      {/* Hero Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black text-black text-xs font-mono">
          <Scale className="w-3.5 h-3.5 text-black" />
          <span>INDIAN JURISPRUDENCE & STATUTORY ANALYZER</span>
        </div>
        <h1 className="text-3xl font-display-legal font-bold tracking-tight text-black">
          AI Legal Document Intelligence
        </h1>
        <p className="text-black/70 text-sm leading-relaxed">
          Autonomous classification, information extraction, IPC/BNS statutory cross-validation, 
          and multi-document case dossier generation for Indian courts.
        </p>
      </div>

      {/* Upload Zone & Text Paste */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upload Container */}
        <div className="lg:col-span-7 space-y-4">
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
              dragActive 
                ? 'border-black bg-neutral-100' 
                : 'border-neutral-400 hover:border-black bg-white'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.txt,.doc,.docx"
              onChange={handleFileInput}
              className="hidden"
            />
            <div className="w-12 h-12 rounded-xl bg-white border border-black flex items-center justify-center mb-3">
              <UploadCloud className="w-6 h-6 text-black" />
            </div>
            <p className="text-sm font-semibold text-black">
              {selectedFile ? selectedFile.name : "Click to upload or drag and drop"}
            </p>
            <p className="text-xs text-black/70 mt-1">
              Supports Indian Legal PDFs, Scanned Affidavits, Petitions & Judgments
            </p>
            <div className="mt-4 flex items-center gap-2 text-[11px] text-black/70 font-mono">
              <span>PDF • TXT • OCR</span>
              <span>•</span>
              <span>MAX 50MB</span>
            </div>
          </div>

          {/* Paste Raw Document Content */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-black">
              <span>Or paste raw legal document text directly:</span>
              {customText && (
                <span className="font-mono text-[11px] text-black">{customText.length} chars</span>
              )}
            </div>
            <textarea
              rows={4}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Paste FIR text, Bail Order text, or Supreme Court Judgment text here..."
              className="w-full p-3 rounded-lg bg-white border border-neutral-400 text-xs text-black placeholder-black/50 focus:outline-none focus:border-black font-mono-legal"
            />
            <button
              disabled={!selectedFile && !customText.trim()}
              onClick={handleSubmitCustom}
              className="w-full py-2.5 rounded-lg bg-black hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-black/40 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
            >
              <span>Analyze Uploaded Document</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Preset Sample Documents: 6 Indian Document Archetypes */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold text-black uppercase tracking-wider">
              Sample Indian Legal Documents
            </h2>
            <span className="text-[11px] text-black/70">Ready to test</span>
          </div>

          <div className="space-y-2.5">
            {SAMPLE_DOCUMENTS.map((doc) => (
              <button
                key={doc.id}
                onClick={() => onStartAnalysis({ fileName: doc.name, sampleId: doc.id, forceOcr })}
                className="w-full text-left p-3 rounded-lg bg-white hover:bg-neutral-100 border border-neutral-300 hover:border-black transition-all group flex items-start gap-3"
              >
                <div className="p-2 rounded bg-white text-black shrink-0 mt-0.5 border border-black">
                  <FileText className="w-4 h-4 text-black" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-semibold text-black truncate">
                      {doc.name}
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white text-black border border-black shrink-0">
                      {doc.type}
                    </span>
                  </div>
                  <p className="text-[11px] text-black/70 line-clamp-2 mt-1 leading-relaxed">
                    {doc.summary}
                  </p>
                  <div className="mt-2 flex items-center gap-3 text-[10px] text-black/70 font-mono">
                    <span>{doc.pageCount} Pages</span>
                    <span>•</span>
                    <span>{doc.fileSize}</span>
                    <span>•</span>
                    <span>{doc.date}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
