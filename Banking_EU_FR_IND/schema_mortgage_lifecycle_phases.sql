-- =========================
-- Mortgage Lifecycle Master Phases (Backbone)
-- Adds a new table + seeds standard phases
-- =========================

-- 1) Create the master phases table
CREATE TABLE IF NOT EXISTS mortgage_lifecycle_phases (
  phase_id     INTEGER PRIMARY KEY AUTOINCREMENT,
  phase_order  INTEGER NOT NULL UNIQUE,
  phase_name   TEXT NOT NULL UNIQUE,
  description  TEXT NULL
);

-- 2) Seed the 6 major phases (your correct lifecycle)
INSERT OR IGNORE INTO mortgage_lifecycle_phases (phase_order, phase_name, description) VALUES
(1, 'Onboarding & Documentation',
    'KYC/AML, credit bureau checks, income/employment verification, eligibility screening'),
(2, 'Pre-Sanction Verification',
    'Field verification, site visits, reference checks, pre-sanction report, fraud red flags'),
(3, 'Credit Approval & Legal Due Diligence',
    'Credit appraisal, valuations, legal opinion, title/registry checks, conditions precedent'),
(4, 'Disbursement & Security Perfection',
    'Agreement execution, disbursement control, security creation, registrations/filings (e.g., CERSAI), insurance'),
(5, 'Post-Disbursement Monitoring',
    'End-use monitoring, follow-ups, visits if needed, early warning signals, customer servicing'),
(6, 'Delinquency, Recovery & Closure',
    'DPD management, collections, legal enforcement, settlement/auction, write-off/closure');

	
	SELECT * FROM mortgage_lifecycle_phases ORDER BY phase_order;

	
	