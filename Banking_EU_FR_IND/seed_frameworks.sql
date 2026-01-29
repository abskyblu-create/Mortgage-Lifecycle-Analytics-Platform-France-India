-- =========================
-- Core Regulatory Frameworks
-- =========================

INSERT OR IGNORE INTO frameworks (name, instrument_type, topic, summary)
VALUES
-- Global / EU-relevant
('Basel III', 'GLOBAL_STANDARD', 'CAPITAL',
 'Global capital and liquidity standards for banks'),

('CRR / CRD', 'EU_REGULATION', 'CAPITAL',
 'EU prudential capital and risk framework'),

('Mortgage Credit Directive (MCD)', 'EU_DIRECTIVE', 'MORTGAGE',
 'EU rules on mortgage lending, disclosures, and consumer protection'),

('GDPR', 'EU_REGULATION', 'DATA_PRIVACY',
 'EU data protection and privacy regulation'),

-- India-specific
('RBI Housing Finance Guidelines', 'NATIONAL_LAW', 'MORTGAGE',
 'RBI rules governing housing loans and underwriting'),

('SARFAESI Act', 'NATIONAL_LAW', 'RECOVERY',
 'Indian law for enforcement of secured assets'),

('Insolvency and Bankruptcy Code (IBC)', 'NATIONAL_LAW', 'RESOLUTION',
 'Framework for insolvency and creditor recovery');
 
 SELECT * FROM frameworks;

