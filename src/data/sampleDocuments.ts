import { DocumentType } from '../types/legal';

export interface SampleLegalDocument {
  id: string;
  name: string;
  type: DocumentType;
  caseGroup?: string;
  fileSize: string;
  pageCount: number;
  date: string;
  summary: string;
  rawText: string;
  pages: { pageNumber: number; text: string }[];
}

export const SAMPLE_DOCUMENTS: SampleLegalDocument[] = [
  {
    id: "doc-fir-01",
    name: "FIR_No_248_2023_PS_Connaught_Place.pdf",
    type: "FIR",
    caseGroup: "State of NCT of Delhi v. Vikramaditya Singhania & Ors.",
    fileSize: "184 KB",
    pageCount: 2,
    date: "2023-04-12",
    summary: "First Information Report registered at P.S. Connaught Place on complaint of M/s Indus Crest Capital regarding fraudulent inducement and diversion of ₹4.85 Crores under Sections 420, 406, 120B IPC.",
    pages: [
      {
        pageNumber: 1,
        text: `FORM NO. 1 - FIRST INFORMATION REPORT
(Under Section 154 Cr.P.C. / Rule 5.1 Delhi Police Rules)

1. District: New Delhi | Police Station: Connaught Place | Year: 2023
   FIR No.: 0248/2023 | Date & Time of FIR: 12/04/2023 at 14:30 Hours

2. Act & Sections:
   (i) Act: Indian Penal Code (IPC), 1860 - Section 420 (Cheating and dishonestly inducing delivery of property)
   (ii) Act: Indian Penal Code (IPC), 1860 - Section 406 (Criminal breach of trust)
   (iii) Act: Indian Penal Code (IPC), 1860 - Section 120B (Criminal conspiracy)

3. Occurrence of Offence:
   Day: Monday | Date: 10/04/2023 | Time: Between 11:00 Hours and 17:30 Hours
   Place of Occurrence: Corporate Suites, Barakhamba Road, Connaught Place, New Delhi

4. Type of Information: Written Complaint dated 11/04/2023
   General Diary Reference Entry No.: 44A, dated 12/04/2023

5. Complainant / Informant Details:
   Name: Alok Vardhan, Authorized Signatory & Chief Financial Officer
   Organization: M/s Indus Crest Capital Advisors Pvt. Ltd.
   Address: 8th Floor, Statesman House, Barakhamba Road, New Delhi - 110001
   Contact: +91-98110-XXXXX`
      },
      {
        pageNumber: 2,
        text: `6. Details of Known / Suspected / Accused Persons with full particulars:
   (1) Vikramaditya Singhania, Managing Director, M/s Singhania Logistics Infra Ltd., R/o 14 Aurangzeb Lane, New Delhi.
   (2) Sunita Singhania, Director, M/s Singhania Logistics Infra Ltd.
   (3) Unknown Associates and Bank Intermediaries.

7. Brief Facts / Contents of Information:
   The complainant company was induced by accused Vikramaditya Singhania through misrepresentations in loan-cum-pledge documents dated 15/01/2023 to disburse a secured credit facility of ₹4,85,00,000/- (Rupees Four Crores Eighty Five Lakhs) into Escrow Account No. 00481020003412. On 10/04/2023, the complainant discovered that the underlying warehouse receipts and hypothecated stock in Sonipat were forged, non-existent, and the funds had been diverted to shell entities.
   Cognizable offence disclosed under Section 420, 406, 120B IPC. Case registered.

8. Investigating Officer Assigned: Inspector Devender Rawat, Badge No. D-3419, P.S. Connaught Place.
   Signature & Seal of Officer-in-Charge: Inspector Devender Rawat [Signed]`
      }
    ],
    rawText: ""
  },
  {
    id: "doc-cs-01",
    name: "Police_Charge_Sheet_No_62_2023.pdf",
    type: "Charge Sheet",
    caseGroup: "State of NCT of Delhi v. Vikramaditya Singhania & Ors.",
    fileSize: "320 KB",
    pageCount: 3,
    date: "2023-09-28",
    summary: "Final Police Report under Section 173 CrPC filed before Chief Metropolitan Magistrate, Patiala House Courts. Investigating Agency charges Vikramaditya Singhania under Sections 420, 406, 467, 468, 471, 120B IPC.",
    pages: [
      {
        pageNumber: 1,
        text: `IN THE COURT OF CHIEF METROPOLITAN MAGISTRATE, PATIALA HOUSE COURTS, NEW DELHI
FINAL REPORT / POLICE CHARGE SHEET UNDER SECTION 173 Cr.P.C.

Police Station: Connaught Place, New Delhi
FIR No.: 0248/2023 dated 12/04/2023
Charge Sheet No.: 62/2023 | Date of Filing: 28/09/2023

STATE (NCT OF DELHI) THROUGH INSPECTOR DEVENDER RAWAT
VERSUS
VIKRAMADITYA SINGHANIA & ORS.

1. Sections of Law in Final Report:
   Sections 420, 406, 467, 468, 471 and 120-B of the Indian Penal Code, 1860.
   [Note: Sections 467, 468, 471 added during investigation upon forensic discovery of fabricated warehouse receipts].

2. Status of Accused:
   (i) Accused No. 1: Vikramaditya Singhania - In Judicial Custody (Arrested on 18/04/2023).
   (ii) Accused No. 2: Sunita Singhania - Not Arrested (Joined investigation pursuant to interim protection).`
      },
      {
        pageNumber: 2,
        text: `3. Investigation Findings & Chain of Evidence:
   (a) Bank trail confirms transfer of ₹4.85 Crores from Complainant's account into Escrow on 18/01/2023, followed by 14 RTGS transactions to third-party accounts lacking legitimate commercial basis.
   (b) Forensic Science Laboratory (FSL) Rohini Report No. FSL-2023/DOC/7812 confirms that signatures of warehouse manager Satish Grover were scanned and digitally forged.
   (c) Digital forensic extraction of email communications between Accused No. 1 and accountant reveals premeditated scheme. Certificate under Section 65B of the Indian Evidence Act, 1872 is filed as Annexure P-18.`
      },
      {
        pageNumber: 3,
        text: `4. List of Prosecution Witnesses (PW):
   - PW-1: Alok Vardhan (Complainant / CFO)
   - PW-2: Satish Grover (Warehouse In-Charge, Sonipat)
   - PW-3: Rameshwar Nath (Nodal Officer, HDFC Bank)
   - PW-4: Dr. K.K. Bansal (Forensic Document Examiner, FSL Rohini)
   - PW-5: Inspector Devender Rawat (Investigating Officer)

5. Prayer:
   It is respectfully prayed that this Hon'ble Court may be pleased to take cognizance of offences punishable under Sections 420, 406, 467, 468, 471, 120B IPC against the accused persons and issue process.
   Submitted by: Inspector Devender Rawat, IO [Signed & Sealed]`
      }
    ],
    rawText: ""
  },
  {
    id: "doc-bail-01",
    name: "Bail_Order_HC_Delhi_Crl_MB_1492_2023.pdf",
    type: "Bail Order",
    caseGroup: "State of NCT of Delhi v. Vikramaditya Singhania & Ors.",
    fileSize: "210 KB",
    pageCount: 2,
    date: "2023-11-15",
    summary: "Order of the High Court of Delhi in Bail Application Crl. M.B. No. 1492/2023 granting regular bail to Vikramaditya Singhania under Section 439 CrPC subject to deposit of ₹1.5 Crore and surrender of passport.",
    pages: [
      {
        pageNumber: 1,
        text: `IN THE HIGH COURT OF DELHI AT NEW DELHI
(CRIMINAL APPELLATE / SPECIAL JURISDICTION)
BAIL APPLICATION NO. 1492 OF 2023

IN THE MATTER OF:
VIKRAMADITYA SINGHANIA ... APPLICANT / ACCUSED
S/O SH. OM PRAKASH SINGHANIA
THROUGH SENIOR ADVOCATE MR. HARISH SALVE & ADVOCATE ANAND MISHRA

VERSUS

STATE (GOVT. OF NCT OF DELHI) ... RESPONDENT
THROUGH MR. SANJAY LAO, STANDING COUNSEL (CRIMINAL)
AND
M/S INDUS CREST CAPITAL ADVISORS PVT. LTD. ... COMPLAINANT / INTERVENOR

CORAM:
HON'BLE MR. JUSTICE MANOJ KUMAR OHRI

ORDER DATED: 15TH NOVEMBER, 2023`
      },
      {
        pageNumber: 2,
        text: `1. The applicant seeks regular bail under Section 439 of the Code of Criminal Procedure, 1973 in FIR No. 248/2023 registered at P.S. Connaught Place under Sections 420/406/467/468/471/120B IPC.
2. The applicant has been in judicial custody since 18th April, 2023 (serving over 6 months and 27 days). The investigation stands completed and the charge sheet has already been filed on 28th September, 2023.
3. Learned Senior Counsel for the applicant submits that the dispute is predominantly of a commercial nature arising out of a financial transaction. Relying upon Satender Kumar Antil v. CBI (2022) 10 SCC 51 and Sanjay Chandra v. CBI (2012) 1 SCC 40, it is argued that custody cannot be prolonged as punitive pretrial detention.
4. Operative Order:
   Considering that the charge sheet is filed, evidence is documentary, and applicant has clean antecedents, the applicant Vikramaditya Singhania is admitted to regular bail subject to:
   (a) Furnishing a personal bond of ₹5,00,000/- with two solvent sureties of like amount;
   (b) Deposit of ₹1,50,00,000/- (Rupees One Crore Fifty Lakhs) with the Registrar General of this Court within 4 weeks;
   (c) Surrender of passport before the Trial Court and prohibition on leaving the country without prior permission;
   (d) Not contacting or influencing any prosecution witnesses.
Application disposed of.`
      }
    ],
    rawText: ""
  },
  {
    id: "doc-jdg-01",
    name: "Supreme_Court_Criminal_Appeal_984_2024.pdf",
    type: "Judgment",
    caseGroup: "State of NCT of Delhi v. Vikramaditya Singhania & Ors.",
    fileSize: "440 KB",
    pageCount: 3,
    date: "2024-03-22",
    summary: "Landmark Judgment of the Supreme Court of India in Criminal Appeal No. 984/2024 upholding bail with modified conditions, resolving interplay between commercial defaults and Section 420/467 IPC.",
    pages: [
      {
        pageNumber: 1,
        text: `REPORTABLE
IN THE SUPREME COURT OF INDIA
CRIMINAL APPELLATE JURISDICTION
CRIMINAL APPEAL NO. 984 OF 2024
(Arising out of SLP (Crl.) No. 11204 of 2023)

M/S INDUS CREST CAPITAL ADVISORS PVT. LTD. ... APPELLANT(S)
VERSUS
VIKRAMADITYA SINGHANIA & ANR. ... RESPONDENT(S)

BENCH:
HON'BLE MR. JUSTICE B.R. GAVAI
HON'BLE MR. JUSTICE SANDEEP MEHTA

JUDGMENT DATED: 22ND MARCH, 2024`
      },
      {
        pageNumber: 2,
        text: `J U D G M E N T

SANDEEP MEHTA, J.:
1. Leave granted.
2. This appeal challenges the final order dated 15.11.2023 passed by the High Court of Delhi in Bail Application No. 1492 of 2023, whereby respondent No. 1 Vikramaditya Singhania was enlarged on regular bail in FIR No. 248/2023 PS Connaught Place under Sections 420, 406, 467, 468, 471 and 120B of the Indian Penal Code, 1860.

3. The appellant-complainant contends that the High Court committed grave error in treating a premeditated forgery involving forged warehouse receipts as a simple civil dispute. Reliance is placed on P. Chidambaram v. Directorate of Enforcement (2019) 9 SCC 24 and State of Haryana v. Bhajan Lal (1992 Supp (1) SCC 335).

4. Legal Issue Formulated:
   Whether in an economic offence where a charge sheet has been filed and relevant documentary records seized, the High Court erred in granting bail under Section 439 Cr.P.C.?`
      },
      {
        pageNumber: 3,
        text: `5. Ratio Decidendi and Analysis:
   We have carefully perused the record. While economic offences have deep societal impact, bail cannot be withheld as a measure of pre-trial punishment. As held in Satender Kumar Antil (supra) and Arnesh Kumar (supra), when the investigation is concluded, chargesheet is before the Magistrate, and the evidence is secured, liberty under Article 21 must receive primacy.
   At the same time, onerous pre-deposit conditions exceeding statutory thresholds must not render bail illusory.

6. Conclusion & Operative Order:
   We find no reason to interfere with the discretion exercised by the High Court in granting bail. However, to safeguard the trial, we enhance the personal bond to ₹10,00,000/- and direct the Trial Court to expedite trial proceedings under Section 309 Cr.P.C.
   Appeal is dismissed accordingly.`
      }
    ],
    rawText: ""
  },
  {
    id: "doc-notice-01",
    name: "Legal_Notice_Section_138_NI_Act_Cheque_Bounce.pdf",
    type: "Legal Notice",
    fileSize: "160 KB",
    pageCount: 2,
    date: "2024-01-10",
    summary: "Statutory Demand Notice under Section 138 read with Section 142 of the Negotiable Instruments Act, 1881 issued by Senior Advocate for dishonour of Cheque No. 491028 for ₹75,00,000/- due to 'Funds Insufficient'.",
    pages: [
      {
        pageNumber: 1,
        text: `REGISTERED A.D. / SPEED POST / LEGAL NOTICE
DATE: 10TH JANUARY, 2024

TO:
M/S APEX INFRASTRUCTURE DEVELOPERS LTD.
THROUGH MANAGING DIRECTOR MR. KUNAL AGGARWAL
OFFICE AT: 42, NEHRU PLACE COMMERCIAL COMPLEX, NEW DELHI - 110019

FROM:
RAKESH SHARMA, ADVOCATE
CHAMBER NO. 412, LAWYERS CHAMBERS, DELHI HIGH COURT, NEW DELHI
ON BEHALF OF MY CLIENT: M/S VORTEX METALS & ALLOYS PVT. LTD.

SUBJECT: STATUTORY DEMAND NOTICE UNDER SECTION 138 READ WITH SECTION 142 OF THE NEGOTIABLE INSTRUMENTS ACT, 1881 (AS AMENDED)`
      },
      {
        pageNumber: 2,
        text: `Sir / Madam,
Under instructions and on behalf of my client M/s Vortex Metals & Alloys Pvt. Ltd., having its registered office at Okhla Industrial Area Phase-III, New Delhi, I hereby serve upon you this Statutory Legal Notice:

1. My client supplied high-grade industrial structural steel under Purchase Order PO/2023/881 dated 14/09/2023. Total invoice value amounted to ₹75,00,000/- (Rupees Seventy Five Lakhs Only).
2. Towards discharge of your legally enforceable debt and liability, you issued Cheque No. 491028 dated 15/12/2023 drawn on ICICI Bank, Connaught Place Branch in the sum of ₹75,00,000/-.
3. My client presented the said cheque through State Bank of India, Okhla Branch. However, the said cheque was returned unpaid vide Bank Return Memo dated 28/12/2023 with the endorsement: "FUNDS INSUFFICIENT".
4. DEMAND: You are hereby called upon to pay the outstanding sum of ₹75,00,000/- within 15 (fifteen) days from the receipt of this notice, failing which my client shall initiate criminal prosecution against you under Section 138 of the Negotiable Instruments Act and Section 420 IPC, holding you liable for imprisonment up to two years and fine up to twice the cheque amount.
Yours faithfully,
Rakesh Sharma, Advocate [Advocate on Record]`
      }
    ],
    rawText: ""
  },
  {
    id: "doc-contract-01",
    name: "Master_Software_License_Indemnity_Agreement.pdf",
    type: "Contract",
    fileSize: "290 KB",
    pageCount: 3,
    date: "2023-06-01",
    summary: "Bilateral Commercial Agreement governing enterprise AI software licensing, intellectual property ownership, confidentiality, limitation of liability, and Mumbai arbitration seat.",
    pages: [
      {
        pageNumber: 1,
        text: `MASTER SOFTWARE LICENSE & SERVICES AGREEMENT

This Master Agreement is entered into on 1st day of June, 2023 ("Effective Date") at Mumbai, India:

BETWEEN:
LEXISPECTRA TECHNOLOGIES PRIVATE LIMITED, a company incorporated under the Companies Act, 2013, having CIN U72200MH2021PTC369123 and registered office at BKC, Bandra East, Mumbai - 400051 (hereinafter "Licensor")
AND
BHARAT WEALTH CAPITAL MANAGEMENT LIMITED, having CIN L65920MH2010PLC201948 and registered office at Nariman Point, Mumbai - 400021 (hereinafter "Customer / Licensee").

1. SCOPE OF LICENSE & SERVICES
Subject to the terms herein, Licensor grants Customer a non-exclusive, non-transferable, enterprise license to access and utilize the LexiSpectra Legal Intelligence Platform for authorized legal document processing across India.`
      },
      {
        pageNumber: 2,
        text: `2. INTELLECTUAL PROPERTY & DATA PRIVACY
Customer retains all ownership and title in Customer Data uploaded into the platform. Licensor shall maintain strict confidentiality under the Information Technology Act, 2000 and Digital Personal Data Protection Act, 2023.

3. INDEMNIFICATION & LIABILITY CAP
(a) Licensor shall defend and indemnify Customer against third-party IP infringement claims arising directly from authorized platform use.
(b) Except for willful misconduct or breach of confidentiality, neither party's aggregate liability shall exceed the total fees paid by Customer in the twelve (12) months preceding the claim.

4. TERM & TERMINATION
Either party may terminate this Agreement: (i) for convenience upon sixty (60) days prior written notice; or (ii) immediately upon written notice if the other party breaches a material obligation and fails to cure within thirty (30) days.`
      },
      {
        pageNumber: 3,
        text: `5. GOVERNING LAW & DISPUTE RESOLUTION
5.1 This Agreement shall be governed by and construed in accordance with the substantive laws of India.
5.2 Any dispute, controversy or claim arising out of or relating to this Agreement shall be referred to and finally resolved by arbitration administered under the Arbitration and Conciliation Act, 1996.
5.3 The seat and venue of arbitration shall be Mumbai, India. The tribunal shall consist of a sole arbitrator appointed mutually by the parties. Proceedings shall be conducted in English.
5.4 Subject to arbitration, the Courts of Mumbai shall have exclusive supervisory jurisdiction.

IN WITNESS WHEREOF, the parties hereto have executed this Agreement by their duly authorized representatives.
For Licensor: Arjun Malhotra, Director [Signed]
For Customer: Priya Ramanathan, Head of Operations [Signed]`
      }
    ],
    rawText: ""
  }
];

// Populate sample documents rawText from page segments
for (const doc of SAMPLE_DOCUMENTS) {
  doc.rawText = doc.pages.map(p => `--- PAGE ${p.pageNumber} ---\n${p.text}`).join('\n\n');
}
