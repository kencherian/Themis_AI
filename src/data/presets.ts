import { CasePreset } from '../types';

export const CASE_PRESETS: CasePreset[] = [
  {
    id: 'supply-agreement-breach',
    title: 'Adversarial Supply Agreement Hearing',
    module: 'MODULE 3 • AI Chatbot',
    contextBundle: `Petitioner alleges that Respondent breached the supply agreement on Jan 14th by failing to deliver critical semiconductor component inventory on time.

Key Evidence:
1. WhatsApp chat transcript on Jan 12th shows Petitioner confirming 'Received and confirmed shipment 401A' at 10:35 AM.
2. Master Supply Agreement Section 4.2 states all deliveries are subject to 72-hour technical QA conditional acceptance.
3. Quality Inspection Log on Jan 13th flagged a 42% defect rate in silicon wafer soldering.
4. Formal Notice of Rejection & Cure Demand delivered via Express Courier on Jan 14th at 4:15 PM.`,
    initialQuestion: "Counsel, I have reviewed your petition. You claim my client breached the agreement on January 14th. However, your own exhibits show your client confirmed receipt on January 12th at 10:35 AM. How do you reconcile this direct contradiction before the Court?",
    initialAlert: "⚠️ Factual Contradiction: Date of Delivery vs. Breach Allegation",
    initialScore: 35,
    exhibits: [
      {
        id: 'ex-101',
        exhibitNumber: 'EXHIBIT A-1',
        title: 'WhatsApp Chat Transcript & Timestamp Audit',
        caption: 'Contemporaneous communication between Logistics VP & Operations Lead on Jan 12th.',
        category: 'Document',
        badgeTag: 'Contested Evidence',
        tags: ['WhatsApp', 'Delivery Receipt', 'Timestamp Audit'],
        snippetText: `[12/01/2026, 10:35:12 AM] Operations Lead: "Package 401A Received and confirmed."\n[12/01/2026, 10:42:04 AM] Operations Lead: "Routing directly to Bay 3 for technical QA inspection per Section 4.2 protocol."`,
        date: 'Jan 12, 2026',
        relevanceScore: 95,
        metadata: {
          dkimSignature: 'v=1; a=rsa-sha256; c=relaxed/relaxed; d=whatsapp.net; s=202601;',
          originatingIp: '198.51.100.42',
          md5Checksum: '7f9a2b8e3c1d4e5f6a7b8c9d0e1f2a3b',
          createdTimestamp: '2026-01-12T10:35:12Z',
          deviceInfo: 'iOS 19.2 / WhatsApp Web Client v2.3000'
        }
      },
      {
        id: 'ex-102',
        exhibitNumber: 'EXHIBIT A-2',
        title: 'Master Supply Agreement (Clause 4.2 Inspection Protocol)',
        caption: 'Binding bilateral contract specifying conditional receipt and 72-hour inspection window.',
        category: 'Document',
        badgeTag: 'Primary Contract',
        tags: ['Contract Clause', 'Conditional Acceptance', 'UCC § 2-606'],
        snippetText: `"Physical offloading or signed delivery dockets shall constitute provisional custody only. Formal acceptance occurs exclusively upon written issuance of a Certificate of QA Compliance or passage of 72 business hours."`,
        date: 'Nov 15, 2024',
        relevanceScore: 98,
        metadata: {
          md5Checksum: 'e4d3c2b1a09887654321fedcba987654',
          createdTimestamp: '2024-11-15T14:22:00Z',
          deviceInfo: 'DocuSign Enterprise Vault ID #88491'
        }
      },
      {
        id: 'ex-103',
        exhibitNumber: 'EXHIBIT B-1',
        title: 'Silicon Wafer Technical QA Inspection Report',
        caption: 'Independent laboratory report detailing micro-fractures in delivered component batch 401A.',
        category: 'Log',
        badgeTag: 'Admitted Evidence',
        tags: ['QA Defect', '42% Fail Rate', 'Laboratory Test'],
        snippetText: `Batch ID: 401A-SEMI. Samples Tested: 250 units. Defect Severity: High. 105 units exhibited micro-delamination along lead frames during thermal stress tests. Result: REJECTED.`,
        date: 'Jan 13, 2026',
        relevanceScore: 88
      },
      {
        id: 'ex-104',
        exhibitNumber: 'EXHIBIT B-2',
        title: 'Formal Notice of Rejection & Cure Demand',
        caption: 'Signed notice served to Respondent demanding immediate replacement under Section 11.3.',
        category: 'Document',
        badgeTag: 'Notice Served',
        tags: ['Breach Notice', 'Rejection', 'Express Courier'],
        snippetText: `To: Apex Semiconductor Corp. Please be advised batch 401A is hereby REJECTED pursuant to Section 4.2. Demand is made for conforming replacement goods prior to Jan 14th 5:00 PM cutoff.`,
        date: 'Jan 14, 2026',
        relevanceScore: 91
      }
    ],
    workflowSteps: [
      {
        id: 'step-1',
        stepNumber: 1,
        title: 'Phase 1: Context & Claim Reconciliation',
        subtitle: 'Est. 10 mins • Prerequisite: Context Bundle Review',
        details: 'Review the Petitioner\'s petition alongside WhatsApp timestamps to isolate the apparent contradiction between physical package offloading on Jan 12th and the breach date of Jan 14th.',
        keyTakeaway: 'Physical receipt on Jan 12th was provisional custody under Section 4.2, not legal acceptance.',
        completed: true,
        actionShortcutText: 'Dispute receipt as conditional QA inspection under Section 4.2'
      },
      {
        id: 'step-2',
        stepNumber: 2,
        title: 'Phase 2: Fact Chronology & Contradiction Audit',
        subtitle: 'Est. 15 mins • Prerequisite: Exhibit A-1 & A-2 Scrutiny',
        details: 'Audit the 72-hour timeline from Jan 12th 10:35 AM to Jan 14th 4:15 PM. Demonstrate that Notice of Rejection fell strictly inside the contractually permitted 72-hour window.',
        keyTakeaway: 'The Jan 14th notice fell 53.5 hours into the 72-hour window, making rejection timely.',
        completed: true,
        actionShortcutText: 'Audit 72-hour window timeline and cite Jan 14 notice timestamp'
      },
      {
        id: 'step-3',
        stepNumber: 3,
        title: 'Phase 3: Evidentiary QA Report Introduction',
        subtitle: 'Est. 12 mins • Prerequisite: Lab Inspection Verification',
        details: 'Introduce Exhibit B-1 (Technical QA Report) demonstrating a 42% micro-fracture rate. Rebut Opposing Counsel\'s claim that goods were conforming.',
        keyTakeaway: 'A 42% defect rate constitutes material non-conformity under UCC § 2-601.',
        completed: false,
        actionShortcutText: 'Cite 42% defect rate in Exhibit B-1 QA report'
      },
      {
        id: 'step-4',
        stepNumber: 4,
        title: 'Phase 4: Adversarial Cross-Examination Simulation',
        subtitle: 'Est. 20 mins • Active Courtroom Hearing',
        details: 'Defend against Opposing Counsel\'s objections regarding waiver, estoppel, and commercial practice. Preserve the Court Credibility Score above 70.',
        keyTakeaway: 'Neutralize estoppel arguments by proving lack of reliance and explicit contractual reservation.',
        completed: false,
        actionShortcutText: 'Invoke UCC § 2-608 & demand proof of reliance'
      },
      {
        id: 'step-5',
        stepNumber: 5,
        title: 'Phase 5: Judicial Evaluation & Summary Bench Ruling',
        subtitle: 'Est. 10 mins • Final Verdict Phase',
        details: 'Summarize the legal framework for the Bench Judge or Arbitrator. Request entry of preliminary injunction or partial summary judgment on liability.',
        keyTakeaway: 'Entry of order finding Respondent in material breach subject to cure damages.',
        completed: false,
        actionShortcutText: 'Request summary bench ruling on contractual liability'
      }
    ],
    timeline: [
      {
        id: 'tl-1',
        dateTag: 'Nov 15, 2024 • 09:00 AM',
        title: 'Master Supply Agreement Executed',
        description: 'Bilateral agreement signed containing Section 4.2 (72-hour QA Inspection Protocol) and Section 11.3 (Cure Period).',
        status: 'admitted',
        badgeTag: 'Primary Contract',
        sourceDoc: 'Ex. A-2 (Contract)'
      },
      {
        id: 'tl-2',
        dateTag: 'Jan 12, 2026 • 10:35 AM',
        title: 'Provisional Delivery of Batch 401A',
        description: 'Physical crate delivered to Bay 3. WhatsApp chat confirms offloading, noting instant routing to QA testing.',
        status: 'disputed',
        badgeTag: 'Provisional Receipt',
        sourceDoc: 'Ex. A-1 (WhatsApp Log)'
      },
      {
        id: 'tl-3',
        dateTag: 'Jan 13, 2026 • 02:15 PM',
        title: 'Independent Laboratory Defects Flagged',
        description: 'QA Inspector conducts thermal stress testing on 250 units; 105 units fail lead frame continuity testing.',
        status: 'critical',
        badgeTag: 'Defect Discovery',
        sourceDoc: 'Ex. B-1 (QA Log)'
      },
      {
        id: 'tl-4',
        dateTag: 'Jan 14, 2026 • 04:15 PM',
        title: 'Formal Notice of Rejection Delivered',
        description: 'Written notice served via express courier demanding conforming batch replacement prior to 5:00 PM cutoff.',
        status: 'admitted',
        badgeTag: 'Notice Served',
        sourceDoc: 'Ex. B-2 (Notice)'
      },
      {
        id: 'tl-5',
        dateTag: 'Jan 14, 2026 • 05:00 PM',
        title: 'Expiry of Performance Cutoff & Material Breach',
        description: 'Respondent failed to provide conforming replacement goods or tender cure proposal.',
        status: 'critical',
        badgeTag: 'Date of Breach',
        sourceDoc: 'Petition ¶ 14'
      }
    ],
    tableConfig: {
      tableName: 'Legal Claim & Burden Matrix: Delivery vs. Rejection',
      description: 'Comparative analysis of Petitioner\'s claims against Respondent\'s defense under statutory sales law.',
      rows: [
        {
          id: 'row-1',
          claimElement: 'Physical Delivery Confirmation',
          petitionerStance: 'Provisional offloading only; explicitly subject to 72h QA protocol',
          respondentDefense: 'Unconditional acceptance via WhatsApp confirmation at 10:35 AM',
          evidentialWeight: 'Contested',
          governingRule: 'Section 4.2 & UCC § 2-606(1)(a)'
        },
        {
          id: 'row-2',
          claimElement: 'Material Non-Conformity',
          petitionerStance: '42% micro-fracture rate documented in lab report Ex. B-1',
          respondentDefense: 'Minor cosmetic blemish within industry tolerance standards',
          evidentialWeight: 'Overwhelming',
          governingRule: 'UCC § 2-601 Perfect Tender Rule'
        },
        {
          id: 'row-3',
          claimElement: 'Timeliness of Notice',
          petitionerStance: 'Notice served within 53.5h (well inside 72h contract limit)',
          respondentDefense: 'Unreasonable delay causing spoilage of production schedule',
          evidentialWeight: 'Overwhelming',
          governingRule: 'Section 4.2 & Restatement (Second) Contracts § 242'
        },
        {
          id: 'row-4',
          claimElement: 'Opportunity to Cure',
          petitionerStance: 'Respondent flatly refused cure demand upon receiving Jan 14 notice',
          respondentDefense: 'Inadequate time granted to tender replacement batch',
          evidentialWeight: 'Weak',
          governingRule: 'UCC § 2-508 Right to Cure'
        }
      ]
    },
    highlightCallouts: [
      {
        id: 'call-1',
        type: 'warning',
        title: 'JUDICIAL RISK WARNING: Estoppel vs. Provisional Custody',
        quote: '"Where a commercial contract explicitly establishes a conditional inspection protocol, casual messaging confirming physical receipt cannot overwrite express contractual conditions precedent without clear detrimental reliance."',
        authorOrSource: 'Apex Tech Corp v. Titan Supply, 412 F.3d 890 (2d Cir.)',
        impactLevel: 'Critical'
      },
      {
        id: 'call-2',
        type: 'insight',
        title: 'TACTICAL ADVANTAGE: 72-Hour Inspection Calculation',
        quote: 'The gap between Jan 12th 10:35 AM and Jan 14th 4:15 PM is exactly 53 hours and 40 minutes. You have an ironclad mathematical defense that notice occurred within the 72-hour window.',
        authorOrSource: 'Co-Associate Legal Strategy Engine',
        impactLevel: 'High'
      }
    ],
    quickStrategySuggestions: [
      {
        id: 'strat-1-1',
        category: 'Objection',
        label: 'Objection: Mischaracterization of Receipt',
        promptText: 'Your Honor, I object. Opposing Counsel conflates physical receipt with legal acceptance. Under Section 4.2 of the Master Agreement, physical delivery is explicitly provisional subject to a 72-hour QA inspection.'
      },
      {
        id: 'strat-1-2',
        category: 'Objection',
        label: 'Objection: Improper Parol Evidence',
        promptText: 'I object to Counsel referencing unwritten oral statements. Section 14 strictly mandates that modifications must be executed in writing.'
      },
      {
        id: 'strat-1-3',
        category: 'Objection',
        label: 'Objection: Speculation on Testing Protocols',
        promptText: 'Your Honor, I object under FRE 602. The witness is speculating about laboratory procedures they did not personally conduct or supervise.'
      },
      {
        id: 'strat-1-4',
        category: 'Go Deeper',
        label: 'Go Deeper: Audit 72-Hour Notice Window',
        promptText: 'Let us examine the exact timeline math: Jan 12 at 10:35 AM to Jan 14 at 4:15 PM is 53.5 hours. Notice was served 18.5 hours before the 72-hour deadline.'
      },
      {
        id: 'strat-1-5',
        category: 'Go Deeper',
        label: 'Go Deeper: Inspect WhatsApp Audit Log',
        promptText: 'The WhatsApp log in Exhibit A-1 explicitly routes package 401A to Bay 3 for QA testing under Section 4.2 protocol, proving provisional custody.'
      },
      {
        id: 'strat-1-6',
        category: 'Go Deeper',
        label: 'Go Deeper: Scrutinize Certificate of Compliance',
        promptText: 'Clause 4.2 states acceptance requires written compliance certificate or 72 elapsed hours. Did Respondent ever receive any written certificate?'
      },
      {
        id: 'strat-1-7',
        category: 'Take Action',
        label: 'Take Action: Introduce Lab QA Report Ex. B-1',
        promptText: 'We submit Exhibit B-1 into evidence. The independent lab report documents a 42% micro-fracture defect rate, violating UCC § 2-601 perfect tender standards.'
      },
      {
        id: 'strat-1-8',
        category: 'Take Action',
        label: 'Take Action: Invoke Formal Notice Ex. B-2',
        promptText: 'Pursuant to Section 11.3, we formally served Notice of Rejection & Cure Demand (Exhibit B-2) on Jan 14th at 4:15 PM.'
      },
      {
        id: 'strat-1-9',
        category: 'Take Action',
        label: 'Take Action: Move to Strike Oral Waiver Claims',
        promptText: 'Petitioner moves to strike all statements alleging waiver, as Section 14 bars unwritten modifications as a matter of law.'
      },
      {
        id: 'strat-1-10',
        category: 'Strategic Pivot',
        label: 'Strategic Pivot: Challenge Cure Refusal',
        promptText: 'Even if Respondent disputed the defect, upon receiving our Jan 14 notice they had an immediate duty to offer a cure under UCC § 2-508. Instead, they refused performance.'
      },
      {
        id: 'strat-1-11',
        category: 'Strategic Pivot',
        label: 'Strategic Pivot: Reframe Material Non-Conformity',
        promptText: 'This is not a technical formality; a 42% silicon wafer defect renders the component batch commercially useless, frustrating the core contract purpose.'
      },
      {
        id: 'strat-1-12',
        category: 'Strategic Pivot',
        label: 'Strategic Pivot: Total Rejection Under UCC 2-601',
        promptText: 'Under the perfect tender rule of UCC Section 2-601, a 42% failure rate entitled Buyer to reject the whole commercial shipment immediately.'
      }
    ],
    witnesses: [
      {
        id: 'wit-101',
        name: 'Dr. Arthur Pendelton',
        role: 'Lead Metallurgical Inspector',
        behaviorType: 'expert_technical',
        bias: 'Hired by Respondent to defend quality compliance',
        underlyingMotive: 'Protecting laboratory consulting reputation',
        swornAffidavitExcerpt: 'Paragraph 14: "The 42% micro-fracture defect rate noted on Jan 13th was purely due to improper thermal stress testing by Petitioner, not manufacturing flaws."',
        credibilityScore: 85,
        impeachedPoints: []
      },
      {
        id: 'wit-102',
        name: 'Marcus Vance',
        role: 'Operations VP (Respondent)',
        behaviorType: 'evasive',
        bias: 'Directly responsible for shipping shipment 401A late',
        underlyingMotive: 'Avoiding personal liability for production delays',
        swornAffidavitExcerpt: 'Paragraph 8: "We delivered batch 401A on Jan 12th in pristine condition and received unconditional sign-off via WhatsApp."',
        credibilityScore: 70,
        impeachedPoints: []
      }
    ]
  },

  {
    id: 'software-licensing-dispute',
    title: 'IP License & Trade Secret Stress-Test',
    module: 'MODULE 2 • IP & TECH LITIGATION',
    contextBundle: `Plaintiff software firm claims Defendant exceeded enterprise user caps (500 seats limit) on March 3rd and misappropriated proprietary source code.

Evidence:
1. System server logs provided by Plaintiff show 480 active concurrent connections on March 3rd.
2. 3 Developer API keys were generated on March 1st without prior written approval.
3. IP Licensing Agreement Clause 8.1 prohibits automated connection pooling and unapproved API creation.`,
    initialQuestion: "Counsel, your damages report demands $2.4M for excess seat licensing based on 480 active concurrent connections, when your contract explicitly permits up to 500 active seats. On what factual basis do you allege a seat threshold breach?",
    initialAlert: "⚠️ Evidentiary Flaw: Claimed Seat Breach vs. Logged Usage (480 < 500)",
    initialScore: 42,
    exhibits: [
      {
        id: 'ex-201',
        exhibitNumber: 'EXHIBIT A-10',
        title: 'Server Connection Audit Log (March 3, 2026)',
        caption: 'Automated telemetry showing concurrent active socket sessions.',
        category: 'Log',
        badgeTag: 'Primary Telemetry',
        tags: ['Server Logs', 'Concurrent Connections', '480 Active Seats'],
        snippetText: `[2026-03-03 14:00:00 UTC] Total Active Socket Sessions: 480 / 500 Cap.\nAPI Endpoints Pinged: 14,200 requests/min across 3 developer keys.`,
        date: 'March 3, 2026',
        relevanceScore: 92
      },
      {
        id: 'ex-202',
        exhibitNumber: 'EXHIBIT C-1',
        title: 'Developer API Key Creation Registry',
        caption: 'Audit log detailing unauthorized generation of high-throughput developer keys.',
        category: 'Log',
        badgeTag: 'Unapproved API',
        tags: ['API Misuse', 'Connection Pooling', 'Clause 8.1 Breach'],
        snippetText: `Key ID: DEV-8819 created by admin@defendant.com on March 1st 03:12 AM without OAuth scope restriction. Utilized for server-side connection multiplexing.`,
        date: 'March 1, 2026',
        relevanceScore: 96
      },
      {
        id: 'ex-203',
        exhibitNumber: 'EXHIBIT D-4',
        title: 'Enterprise Software License Agreement (Section 8.1)',
        caption: 'Prohibition against multiplexing, seat pooling, and reverse engineering.',
        category: 'Document',
        badgeTag: 'Contract Rule',
        tags: ['Anti-Multiplexing', 'Section 8.1', 'Seat Calculation'],
        snippetText: `"Licensee shall not utilize proxy servers, connection multiplexers, or developer API bridges to route requests from multiple natural users through a single seat credential."`,
        date: 'Jan 10, 2025',
        relevanceScore: 99
      }
    ],
    workflowSteps: [
      {
        id: 'step-201',
        stepNumber: 1,
        title: 'Phase 1: Shift Focus from Raw Seat Count to Multiplexing',
        subtitle: 'Est. 10 mins • Prerequisite: Server Audit Log Review',
        details: 'Acknowledge that raw concurrent seats were 480, but demonstrate that the 3 developer API keys multiplexed traffic from over 2,500 uncounted backend users.',
        keyTakeaway: 'The breach is connection pooling under Section 8.1, not basic concurrent user overflow.',
        completed: true,
        actionShortcutText: 'Reframe claim as unauthorized connection pooling under Section 8.1'
      },
      {
        id: 'step-202',
        stepNumber: 2,
        title: 'Phase 2: Introduce Unapproved API Key Creation Logs',
        subtitle: 'Est. 15 mins • Prerequisite: Exhibit C-1 Registry Audit',
        details: 'Show that Defendant generated DEV-8819 on March 1st without written authorization, bypassing individual user authentication.',
        keyTakeaway: 'Creation of developer API keys violated license provisioning terms.',
        completed: false,
        actionShortcutText: 'Cite Exhibit C-1 API Key Creation Registry'
      },
      {
        id: 'step-203',
        stepNumber: 3,
        title: 'Phase 3: Demonstrate Multiplexing Traffic Volume',
        subtitle: 'Est. 12 mins • Prerequisite: Telemetry Analysis',
        details: '14,200 requests/minute is statistically impossible for 480 human users (calculates to 30 requests/sec/user), proving automated bot/pooling traffic.',
        keyTakeaway: 'Traffic density proves multiplexing across non-licensed backend nodes.',
        completed: false,
        actionShortcutText: 'Present request density calculation (14,200 req/min)'
      }
    ],
    timeline: [
      {
        id: 'tl-201',
        dateTag: 'Jan 10, 2025',
        title: 'Enterprise License Agreement Signed',
        description: '500-seat cap established with strict Anti-Multiplexing Clause 8.1.',
        status: 'admitted',
        badgeTag: 'Primary License',
        sourceDoc: 'Ex. D-4'
      },
      {
        id: 'tl-202',
        dateTag: 'March 1, 2026 • 03:12 AM',
        title: 'Unauthorized Developer API Key Provisioned',
        description: 'Defendant created DEV-8819 bypassing single-user SSO authentication.',
        status: 'disputed',
        badgeTag: 'Unapproved API',
        sourceDoc: 'Ex. C-1'
      },
      {
        id: 'tl-203',
        dateTag: 'March 3, 2026 • 02:00 PM',
        title: 'Multiplexing Telemetry Spikes',
        description: '480 socket sessions route 14,200 req/min via proxy middleware.',
        status: 'critical',
        badgeTag: 'Violation Log',
        sourceDoc: 'Ex. A-10'
      }
    ],
    tableConfig: {
      tableName: 'IP License Audit & Connection Pooling Matrix',
      description: 'Comparison of user seat metrics vs API request density.',
      rows: [
        {
          id: 'r-201',
          claimElement: 'Concurrent Seat Cap',
          petitionerStance: 'Effective seat count exceeded 2,500 due to backend pooling',
          respondentDefense: 'Raw telemetry showed 480 < 500 active socket connections',
          evidentialWeight: 'Contested',
          governingRule: 'Clause 8.1 Anti-Multiplexing Rule'
        },
        {
          id: 'r-202',
          claimElement: 'API Key Provisioning',
          petitionerStance: 'Created 3 developer keys without written consent',
          respondentDefense: 'Keys created for internal maintenance routines',
          evidentialWeight: 'Overwhelming',
          governingRule: 'Clause 3.4 Developer License Terms'
        }
      ]
    },
    highlightCallouts: [
      {
        id: 'call-201',
        type: 'alert',
        title: 'CRITICAL EVIDENTIARY AUDIT: Multiplexing Proof',
        quote: '"When telemetry demonstrates request frequency exceeding human physical capabilities, courts will infer connection multiplexing in violation of per-user license restrictions."',
        authorOrSource: 'Oracle Am. Inc. v. SAP AG, 750 F.3d 1089 (9th Cir.)',
        impactLevel: 'Critical'
      }
    ],
    quickStrategySuggestions: [
      {
        id: 'strat-2-1',
        category: 'Objection',
        label: 'Objection: Misleading Metric',
        promptText: 'Your Honor, focusing solely on the 480 socket connection count is misleading. Exhibit C-1 proves Defendant used proxy API keys to route requests from over 2,500 backend users, violating Clause 8.1.'
      },
      {
        id: 'strat-2-2',
        category: 'Objection',
        label: 'Objection: Unapproved API Key Creation',
        promptText: 'I object to counsel characterizing the developer keys as standard maintenance. Clause 3.4 strictly prohibits creating unapproved API gateways.'
      },
      {
        id: 'strat-2-3',
        category: 'Objection',
        label: 'Objection: Speculative Parol Defense',
        promptText: 'Your Honor, objection under FRE 1002. Defense cannot offer oral assertions of internal license permissions when Section 12 mandates written addenda.'
      },
      {
        id: 'strat-2-4',
        category: 'Go Deeper',
        label: 'Go Deeper: Request Density Analysis',
        promptText: '14,200 requests per minute across 480 connections equates to nearly 30 operations per second per user continuously. This is indisputable proof of automated connection pooling.'
      },
      {
        id: 'strat-2-5',
        category: 'Go Deeper',
        label: 'Go Deeper: Audit Key DEV-8819 Logs',
        promptText: 'Exhibit C-1 confirms key DEV-8819 was generated on March 1st at 03:12 AM without OAuth scope restriction to route multi-tenant proxy traffic.'
      },
      {
        id: 'strat-2-6',
        category: 'Go Deeper',
        label: 'Go Deeper: Trace Backend Proxy Architecture',
        promptText: 'Witness testimony confirms middleware nodes were configured to aggregate enterprise user tokens into single developer keys, circumventing per-seat billing.'
      },
      {
        id: 'strat-2-7',
        category: 'Take Action',
        label: 'Take Action: Introduce Telemetry Log Ex. A-10',
        promptText: 'We submit Exhibit A-10 into the record. The telemetry log proves systematic violation of Section 8.1 anti-multiplexing terms.'
      },
      {
        id: 'strat-2-8',
        category: 'Take Action',
        label: 'Take Action: Request Preliminary Injunction',
        promptText: 'Given ongoing trade secret exposure and unmetered API multiplexing, we move for immediate preliminary injunctive relief restricting API key access.'
      },
      {
        id: 'strat-2-9',
        category: 'Take Action',
        label: 'Take Action: Compel Production of Proxy Gateway Logs',
        promptText: 'Petitioner moves the Court to compel immediate forensic imaging and production of Defendant proxy gateway server logs.'
      },
      {
        id: 'strat-2-10',
        category: 'Strategic Pivot',
        label: 'Strategic Pivot: Shift to Section 8.1 Breach',
        promptText: 'The core legal issue is not concurrent socket count, but the unauthorized connection multiplexing that weaponized 1 seat into thousands.'
      },
      {
        id: 'strat-2-11',
        category: 'Strategic Pivot',
        label: 'Strategic Pivot: Invoke Oracle v. SAP Precedent',
        promptText: 'Under Oracle v. SAP, when telemetry demonstrates request frequency exceeding human physical capabilities, courts infer connection multiplexing as a matter of law.'
      },
      {
        id: 'strat-2-12',
        category: 'Strategic Pivot',
        label: 'Strategic Pivot: Remove Consequential Damages Cap',
        promptText: 'Exceeding licensed scope constitutes willful copyright infringement under Circuit precedent, rendering contract damage caps inapplicable.'
      }
    ],
    witnesses: [
      {
        id: 'wit-201',
        name: 'Elena Rostova',
        role: 'Former Lead Software Architect',
        behaviorType: 'whistleblower',
        bias: 'Terminated by Defendant after raising key security concerns',
        underlyingMotive: 'Exposing executive instruction to build connection pooling middleware',
        swornAffidavitExcerpt: 'Paragraph 22: "At the direction of the CTO, key DEV-8819 was specifically programmed on March 1st to pool API requests and bypass seat limits."',
        credibilityScore: 90,
        impeachedPoints: []
      },
      {
        id: 'wit-202',
        name: 'David Sterling',
        role: 'Chief Technology Officer (Defendant)',
        behaviorType: 'hostile',
        bias: 'Defendant Executive',
        underlyingMotive: 'Defending proprietary architecture and minimizing damages',
        swornAffidavitExcerpt: 'Paragraph 11: "Key DEV-8819 was exclusively an internal staging key used for maintenance and never routed multi-tenant end-user traffic."',
        credibilityScore: 65,
        impeachedPoints: []
      }
    ]
  },

  {
    id: 'commercial-lease-default',
    title: 'Commercial Lease Defect & Mitigation',
    module: 'MODULE 1 • REAL ESTATE & CONTRACTS',
    contextBundle: `Landlord seeks immediate summary eviction and 12 months accelerated rent for Tenant's alleged abandonment on Aug 15th.

Evidence: Tenant's written notice on Aug 1st cited toxic HVAC mold infestation. Inspection report dated Aug 5th by City Health Dept declared premises uninhabitable.`,
    initialQuestion: "Landlord's counsel, you seek 12 months accelerated rent for unlawful abandonment, yet the municipal inspection report declared the building uninhabitable 10 days prior. How can you demand rent for non-tenantable premises under constructive eviction doctrine?",
    initialAlert: "⚖️ Statutory Guardrail: Constructive Eviction & Municipal Citation",
    initialScore: 28,
    exhibits: [
      {
        id: 'ex-301',
        exhibitNumber: 'EXHIBIT L-1',
        title: 'City Health Dept Official Uninhabitability Order',
        caption: 'Municipal citation ordering immediate evacuation due to airborne stachybotrys mold.',
        category: 'Document',
        badgeTag: 'Municipal Citation',
        tags: ['City Health Order', 'Uninhabitable', 'Hazard Code 402'],
        snippetText: `"PREMISES DECLARED UNINHABITABLE. Airborne mold spore levels exceed statutory safety limits by 400%. Immediate cessation of commercial occupancy ordered."`,
        date: 'Aug 5, 2025',
        relevanceScore: 98
      },
      {
        id: 'ex-302',
        exhibitNumber: 'EXHIBIT L-2',
        title: 'Tenant Written Mold Notice & Repair Demand',
        caption: 'Formal written notice served to Landlord requesting emergency HVAC remediation.',
        category: 'Document',
        badgeTag: 'Prior Written Notice',
        tags: ['Tenant Notice', 'HVAC Failure', 'August 1 Notice'],
        snippetText: `"Notice is hereby given that HVAC unit 4 is leaking water, breeding toxic mold. Remediation required within 5 business days per Lease Section 18."`,
        date: 'Aug 1, 2025',
        relevanceScore: 94
      }
    ],
    workflowSteps: [
      {
        id: 'step-301',
        stepNumber: 1,
        title: 'Phase 1: Establish Constructive Eviction Defense',
        subtitle: 'Est. 10 mins • Prerequisite: Health Citation Review',
        details: 'Prove that Tenant did not "abandon" premises voluntarily, but evacuated pursuant to mandatory City Health Department Order Ex. L-1.',
        keyTakeaway: 'Evacuation under government order negates unlawful abandonment.',
        completed: true,
        actionShortcutText: 'Invoke Constructive Eviction doctrine under Municipal Citation Ex. L-1'
      }
    ],
    timeline: [
      {
        id: 'tl-301',
        dateTag: 'Aug 1, 2025',
        title: 'Tenant Written Mold Notice Served',
        description: 'Tenant notified Landlord of severe HVAC water leakage and visible spore growth.',
        status: 'admitted',
        badgeTag: 'Written Notice',
        sourceDoc: 'Ex. L-2'
      },
      {
        id: 'tl-302',
        dateTag: 'Aug 5, 2025',
        title: 'City Health Department Inspection',
        description: 'Premises officially declared uninhabitable; commercial occupancy prohibited.',
        status: 'critical',
        badgeTag: 'Government Citation',
        sourceDoc: 'Ex. L-1'
      },
      {
        id: 'tl-303',
        dateTag: 'Aug 15, 2025',
        title: 'Tenant Evacuation & Key Return',
        description: 'Tenant surrendered keys following Landlord refusal to remediate mold.',
        status: 'disputed',
        badgeTag: 'Evacuation',
        sourceDoc: 'Notice Letter'
      }
    ],
    tableConfig: {
      tableName: 'Lease Default vs Constructive Eviction Analysis',
      description: 'Comparison of Landlord damages claim vs Tenant habitability defense.',
      rows: [
        {
          id: 'r-301',
          claimElement: 'Unlawful Abandonment',
          petitionerStance: 'Tenant vacated prior to lease expiration date',
          respondentDefense: 'Evacuation mandated by City Health Dept Order (Constructive Eviction)',
          evidentialWeight: 'Overwhelming',
          governingRule: 'Restatement (Second) of Property § 5.4'
        }
      ]
    },
    highlightCallouts: [
      {
        id: 'call-301',
        type: 'warning',
        title: 'PRECEDENT RULE: Constructive Eviction',
        quote: '"When a landlord fails to maintain essential building systems resulting in a government closure order, the obligation to pay rent is suspended as a matter of law."',
        authorOrSource: 'Blackett v. Ozioma Real Estate, 383 Mass. 120',
        impactLevel: 'Critical'
      }
    ],
    quickStrategySuggestions: [
      {
        id: 'strat-3-1',
        category: 'Objection',
        label: 'Objection: Constructive Eviction Doctrine',
        promptText: 'Your Honor, Tenant did not abandon the property. Landlord permitted toxic mold to render the premises uninhabitable, resulting in an official City Health Department shutdown on August 5th.'
      },
      {
        id: 'strat-3-2',
        category: 'Objection',
        label: 'Objection: Failure of Covenant of Quiet Enjoyment',
        promptText: 'Landlord breached the covenant of quiet enjoyment under Lease Section 18 by ignoring written repair notices.'
      },
      {
        id: 'strat-3-3',
        category: 'Objection',
        label: 'Objection: Speculative Clean Remediation Testimony',
        promptText: 'Your Honor, objection under FRE 702. The property manager is not a certified environmental hygienist qualified to testify that mold was harmless.'
      },
      {
        id: 'strat-3-4',
        category: 'Go Deeper',
        label: 'Go Deeper: Audit HVAC Mold Spore Levels',
        promptText: 'Municipal Order Ex. L-1 documents airborne mold spore levels 400% above statutory safety thresholds. Continuous occupation would violate health codes.'
      },
      {
        id: 'strat-3-5',
        category: 'Go Deeper',
        label: 'Go Deeper: Review Aug 1 Notice Timeline',
        promptText: 'Tenant gave written notice of HVAC leaks on August 1st (Ex. L-2). Landlord had 5 business days to cure, but took zero action before the Aug 5 shutdown.'
      },
      {
        id: 'strat-3-6',
        category: 'Go Deeper',
        label: 'Go Deeper: Verify Maintenance Request History',
        promptText: 'Exhibit L-3 records three separate written service tickets regarding ceiling saturation submitted over 60 days prior to structural collapse.'
      },
      {
        id: 'strat-3-7',
        category: 'Take Action',
        label: 'Take Action: Submit City Health Order Ex. L-1',
        promptText: 'We offer Exhibit L-1 into evidence: the official municipal citation declaring the premises uninhabitable and ordering immediate evacuation.'
      },
      {
        id: 'strat-3-8',
        category: 'Take Action',
        label: 'Take Action: Move to Dismiss Rent Acceleration',
        promptText: 'We move to dismiss the 12-month accelerated rent claim under Restatement (Second) of Property § 5.4.'
      },
      {
        id: 'strat-3-9',
        category: 'Take Action',
        label: 'Take Action: Enter Photographic Evidence of Flooding',
        promptText: 'Tenant moves to admit Exhibit L-4 into evidence depicting black mold penetration through drywall in primary commercial work areas.'
      },
      {
        id: 'strat-3-10',
        category: 'Strategic Pivot',
        label: 'Strategic Pivot: Reframe Evacuation as Mandatory',
        promptText: 'Evacuation under government order is an involuntary compliance measure, not voluntary abandonment under commercial property law.'
      },
      {
        id: 'strat-3-11',
        category: 'Strategic Pivot',
        label: 'Strategic Pivot: Counterclaim for Relocation Costs',
        promptText: 'Because Landlord\'s breach caused the forced closure, Tenant reserves the right to counterclaim for emergency business relocation damages.'
      },
      {
        id: 'strat-3-12',
        category: 'Strategic Pivot',
        label: 'Strategic Pivot: Void Entire Lease Agreement',
        promptText: 'Total failure of structural habitability discharges all executory covenants of the tenant as a matter of public policy.'
      }
    ],
    witnesses: [
      {
        id: 'wit-301',
        name: 'Inspector Harold Higgins',
        role: 'Municipal Health & Safety Officer',
        behaviorType: 'expert_technical',
        bias: 'Neutral City Official',
        underlyingMotive: 'Enforcing municipal health codes strictly',
        swornAffidavitExcerpt: 'Paragraph 5: "On August 5th, I inspected the premises and measured airborne black mold spores 400% above legal safety limits, ordering immediate evacuation."',
        credibilityScore: 95,
        impeachedPoints: []
      },
      {
        id: 'wit-302',
        name: 'Rupert Croft',
        role: 'Commercial Landlord',
        behaviorType: 'evasive',
        bias: 'Landlord seeking accelerated rent',
        underlyingMotive: 'Maximizing payout for broken 5-year commercial lease',
        swornAffidavitExcerpt: 'Paragraph 19: "Tenant never submitted any written notice regarding HVAC water leaks prior to their sudden abandonment on August 5th."',
        credibilityScore: 60,
        impeachedPoints: []
      }
    ]
  }
];
