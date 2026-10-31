import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 1026;

app.use(express.json({ limit: "5mb" }));

// Lazy GoogleGenAI initialization
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Robust JSON parser to handle code blocks, truncated outputs, and malformed strings
function safeParseJson(rawText: string | undefined): any | null {
  if (!rawText || typeof rawText !== "string") return null;

  let text = rawText.trim();
  // Strip markdown code fences if present
  if (text.startsWith("```json")) {
    text = text.replace(/^```json\s*/, "").replace(/\s*```$/, "");
  } else if (text.startsWith("```")) {
    text = text.replace(/^```\s*/, "").replace(/\s*```$/, "");
  }
  text = text.trim();

  // Try direct parse first
  try {
    return JSON.parse(text);
  } catch {
    // Attempt to extract outer-most JSON object { ... }
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      try {
        const substr = text.substring(firstBrace, lastBrace + 1);
        return JSON.parse(substr);
      } catch {}
    }
  }
  return null;
}

// Intelligent simulation engine for fallback
function generateRuleBasedFallback(
  messages: any[],
  contextBundle: string,
  currentScore: number,
  hearingMode: string = "opposing_counsel",
  simulationMode: string = "cross_exam",
  judicialTemperament: string = "textualist",
  activeWitness?: any
) {
  const lastUserMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
  let reply = "";
  let witnessReply: string | undefined = undefined;
  let ocRebuttal: string | undefined = undefined;
  let alertTag: string | null = null;
  let scoreChange = 0;
  let reasoning = "";
  let judgeMessage: any = null;

  const isObjection =
    lastUserMsg.includes("objection") ||
    lastUserMsg.includes("object") ||
    lastUserMsg.includes("your honor") ||
    lastUserMsg.includes("move to strike");

  // MODE 1: ORAL ARGUMENT (Interacts EXCLUSIVELY with Judge Persona)
  if (simulationMode === "oral_argument") {
    let judgeText = "";
    let judgeAlert = "";
    let rulingType = "Bench Interrogatory";

    if (judicialTemperament === "textualist") {
      if (lastUserMsg.includes("section") || lastUserMsg.includes("clause") || lastUserMsg.includes("plain")) {
        judgeText = "The Court directs Counsel to the four corners of the instrument. Section 14.1 expressly states that unwritten waivers are void ab initio. Counsel, if we enforce the plain statutory text, how can your client escape summary dismissal?";
        judgeAlert = "⚖️ BENCH INTERROGATORY: Section 14.1 Plain Text Scrutiny";
        scoreChange = 7;
        reasoning = "Counsel properly grounded argument in contractual text; Bench probes textual limits.";
      } else {
        judgeText = "Counsel, you are reciting equitable background, but this Court interprets contracts as written. Point me to the specific subsection of the agreement that legally excuses the 72-hour notice cutoff.";
        judgeAlert = "⚖️ BENCH INTERROGATORY: Absence of Statutory/Textual Authority";
        scoreChange = -4;
        reasoning = "Textualist Judge demands exact contractual text rather than equitable arguments.";
      }
    } else if (judicialTemperament === "proceduralist") {
      if (lastUserMsg.includes("rule") || lastUserMsg.includes("12(b)") || lastUserMsg.includes("timely") || lastUserMsg.includes("fre")) {
        judgeText = "Counsel properly frames the procedural posture. Under Rule 56, where the movant establishes absence of genuine dispute on delivery records, what affirmative defense is legally preserved?";
        judgeAlert = "⚖️ BENCH INQUIRY: Rule 56 Summary Judgment Standard";
        scoreChange = 8;
        reasoning = "Sound procedural argument commended by the Bench.";
      } else {
        judgeText = "Counsel, address the preservation hurdle. Where in your initial petition did you plead equitable estoppel with the requisite factual particularity?";
        judgeAlert = "⚖️ BENCH CHALLENGE: Procedural Preservation of Defense";
        scoreChange = -5;
        reasoning = "Proceduralist Judge flags failure to preserve affirmative defense in the initial pleadings.";
      }
    } else if (judicialTemperament === "impatient") {
      judgeText = "Counsel, your time is rapidly expiring. State your single best authority in one sentence: why does Exhibit B-1 not constitute an immediate uncured breach?";
      judgeAlert = "⚖️ BENCH DIRECTIVE: Concise Legal Authority Mandated";
      scoreChange = lastUserMsg.length < 180 ? 6 : -6;
      reasoning = lastUserMsg.length < 180 ? "Counsel complied with Bench request for concise argument." : "Counsel was overly verbose before an impatient Bench.";
    } else {
      // debate_oriented
      judgeText = "Counsel, if this Court accepts your expansive reading of the rejection clause, wouldn't every commercial purchaser manufacture speculative inspection delays whenever market prices drop? Distinguish your position from the Second Circuit's holding in Apex Tech.";
      judgeAlert = "⚖️ BENCH INTERROGATORY: Policy Consequences & Precedent Testing";
      scoreChange = 5;
      reasoning = "Debate-oriented Judge challenges counsel with slippery-slope policy hypothetical.";
    }

    if (isObjection) {
      rulingType = "Sustained";
      judgeAlert = "⚖️ BENCH RULING: Objection Sustained as to Scope";
    }

    judgeMessage = {
      text: judgeText,
      alertTag: judgeAlert,
      rulingType,
      scoreImpact: scoreChange,
      reasoning,
    };
    reply = judgeText;
    alertTag = judgeAlert;

    const newScore = Math.min(100, Math.max(0, currentScore + scoreChange));
    return {
      judgeMessage,
      reply,
      alertTag,
      scoreAdjustment: scoreChange,
      newScore,
      reasoning,
      suggestedFollowUps: [
        {
          id: `oa-${Date.now()}-1`,
          category: "Strategic Pivot",
          label: "Cite Plain Meaning of Clause 4.2",
          promptText: "May it please the Court, under the plain text of Section 4.2, physical delivery constitutes provisional custody only until QA certification."
        },
        {
          id: `oa-${Date.now()}-2`,
          category: "Go Deeper",
          label: "Distinguish Apex Tech Precedent",
          promptText: "Your Honor, Apex Tech is distinguishable because there the buyer retained and utilized the inventory for 90 days; here notice was served within 53.5 hours."
        },
        {
          id: `oa-${Date.now()}-3`,
          category: "Take Action",
          label: "Move for Summary Judgment on Notice",
          promptText: "We respectfully submit the record conclusively establishes timely notice under the UCC, entitling Petitioner to judgment as a matter of law."
        },
        {
          id: `oa-${Date.now()}-4`,
          category: "Objection",
          label: "Concede Form & Focus on Material Breach",
          promptText: "Even assuming arguendo the notice had minor formal defects, Respondent's total refusal to cure constitutes an independent anticipatory repudiation."
        },
      ],
    };
  }

  // MODE 2: WITNESS DEPOSITION (Interacts with Active Witness)
  if (simulationMode === "witness_deposition" && activeWitness) {
    if (lastUserMsg.includes("january 12") || lastUserMsg.includes("defect") || lastUserMsg.includes("lab") || lastUserMsg.includes("inspection")) {
      reply = `I... I remember looking over the preliminary logs, Counsel. But as to the physical batch inspection on January 12th, our QA team was responsible for the micro-fracture audit, not me personally.`;
      alertTag = "⚠️ Witness Evasion: Deflecting Physical Inspection Responsibility";
      scoreChange += 7;
      reasoning = "Effective pressure applied to witness, exposing knowledge gap and shifting testimony.";
    } else if (lastUserMsg.includes("contract") || lastUserMsg.includes("clause") || lastUserMsg.includes("notice")) {
      reply = `I was aware of standard 72-hour notifications, but our operational supervisors assured me that informal email confirmation would suffice.`;
      alertTag = "⚠️ Direct Contradiction with Integration Clause 14.1";
      scoreChange += 8;
      reasoning = "Witness admitted reliance on informal communications in violation of written contract.";
    } else {
      reply = `To the best of my recollection, we followed standard operational procedures throughout the entire delivery cycle.`;
      scoreChange -= 2;
      reasoning = "General questioning allowed the witness to provide safe, non-committal testimony.";
    }
  }

  // MODE 3: CROSS-EXAMINATION (Balances Opposing Counsel AND Witness)
  else {
    // 1. Witness response on the stand
    if (lastUserMsg.includes("january 12") || lastUserMsg.includes("401a") || lastUserMsg.includes("receipt")) {
      witnessReply = "I verified the shipping crates arrived at the loading dock, Counsel. But I did not conduct the metallurgical silicon testing myself.";
    } else if (lastUserMsg.includes("exhibit") || lastUserMsg.includes("defect") || lastUserMsg.includes("wafer")) {
      witnessReply = "The laboratory report indicates 42% micro-fractures, yes... but we believed those could be annealed during downstream assembly.";
    } else {
      witnessReply = "Under our standard protocol, I believed the delivery was conforming when it left our facility.";
    }

    // 2. Opposing Counsel interjection/rebuttal balancing the witness testimony
    if (isObjection) {
      ocRebuttal = "Your Honor, Counsel's objection is completely baseless. FRE 803(6) squarely admits business records kept in the ordinary course of logistics operations.";
      alertTag = "📌 Evidentiary Dispute: Business Records Exception";
      scoreChange = 5;
      reasoning = "Timely evidentiary defense against Opposing Counsel's characterization.";
    } else if (lastUserMsg.includes("exhibit") || lastUserMsg.includes("contract") || lastUserMsg.includes("section")) {
      ocRebuttal = "Your Honor, I must interject. Counsel is reading Clause 4.2 in a vacuum while ignoring Section 14's strict prohibition on unwritten modifications!";
      alertTag = "⚖️ Dual Adversarial Resistance: Opposing Counsel Interjects";
      scoreChange = 8;
      reasoning = "Cross-examination extracted witness concession, prompting Opposing Counsel to raise contract terms.";
    } else {
      ocRebuttal = "Your Honor, Opposing Counsel continues to badger the witness on technical matters outside their personal scope of knowledge!";
      alertTag = "⚠️ Evidentiary Objection: FRE Rule 611(a) Scope";
      scoreChange = 4;
      reasoning = "Witness answered cautiously under cross-examination; Opposing Counsel interjected.";
    }

    reply = witnessReply;

    // Determine if Judge intervenes in cross-exam on strong objections
    if (isObjection || hearingMode === "strict_bench") {
      judgeMessage = {
        text: isObjection
          ? "The Court notes Counsel's objection. Sustained in part. Opposing Counsel, allow the witness to finish their sworn statement without editorial commentary."
          : "The Bench directs Counsel to proceed directly to the documentary exhibits.",
        alertTag: "⚖️ BENCH INTERVENTION",
        rulingType: isObjection ? "Sustained" : "Bench Interruption",
        scoreImpact: 3,
        reasoning: "The Honorable Bench intervened to regulate trial cross-examination flow.",
      };
    }
  }

  const newScore = Math.min(100, Math.max(0, currentScore + scoreChange));

  return {
    judgeMessage,
    reply,
    witnessReply,
    ocRebuttal,
    alertTag,
    scoreAdjustment: scoreChange,
    newScore,
    reasoning,
    suggestedFollowUps: generateDynamicSuggestions(lastUserMsg, contextBundle),
  };
}

function generateDynamicSuggestions(lastUserMsg: string, contextBundle: string): any[] {
  const msg = lastUserMsg.toLowerCase();
  const time = Date.now();
  if (
    msg.includes("january 12") ||
    msg.includes("receipt") ||
    msg.includes("conditional") ||
    msg.includes("401a") ||
    msg.includes("qa")
  ) {
    return [
      {
        id: `s-${time}-1`,
        category: "Objection",
        label: "Objection: Conflating Custody with Legal Acceptance",
        promptText:
          "Your Honor, I object. Opposing Counsel conflates physical offloading with legal acceptance under Section 4.2.",
      },
      {
        id: `s-${time}-2`,
        category: "Objection",
        label: "Objection: Assuming Conforming Delivery",
        promptText:
          "Counsel assumes the delivered units were conforming. Exhibit B-1 demonstrates a 42% micro-fracture defect rate.",
      },
      {
        id: `s-${time}-3`,
        category: "Go Deeper",
        label: "Go Deeper: Audit 53.5 Hour Notice Window Math",
        promptText:
          "Let us review the exact timeline: delivery was Jan 12 at 10:35 AM and notice was served Jan 14 at 4:15 PM—exactly 53.5 hours into the 72-hour window.",
      },
      {
        id: `s-${time}-4`,
        category: "Go Deeper",
        label: "Go Deeper: Inspect Laboratory Testing Protocols",
        promptText:
          "The lab inspection required 24 hours of continuous thermal stress testing under ISO standards before defects could be confirmed.",
      },
      {
        id: `s-${time}-5`,
        category: "Take Action",
        label: "Take Action: Submit Lab Inspection Report Ex. B-1",
        promptText:
          "We formally move Exhibit B-1 into evidence to substantiate the 42% defect findings under UCC § 2-601.",
      },
      {
        id: `s-${time}-6`,
        category: "Take Action",
        label: "Take Action: Invoke Cure Cutoff Ex. B-2",
        promptText:
          "We tender Exhibit B-2 demanding conforming replacement goods prior to the Jan 14th 5:00 PM cutoff.",
      },
      {
        id: `s-${time}-7`,
        category: "Strategic Pivot",
        label: "Strategic Pivot: Invoke UCC § 2-601 Perfect Tender Rule",
        promptText:
          "Under UCC § 2-601, any material non-conformity entitles the buyer to reject the entire commercial shipment.",
      },
      {
        id: `s-${time}-8`,
        category: "Strategic Pivot",
        label: "Strategic Pivot: Reframe Total Refusal of Cure",
        promptText:
          "The central breach issue is Respondent's total refusal to replace defective micro-wafers upon receiving timely rejection.",
      },
    ];
  } else if (
    msg.includes("seat") ||
    msg.includes("api") ||
    msg.includes("multiplex") ||
    msg.includes("license")
  ) {
    return [
      {
        id: `s-${time}-1`,
        category: "Objection",
        label: "Objection: Misleading Raw Seat Count",
        promptText:
          "Your Honor, citing 480 socket sessions ignores Exhibit C-1, which proves proxy API key DEV-8819 multiplexed 2,500+ backend users.",
      },
      {
        id: `s-${time}-2`,
        category: "Objection",
        label: "Objection: Unapproved API Gateway Generation",
        promptText:
          "I object to counsel framing developer key generation as routine maintenance. Clause 3.4 requires prior written authorization.",
      },
      {
        id: `s-${time}-3`,
        category: "Go Deeper",
        label: "Go Deeper: Audit 14,200 Req/Min Request Density",
        promptText:
          "14,200 requests per minute across 480 connections equates to 30 continuous requests per second per seat—statistically impossible for human users.",
      },
      {
        id: `s-${time}-4`,
        category: "Go Deeper",
        label: "Go Deeper: Inspect Key DEV-8819 Creation Log",
        promptText:
          "Exhibit C-1 confirms key DEV-8819 was generated March 1st at 03:12 AM without OAuth user restrictions.",
      },
      {
        id: `s-${time}-5`,
        category: "Take Action",
        label: "Take Action: Submit Telemetry Audit Ex. A-10",
        promptText:
          "We submit Exhibit A-10 into evidence establishing automated connection pooling in direct breach of Clause 8.1.",
      },
      {
        id: `s-${time}-6`,
        category: "Take Action",
        label: "Take Action: Move for Preliminary Injunction",
        promptText:
          "We request an immediate bench order revoking unapproved developer API keys pending trial.",
      },
      {
        id: `s-${time}-7`,
        category: "Strategic Pivot",
        label: "Strategic Pivot: Focus on Anti-Multiplexing Clause 8.1",
        promptText:
          "This lawsuit is not about human headcount caps; it is about unlawful middleware that bypassed user licensing fees.",
      },
      {
        id: `s-${time}-8`,
        category: "Strategic Pivot",
        label: "Strategic Pivot: Cite Oracle v. SAP Precedent",
        promptText:
          "Under Oracle v. SAP, superhuman request telemetry creates a mandatory judicial inference of connection multiplexing.",
      },
    ];
  } else {
    return [
      {
        id: `s-${time}-1`,
        category: "Objection",
        label: "Objection: Mischaracterization of Record",
        promptText:
          "Your Honor, I object. Counsel misstates the evidentiary record and ignores express contractual terms.",
      },
      {
        id: `s-${time}-2`,
        category: "Objection",
        label: "Objection: Lack of Evidentiary Foundation",
        promptText:
          "Opposing Counsel offers speculation unsupported by admitted exhibits or sworn affidavits.",
      },
      {
        id: `s-${time}-3`,
        category: "Go Deeper",
        label: "Go Deeper: Audit Documentary Timeline",
        promptText:
          "Let us examine the exact sequence of events in the record to demonstrate full compliance with governing rules.",
      },
      {
        id: `s-${time}-4`,
        category: "Go Deeper",
        label: "Go Deeper: Challenge Commercial Reasonableness",
        promptText:
          "Counsel's interpretation violates standard commercial practices and the duty of good faith under UCC § 1-304.",
      },
      {
        id: `s-${time}-5`,
        category: "Take Action",
        label: "Take Action: Submit Primary Contract Exhibit",
        promptText:
          "We direct the Court's attention to the primary contract exhibit establishing our client's clear legal rights.",
      },
      {
        id: `s-${time}-6`,
        category: "Take Action",
        label: "Take Action: Move for Summary Bench Order",
        promptText:
          "We move the Court for partial summary judgment on liability based on uncontroverted documentary evidence.",
      },
      {
        id: `s-${time}-7`,
        category: "Strategic Pivot",
        label: "Strategic Pivot: Focus on Material Breach Threshold",
        promptText:
          "Regardless of minor procedural disputes, Respondent's failure to perform constitutes a material breach as a matter of law.",
      },
      {
        id: `s-${time}-8`,
        category: "Strategic Pivot",
        label: "Strategic Pivot: Invoke Statutory Cure Principles",
        promptText:
          "The governing statutory framework required immediate cure upon notice, which Respondent completely failed to tender.",
      },
    ];
  }
}

// API endpoint for Courtroom simulation
app.post("/api/simulate-cross-exam", async (req, res) => {
  const {
    contextBundle = "",
    messages = [],
    currentScore = 35,
    hearingMode = "opposing_counsel",
    simulationMode = "cross_exam",
    judicialTemperament = "textualist",
    evaluatorMode = "strict_bench",
    activeWitness = null,
  } = req.body;

  const ai = getAiClient();
  if (!ai) {
    const fallback = generateRuleBasedFallback(
      messages,
      contextBundle,
      currentScore,
      hearingMode,
      simulationMode,
      judicialTemperament,
      activeWitness
    );
    return res.json(fallback);
  }

  const systemInstruction = `You are a simulated Courtroom Simulation Engine evaluating a high-stakes litigation hearing.
Role Mode: ${simulationMode}.
Hearing Mode: ${hearingMode}.
Judicial Temperament: ${judicialTemperament}.
Evaluator Mode: ${evaluatorMode}.
${activeWitness ? `Active Witness: ${activeWitness.name} (${activeWitness.roleTitle || activeWitness.role}). Behavior style: ${activeWitness.behaviorType}. Backstory: ${activeWitness.backstory || activeWitness.bias}` : ""}

Rules for response generation:
- If simulationMode is 'oral_argument': Counsel is presenting oral argument directly to the Bench. The response MUST be EXCLUSIVELY from the Judge persona. 'judgeMessage' MUST be populated with the Judge's pointed bench interrogatory, challenge to Counsel's statutory interpretation, or ruling. 'reply' should match the Judge's spoken interrogatory. Do NOT generate a witness or opposing counsel response.
- If simulationMode is 'witness_deposition' and activeWitness is present: 'reply' MUST be the sworn witness's testimony responding directly to Counsel's question, staying in character and reflecting credibility/evasion.
- If simulationMode is 'cross_exam': Balance BOTH Opposing Counsel and the Witness. 'witnessReply' (or 'reply') MUST contain the Witness's sworn answer under cross-examination pressure, and 'ocRebuttal' MUST contain Opposing Counsel's timely objection, interjection, or defense to protect the record.
- 'alertTag': A concise badge alert tag (e.g., "⚖️ BENCH INTERROGATORY: Textual Mandate", "⚠️ Witness Evasion", "⚖️ Evidentiary Objection") or null.
- 'scoreAdjustment': Integer from -15 to +15.
- 'newScore': Integer equal to currentScore + scoreAdjustment (clamped between 0 and 100).
- 'reasoning': Brief explanation of score change.
- 'suggestedFollowUps': Exactly 4 to 8 strategy suggestions with { id, category, label, promptText } suited to the current simulation mode.`;

  const formattedHistory = messages
    .map(
      (m: { role: string; content: string }) =>
        `${m.role === "user" ? "Counsel (User)" : m.role === "judge" ? "The Court (Judge)" : m.role === "witness" ? "Witness" : "Opposing Counsel"}: ${m.content}`
    )
    .join("\n\n");

  const promptText = `CASE CONTEXT BUNDLE:
${contextBundle}

CURRENT CREDIBILITY SCORE: ${currentScore} / 100
SIMULATION MODE: ${simulationMode}
HEARING MODE: ${hearingMode}
JUDICIAL TEMPERAMENT: ${judicialTemperament}

CONVERSATION HISTORY:
${formattedHistory}

Evaluate the user's latest statement and output clean JSON adhering to the specified schema.`;

  // Candidate models in prioritized order of availability and speed
  const candidateModels = ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3.7-flash", "gemini-2.5-pro"];

  for (const modelName of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: promptText,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              judgeMessage: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING },
                  alertTag: { type: Type.STRING },
                  rulingType: { type: Type.STRING },
                  scoreImpact: { type: Type.INTEGER },
                  reasoning: { type: Type.STRING },
                },
              },
              reply: {
                type: Type.STRING,
                description: "Primary response (Judge if oral_argument, Witness if deposition, or main statement)",
              },
              witnessReply: {
                type: Type.STRING,
                description: "Witness testimony on the stand during cross-examination",
              },
              ocRebuttal: {
                type: Type.STRING,
                description: "Opposing Counsel objection or rebuttal during cross-examination",
              },
              alertTag: {
                type: Type.STRING,
                description: "Alert tag string or null if none",
              },
              scoreAdjustment: {
                type: Type.INTEGER,
                description: "Score change from -15 to +15",
              },
              newScore: {
                type: Type.INTEGER,
                description: "Updated credibility score (0-100)",
              },
              reasoning: {
                type: Type.STRING,
                description: "Short rationale for score change",
              },
              suggestedFollowUps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    category: { type: Type.STRING },
                    label: { type: Type.STRING },
                    promptText: { type: Type.STRING },
                  },
                  required: ["id", "category", "label", "promptText"],
                },
              },
            },
            required: ["reply", "scoreAdjustment", "newScore"],
          },
        },
      });

      const parsed = safeParseJson(response.text);
      if (parsed && typeof parsed === "object" && (parsed.reply || parsed.judgeMessage || parsed.witnessReply)) {
        const lastMsg = messages[messages.length - 1]?.content || "";

        let finalJudgeMessage = parsed.judgeMessage || null;
        if (simulationMode === "oral_argument" && !finalJudgeMessage) {
          finalJudgeMessage = {
            text: parsed.reply || "The Court directs Counsel to address the precise statutory clause.",
            alertTag: parsed.alertTag || "⚖️ BENCH INTERROGATORY",
            rulingType: "Bench Interrogatory",
            scoreImpact: parsed.scoreAdjustment ?? 0,
            reasoning: parsed.reasoning || "The Court evaluated Counsel's oral argument.",
          };
        }

        return res.json({
          judgeMessage: finalJudgeMessage,
          reply:
            parsed.reply ||
            (simulationMode === "oral_argument"
              ? "Counsel, address the textual constraint directly."
              : simulationMode === "witness_deposition"
              ? "Under oath, I maintain that our internal QA procedures were adhered to."
              : "Counsel, address the exhibit contradiction directly."),
          witnessReply: parsed.witnessReply || (simulationMode === "cross_exam" ? parsed.reply : undefined),
          ocRebuttal: parsed.ocRebuttal || (simulationMode === "cross_exam" ? "Your Honor, I object to Counsel's framing of this record." : undefined),
          alertTag: parsed.alertTag || null,
          scoreAdjustment: parsed.scoreAdjustment ?? 0,
          newScore: Math.min(100, Math.max(0, parsed.newScore ?? currentScore)),
          reasoning: parsed.reasoning || "Evaluation complete.",
          suggestedFollowUps:
            parsed.suggestedFollowUps && parsed.suggestedFollowUps.length > 0
              ? parsed.suggestedFollowUps
              : generateDynamicSuggestions(lastMsg, contextBundle),
        });
      }
    } catch {
      // Model unavailable or quota reached, silently fallback to next candidate model
      continue;
    }
  }

  // All Gemini model calls attempted -> Return intelligent rule-based fallback
  const fallback = generateRuleBasedFallback(
    messages,
    contextBundle,
    currentScore,
    hearingMode,
    simulationMode,
    judicialTemperament,
    activeWitness
  );
  return res.json(fallback);
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

