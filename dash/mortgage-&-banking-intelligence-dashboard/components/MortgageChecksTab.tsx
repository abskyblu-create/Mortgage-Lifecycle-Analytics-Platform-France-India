import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  Search, 
  BarChart, 
  CheckCircle2, 
  AlertCircle, 
  Download,
  ChevronDown,
  Globe2,
  Activity,
  Layers,
  Info
} from 'lucide-react';
import { MortgageCheck } from '../types';

const RAW_DATA = `jurisdiction,phase_order,phase_name,check_order,check_name,check_category,required_evidence,is_mandatory,notes
India,1,Onboarding & Documentation,1,KYC (Identity + Address) verification,KYC/AML,"PAN, Aadhaar/Passport/Driving License, photo, address proof",1,Basic onboarding KYC
India,1,Onboarding & Documentation,2,AML / Sanctions / PEP screening,KYC/AML,Screening evidence / system logs / declaration,1,As per AML policy
India,1,Onboarding & Documentation,3,Credit bureau check (CIBIL/Experian/Equifax/CRIF),Credit,"Bureau report(s), score, enquiry history",1,Used for eligibility and risk grading
India,1,Onboarding & Documentation,4,Income proof collection,Income,"Salary slips/Form 16/ITR, bank statements (typically 6–12 months)",1,Salaried vs self-employed document set differs
India,1,Onboarding & Documentation,5,Employment / Business verification (basic),Income,"Employer confirmation / ID card / business proofs (GST, invoices) if applicable",1,Initial verification before field checks
India,1,Onboarding & Documentation,6,Bank statement analysis (repayment behavior & obligations),Credit,Account statements; EMI history; bounce/return markers; existing loans,1,Helps assess stability and hidden obligations
India,1,Onboarding & Documentation,7,Existing loan obligation check (DTI/FOIR estimation),Credit,Obligation summary from bureau + bank statements,1,Compute FOIR/DTI as per policy
India,1,Onboarding & Documentation,8,Applicant profile & eligibility assessment,Credit,"Age, tenure fitment, income eligibility worksheet, program eligibility",1,Pre-check before processing fees/sanction steps
India,1,Onboarding & Documentation,9,Document authenticity / consistency checks,Fraud,Cross-check names/DOB/address; mismatch log; verification notes,1,Catch discrepancies early
India,1,Onboarding & Documentation,10,Consent capture for bureau & processing,Compliance,Signed consent form / digital consent record,1,Mandatory for bureau pulls and processing
India,1,Onboarding & Documentation,11,Co-applicant/Guarantor identification (if applicable),KYC/AML,KYC docs + relationship proof; consent,0,Case-dependent
India,1,Onboarding & Documentation,12,Initial property details capture (basic),Property,"Property address, seller/builder details, preliminary docs if available",0,Full due diligence happens in later phases
India,2,Pre-Sanction Verification,1,Residence verification (field visit),Verification,"Residence visit report, verifier notes, photos/geo-tag if policy allows",1,"Confirm address, stability, and occupancy"
India,2,Pre-Sanction Verification,2,Office / workplace verification (for salaried),Verification,Office visit report or HR confirmation notes; employment proof re-check,0,Depends on risk tier/policy
India,2,Pre-Sanction Verification,3,Business verification (for self-employed),Verification,Business premises visit report; GST/business proofs; cashflow indicators,0,Case-dependent; common for self-employed
India,2,Pre-Sanction Verification,4,Neighbour / local reference checks,Verification,Reference names + contact notes; neighbour feedback summary,0,Used as fraud-screen in some cases
India,2,Pre-Sanction Verification,5,Property site visit (pre-sanction),Property,Property inspection report; construction stage notes; photos if policy,1,"Validate existence, stage of construction, and basic suitability"
India,2,Pre-Sanction Verification,6,Property mapping / address validation,Property,Map pin/location proof; site sketch; landmark validation notes,0,More common in high-fraud geographies
India,2,Pre-Sanction Verification,7,Builder / seller profile check (basic),Property,Builder/seller details; reputation notes; preliminary checks if applicable,0,Important for under-construction / developer tie-ups
India,2,Pre-Sanction Verification,8,Fraud red-flag screening (field findings),Fraud,Red-flag checklist; discrepancies log; escalation notes,1,Mismatch handling before credit decision
India,2,Pre-Sanction Verification,9,Pre-sanction report (PSR) preparation,Process,PSR document; verifier sign-off; supporting attachments,1,Consolidates verification findings
India,2,Pre-Sanction Verification,10,Policy exception identification (if any),Credit,Exception note; compensating factors; approval authority reference,0,Only if case deviates from policy
India,2,Pre-Sanction Verification,11,Tele-verification / welcome call (pre-sanction),Verification,Call log/record reference; answers captured; discrepancy notes,0,Often used as an additional identity/fraud check
India,2,Pre-Sanction Verification,12,Re-validation of documents (random/sample checks),Fraud,Re-check notes; verification source logs,0,Risk-based / sample-based
India,3,Credit Approval & Legal Due Diligence,1,Credit appraisal & risk grading,Credit,"Appraisal note, scorecard outputs, FOIR/DTI calculation sheet, policy program mapping",1,Core credit decision document
India,3,Credit Approval & Legal Due Diligence,2,Loan file creation & document indexing,Process,"File checklist, document index, missing-doc tracker",1,Ensures completeness and auditability
India,3,Credit Approval & Legal Due Diligence,3,Technical valuation (property inspection by engineer),Property,"Technical valuation report, layout/plan checks, property photos (if policy)",1,Confirms property condition and suitability
India,3,Credit Approval & Legal Due Diligence,4,Market valuation / price reasonableness check,Property,"Market valuation report, comparable sales, valuation rationale",1,Used for LTV and collateral adequacy
India,3,Credit Approval & Legal Due Diligence,5,Legal title search & legal opinion,Legal,"Advocate legal report, title chain summary, risk flags, recommended conditions",1,"Checks ownership, title clarity, litigations"
India,3,Credit Approval & Legal Due Diligence,6,Encumbrance / registry checks (Sub-Registrar / EC),Legal,"Encumbrance Certificate (EC) / search report, registry extracts",1,Confirms no existing charges/claims (as per available records)
India,3,Credit Approval & Legal Due Diligence,7,KYC/credit discrepancies resolution,Fraud,"Discrepancy log, clarification docs, approval notes",1,Resolve mismatches before sanction
India,3,Credit Approval & Legal Due Diligence,8,Guarantor / co-applicant evaluation (if required),Credit,"Guarantor KYC, bureau check, income proof, relationship proof",0,Case-dependent: risk policy and program
India,3,Credit Approval & Legal Due Diligence,9,Final eligibility & sanction amount confirmation,Credit,"Sanction computation sheet, LTV compliance, repayment schedule draft",1,Final validation before sanction letter
India,3,Credit Approval & Legal Due Diligence,10,Approval authority / delegation of powers (DoP) compliance,Compliance,"DoP matrix reference, approver sign-off, exception approvals if any",1,Ensures correct approving authority
India,3,Credit Approval & Legal Due Diligence,11,Sanction letter preparation (with conditions precedent),Process,"Sanction letter, CP list, acceptance record",1,CPs must be tracked for disbursement readiness
India,3,Credit Approval & Legal Due Diligence,12,Negative list / internal delinquency check,Credit,"Internal system check, prior delinquency flags, fraud watchlist results",0,Depends on lender controls; recommended
India,3,Credit Approval & Legal Due Diligence,13,Insurance requirements finalisation (property/life if applicable),Process,"Insurance requirement note, premium estimate, insurer quote (if needed)",0,Often mandatory at disbursement; captured here for readiness
India,3,Credit Approval & Legal Due Diligence,14,Documentation gap closure (additional/supporting docs),Process,"Additional documents list, customer submission, verifier confirmation",1,Closes pending docs before moving to disbursement phase
India,4,Disbursement & Security Perfection,1,Conditions Precedent (CP) compliance check before disbursement,Compliance,"CP checklist, fulfilment evidence, approver sign-off",1,No disbursement until CPs are met
India,4,Disbursement & Security Perfection,2,Loan agreement execution & documentation (signatures/stamping),Legal,"Executed loan agreement, sanction acceptance, KYC confirmations, stamp duty/stamping proof",1,Legal enforceability of contract
India,4,Disbursement & Security Perfection,3,Security creation (mortgage/charge) documentation,Legal,"Mortgage deed / MODT / security docs, witness details, annexures",1,Create enforceable security interest
India,4,Disbursement & Security Perfection,4,Disbursement instruction & payee validation,Process,"Customer request, seller/builder details, bank account proof, maker-checker log",1,Reduce wrong-payee and fraud risk
India,4,Disbursement & Security Perfection,5,Disbursement mode control (direct to party / tranche-based),Process,"Disbursement schedule, builder demand letter (if construction), tranche tracker",1,Ensures proper allocation of funds
India,4,Disbursement & Security Perfection,6,Property insurance / life insurance activation (as applicable),Process,"Policy copy, premium receipt, beneficiary details, assignment if required",0,Often mandatory; depends on lender program
India,4,Disbursement & Security Perfection,7,CERSAI registration / charge filing (secured interest),Registry,"CERSAI acknowledgement/reference, filing proof, charge details",1,Critical for secured enforcement and priority
India,4,Disbursement & Security Perfection,8,Final property documents collection & safe custody entry,Process,"Original documents receipt list, safe custody register entry, vault reference",1,Controls collateral documentation
India,4,Disbursement & Security Perfection,9,Standing instructions / NACH / ECS setup for EMI,Servicing,"NACH/ECS mandate, bank confirmation, repayment schedule shared",1,Ensures repayment mechanism in place
India,4,Disbursement & Security Perfection,10,Post-disbursement welcome communication & terms confirmation,Servicing,"Welcome letter/email/SMS, key terms summary, grievance contacts",0,Improves transparency and reduces disputes
India,4,Disbursement & Security Perfection,11,Construction-stage monitoring setup (for under-construction loans),Monitoring,"Inspection plan, tranche release rules, monitoring checklist",0,Only for construction-linked disbursements
India,4,Disbursement & Security Perfection,12,Record updates in core systems (loan account creation),Process,"Loan account number, system screenshots/logs, GL postings verification",1,Accounting + audit trail
India,5,Post-Disbursement Monitoring,1,EMI monitoring & bounce tracking,Monitoring,"Repayment dashboard, bounce/return log, overdue ageing report",1,Core ongoing account monitoring
India,5,Post-Disbursement Monitoring,2,End-use / fund utilisation verification (where applicable),Monitoring,"Utilisation proof (builder receipts/invoices), inspection notes, tranche justification",0,More relevant for construction-linked disbursements
India,5,Post-Disbursement Monitoring,3,Construction progress verification (for tranche loans),Monitoring,"Site visit report, progress photos (if policy), engineer certificate",0,Triggers next tranche release
India,5,Post-Disbursement Monitoring,4,Physical visits / follow-up calls (risk-based),Monitoring,"Visit/call logs, outcomes, customer updates",0,Risk-based periodic checks
India,5,Post-Disbursement Monitoring,5,No diversion of funds / anomaly detection,Fraud,"Transaction monitoring notes, red-flag alerts, investigation notes",0,Identify misuse or suspicious patterns
India,5,Post-Disbursement Monitoring,6,Early Warning Signals (EWS) monitoring,Monitoring,"EWS rules list, alert reports (salary stop, repeated bounces, bureau downgrades)",1,Early detection prevents NPA
India,5,Post-Disbursement Monitoring,7,Periodic credit bureau refresh (where policy allows),Credit,"Refresh bureau report, new obligations, score movement",0,Policy-driven / consent-dependent
India,5,Post-Disbursement Monitoring,8,Insurance renewal / policy continuity checks,Process,"Renewal receipts, policy status, lapse alerts",0,Reduces collateral risk; lender policies vary
India,5,Post-Disbursement Monitoring,9,"Customer communication & servicing (statements, requests)",Servicing,"Statements sent, service request logs, resolution notes",1,Ongoing customer experience + compliance
India,5,Post-Disbursement Monitoring,10,Account review & monitoring report preparation,Process,"Periodic review note, monitoring report, exceptions/escalations",0,Used in audits and portfolio reviews
India,5,Post-Disbursement Monitoring,11,Hardship identification & early forbearance offer,Servicing,"Hardship assessment, forbearance offer/decision log",0,Before delinquency escalates
India,5,Post-Disbursement Monitoring,12,Portfolio controls (sampling / audit checks),Compliance,"QC checklist, audit findings, corrective actions",0,Internal control function
India,6,"Delinquency, Recovery & Closure",1,Delinquency identification & DPD classification,Collections,"DPD ageing report, repayment history, system flags",1,Trigger point for collections workflow
India,6,"Delinquency, Recovery & Closure",2,"Soft collections (calls, reminders, digital nudges)",Collections,"Call logs, SMS/email records, payment promise notes",1,Primary recovery channel in early delinquency
India,6,"Delinquency, Recovery & Closure",3,Field collections / follow-up visit (risk-based),Collections,"Visit report, customer interaction notes, payment intent outcome",0,Used if soft collections ineffective
India,6,"Delinquency, Recovery & Closure",4,Late fee / penal interest application (as per policy),Compliance,"System calculation, customer notification, policy reference",0,Must align with RBI conduct norms
India,6,"Delinquency, Recovery & Closure",5,Hardship assessment & restructuring / forbearance decision,Servicing,"Hardship assessment, restructuring terms, approval notes",0,Before legal escalation where feasible
India,6,"Delinquency, Recovery & Closure",6,NPA classification (90+ DPD) & provisioning trigger,Compliance,"NPA tagging record, provisioning calculation, policy reference",1,Regulatory classification threshold
India,6,"Delinquency, Recovery & Closure",7,Legal notice issuance (pre-enforcement),Legal,"Demand notice, acknowledgement proof, advocate letter",1,Formal escalation step
India,6,"Delinquency, Recovery & Closure",8,SARFAESI action initiation (secured enforcement),Legal,"SARFAESI notice, possession notice, enforcement timeline",1,Key Indian secured recovery mechanism
India,6,"Delinquency, Recovery & Closure",9,Asset possession & valuation (if enforced),Legal,"Possession memo, valuation report, inventory list",0,Depends on borrower response and asset status
India,6,"Delinquency, Recovery & Closure",10,Auction / sale process (as applicable),Legal,"Auction notice, bids received, sale confirmation, proceeds allocation",0,As per SARFAESI / policy
India,6,"Delinquency, Recovery & Closure",11,One-Time Settlement (OTS) / negotiated settlement,Recovery,"OTS proposal, approval notes, settlement receipt",0,Alternative to auction/legal completion
India,6,"Delinquency, Recovery & Closure",12,Recovery proceeds appropriation & accounting,Process,"Recovery allocation sheet, GL entries, customer intimation",1,Ensure correct accounting treatment
India,6,"Delinquency, Recovery & Closure",13,Write-off / technical write-off (if applicable),Compliance,"Write-off approval, policy reference, accounting entries",0,After recovery exhaustion
India,6,"Delinquency, Recovery & Closure",14,Account closure & security release (post recovery),Legal,"No-dues certificate, charge satisfaction, document return, CERSAI closure",1,Final lifecycle closure step
India,6,"Delinquency, Recovery & Closure",15,Post-recovery reporting & regulatory disclosures,Compliance,"MIS reports, regulatory returns, audit trail",1,Required for audits and regulators
EU,1,Onboarding & Documentation,1,Customer identification & verification (KYC),KYC/AML,"Valid ID, proof of address; verification record",1,Baseline onboarding controls
EU,1,Onboarding & Documentation,2,AML / sanctions screening,KYC/AML,Screening evidence / logs,1,AML controls
EU,1,Onboarding & Documentation,3,Affordability assessment (income + expenses + obligations),Credit,"Income proofs, expense estimate, obligation assessment, affordability worksheet",1,Key consumer protection principle in mortgage lending
EU,1,Onboarding & Documentation,4,Creditworthiness / credit history checks (where applicable),Credit,Credit history evidence / registry query results (country-specific),1,EU-wide concept; implementation differs by country
EU,1,Onboarding & Documentation,5,Pre-contractual disclosures & information pack,Compliance,"Disclosure documents delivered (e.g., ESIS-like pack), acknowledgement",1,Transparent customer information
EU,1,Onboarding & Documentation,6,Customer consent for data processing (GDPR basis),Compliance,"Consent record or lawful basis record, privacy notice delivery",1,GDPR-related processing documentation
France,1,Onboarding & Documentation,1,Identity & address verification (KYC),KYC/AML,"Pièce d’identité, justificatif de domicile, verification record",1,Standard onboarding in France
France,1,Onboarding & Documentation,2,Income documentation (payslips / tax / bank statements),Income,"Bulletins de salaire, avis d’imposition, relevés bancaires",1,Used for affordability and stability checks
France,1,Onboarding & Documentation,3,Debt/obligations assessment and DSTI estimate,Credit,Loan obligations summary + affordability worksheet,1,Focus on ability-to-pay
France,1,Onboarding & Documentation,4,Credit incident / payment incident checks (where applicable),Credit,Registry/incident check evidence (France-specific registers if used),0,Varies by institution and process
France,1,Onboarding & Documentation,5,Customer information & disclosure acknowledgement,Compliance,Disclosure pack + acknowledgement,1,Mortgage transparency requirements
France,1,Onboarding & Documentation,6,Data privacy notice & consent/lawful basis logging,Compliance,CNIL/GDPR privacy notice + consent/lawful basis record,1,Operational GDPR compliance
EU,1,Onboarding & Documentation,2,AML / sanctions / PEP screening,KYC/AML,Screening evidence/logs,1,AML controls
EU,1,Onboarding & Documentation,4,Creditworthiness assessment (history/registries where applicable),Credit,Credit history evidence / registry query outputs,1,Country-specific implementation
EU,1,Onboarding & Documentation,5,Pre-contractual information pack (ESIS/standard disclosures),Compliance,Disclosure pack + acknowledgement timestamp,1,MCD transparency requirement
EU,1,Onboarding & Documentation,6,Data processing basis logged (GDPR) + privacy notice delivered,Compliance,Privacy notice delivery + lawful basis/consent log,1,Operational GDPR hygiene
France,1,Onboarding & Documentation,1,KYC (ID + address) + AML screening,KYC/AML,"Pièce d’identité, justificatif domicile, screening record",1,Standard onboarding
France,1,Onboarding & Documentation,2,Income proof & stability (payslips/tax/bank statements),Income,"Bulletins de salaire, avis d’imposition, relevés bancaires",1,Used for affordability and stability
France,1,Onboarding & Documentation,3,Debt ratio (DSTI) estimate & rule check,Credit,DSTI worksheet + obligations summary,1,France: HCSF framework (DSTI cap / maturity cap)
France,1,Onboarding & Documentation,4,Insurance approach captured (borrower insurance intent),Process,"Insurance quote/intent note, exclusions discussion log",0,Common in mortgage journey
France,1,Onboarding & Documentation,5,Broker channel disclosure (if through intermediary),Compliance,Intermediary info + fees disclosure (if applicable),0,Broker-heavy distribution
France,1,Onboarding & Documentation,6,Usury cap check (taux d’usure compatibility),Compliance,APR/cost breakdown vs usury threshold for period,1,France: legal max rate cap (incl. costs)
EU,2,Pre-Sanction Verification,1,Document verification & consistency checks,Fraud,Verification logs; mismatch record; follow-up notes,1,Fraud prevention
EU,2,Pre-Sanction Verification,2,Source-of-funds / source-of-income reasonableness,KYC/AML,Income narrative + supporting documents,1,Risk-based checks
EU,2,Pre-Sanction Verification,3,Property information capture (basic) & eligibility gating,Property,"Property details, preliminary docs, eligibility checklist",1,Before full due diligence
EU,2,Pre-Sanction Verification,4,"Operational risk checks (identity, impersonation, doc fraud)",Fraud,Risk flags + escalation notes,1,Bank policy controls
France,2,Pre-Sanction Verification,1,Completeness check of borrower file (dossier),Process,Document checklist; missing-doc tracker,1,Operational “dossier” discipline
France,2,Pre-Sanction Verification,2,Affordability stress check (rate/expense sensitivity),Credit,Stress scenario worksheet; decision notes,1,Prudent underwriting practice
France,2,Pre-Sanction Verification,3,Broker file validation (if broker channel),Process,Broker pack; validation checklist; fee transparency,0,Common channel in France
France,2,Pre-Sanction Verification,4,Anti-fraud controls (identity/doc anomalies),Fraud,Red-flag list; verification record; escalation ticket,1,Fraud prevention
EU,3,Credit Approval & Legal Due Diligence,1,Formal creditworthiness decision (ability-to-repay),Credit,Decision memo; affordability worksheet; obligations summary,1,Core MCD obligation
EU,3,Credit Approval & Legal Due Diligence,2,Property valuation (independent or policy-compliant),Property,Valuation report + methodology note,1,MCD valuation principle
EU,3,Credit Approval & Legal Due Diligence,3,APR / total cost calculation validated,Compliance,APR computation sheet; fees list,1,Consumer transparency + pricing discipline
EU,3,Credit Approval & Legal Due Diligence,4,Decision governance (approver authority + audit trail),Compliance,Approval log; delegation/authority record,1,EBA governance expectations
EU,3,Credit Approval & Legal Due Diligence,5,"Offer documentation prepared (terms, conditions, disclosures)",Process,Offer pack; key terms summary; acknowledgement workflow,1,Prepares for contracting
France,3,Credit Approval & Legal Due Diligence,1,HCSF compliance check (DSTI + maturity),Compliance,DSTI worksheet + maturity; exception log if any,1,Macroprudential compliance
France,3,Credit Approval & Legal Due Diligence,2,Property valuation (policy compliant),Property,Valuation report,1,Collateral adequacy
France,3,Credit Approval & Legal Due Diligence,3,Security choice: guarantee (caution) vs mortgage charge,Legal,Security selection note; guarantor/guarantee docs OR mortgage deed path,1,France uses guarantee frequently; mortgage via notary possible
France,3,Credit Approval & Legal Due Diligence,4,Usury cap (taux d’usure) final check on full cost,Compliance,APR/cost vs usury threshold snapshot,1,Legal cap must not be exceeded
France,3,Credit Approval & Legal Due Diligence,5,Offer pack prepared (offre de prêt) incl. mandatory information,Process,Offer pack; acceptance workflow prepared,1,Formal offer stage
France,3,Credit Approval & Legal Due Diligence,6,Mandatory reflection period controls prepared (10 days),Compliance,Offer sent date; acceptance earliest date controls,1,Borrower protection timing rule
EU,4,Disbursement & Security Perfection,1,Contract execution & record retention,Legal,Signed contract; storage/audit record,1,Enforceability + audit
EU,4,Disbursement & Security Perfection,2,Security registration/perfection (country registry),Registry,Registry filing proof / notary acts (country-specific),1,Perfection of lender rights
EU,4,Disbursement & Security Perfection,3,Disbursement controls & payee validation,Process,Payee validation; maker-checker controls; disbursement instruction,1,Operational risk control
EU,4,Disbursement & Security Perfection,4,Insurance activation (as required by lender/program),Process,Insurance policy and premium record,0,Common requirement
France,4,Disbursement & Security Perfection,1,Offer acceptance after reflection period (>=10 days),Compliance,Accepted offer date vs received date proof,1,Cannot accept before the allowed date
France,4,Disbursement & Security Perfection,2,Notary coordination for purchase deed and fund release,Process,"Notary appointment, deed schedule, funds call",1,France: notary central in property transfer
France,4,Disbursement & Security Perfection,3,Security implementation: guarantee/caution or mortgage registration,Legal,Guarantee certificate OR notarial mortgage filing proof,1,Security must be in place
France,4,Disbursement & Security Perfection,4,Final disbursement to notary/seller and accounting posting,Process,Funds transfer proof; ledger postings,1,Controlled disbursement
France,4,Disbursement & Security Perfection,5,Borrower insurance effective (date aligned with disbursement),Process,Insurance effective date + policy record,0,Commonly required
EU,5,Post-Disbursement Monitoring,1,Repayment monitoring + early warning indicators,Monitoring,Servicing dashboard; EWS triggers; action log,1,EBA: prevent performing loans turning non-performing
EU,5,Post-Disbursement Monitoring,2,"Customer servicing & conduct controls (complaints, support)",Servicing,Requests log; complaint handling log,1,Conduct expectations
EU,5,Post-Disbursement Monitoring,3,Periodic portfolio reviews (risk + concentration),Monitoring,Portfolio review note; risk reports,0,Bank risk management
France,5,Post-Disbursement Monitoring,1,EMI monitoring & incident detection,Monitoring,Payment incident log; arrears dashboard,1,Servicing discipline
France,5,Post-Disbursement Monitoring,2,Early engagement / hardship handling (forbearance options),Servicing,Hardship assessment; forbearance decision record,0,Before default escalation
France,5,Post-Disbursement Monitoring,3,Insurance continuity checks (if lender requires),Process,Policy status; renewal record,0,Risk control
EU,6,"Delinquency, Recovery & Closure",1,Arrears classification and collections workflow,Collections,DPD/arrears report; workflow actions log,1,Structured collections
EU,6,"Delinquency, Recovery & Closure",2,Forbearance assessment before enforcement,Servicing,Forbearance assessment + decision log,0,Consumer protection oriented
EU,6,"Delinquency, Recovery & Closure",3,Legal enforcement (country court/secured process),Legal,Legal file; notices; court filings (country-specific),0,Varies widely by member state
EU,6,"Delinquency, Recovery & Closure",4,Closure / release of security post-recovery,Legal,Release docs; registry updates,1,Clean closure
France,6,"Delinquency, Recovery & Closure",1,Arrears detection + soft collections,Collections,Arrears dashboard; call/email logs; payment promises,1,Early collections
France,6,"Delinquency, Recovery & Closure",2,Rescheduling/forbearance decision (if eligible),Servicing,Decision note; revised schedule,0,Before legal
France,6,"Delinquency, Recovery & Closure",3,Legal escalation (notices/court as applicable),Legal,Notice file; legal counsel notes; filings if any,0,Depends on security type and case
France,6,"Delinquency, Recovery & Closure",4,Security enforcement / recovery proceeds handling,Recovery,Recovery allocation sheet; settlement record,0,Outcome stage
France,6,"Delinquency, Recovery & Closure",5,Closure + security release (mainlevée / guarantee closure),Legal,Release document; registry update if mortgage; closure record,1,Final closure hygiene
France,1,Onboarding & Documentation,1,KYC identity + address verification + AML/PEP screening,KYC/AML,"Pièce d’identité / titre de séjour, justificatif domicile, screening logs",1,Foundational borrower identity and AML controls
France,1,Onboarding & Documentation,2,"Household composition capture (co-borrower, dependents)",Underwriting,Household declaration; co-borrower details,1,France underwriting is typically household-based
France,1,Onboarding & Documentation,3,Marital property regime (régime matrimonial) recorded,Legal,Marriage regime evidence (if applicable); legal note,0,Can impact enforceability and ownership
France,1,Onboarding & Documentation,4,Income proof & stability (CDI/CDD/freelance) validated,Income,"3 bulletins de salaire, avis d’imposition, employment status proof",1,Used for affordability and stability assessment
France,1,Onboarding & Documentation,5,Bank statements behaviour review (3–6 months),Credit,Relevés bancaires (3–6 months) + analyst notes,1,Detect payment stress patterns
France,1,Onboarding & Documentation,6,Usury cap compatibility check (taux d’usure),Compliance,APR/cost breakdown vs applicable usury threshold snapshot,1,Legal max APR/cost must not be exceeded
France,2,Pre-Sanction Verification,1,HCSF DSTI check (≤ 35%),Compliance,DSTI worksheet incl. insurance + obligations; exception log if any,1,Macroprudential constraint (France)
France,2,Pre-Sanction Verification,2,"HCSF maturity check (≤ 25 years, with defined exceptions)",Compliance,Amortization schedule; maturity rule check; exception basis,1,France: maturity caps and derogations exist
France,2,Pre-Sanction Verification,3,Stress-test repayment capacity (rate / expense sensitivity),Credit,Stress scenario worksheet + decision note,1,Prudence against rate movements
France,2,Pre-Sanction Verification,4,Employment stability scoring (CDI/CDD/freelance continuity),Underwriting,Employment history summary; stability score notes,1,Key underwriting input
France,2,Pre-Sanction Verification,5,Banque de France incident file checks (FICP/FCC flags),Credit,FICP/FCC check evidence + analyst interpretation,0,Banks may consult incident indicators depending on process
France,3,Credit Approval & Legal Due Diligence,1,Loan committee / delegated authority approval logged,Governance,Approval memo; delegation/authority log; audit trail,1,Decision governance
France,3,Credit Approval & Legal Due Diligence,2,Offre de prêt prepared (regulated offer pack),Compliance,Offer pack; disclosures; APR and fees breakdown,1,Offer documentation is tightly regulated
France,3,Credit Approval & Legal Due Diligence,3,10-day reflection period control (délai de réflexion),Compliance,Offer receipt date; acceptance earliest-date control,1,Borrower cannot accept before 10 days
France,3,Credit Approval & Legal Due Diligence,4,Property title / encumbrance checks (notary/legal path),Legal,Title verification summary; encumbrance notes,1,Legal clearance before contracting
France,3,Credit Approval & Legal Due Diligence,5,Urban planning / zoning compliance checks,Legal,Urban planning extracts / compliance notes,0,Depends on property and lender policy
France,3,Credit Approval & Legal Due Diligence,6,"Mandatory diagnostics captured (e.g., DPE energy)",Property,Diagnostics documents; DPE reference,0,Often required in the transaction file
France,4,Disbursement & Security Perfection,1,Notary coordination: deed signing + funds call schedule,Process,Notary appointment; deed schedule; funds call/settlement note,1,Notaire is central actor
France,4,Disbursement & Security Perfection,2,Security choice recorded (guarantee/caution vs mortgage charge),Legal,Security selection note; guarantee certificate OR mortgage deed path,1,"France often uses guarantees (e.g., Crédit Logement)"
France,4,Disbursement & Security Perfection,3,Lien registration/perfection completed (registry/notary),Registry,Registration proof / notarial filing proof,1,Ensures enforceable collateral
France,4,Disbursement & Security Perfection,4,Disbursement execution controlled (release to notary/seller),Process,Transfer proof; ledger postings; maker-checker controls,1,Funds release controlled
France,4,Disbursement & Security Perfection,5,Borrower insurance effective (assurance emprunteur) aligned,Servicing,Insurance policy record; effective date alignment,0,Often required by lender
France,5,Post-Disbursement Monitoring,1,Payment regularity monitoring + early warning triggers,Monitoring,Servicing dashboard; EWS triggers; action log,1,Early hardship detection encouraged
France,5,Post-Disbursement Monitoring,2,Insurance validity monitoring (borrower + property),Servicing,Insurance status; renewal record,0,Insurance compliance over time
France,5,Post-Disbursement Monitoring,3,"Life event tracking (job loss, divorce) for risk review",Monitoring,Customer contact logs; event flags; review note,0,Supportive servicing reduces defaults
France,5,Post-Disbursement Monitoring,4,Restructuring preference (pre-contentious) documented,Collections,Forbearance/restructuring assessment notes,0,Preference for restructure before enforcement
France,6,"Delinquency, Recovery & Closure",1,Delinquency staging (30/60-90/90+ DPD) recorded,Collections,DPD staging logic; arrears reports,1,Operational staging into pre-contentious/contentious
France,6,"Delinquency, Recovery & Closure",2,Formal notice (mise en demeure) issued & logged,Legal,Notice copy; delivery proof; timeline log,1,Formal step before legal escalation
France,6,"Delinquency, Recovery & Closure",3,Borrower mediation / support rights tracked,Servicing,Mediation/contact log; hardship assessment record,0,Consumer protection doctrine
France,6,"Delinquency, Recovery & Closure",4,Banque de France incident reporting considerations (FICP etc.),Compliance,Incident report log; reference notes,0,Depending on incident type and status
France,6,"Delinquency, Recovery & Closure",5,Judicial dependency marker (court process required for enforcement),Legal,Legal counsel notes; court filing status; case id if any,0,Enforcement typically judicial and slower
France,6,"Delinquency, Recovery & Closure",6,Bailiff (huissier/commissaire de justice) action tracking,Legal,Bailiff instruction; action logs,0,Key actor in enforcement process
France,6,"Delinquency, Recovery & Closure",7,Seasonal enforcement friction marker (trêve hivernale),Legal,Flag if eviction steps impacted by winter truce window,0,Eviction restrictions exist during trêve hivernale
France,6,"Delinquency, Recovery & Closure",8,Resolution path captured (restructure/grace/settlement/foreclosure),Recovery,Outcome + allocation sheet; closure reason,1,Closure requires reason and traceability
France,6,"Delinquency, Recovery & Closure",9,Security release / closure hygiene (mainlevée / guarantee closure),Legal,Release docs; registry update if mortgage; closure record,1,Final closure and release`;

const parseChecksCSV = (csv: string): MortgageCheck[] => {
  const lines = csv.trim().split('\n');
  const headers = lines[0].split(',');
  return lines.slice(1).map(line => {
    const values: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') inQuotes = !inQuotes;
      else if (char === ',' && !inQuotes) {
        values.push(current);
        current = '';
      } else current += char;
    }
    values.push(current);

    const obj: any = {};
    headers.forEach((h, i) => {
      let val: any = values[i]?.trim();
      if (h === 'phase_order' || h === 'check_order' || h === 'is_mandatory') {
        val = parseInt(val, 10) || 0;
      }
      obj[h] = val;
    });
    return obj as MortgageCheck;
  });
};

const MortgageChecksTab: React.FC = () => {
  const allData = useMemo(() => parseChecksCSV(RAW_DATA), []);
  
  const [jurisdiction, setJurisdiction] = useState<string>('All');
  const [phase, setPhase] = useState<string>('All');
  const [category, setCategory] = useState<string>('All');
  const [search, setSearch] = useState<string>('');

  const filterOptions = useMemo(() => ({
    jurisdictions: ['All', ...new Set(allData.map(d => d.jurisdiction))],
    phases: ['All', ...new Set(allData.map(d => d.phase_name))],
    categories: ['All', ...new Set(allData.map(d => d.check_category))]
  }), [allData]);

  const filteredData = useMemo(() => {
    return allData.filter(d => {
      const matchJ = jurisdiction === 'All' || d.jurisdiction === jurisdiction;
      const matchP = phase === 'All' || d.phase_name === phase;
      const matchC = category === 'All' || d.check_category === category;
      const matchS = d.check_name.toLowerCase().includes(search.toLowerCase()) || 
                     d.notes.toLowerCase().includes(search.toLowerCase());
      return matchJ && matchP && matchC && matchS;
    });
  }, [allData, jurisdiction, phase, category, search]);

  const phaseStats = useMemo(() => {
    const uniquePhases = [...new Set(allData.filter(d => jurisdiction === 'All' || d.jurisdiction === jurisdiction).map(d => d.phase_name))];
    return uniquePhases.map(p => {
      const items = allData.filter(d => d.phase_name === p && (jurisdiction === 'All' || d.jurisdiction === jurisdiction));
      return {
        name: p,
        total: items.length,
        mandatory: items.filter(i => i.is_mandatory === 1).length,
        optional: items.filter(i => i.is_mandatory === 0).length
      };
    });
  }, [allData, jurisdiction]);

  const maxPhaseCount = Math.max(...phaseStats.map(p => p.total), 1);

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* Filtering Section */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex flex-wrap gap-6 items-end">
          <div className="flex-1 min-w-[240px]">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Search Logic</label>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Find a specific check..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Jurisdiction</label>
            <div className="relative">
              <Globe2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select 
                className="pl-10 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value)}
              >
                {filterOptions.jurisdictions.map(j => <option key={j} value={j}>{j}</option>)}
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Category</label>
            <div className="relative">
              <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select 
                className="pl-10 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {filterOptions.categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <BarChart className="w-5 h-5 text-indigo-600" />
              Checks per Phase
            </h3>
            <span className="text-xs text-slate-400 font-medium">{jurisdiction} Context</span>
          </div>
          <div className="space-y-4">
            {phaseStats.map(ps => (
              <div key={ps.name} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-600 truncate max-w-[200px]">{ps.name}</span>
                  <span className="text-slate-900">{ps.total} checks</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden flex">
                  <div 
                    className="bg-indigo-600 h-full transition-all duration-1000"
                    style={{ width: `${(ps.total / maxPhaseCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600" />
              Mandatory vs Optional Breakdown
            </h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-slate-400">
                <div className="w-2 h-2 bg-indigo-600 rounded-full" /> Mandatory
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-slate-400">
                <div className="w-2 h-2 bg-indigo-200 rounded-full" /> Optional
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {phaseStats.map(ps => (
              <div key={ps.name} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-600 truncate max-w-[200px]">{ps.name}</span>
                  <span className="text-slate-400">
                    <span className="text-indigo-600">{ps.mandatory}</span> / <span className="text-indigo-300">{ps.optional}</span>
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden flex">
                  <div 
                    className="bg-indigo-600 h-full transition-all duration-1000"
                    style={{ width: `${(ps.mandatory / ps.total) * 100}%` }}
                  />
                  <div 
                    className="bg-indigo-200 h-full transition-all duration-1000"
                    style={{ width: `${(ps.optional / ps.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Data Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-800">Mortgage Check Inventory</h3>
            <p className="text-xs text-slate-500 mt-1">Detailed view of required evidence and mandatory statuses.</p>
          </div>
          <button className="flex items-center gap-2 text-indigo-600 bg-white hover:bg-indigo-50 px-4 py-2 border border-indigo-100 rounded-lg text-sm font-bold transition-all">
            <Download className="w-4 h-4" />
            Download Dataset
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-widest border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Jurisdiction</th>
                <th className="px-6 py-4">Phase</th>
                <th className="px-6 py-4">Check & Category</th>
                <th className="px-6 py-4">Mandatory</th>
                <th className="px-6 py-4">Evidence & Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        item.jurisdiction === 'India' ? 'bg-orange-400' : 
                        item.jurisdiction === 'France' ? 'bg-blue-400' : 'bg-indigo-400'
                      }`} />
                      <span className="font-semibold text-slate-700">{item.jurisdiction}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-500 text-xs font-medium bg-slate-100 px-2 py-1 rounded">
                      {item.phase_name}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-800 leading-tight">{item.check_name}</div>
                    <div className="text-[10px] uppercase font-bold text-slate-400 mt-0.5 tracking-wider">{item.check_category}</div>
                  </td>
                  <td className="px-6 py-4">
                    {item.is_mandatory === 1 ? (
                      <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                        <CheckCircle2 className="w-4 h-4" />
                        Required
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-slate-400 font-bold text-xs">
                        <AlertCircle className="w-4 h-4" />
                        Optional
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="max-w-md">
                      <p className="text-xs text-slate-600 font-medium line-clamp-1 group-hover:line-clamp-none transition-all">
                        <span className="text-indigo-600 font-bold uppercase text-[9px]">Evidence:</span> {item.required_evidence}
                      </p>
                      {item.notes && (
                        <p className="text-[10px] text-slate-400 mt-1 italic line-clamp-1 group-hover:line-clamp-none transition-all">
                          {item.notes}
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <Search className="w-12 h-12 text-slate-200" />
                      <p className="text-slate-400 text-sm">No checks found matching the selected filters.</p>
                      <button 
                        onClick={() => {setJurisdiction('All'); setPhase('All'); setCategory('All'); setSearch('');}}
                        className="text-indigo-600 text-sm font-bold hover:underline"
                      >
                        Reset all filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
           <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            Showing {filteredData.length} Checks
          </span>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Info className="w-3.5 h-3.5" />
            Hover rows to see full evidence requirements
          </div>
        </div>
      </div>
    </div>
  );
};

export default MortgageChecksTab;
