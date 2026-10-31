import { DraftDocument, DraftType, LegalCase, LegalDossier } from '../types/legal';

export class LegalDraftingEngine {
  /**
   * Returns a pure standardized Indian court template with clear structural placeholders
   * for the selected draft type.
   */
  public static getBlankTemplate(type: DraftType): string {
    const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

    switch (type) {
      case 'Bail Application':
        return `IN THE COURT OF THE SESSIONS JUDGE / HON'BLE HIGH COURT OF [NAME OF COURT / STATE]
AT [CITY / PLACE]
(CRIMINAL ORIGINAL / EXTRAORDINARY JURISDICTION)
BAIL APPLICATION NO. ______ OF 202...

IN THE MATTER OF:
[APPLICANT / ACCUSED FULL NAME]
S/O / D/O / W/O: [PARENT'S / SPOUSE'S NAME]
AGED ABOUT: [AGE] YEARS, OCCUPATION: [OCCUPATION]
RESIDING AT: [FULL RESIDENTIAL ADDRESS]
PRESENTLY LODGED AT: [NAME OF JAIL / CORRECTIONAL FACILITY, IF IN CUSTODY]
... APPLICANT / ACCUSED

VERSUS

STATE (GOVT. OF [STATE / UT])
THROUGH: THE STATION HOUSE OFFICER / PUBLIC PROSECUTOR
POLICE STATION: [NAME OF POLICE STATION]
DISTRICT: [DISTRICT / SESSIONS DIVISION]
... RESPONDENT

APPLICATION UNDER SECTION 439 OF THE CODE OF CRIMINAL PROCEDURE, 1973 (READ WITH SECTION 483 OF BHARATIYA NAGARIK SURAKSHA SANHITA, 2023) FOR GRANT OF REGULAR BAIL IN CONNECTION WITH [FIR / CRIME NO. ______] DATED [DATE OF REGISTRATION] REGISTERED AT POLICE STATION [POLICE STATION NAME] UNDER SECTIONS [SECTIONS OF IPC / BNS / SPECIAL STATUTES].

MOST RESPECTFULLY SHOWETH:

1. That the Applicant is a peaceful, law-abiding citizen of India, having clean antecedents, and has been falsely implicated in the present case [FIR / Crime No. ______].

2. BRIEF STATEMENT OF FACTS:
   (a) That the present FIR was registered on [Date of FIR] upon an alleged complaint made by [Name of Complainant / Informant].
   (b) [DESCRIBE THE TRANSACTION / INCIDENT / CIRCUMSTANCES AS PER USER'S PROMPT].
   (c) That the Applicant was arrested / taken into judicial custody on [Date of Arrest] and has been in custody for [Number of Days / Months].

3. GROUNDS FOR REGULAR BAIL:
   (a) FALSE IMPLICATION & CIVIC NATURE:
       That the allegations in the FIR are baseless and emanate from a purely civil / commercial dispute between private parties. As held by the Hon'ble Supreme Court in SATENDER KUMAR ANTIL v. CBI (2022) 10 SCC 51, pretrial incarceration cannot be used as punitive detention.
   
   (b) INVESTIGATION COMPLETE & RECOVERIES EFFECTED:
       That all alleged documents and articles have already been seized by the Investigating Officer. The custodial interrogation of the Applicant is no longer required for the purpose of investigation.
   
   (c) PARITY WITH CO-ACCUSED / SPECIFIC FACTS:
       [ADD GROUNDS OF PARITY, LACK OF OVERT ROLE, DISCREPANCIES IN WITNESS STATEMENTS, OR MEDICAL EXIGENCY].
   
   (d) NO RISK OF ABSCONDING OR WITNESS INTIMIDATION:
       That the Applicant is a permanent resident having deep roots in society and immovable property at the address mentioned above. There is no likelihood of the Applicant fleeing from justice or tampering with prosecution evidence.
   
   (e) READY TO FURNISH SOLVENT SURETY:
       That the Applicant is willing to abide by any stringent condition that this Hon'ble Court may deem fit and proper to impose.

P R A Y E R:
In the premises aforesaid, it is most respectfully prayed that this Hon'ble Court may graciously be pleased to:
(a) Enlarge the Applicant on Regular Bail in connection with [FIR / Crime No. ______] registered at Police Station [Police Station Name] under Sections [Sections Invoked], on such terms and conditions as this Hon'ble Court may deem fit;
(b) Pass any other or further order(s) as this Hon'ble Court may deem fit and proper in the interest of justice.

AND FOR THIS ACT OF KINDNESS, THE APPLICANT AS IN DUTY BOUND SHALL EVER PRAY.

PLACE: [CITY / PLACE]
DATED: ${today}

THROUGH:
_________________________________
[NAME OF ADVOCATE]
ADVOCATE FOR THE APPLICANT
ENROLMENT NO.: [BAR COUNCIL ENROLMENT NO.]
CHAMBER ADDRESS: [CHAMBER / OFFICE ADDRESS]
MOBILE / EMAIL: [CONTACT DETAILS]`;

      case 'Legal Notice':
        return `REGISTERED POST WITH ACKNOWLEDGEMENT DUE / SPEED POST / EMAIL
LEGAL DEMAND NOTICE

DATE: ${today}

TO:
[NAME OF ADDRESSEE / PROSPECTIVE DEFENDANT / RESPONDENT]
[DESIGNATION / FIRM / COMPANY NAME, IF APPLICABLE]
ADDRESS: [FULL POSTAL ADDRESS WITH PIN CODE]
EMAIL: [EMAIL ADDRESS]

FROM:
[NAME OF ADVOCATE]
ADVOCATE, HIGH COURT / DISTRICT COURTS
CHAMBER / OFFICE: [CHAMBER ADDRESS, CITY, PIN CODE]
CONTACT: [PHONE NUMBER / EMAIL]

UNDER INSTRUCTIONS FROM AND ON BEHALF OF MY CLIENT:
[NAME OF CLIENT / COMPLAINANT / SENDER]
[RESIDENTIAL / CORPORATE OFFICE ADDRESS]

SUBJECT: STATUTORY DEMAND NOTICE UNDER SECTION 138 OF THE NEGOTIABLE INSTRUMENTS ACT, 1881 READ WITH SECTION 420 OF THE INDIAN PENAL CODE, 1860 / SECTION 318(4) OF BHARATIYA NYAYA SANHITA, 2023.

Sir / Madam,

Under instructions from and on behalf of my client aforesaid, I hereby serve upon you this Statutory Legal Demand Notice:

1. That my client is [DESCRIBE CLIENT'S BUSINESS / OCCUPATION / IDENTITY].

2. That in discharge of your legally enforceable debt, liability, and contractual commitments towards my client, you had issued the following instrument(s):
   • Cheque No.: [CHEQUE NUMBER]
   • Dated: [DATE ON CHEQUE]
   • Amount: ₹[AMOUNT IN NUMBERS]/- (Rupees [AMOUNT IN WORDS] only)
   • Drawn On: [NAME OF BANK AND BRANCH]

3. That my client presented the said cheque for encashment through their banker, namely [Client's Bank & Branch]. However, the said cheque was returned unpaid / dishonoured vide Bank Return Memo dated [Date of Return Memo] with the statutory endorsement: "[REASON FOR DISHONOUR: E.G., 'FUNDS INSUFFICIENT' / 'ACCOUNT CLOSED' / 'PAYMENT STOPPED BY DRAWER']".

4. [USER CUSTOM INSTRUCTIONS / DETAILS OF TRANSACTION / ADMISSIONS BY RECIPIENT].

5. That by issuing the aforesaid cheque without maintaining adequate funds and failing to honour your liability, you have committed offences punishable under Section 138 of the Negotiable Instruments Act, 1881 and Section 420 IPC / Section 318(4) BNS, 2023.

6. STATUTORY REQUISITION & DEMAND:
   You are hereby called upon to pay the entire cheque amount of ₹[AMOUNT]/- along with interest @ [18%] per annum within a period of 15 (FIFTEEN) DAYS from the date of receipt of this notice, failing which my client has issued peremptory instructions to initiate criminal proceedings under Section 138 NI Act before the Competent Magistrate Court, as well as civil recovery proceedings, entirely at your sole risk, costs, and consequences.

A copy of this notice is retained in my office for future legal reference.

Yours faithfully,

_________________________________
[NAME OF ADVOCATE]
ADVOCATE FOR THE COMPLAINANT / CLIENT`;

      case 'Reply to Legal Notice':
        return `REGISTERED A.D. / SPEED POST / EMAIL
REPLY TO LEGAL NOTICE

DATE: ${today}

TO:
[NAME OF ADVOCATE WHO ISSUED THE NOTICE]
ADVOCATE, [CHAMBER / OFFICE ADDRESS]
COUNSEL FOR: [NAME OF SENDER OF THE ORIGINAL NOTICE]

RE: REPLY TO YOUR PURPORTED LEGAL NOTICE DATED [DATE OF RECEIVED NOTICE] ON BEHALF OF MY CLIENT: [NAME OF RECIPIENT / YOUR CLIENT].

Sir / Madam,

Under instructions from and on behalf of my client [Name of Client], residing at [Address], I hereby serve upon you this Reply to your notice under reference:

1. VEHEMENT DENIAL IN TOTO:
   That each and every allegation, contention, averment, and insinuation contained in your purported legal notice under reply is false, frivolous, vexatious, misconceived, and contrary to the record, and the same is vehemently denied in toto save and except what is specifically admitted herein.

2. PRELIMINARY OBJECTIONS:
   (a) NO LEGALLY ENFORCEABLE DEBT OR LIABILITY:
       That the instrument in question was never issued in discharge of any legally existing debt or liability within the meaning of Section 138 of the Negotiable Instruments Act, 1881.
   (b) MISUSE OF BLANK SECURITY CHEQUE:
       That the said cheque was handed over solely as a 'Security Instrument' in terms of [Contract / Agreement Clause] and was meant to be returned upon reconciliation of accounts.
   (c) MATERIAL BREACH COMMITTED BY YOUR CLIENT:
       [DESCRIBE MATERIAL BREACH / FAILURE OF DELIVERIES / DEFECTIVE GOODS / CONCEALMENT BY SENDER AS PER USER PROMPT].

3. REBUTTAL OF STATUTORY PRESUMPTION:
   That the statutory presumption under Sections 118 and 139 of the Negotiable Instruments Act stands completely rebutted on the contemporaneous documents, communications, and emails exchanged between the parties dated [Dates of Emails / Letters].

4. You are accordingly advised to instruct your client to unconditionally withdraw the illegal notice under reply within 7 days, failing which my client shall not hesitate to initiate appropriate civil and criminal proceedings against your client for malicious prosecution and damages.

Yours faithfully,

_________________________________
[NAME OF ADVOCATE]
ADVOCATE FOR THE RESPONDENT`;

      case 'Criminal Petition':
        return `IN THE HIGH COURT OF JUDICATURE AT [NAME OF HIGH COURT]
(INHERENT CRIMINAL JURISDICTION)
CRIMINAL MISCELLANEOUS PETITION NO. ______ OF 202...

IN THE MATTER OF:
[NAME OF PETITIONER(S)]
S/O / D/O: [PARENT'S NAME]
RESIDING AT: [RESIDENTIAL ADDRESS]
... PETITIONER(S)

VERSUS

1. STATE (GOVT. OF [STATE / UT])
   THROUGH THE STANDING COUNSEL (CRIMINAL)
   
2. [NAME OF PRIVATE COMPLAINANT / INFORMANT]
   RESIDING AT: [ADDRESS OF COMPLAINANT]
... RESPONDENTS

PETITION UNDER SECTION 482 OF THE CODE OF CRIMINAL PROCEDURE, 1973 (READ WITH SECTION 528 OF BHARATIYA NAGARIK SURAKSHA SANHITA, 2023) FOR QUASHING OF [FIR / COMPLAINT CASE NO. ______] REGISTERED AT POLICE STATION [POLICE STATION NAME] UNDER SECTIONS [SECTIONS OF IPC / BNS / SPECIAL ACTS] AND ALL CONSEQUENTIAL PROCEEDINGS EMANATING THEREFROM.

MOST RESPECTFULLY SHOWETH:

1. That the Petitioner approaches this Hon'ble Court invoking its extraordinary inherent jurisdiction to prevent abuse of the process of any Court and to secure the ends of justice.

2. SUMMARY OF THE IMPUGNED PROCEEDINGS:
   (a) That the Respondent No. 2 lodged the impugned FIR No. ______ on [Date] at Police Station [Name of Police Station] alleging commission of offences under Sections [Sections].
   (b) [BRIEF FACTUAL SYNOPSIS AND USER'S PROMPT SPECIFICS].

3. GROUNDS FOR QUASHING:
   (a) SETTLED PRINCIPLES OF STATE OF HARYANA v. BHAJAN LAL (1992 Supp (1) SCC 335):
       That the uncontroverted allegations made in the FIR and the evidence collected in support of the same do not disclose the commission of any cognizable offence against the Petitioner.
   
   (b) CRIMINAL PROCEEDINGS USED AS AN INSTRUMENT OF HARASSMENT IN PURE CIVIL DISPUTE:
       That the dispute between the parties is purely civil and contractual in nature. As repeatedly held by the Hon'ble Supreme Court in PARAMJEET BATRA v. STATE OF UTTARAKHAND (2013) 11 SCC 78 and G. SAGAR SURI v. STATE OF U.P. (2000) 2 SCC 636, criminal law cannot be set into motion for exerting undue pressure for recovery of money in civil transactions.
   
   (c) ABSENCE OF ESSENTIAL STATUTORY INGREDIENTS:
       [DETAIL WHY ESSENTIAL INGREDIENTS OF THE SECTIONS ARE NOT MET ON THE FACE OF THE RECORD].

P R A Y E R:
In view of the premises aforesaid, it is most respectfully prayed that this Hon'ble Court may be pleased to:
(a) Quash and set aside [FIR / Complaint No. ______] registered at Police Station [Police Station Name] under Sections [Sections Invoked] and all subsequent proceedings pending before the learned Trial Court;
(b) Stay further investigation / proceedings during the pendency of the present petition;
(c) Pass any further order(s) as this Hon'ble Court may deem fit and proper.

AND FOR THIS ACT OF KINDNESS, THE PETITIONER SHALL EVER PRAY.

PETITIONER THROUGH COUNSEL
_________________________________
[NAME OF ADVOCATE]
ADVOCATE FOR THE PETITIONER`;

      case 'Affidavit of Verification':
        return `IN THE COURT OF [NAME OF COURT / AUTHORITY]
AT [CITY / PLACE]
IN [CASE / PETITION NO. ______ OF 202...]

IN THE MATTER OF:
[NAME OF PETITIONER / APPLICANT] ... PETITIONER / APPLICANT
VERSUS
[NAME OF RESPONDENT] ... RESPONDENT

AFFIDAVIT OF VERIFICATION & SOLEMN AFFIRMATION

I, [FULL NAME OF DEPONENT], aged about [AGE] years, S/o / D/o / W/o Sh. [PARENT'S / SPOUSE'S NAME], residing at [FULL RESIDENTIAL ADDRESS], do hereby solemnly affirm and declare on oath as under:

1. That I am the [Petitioner / Applicant / Authorized Representative] in the accompanying [Name of Application / Petition] and am thoroughly conversant with the facts and circumstances of the case, and as such competent to swear and depose to this affidavit.

2. That the contents of paragraphs 1 to ______ of the accompanying [Petition / Application] are true and correct to my personal knowledge derived from the records, and the legal submissions stated therein are believed to be true upon legal advice received.

3. That no part of this affidavit is false and nothing material has been concealed or suppressed therefrom.

4. That the annexures filed along with the petition are true copies of their respective originals.

DEPONENT

VERIFICATION:
Verified at [Place] on this [Date: ${today}] that the contents of paragraphs 1 to 4 of the above affidavit are true and correct to my knowledge and belief. No part of it is false and nothing material has been concealed therefrom.

DEPONENT

[Solemnly affirmed before Oath Commissioner / Notary Public]`;
    }
  }

  /**
   * Generates a fully assembled legal draft combining:
   * 1. The formal court template for the draft type
   * 2. Any uploaded document context (parties, case number, court, IPC/BNS sections, summary, red flags)
   * 3. The user's specific prompt instructions or described facts
   */
  public static generateDraft(
    type: DraftType,
    options?: {
      prompt?: string;
      context?: { caseObj?: LegalCase; dossier?: LegalDossier; customTitle?: string };
      isTemplateOnly?: boolean;
    }
  ): DraftDocument {
    const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    const id = `draft-${Date.now()}`;
    const prompt = options?.prompt?.trim() || '';
    const isTemplateOnly = options?.isTemplateOnly || (!prompt && !options?.context?.dossier && !options?.context?.caseObj);

    // If pure template is requested with no prompt and no document context:
    if (isTemplateOnly) {
      const templateContent = this.getBlankTemplate(type);
      return {
        id,
        title: `${type} (Template Format)`,
        draftType: type,
        content: templateContent,
        metadata: {
          courtName: "[NAME OF COURT / AUTHORITY]",
          parties: "[PETITIONER / APPLICANT] v. [RESPONDENT]",
          sectionsInvoked: [],
          dateGenerated: today,
          lastModified: today
        }
      };
    }

    // Extract intelligence from uploaded document or linked case
    const dossier = options?.context?.dossier;
    const caseObj = options?.context?.caseObj;

    const partiesList = caseObj?.masterParties || dossier?.parties || [];
    
    // Determine party roles
    let partyApplicant = "[APPLICANT / PETITIONER NAME]";
    let partyRespondent = "[RESPONDENT / STATE]";

    const accusedParty = partiesList.find(p => /accused|petitioner|applicant|defendant/i.test(p.role || ''));
    const complainantParty = partiesList.find(p => /complainant|informant|state|respondent|prosecution/i.test(p.role || ''));

    if (accusedParty) {
      partyApplicant = accusedParty.name;
    } else if (partiesList.length > 0) {
      partyApplicant = partiesList[0].name;
    }

    if (complainantParty) {
      partyRespondent = complainantParty.name;
    } else if (partiesList.length > 1) {
      partyRespondent = partiesList[1].name;
    }

    const caseNo = caseObj?.caseNumber || dossier?.caseNumber || "[CASE / FIR NO. ______]";
    const court = caseObj?.jurisdiction || dossier?.courtOrAuthority || "[NAME OF COMPETENT COURT]";

    const sectionsList = (caseObj?.cumulativeSections.map(s => s.normalizedSection) || 
                          dossier?.validatedSections.map(s => s.normalizedSection) || []);
    const sectionsText = sectionsList.length > 0 ? sectionsList.join(', ') : "[APPLICABLE SECTIONS UNDER IPC / BNS]";

    const docSummary = dossier?.executiveSummary || caseObj?.primarySubject || "";
    const issuesOrInconsistencies: string[] = [
      ...(dossier?.legalIssues || []),
      ...(caseObj?.inconsistencies?.map(i => i.explanation) || []),
      ...(dossier?.missingInformation?.map(m => `${m.field}: ${m.description}`) || [])
    ];

    // Synthesize content based on template structure + contextual analysis + user prompt
    let content = "";
    const title = options?.context?.customTitle || `${type} - ${partyApplicant} v. ${partyRespondent}`;

    switch (type) {
      case 'Bail Application': {
        const customGroundsSection = prompt 
          ? `\n   (e) SPECIFIC GROUNDS STATED BY APPLICANT:\n       ${prompt.split('\n').map(l => `       ${l}`).join('\n')}` 
          : '';

        const inconsistenciesGround = issuesOrInconsistencies.length > 0 
          ? `\n   (d) MATERIAL ISSUES & DISCREPANCIES IN PROSECUTION CASE:\n       ${issuesOrInconsistencies.slice(0, 3).map(issue => `As noted from the record: ${issue}`).join(';\n       ')}.` 
          : '';

        content = `IN THE COURT OF THE SESSIONS JUDGE / HON'BLE HIGH COURT AT ${court.toUpperCase()}
BAIL APPLICATION NO. ______ OF 202...

IN THE MATTER OF:
${partyApplicant.toUpperCase()}
RESIDING AT: [RESIDENTIAL ADDRESS]
... APPLICANT / ACCUSED

VERSUS

STATE (GOVT. OF NCT OF DELHI / STATE)
THROUGH: STATION HOUSE OFFICER / PUBLIC PROSECUTOR
POLICE STATION: ${dossier?.documentSpecific?.policeStation || "[NAME OF POLICE STATION]"}
... RESPONDENT

APPLICATION UNDER SECTION 439 OF THE CODE OF CRIMINAL PROCEDURE, 1973 (READ WITH SECTION 483 OF BHARATIYA NAGARIK SURAKSHA SANHITA, 2023) FOR GRANT OF REGULAR BAIL IN ${caseNo} REGISTERED UNDER SECTIONS: ${sectionsText}.

MOST RESPECTFULLY SHOWETH:

1. That the Applicant is a law-abiding citizen of India, having clean antecedents, and has been falsely implicated in the present case ${caseNo}.

2. STATEMENT OF FACTS & CONTEXTUAL BACKGROUND:
   (a) That the present FIR was registered alleging offences under Sections ${sectionsText}.
   (b) Factual Narrative: ${docSummary || "[NO PRIOR DOCUMENT SUMMARY - REFER TO APPLICANT PROMPT]"}.
   (c) That the Applicant has fully cooperated with all summons and investigatory queries.

3. GROUNDS FOR REGULAR BAIL:
   (a) SATENDER KUMAR ANTIL PRINCIPLES:
       That pretrial detention is not punitive in nature. In Satender Kumar Antil v. CBI (2022) 10 SCC 51, the Hon'ble Supreme Court reiterated that bail is the rule and jail is the exception.
   (b) INVESTIGATION COMPLETE & DOCUMENTARY NATURE:
       That the key documents have already been collected. Custodial interrogation of the Applicant is no longer required.
   (c) ABSENCE OF FLIGHT RISK & ROOTS IN SOCIETY:
       The Applicant has permanent residence, family, and deep roots in the jurisdiction, with no propensity to evade the course of justice.${inconsistenciesGround}${customGroundsSection}

4. That the Applicant undertakes to abide by all conditions imposed by this Hon'ble Court and is ready to furnish solvent local sureties.

P R A Y E R:
In the premises aforesaid, it is most respectfully prayed that this Hon'ble Court may graciously be pleased to:
(a) Enlarge the Applicant on Regular Bail in connection with ${caseNo} registered under Sections ${sectionsText} on terms deemed just;
(b) Pass any other or further order(s) as this Hon'ble Court may deem fit.

APPLICANT THROUGH COUNSEL
DATED: ${today}
ADVOCATE FOR THE APPLICANT`;
        break;
      }

      case 'Legal Notice': {
        const promptNote = prompt ? `\n4. FURTHER PARTICULARS & INSTRUCTIONS:\n   ${prompt}\n` : '';

        content = `REGISTERED POST WITH A.D. / SPEED POST
STATUTORY LEGAL NOTICE

DATE: ${today}

TO:
${partyRespondent.toUpperCase()}
ADDRESS: [POSTAL ADDRESS]

FROM:
ADVOCATE [COUNSEL NAME]
CHAMBER: [OFFICE ADDRESS]
ON BEHALF OF CLIENT: ${partyApplicant.toUpperCase()}

SUBJECT: STATUTORY DEMAND NOTICE UNDER SECTION 138 OF THE NEGOTIABLE INSTRUMENTS ACT, 1881 READ WITH ${sectionsText}.

Sir / Madam,

Under instructions from and on behalf of my client ${partyApplicant}, I hereby serve upon you this Statutory Demand Notice:

1. That my client had entered into commercial dealings with you wherein you incurred legally enforceable liabilities in ${caseNo}.
2. Summary of Claim: ${docSummary || "[STATEMENT OF TRANSACTION]"}.
3. In discharge of your liability, the instrument issued by you stood dishonoured upon presentation.${promptNote}
4. DEMAND: You are hereby called upon to liquidate and pay the full outstanding amount within 15 (FIFTEEN) DAYS of receipt of this notice, failing which criminal proceedings under Section 138 NI Act and ${sectionsText} shall be instituted before the Competent Court at your sole risk and costs.

Yours faithfully,

_________________________________
ADVOCATE FOR THE COMPLAINANT`;
        break;
      }

      case 'Reply to Legal Notice': {
        const rebuttalPrompt = prompt ? `\n3. SPECIFIC DEFENSES & FACTUAL REBUTTAL:\n   ${prompt}\n` : '';

        content = `REGISTERED POST WITH A.D. / SPEED POST
REPLY TO LEGAL NOTICE

DATE: ${today}

TO:
ADVOCATE FOR ${partyApplicant.toUpperCase()}
[COUNSEL ADDRESS]

RE: REPLY TO NOTICE IN RELATION TO ${caseNo} ON BEHALF OF: ${partyRespondent.toUpperCase()}.

Sir / Madam,

Under instructions from my client ${partyRespondent}, I serve this reply to your legal notice:

1. All allegations, claims, and demands set forth in your notice under reply are baseless, contrary to facts, and vehemently denied in toto.
2. Context of Dispute: ${docSummary || "The transactions between the parties were subject to full reconciliation of mutual accounts."}.${rebuttalPrompt}
3. The statutory presumptions under the Negotiable Instruments Act stand rebutted by contemporaneous records. No legally enforceable debt exists in the manner alleged.
4. You are accordingly requested to advise your client to withdraw the notice under reply within 7 days.

Yours faithfully,

_________________________________
ADVOCATE FOR THE RESPONDENT`;
        break;
      }

      case 'Criminal Petition': {
        const customQuashingGrounds = prompt ? `\n   (d) PETITIONER'S SPECIFIC GROUNDS:\n       ${prompt}` : '';

        content = `IN THE HIGH COURT OF JUDICATURE AT ${court.toUpperCase()}
(INHERENT CRIMINAL JURISDICTION)
CRIMINAL MISCELLANEOUS PETITION NO. ______ OF 202...

IN THE MATTER OF:
${partyApplicant.toUpperCase()} ... PETITIONER
VERSUS
STATE & ${partyRespondent.toUpperCase()} ... RESPONDENTS

PETITION UNDER SECTION 482 Cr.P.C. / SECTION 528 BNS SANHITA FOR QUASHING OF ${caseNo} REGISTERED UNDER SECTIONS ${sectionsText} AND ALL PROCEEDINGS EMANATING THEREFROM.

MOST RESPECTFULLY SHOWETH:

1. The Petitioner invokes the inherent jurisdiction of this Hon'ble Court to prevent manifest abuse of the process of law.
2. Background: ${docSummary || "The proceedings arise out of allegations which are inherently civil and contractual in nature."}.
3. GROUNDS FOR QUASHING:
   (a) Bhajan Lal Guidelines: The allegations even if taken at face value do not prima facie constitute the offences alleged.
   (b) Criminal law cannot be used as an engine of coercion for civil recoveries (Paramjeet Batra v. State of Uttarakhand).
   (c) Sections Invoked: The essential ingredients of ${sectionsText} are absent on the record.${customQuashingGrounds}

P R A Y E R:
It is most respectfully prayed that this Hon'ble Court may graciously quash ${caseNo} and stay all consequential proceedings.

PETITIONER THROUGH COUNSEL
DATED: ${today}`;
        break;
      }

      case 'Affidavit of Verification': {
        content = `AFFIDAVIT OF VERIFICATION & SOLEMN AFFIRMATION
IN THE MATTER OF: ${partyApplicant.toUpperCase()} v. ${partyRespondent.toUpperCase()} (${caseNo})

I, ${partyApplicant}, aged about [Age] years, residing at [Address], do hereby solemnly affirm and state as under:

1. That I am the Deponent in the accompanying pleading and am fully conversant with the facts of the case.
2. Narrative & Matters of Fact: ${prompt || docSummary || "The contents of the accompanying petition are true to my knowledge and record."}.
3. That nothing material has been concealed therefrom.

DEPONENT

VERIFICATION:
Verified at [Place] on ${today} that the contents above are true and correct.

DEPONENT`;
        break;
      }
    }

    return {
      id,
      title,
      draftType: type,
      linkedCaseId: caseObj?.id || dossier?.id,
      content,
      metadata: {
        courtName: court,
        parties: `${partyApplicant} vs. ${partyRespondent}`,
        sectionsInvoked: sectionsList,
        dateGenerated: today,
        lastModified: today
      }
    };
  }
}
