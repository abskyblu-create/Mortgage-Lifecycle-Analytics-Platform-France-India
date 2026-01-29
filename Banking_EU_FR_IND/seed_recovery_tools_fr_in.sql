-- France recovery tools
INSERT OR IGNORE INTO recovery_tools
(jurisdiction_id, tool_name, preconditions, typical_timeline, consumer_protection_constraints, notes)
SELECT j.jurisdiction_id, v.tool, v.pre, v.timeline, v.constraints, v.notes
FROM jurisdictions j
JOIN (
  SELECT 'Reminder / arrears calls & letters' AS tool,
         '1–30 DPD' AS pre,
         'Days to weeks' AS timeline,
         'Tone must respect consumer protection and fair treatment' AS constraints,
         'Early intervention' AS notes
  UNION ALL SELECT 'Mise en demeure (formal notice)', 'Persistent arrears / escalation', 'Weeks', 'Formal process requirements', 'Pre-legal step'
  UNION ALL SELECT 'Restructuring / forbearance (grace, reschedule)', 'Hardship identified', 'Weeks to months', 'Supportive servicing expectations', 'Preferred before enforcement'
  UNION ALL SELECT 'Judicial enforcement / foreclosure track', 'Severe default; failed amicable solutions', 'Months to years', 'Court dependency + procedural safeguards', 'Last resort'
  UNION ALL SELECT 'Bailiff actions (commissaire de justice)', 'Court order / legal basis', 'Months', 'Eviction restrictions (winter truce etc.)', 'Enforcement executor'
) v
WHERE j.name='France';

-- India recovery tools
INSERT OR IGNORE INTO recovery_tools
(jurisdiction_id, tool_name, preconditions, typical_timeline, consumer_protection_constraints, notes)
SELECT j.jurisdiction_id, v.tool, v.pre, v.timeline, v.constraints, v.notes
FROM jurisdictions j
JOIN (
  SELECT 'Reminder / follow-ups (calls/SMS/letters)' AS tool,
         '1–30 DPD' AS pre,
         'Days to weeks' AS timeline,
         'Fair practice code; borrower communication norms' AS constraints,
         'Early bucket collections' AS notes
  UNION ALL SELECT 'Field visits / collection agency', '31–90 DPD', 'Weeks', 'RBI fair practices / harassment restrictions', 'Field collections common'
  UNION ALL SELECT 'Restructuring / repayment plan', 'Hardship / viability', 'Weeks', 'Policy-driven; documentation required', 'Pre-NPA solution'
  UNION ALL SELECT 'SARFAESI enforcement (secured assets)', 'NPA + secured loan conditions', 'Months', 'Due process notices required', 'Powerful secured recovery'
  UNION ALL SELECT 'Lok Adalat / settlement', 'Dispute/settlement posture', 'Weeks to months', 'Settlement consent-based', 'Fast compromise mechanism'
  UNION ALL SELECT 'DRT/Legal recovery', 'Contested/large claims', 'Months to years', 'Court process', 'Last resort'
  UNION ALL SELECT 'One Time Settlement (OTS)', 'Borrower offer + bank policy', 'Weeks', 'Policy approval', 'Common closure path'
) v
WHERE j.name='India';


SELECT j.name AS jurisdiction, tool_name, typical_timeline
FROM recovery_tools t
JOIN jurisdictions j ON j.jurisdiction_id=t.jurisdiction_id
ORDER BY jurisdiction, tool_name;
