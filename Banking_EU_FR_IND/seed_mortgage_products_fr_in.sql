-- France products
INSERT OR IGNORE INTO mortgage_products
(jurisdiction_id, product_name, rate_type, typical_tenor_min_years, typical_tenor_max_years, ltv_typical_max_pct, notes)
SELECT j.jurisdiction_id, v.product, v.rate_type, v.min_y, v.max_y, v.ltv, v.notes
FROM jurisdictions j
JOIN (
  SELECT 'Prêt immobilier – Fixed rate (taux fixe)' AS product, 'FIXED' AS rate_type, 7 AS min_y, 25 AS max_y, 90 AS ltv,
         'Most common retail mortgage format' AS notes
  UNION ALL SELECT 'Prêt immobilier – Variable rate (taux variable)', 'VARIABLE', 7, 25, 85,
         'Less common than fixed; depends on bank policy' 
  UNION ALL SELECT 'PTZ (Prêt à Taux Zéro) – eligible cases', 'SUBSIDIZED', 10, 25, 100,
         'State-supported zero-interest component in eligible cases'
  UNION ALL SELECT 'Rachat de crédit immobilier (refinance)', 'MIXED', 7, 25, 90,
         'Refinancing / consolidation context'
  UNION ALL SELECT 'In fine (bullet-style) – niche', 'MIXED', 5, 20, 70,
         'Niche structure; often linked with investment profile'
) v
WHERE j.name='France';

-- India products
INSERT OR IGNORE INTO mortgage_products
(jurisdiction_id, product_name, rate_type, typical_tenor_min_years, typical_tenor_max_years, ltv_typical_max_pct, notes)
SELECT j.jurisdiction_id, v.product, v.rate_type, v.min_y, v.max_y, v.ltv, v.notes
FROM jurisdictions j
JOIN (
  SELECT 'Home Loan – Floating rate' AS product, 'FLOATING' AS rate_type, 5 AS min_y, 30 AS max_y, 90 AS ltv,
         'Most common; linked to lender benchmark' AS notes 
  UNION ALL SELECT 'Home Loan – Fixed rate', 'FIXED', 5, 20, 85,
         'Often for shorter tenors or specific segments'
  UNION ALL SELECT 'Hybrid (fixed-to-floating)', 'HYBRID', 5, 25, 85,
         'Initial fixed period then floating'
  UNION ALL SELECT 'Loan Against Property (LAP)', 'FLOATING', 5, 20, 70,
         'Secured by property; higher risk than pure home loan'
  UNION ALL SELECT 'Balance Transfer (refinance)', 'MIXED', 5, 30, 90,
         'Switch lender for rate benefit / top-up'
) v
WHERE j.name='India';




SELECT j.name AS jurisdiction, product_name, rate_type, typical_tenor_max_years
FROM mortgage_products mp
JOIN jurisdictions j ON j.jurisdiction_id=mp.jurisdiction_id
ORDER BY jurisdiction, product_name;
