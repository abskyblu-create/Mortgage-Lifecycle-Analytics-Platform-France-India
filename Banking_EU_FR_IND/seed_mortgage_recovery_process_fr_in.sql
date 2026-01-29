-- France recovery process aligned to FR stages
INSERT OR IGNORE INTO mortgage_recovery_process
(jurisdiction_id, stage_id, allowed_actions, typical_timeline, required_notices, notes)
SELECT j.jurisdiction_id, s.stage_id,
       v.actions, v.timeline, v.notices, v.notes
FROM jurisdictions j
JOIN delinquency_stages s ON s.name = v.stage_name
JOIN (
  SELECT 'FR_1_30_DPD' AS stage_name,
         'Reminder calls/letters; payment plan offer; early hardship assessment' AS actions,
         '1–4 weeks' AS timeline,
         'Informal notice + contact logs' AS notices,
         'Early intervention' AS notes
  UNION ALL
  SELECT 'FR_61_90_DPD',
         'Pre-contentious escalation; formalization of arrears; restructure focus',
         '1–3 months',
         'Documented notices + negotiation record',
         'Avoid legal if possible'
  UNION ALL
  SELECT 'FR_90p_DPD_Contentious',
         'Contentious/legal path; court dependency; bailiff execution after authorization',
         'Months to years',
         'Mise en demeure + legal filings + court steps',
         'Strong borrower protection / slower enforcement'
) v
WHERE j.name='France';

-- India recovery process aligned to IN stages
INSERT OR IGNORE INTO mortgage_recovery_process
(jurisdiction_id, stage_id, allowed_actions, typical_timeline, required_notices, notes)
SELECT j.jurisdiction_id, s.stage_id,
       v.actions, v.timeline, v.notices, v.notes
FROM jurisdictions j
JOIN delinquency_stages s ON s.name = v.stage_name
JOIN (
  SELECT 'IN_SMA_0' AS stage_name,
         'Reminder calls/SMS; resolve technical bounces; short-term plans' AS actions,
         '1–4 weeks' AS timeline,
         'Contact logs; reminder letters' AS notices,
         'Early bucket collections' AS notes
  UNION ALL
  SELECT 'IN_SMA_2',
         'Field visits; restructure assessment; pre-NPA escalation',
         '1–3 months',
         'Demand letters / pre-NPA notices per policy',
         'Prevention before NPA'
  UNION ALL
  SELECT 'IN_NPA',
         'NPA actions: SARFAESI (if applicable), legal recovery, settlement/OTS, ARC sale',
         'Months to years',
         'Statutory notices + legal filings where used',
         'Secured recovery strength'
) v
WHERE j.name='India';


SELECT j.name AS jurisdiction, ds.name AS stage, allowed_actions
FROM mortgage_recovery_process p
JOIN jurisdictions j ON j.jurisdiction_id=p.jurisdiction_id
JOIN delinquency_stages ds ON ds.stage_id=p.stage_id
ORDER BY jurisdiction, stage;
