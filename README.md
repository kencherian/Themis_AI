# Themis AI — Legal Research, Document Analysis & Advocacy Platform

**Themis AI** is a modular, full-stack legal intelligence platform engineered to assist legal practitioners, researchers, and junior advocates. Built with React, TypeScript, Vite, and Node.js/Express, the repository is structured into three integrated modules: a unified gateway portal, an AI-powered courtroom argument simulator, and an Indian statutory & precedent document analyzer.

---

## Architecture & Repository Structure

The repository comprises three standalone yet complementary web applications:

```text
themis_ai/
├── Themis_AI/                    # Core Gateway & Authentication Portal
│   ├── assets/                   # Static visual assets
│   ├── src/
│   │   ├── App.tsx               # Main portal interface & module routing
│   │   ├── Login.tsx             # User authentication & session entry
│   │   └── main.tsx              # Application bootstrap
│   ├── Test-cases.txt            # Functional & QA validation test cases
│   └── package.json
│
├── Themis_AI-Chatbot/            # Junior Lawyer Argument Practice & Simulation Engine
│   ├── server.ts                 # Backend API server & LLM orchestration
│   ├── src/
│   │   ├── components/           # ScoreCard, TranscriptModal, Timeline, SequenceWorkflow, Carousel
│   │   ├── data/presets.ts       # Curated courtroom scenarios & argument presets
│   │   └── App.tsx               # Interactive moot-court & cross-examination UI
│   └── package.json
│
└── Themis_AI-Document-Analyzer/  # Indian Legal Document Analyzer & Drafting Suite
    ├── server.ts                 # Backend processing & inference server
    ├── src/
    │   ├── components/           # CaseWorkspaceView, DossierView, DraftingWorkspaceView, LibraryView
    │   ├── data/                 # Structured datasets (BNS, IPC, Supreme Court precedents)
    │   ├── services/             # legalAnalyzer, ipcBnsValidator, draftingEngine, caseLinker, pdfExtractor
    │   └── App.tsx               # Case management & document intelligence workspace
    └── package.json
Core Modules & Features1. Core Gateway Portal (Themis_AI)Centralized Access: Provides a unified entry point and authentication flow (Login.tsx) connecting users to the document intelligence and advocacy simulation workspaces.Quality Assurance: Includes documented test scenarios (Test-cases.txt) for validating end-to-end user journeys.2. Courtroom Argument Simulator (Themis_AI-Chatbot)Interactive Advocacy Training: Enables law students and junior lawyers to rehearse oral arguments, handle judicial questioning, and refine legal reasoning against an AI opposing counsel/bench.Structured Feedback & Scoring: Evaluates argumentation performance via dynamic ScoreCard metrics, chronological Timeline tracking, SequenceWorkflow breakdowns, and exportable TranscriptModal logs.Scenario Presets: Ships with pre-configured legal dispute scenarios (presets.ts) and guided follow-up prompts (FollowUpChips).3. Legal Document Analyzer & Drafting Suite (Themis_AI-Document-Analyzer)Indian Statutory Mapping & Validation: Built-in datasets and validation engines (ipcBnsValidator.ts) for cross-referencing Indian Penal Code (IPC) provisions with the Bharatiya Nyaya Sanhita (BNS) alongside Supreme Court of India precedent datasets (supremeCourtDataset.ts).Automated Legal Intelligence:pdfExtractor.ts & classifier.ts: Extracts raw text from uploaded PDFs and classifies document types.legalAnalyzer.ts & caseLinker.ts: Identifies key legal issues, extracts ratios, and links relevant case precedents.draftingEngine.ts: Assists in generating structured legal drafts within the DraftingWorkspaceView.Workspace Views: Features dedicated interfaces for case dossiers (DossierView), source inspection (SourceViewerModal), document libraries (LibraryView), and active case workspaces (CaseWorkspaceView).Tech StackLayerTechnologiesFrontendReact, TypeScript, Vite, Tailwind CSS / CSS3BackendNode.js, TypeScript (server.ts)Legal DatasetsIPC Sections, BNS Sections, Supreme Court PrecedentsPackage Managersnpm (package-lock.json), Bun (bun.lock)   Getting StartedPrerequisitesNode.js (v18+ recommended) or BunAPI credentials required by the AI/LLM backend (see .env.example in each module)[cite: 1, 2, 3]Installation & SetupClone the repository:Bashgit clone [https://github.com/kencherian/Themis_AI.git](https://github.com/kencherian/Themis_AI.git)
cd Themis_AI
Configure Environment Variables:
Copy the .env.example file to .env inside each module directory you intend to run and populate the required keys[cite: 1, 2, 3]:Bashcp Themis_AI/.env.example Themis_AI/.env
cp Themis_AI-Chatbot/.env.example Themis_AI-Chatbot/.env
cp Themis_AI-Document-Analyzer/.env.example Themis_AI-Document-Analyzer/.env
Install Dependencies & Run Modules:Core Portal (Themis_AI):Bashcd Themis_AI
npm install
npm run dev
Argument Simulator (Themis_AI-Chatbot):Bashcd Themis_AI-Chatbot
npm install
npm run dev
Document Analyzer (Themis_AI-Document-Analyzer):Bashcd Themis_AI-Document-Analyzer
npm install
npm run dev

Disclaimer
Themis AI is designed as a legal research, document analysis, and educational training aid. Outputs generated by the platform do not constitute formal legal advice and should be independently verified by a qualified legal professional.
