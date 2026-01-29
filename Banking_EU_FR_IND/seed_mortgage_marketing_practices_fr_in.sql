-- France marketing practices
INSERT OR IGNORE INTO mortgage_marketing_practices
(jurisdiction_id, channel_id, practice, disclosures_required, notes)
SELECT j.jurisdiction_id, oc.channel_id, v.practice_text, v.disclosures, v.notes
FROM jurisdictions j
JOIN origination_channels oc ON oc.name = v.channel_name
JOIN (
  SELECT 'Branch' AS channel_name,
         'Advisory selling: household affordability discussion + documentation checklist' AS practice_text,
         'APR/cost transparency; insurance discussion where applicable' AS disclosures,
         'Branch-led advisory culture' AS notes
  UNION ALL
  SELECT 'Broker/Courtier',
         'Courtier-led sourcing: broker collects file, negotiates with banks, manages pipeline',
         'Broker fee disclosure where applicable; offer terms clearly communicated',
         'Broker ecosystem is significant in France'
  UNION ALL
  SELECT 'Online/Web',
         'Online pre-eligibility simulators; lead capture; document upload flows',
         'Clear cost disclosure and representative APR messaging',
         'Digital funnel feeding advisors'
) v
WHERE j.name='France';

-- India marketing practices
INSERT OR IGNORE INTO mortgage_marketing_practices
(jurisdiction_id, channel_id, practice, disclosures_required, notes)
SELECT j.jurisdiction_id, oc.channel_id, v.practice_text, v.disclosures, v.notes
FROM jurisdictions j
JOIN origination_channels oc ON oc.name = v.channel_name
JOIN (
  SELECT 'Branch' AS channel_name,
         'Branch + relationship-manager driven selling; cross-sell (salary accounts, insurance) common' AS practice_text,
         'Rate/fee disclosure; processing fee; foreclosure charges as applicable' AS disclosures,
         'Traditional channel remains strong' AS notes
  UNION ALL
  SELECT 'Developer/Builder Channel',
         'Builder tie-ups for new projects; on-site desk lead capture; fast document collection',
         'Disclosure of tie-up nature; transparent fees',
         'High-volume sourcing channel'
  UNION ALL
  SELECT 'Broker/Courtier',
         'DSA/agent-driven sourcing; documentation support + lead qualification',
         'Agent commission disclosure (internal), transparent fees to borrower',
         'Widely used for retail sourcing'
  UNION ALL
  SELECT 'Online/Web',
         'Aggregator/online lead funnels; instant eligibility; call-center follow-up',
         'Transparent rates + terms; privacy & consent',
         'Growing digital sourcing'
) v
WHERE j.name='India';


SELECT j.name AS jurisdiction, oc.name AS channel, practice
FROM mortgage_marketing_practices m
JOIN jurisdictions j ON j.jurisdiction_id=m.jurisdiction_id
JOIN origination_channels oc ON oc.channel_id=m.channel_id
ORDER BY jurisdiction, channel;
