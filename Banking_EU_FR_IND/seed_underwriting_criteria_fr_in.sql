-- France
INSERT OR IGNORE INTO underwriting_criteria
(jurisdiction_id, metric, typical_range_or_policy, verification_methods, notes)
SELECT j.jurisdiction_id, v.metric, v.policy, v.verify, v.notes
FROM jurisdictions j
JOIN (
  SELECT 'DSTI (Debt service-to-income)' AS metric,
         '≤ 35% (macroprudential constraint; includes borrower insurance)' AS policy,
         'Payslips, tax notice (avis d’imposition), bank statements, obligations summary' AS verify,
         'Key affordability gate in France' AS notes
  UNION ALL SELECT 'Maturity / Tenor', '≤ 25 years (with defined exceptions)', 'Amortization schedule review', 'Policy cap affects eligibility'
  UNION ALL SELECT 'Employment stability', 'CDI preferred; CDD/freelance requires stronger evidence', 'Contract type + history + bank statements', 'Stability impacts approval'
  UNION ALL SELECT 'Down payment (apport)', 'Commonly expected; varies by case', 'Savings proof + bank statements', 'Lower risk with apport'
  UNION ALL SELECT 'Incident indicators (FICP/FCC awareness)', 'Flags influence risk assessment', 'Bank incident checks where applicable', 'Used as risk signal'
) v
WHERE j.name='France';

-- India
INSERT OR IGNORE INTO underwriting_criteria
(jurisdiction_id, metric, typical_range_or_policy, verification_methods, notes)
SELECT j.jurisdiction_id, v.metric, v.policy, v.verify, v.notes
FROM jurisdictions j
JOIN (
  SELECT 'FOIR/DTI (Fixed obligation to income)' AS metric,
         'Typically 40–60% depending on income band and lender policy' AS policy,
         'Income docs + obligations + bureau report' AS verify,
         'Core affordability metric in India' AS notes
  UNION ALL SELECT 'Credit bureau score (CIBIL/Experian etc.)', 'Score + history thresholds vary by lender', 'Bureau pull + tradeline review', 'Strong determinant for approval/pricing'
  UNION ALL SELECT 'LTV (Loan-to-value)', 'Often capped by policy (varies by loan amount & property type)', 'Valuation report + property docs', 'Controls collateral risk'
  UNION ALL SELECT 'Income verification', 'Salaried: payslips + Form 16; Self-employed: ITR + GST (if applicable)', 'Employer verification / ITR validation / bank statements', 'Stability + income quality'
  UNION ALL SELECT 'Property due diligence', 'Title chain, encumbrance, legal opinion', 'Legal report + valuation + registry checks', 'Critical to enforceability'
  UNION ALL SELECT 'KYC/AML', 'CKYC / KYC standards (risk-based)', 'ID/address + AML screening as applicable', 'Onboarding compliance baseline'
) v
WHERE j.name='India';


SELECT j.name AS jurisdiction, metric, typical_range_or_policy
FROM underwriting_criteria u
JOIN jurisdictions j ON j.jurisdiction_id=u.jurisdiction_id
ORDER BY jurisdiction, metric;

