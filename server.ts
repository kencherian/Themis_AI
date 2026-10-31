import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

import { IPC_SECTIONS_DATABASE } from "./src/data/ipcSections";
import { BNS_SECTIONS_DATABASE } from "./src/data/bnsSections";
import { ALL_150_SUPREME_COURT_JUDGMENTS } from "./src/data/supremeCourtDataset";
import { SAMPLE_DOCUMENTS } from "./src/data/sampleDocuments";
import { PdfExtractionEngine } from "./src/services/pdfExtractor";
import { LegalDocumentAnalyzer } from "./src/services/legalAnalyzer";
import { StatutoryValidator } from "./src/services/ipcBnsValidator";
import { MultiDocumentCaseLinker } from "./src/services/caseLinker";
import { LegalDraftingEngine } from "./src/services/draftingEngine";

dotenv.config({
  path: path.resolve(process.cwd(), ".env")
});

console.log(
  "Gemini API key loaded:",
  Boolean(process.env.GEMINI_API_KEY)
);

let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 1025;

  // Middleware for large document payloads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ extended: true, limit: "50mb" }));

  // API Health check
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      version: "1.0.0",
      architecture: "Harvey AI Legal Intelligence (Indian Jurisdiction)",
      datasets: {
        supremeCourtJudgmentsCount: ALL_150_SUPREME_COURT_JUDGMENTS.length,
        ipcSectionsCount: Object.keys(IPC_SECTIONS_DATABASE).length,
        bnsSectionsCount: Object.keys(BNS_SECTIONS_DATABASE).length,
        sampleDocumentsCount: SAMPLE_DOCUMENTS.length
      },
      hasGeminiApiKey: Boolean(process.env.GEMINI_API_KEY)
    });
  });

  // GET 150 Supreme Court landmark judgments dataset
  app.get("/api/datasets/sc-judgments", (req, res) => {
    const { category, search, year, page = "1", limit = "20" } = req.query as Record<string, string>;
    let filtered = [...ALL_150_SUPREME_COURT_JUDGMENTS];

    if (category && category !== "All") {
      filtered = filtered.filter(j => j.category.toLowerCase() === category.toLowerCase());
    }

    if (year) {
      filtered = filtered.filter(j => j.year === parseInt(year, 10));
    }

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(j => 
        j.title.toLowerCase().includes(q) ||
        j.citation.toLowerCase().includes(q) ||
        j.summary.toLowerCase().includes(q) ||
        j.sections.some(s => s.toLowerCase().includes(q)) ||
        j.acts.some(a => a.toLowerCase().includes(q))
      );
    }

    const p = Math.max(1, parseInt(page, 10));
    const l = Math.max(1, parseInt(limit, 10));
    const total = filtered.length;
    const startIndex = (p - 1) * l;
    const items = filtered.slice(startIndex, startIndex + l);

    res.json({
      total,
      page: p,
      limit: l,
      totalPages: Math.ceil(total / l),
      judgments: items
    });
  });

  // GET IPC sections reference dataset
  app.get("/api/datasets/ipc", (_req, res) => {
    res.json({
      act: "Indian Penal Code, 1860",
      totalSections: Object.keys(IPC_SECTIONS_DATABASE).length,
      sections: IPC_SECTIONS_DATABASE
    });
  });

  // GET BNS sections reference dataset
  app.get("/api/datasets/bns", (_req, res) => {
    res.json({
      act: "Bharatiya Nyaya Sanhita, 2023",
      totalSections: Object.keys(BNS_SECTIONS_DATABASE).length,
      sections: BNS_SECTIONS_DATABASE
    });
  });

  // GET Sample Documents
  app.get("/api/datasets/sample-docs", (_req, res) => {
    res.json(SAMPLE_DOCUMENTS.map(d => ({
      id: d.id,
      name: d.name,
      type: d.type,
      caseGroup: d.caseGroup,
      fileSize: d.fileSize,
      pageCount: d.pageCount,
      date: d.date,
      summary: d.summary
    })));
  });

  // POST Run Analysis Pipeline on document (Upload -> Validation -> Extraction -> OCR -> Classification -> Analyzer -> IPC/BNS -> Grounding)
  app.post("/api/analyze", async (req, res) => {
    try {
      const { fileName, content, sampleId, forceOcr } = req.body;
      let textToProcess = "";
      let docName = fileName || "Document.pdf";
      let fileSize = "180 KB";

      if (sampleId) {
        const sample = SAMPLE_DOCUMENTS.find(s => s.id === sampleId);
        if (sample) {
          textToProcess = sample.rawText;
          docName = sample.name;
          fileSize = sample.fileSize;
        }
      } else if (content) {
        textToProcess = content;
      }

      if (!textToProcess) {
        return res.status(400).json({ error: "Document text or sampleId is required for analysis." });
      }

      // Step 1: Text extraction & OCR fallback
      const extracted = await PdfExtractionEngine.extractText(docName, textToProcess, Boolean(forceOcr));

      // Step 2-8: Classification, Legal Analysis, IPC/BNS Validation, Source Grounding, Red Flags
      const dossier = await LegalDocumentAnalyzer.analyzeDocument(docName, extracted, fileSize);

      // Optional: AI Synthesis with Gemini if key is provided
      const ai = getAiClient();
      if (ai) {
        try {
          const prompt = `You are a Senior Advocate of the Supreme Court of India. Review this extracted Indian legal dossier summary and provide a 2-sentence refined ratio decidendi:
Document Title: ${dossier.caseTitle}
Type: ${dossier.documentType}
Summary: ${dossier.executiveSummary}
Sections: ${dossier.validatedSections.map(s => s.normalizedSection).join(', ')}`;

          const aiResp = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: prompt
          });
          if (aiResp.text) {
            dossier.ratioDecidendi = aiResp.text.trim();
          }
        } catch {
          // Fallback seamlessly to deterministic ratio decidendi
        }
      }

      res.json(dossier);
    } catch (err: any) {
      console.error("Error in /api/analyze:", err);
      res.status(500).json({ error: err.message || "Failed to analyze legal document." });
    }
  });

  // POST Multi-document case linker
  app.post("/api/link-cases", (req, res) => {
    try {
      const { dossiers } = req.body;
      if (!dossiers || !Array.isArray(dossiers) || dossiers.length === 0) {
        return res.status(400).json({ error: "Array of dossiers required for multi-document linking." });
      }

      const linkedCase = MultiDocumentCaseLinker.linkDossiersToCase(dossiers);
      res.json(linkedCase);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to link cases." });
    }
  });

  // POST Statutory Section Validation
  app.post("/api/validate-sections", (req, res) => {
    const { sections } = req.body;
    if (!sections || !Array.isArray(sections)) {
      return res.status(400).json({ error: "Sections array required." });
    }
    const results = sections.map((s: string) => StatutoryValidator.validateSection(s));
    res.json(results);
  });

  // POST Drafting workspace
  
  // POST: Generate a prompt-based legal draft
  app.post("/api/draft", async (req, res) => {
    const { type, context } = req.body;
    const activePrompt = String(
      req.body.customInstructions ?? req.body.prompt ?? ""
    ).trim();

    if (!type) {
      return res.status(400).json({ error: "Draft type is required." });
    }

    if (!activePrompt && !context?.dossier && !context?.caseObj) {
      return res.status(400).json({
        error: "Enter your draft instructions or attach document context."
      });
    }

    const ai = getAiClient();

    if (!ai) {
      return res.status(503).json({
        error: "Gemini API is not configured. Check GEMINI_API_KEY in your server environment."
      });
    }

    try {
      const dossier = context?.dossier;
      const caseObj = context?.caseObj;

      // Keep only relevant case details for the AI.
      const documentContext = dossier
        ? {
            caseNumber: dossier.caseNumber,
            court: dossier.courtOrAuthority,
            parties: (dossier.parties ?? []).map((p: any) => ({
              name: p.name,
              role: p.role
            })),
            sections: (dossier.validatedSections ?? []).map(
              (s: any) => s.normalizedSection
            ),
            summary: dossier.executiveSummary,
            legalIssues: dossier.legalIssues ?? []
          }
        : caseObj
        ? {
            caseTitle: caseObj.caseTitle,
            caseNumber: caseObj.caseNumber,
            parties: caseObj.masterParties ?? [],
            sections: (caseObj.cumulativeSections ?? []).map(
              (s: any) => s.normalizedSection
            ),
            inconsistencies: caseObj.inconsistencies ?? []
          }
        : null;

      const blankTemplate = LegalDraftingEngine.getBlankTemplate(type);

      const aiResp = await ai.models.generateContent({
        // Use a text-generation model enabled for your API key.
        model: "gemini-3.6-flash",
        contents: `
You are an Indian legal drafting assistant.

DRAFT TYPE:
${type}

USER'S EXACT INSTRUCTIONS:
${activePrompt || "Prepare the draft using the supplied document context."}

DOCUMENT OR CASE CONTEXT:
${JSON.stringify(documentContext, null, 2)}

REFERENCE FORMAT:
${blankTemplate}

INSTRUCTIONS:
1. Generate a complete draft specifically for the selected draft type.
2. Treat the user's instructions as the primary requirements.
3. Incorporate the supplied facts, names, dates, grounds and requested relief.
4. Use the reference format for structure, not as fixed text to copy.
5. Do not simply return the reference template.
6. Never invent names, dates, evidence, case citations or facts.
7. Use clearly marked placeholders for missing information.
8. Flag legally uncertain provisions rather than presenting them as verified.
9. Return only the draft text, without an introductory explanation.
10. Preserve relevant context without adding facts unsupported by the input.
        `,
        config: {
          maxOutputTokens: 8192
        }
      });

      const generatedContent = aiResp.text?.trim();

      if (!generatedContent) {
        throw new Error("The AI returned an empty draft.");
      }

      // Preserve the application's existing response structure.
      const result = LegalDraftingEngine.generateDraft(type, {
        prompt: activePrompt,
        context,
        isTemplateOnly: false
      });

      result.content = generatedContent;
      result.title = `${type} - AI Generated Draft`;

      return res.json(result);
    }  catch (error: any) {
  console.error("Legal draft generation failed:", error);

  const message = String(error?.message ?? "");

  if (
    message.includes("503") ||
    message.includes("UNAVAILABLE") ||
    message.toLowerCase().includes("high demand")
  ) {
    return res.status(503).json({
      error:
        "The AI service is temporarily busy. Please try generating the draft again shortly."
    });
  }

  return res.status(502).json({
    error: "Draft generation failed. Check the server logs."
  });
}
  });


  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Harvey AI - Indian Legal Workspace] Server running on http://localhost:${PORT}`);
  });
}

startServer();
