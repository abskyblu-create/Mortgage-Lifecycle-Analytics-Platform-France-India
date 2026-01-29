PRAGMA table_info(comparison_points);

-- ==========================================================
-- Comparison tables (CREATE IF NOT EXISTS) + seed rich points
-- India vs France mortgage lifecycle and practices
-- ==========================================================

CREATE TABLE IF NOT EXISTS comparison_projects (
  comparison_id INTEGER PRIMARY KEY AUTOINCREMENT,
  title         TEXT NOT NULL UNIQUE,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS comparison_points (
  point_id            INTEGER PRIMARY KEY AUTOINCREMENT,
  comparison_id       INTEGER NOT NULL,
  topic               TEXT NOT NULL,
  france_focus         TEXT NOT NULL,
  india_view          TEXT NOT NULL,
  key_differences      TEXT NOT NULL,
  operational_impact  TEXT NOT NULL,
  confidence          TEXT NOT NULL DEFAULT 'MED',
  sources_notes        TEXT NULL,
  FOREIGN KEY (comparison_id) REFERENCES comparison_projects(comparison_id) ON DELETE CASCADE
);

INSERT OR IGNORE INTO comparison_projects (title)
VALUES ('Mortgage Lending & Recovery: France vs India');

INSERT INTO comparison_points
(comparison_id, topic, france_focus, india_view, key_differences, operational_impact, confidence, sources_notes)
SELECT cp.comparison_id, v.topic, v.france_focus, v.india_view, v.key_differences, v.operational_impact, v.confidence, v.sources_notes
FROM comparison_projects cp
JOIN (
  SELECT
    'Macro lending limits' AS topic,
    'HCSF: DSTI max 35%; maturity cap 25y (with defined exceptions including 27y cases)' AS france_focus,
    'Policy-driven FOIR/DTI; no single identical nationwide rule like HCSF; lender + RBI frameworks' AS india_view,
    'France has binding macroprudential caps; India more lender/policy + regulator guidelines' AS key_differences,
    'France: more hard rejects due to cap; India: more segmentation/compensating factors' AS operational_impact,
    'HIGH' AS confidence, 'France official HCSF measure and Service-Public guidance' AS sources_notes
  UNION ALL SELECT
    'Rate/price constraints',
    'Usury cap (taux d’usure) sets legal maximum APR/cost; can constrain approvals',
    'No identical usury cap mechanism for mortgages like France; pricing constrained by policy/competition',
    'France has a hard legal max cost cap; India typically does not in the same form',
    'France: pricing+insurance fees can block deals; India: focus on risk pricing and policy',
    'HIGH', 'Banque de France usury publications'
  UNION ALL SELECT
    'Offer acceptance timing',
    'Mandatory 10-day reflection period before accepting mortgage offer',
    'No fixed 10-day mandatory reflection rule; offer acceptance is process/policy driven',
    'France has mandatory consumer “cooling-off”; India generally does not',
    'France adds calendar time; India can move faster on acceptance',
    'HIGH', 'Service-Public reflection period'
  UNION ALL SELECT
    'Distribution channels',
    'Branch + strong broker/courtier ecosystem; online increasing',
    'Branch + DSA/agent networks + builder tie-ups; online increasing',
    'France broker market is structured; India has wider DSA networks and field-led sourcing',
    'Sales org design differs; compliance on intermediary disclosures differs',
    'MED', NULL
  UNION ALL SELECT
    'KYC / onboarding shape',
    'Document-heavy but privacy/GDPR-controlled; affordability focus',
    'KYC + multi-bureau + strong documentary set; consent for bureau pulls; often deeper field checks',
    'India tends to heavier verification depth; France adds stronger privacy/consumer process constraints',
    'Different ops: verification teams vs compliance/legal controls',
    'MED', NULL
  UNION ALL SELECT
    'Credit history sources',
    'Registry/incident checks where applicable; bank data + affordability',
    'Credit bureaus (CIBIL/Experian/Equifax/CRIF) are central in underwriting',
    'India more standardized bureau scoring; France varies by institution and rails',
    'Impacts model features and decisioning pipelines',
    'MED', NULL
  UNION ALL SELECT
    'Property valuation & legal rails',
    'Valuation + notary/legal ecosystem is central to transfer and security',
    'Valuation + advocate legal opinion + registry EC checks are core',
    'France leans on notary/registry; India leans on legal opinion + EC + filings',
    'Different vendor ecosystem: notaires vs advocates/engineers',
    'MED', NULL
  UNION ALL SELECT
    'Security type',
    'Guarantee/caution widely used; mortgage charge/hypothèque also possible',
    'Mortgage/charge with secured enforcement; central filing via CERSAI for many secured interests',
    'France uses guarantee often; India uses secured filings and enforcement tools',
    'Affects cost, speed, and enforcement mechanics',
    'MED', NULL
  UNION ALL SELECT
    'Security registration / filing',
    'Registry/notary-driven; security perfection depends on instrument',
    'CERSAI filing + charge creation + document custody discipline',
    'India has explicit central registry element; France relies on notary/registry route',
    'Impacts enforceability operations and documentation tracking',
    'MED', NULL
  UNION ALL SELECT
    'Disbursement flow',
    'Often routed via notary at completion; controlled release',
    'Direct-to-seller/builder; tranche-based for construction; fund allocation controls',
    'Notary coordination is France-specific; India emphasizes tranche/end-use controls',
    'Ops differ: notary scheduling vs monitoring inspections',
    'MED', NULL
  UNION ALL SELECT
    'Post-disbursement monitoring',
    'Payment incident tracking + consumer support/forbearance options',
    'EWS + visits + diversion/anomaly checks depending on lender',
    'India may do more physical monitoring in risk segments; France more servicing/compliance oriented',
    'Portfolio ops and cost-to-serve differ',
    'LOW', NULL
  UNION ALL SELECT
    'Delinquency escalation',
    'Soft collections + legal path constrained by consumer protections and legal process',
    'Soft→hard collections; NPA at 90+ DPD; formal enforcement rails',
    'India has more explicit secured enforcement tooling; France more legal-process/consumer constrained',
    'Major difference in recovery timelines and strategy',
    'MED', NULL
  UNION ALL SELECT
    'Forbearance / restructuring',
    'Forbearance options are important; strong conduct lens',
    'Restructuring/OTS depends on lender policy; used before/with legal escalation',
    'France emphasizes consumer protections; India emphasizes recovery+policy',
    'Impacts arrears cures and customer outcomes',
    'LOW', NULL
  UNION ALL SELECT
    'Audit trail & governance',
    'Strong governance expectations (EU/EBA) across lifecycle',
    'Strong audit needs (RBI, internal) with emphasis on file completeness and verification',
    'Both require auditability; emphasis differs (privacy/conduct vs verification/field checks)',
    'Design your database evidence fields to support audits',
    'MED', NULL
  UNION ALL SELECT
    'Mortgage marketing constraints',
    'Heavily disclosure-driven + regulated communications',
    'Marketing-driven + agent/builder ecosystems; disclosures exist but different',
    'France puts more weight on pre-contractual information; India on sourcing networks and documentation',
    'Marketing ops and compliance reviews differ',
    'LOW', NULL
  UNION ALL SELECT
    'Key operational bottlenecks',
    'Usury cap + DSTI cap + reflection period + notary scheduling',
    'Document gathering + verification + legal/registry checks + CERSAI + field ops',
    'France bottlenecks often macro/legal timing; India bottlenecks often verification + documentation volume',
    'Different process KPIs and SLA design',
    'MED', NULL
  UNION ALL SELECT
    'Data/privacy constraints for analytics',
    'GDPR and CNIL enforcement sensitivity',
    'Privacy rules exist; typically not the same GDPR regime',
    'EU/France requires stronger privacy-by-design in data systems',
    'Affects what you store and retention/access controls',
    'MED', NULL
) v
WHERE cp.title='Mortgage Lending & Recovery: France vs India';


SELECT
  cp.title,
  p.point_id,
  p.topic,
  p.france_focus,
  p.india_view,
  p.key_differences,
  p.operational_impact,
  p.confidence,
  p.sources_notes
FROM comparison_projects cp
JOIN comparison_points p ON p.comparison_id = cp.comparison_id
WHERE cp.title = 'Mortgage Lending & Recovery: France vs India'
ORDER BY p.point_id;
