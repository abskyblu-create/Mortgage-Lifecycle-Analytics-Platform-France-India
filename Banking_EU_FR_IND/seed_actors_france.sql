-- ==========================================================
-- Seed roles and France mortgage actors
-- ==========================================================

-- Roles
INSERT OR IGNORE INTO actor_roles(role_name, description) VALUES
('Owner', 'Primary owner of the step/control'),
('Validator', 'Reviews/validates inputs and documents'),
('Executor', 'Executes operational/legal action'),
('Oversight', 'Supervisory/oversight body'),
('Intermediary', 'Brings business / collects documents / assists');

-- France jurisdiction id
-- (Assumes jurisdictions has a row where name='France')
-- Actors
INSERT OR IGNORE INTO actors(actor_name, actor_type, jurisdiction_id, notes)
SELECT 'Bank (Lender)', 'Bank', j.jurisdiction_id, 'Originates loan, underwrites, services, collections'
FROM jurisdictions j WHERE j.name='France';

INSERT OR IGNORE INTO actors(actor_name, actor_type, jurisdiction_id, notes)
SELECT 'Notaire', 'Legal', j.jurisdiction_id, 'Central actor in deed signing and funds release in FR'
FROM jurisdictions j WHERE j.name='France';

INSERT OR IGNORE INTO actors(actor_name, actor_type, jurisdiction_id, notes)
SELECT 'Land Registry (Service de publicité foncière)', 'Registry', j.jurisdiction_id, 'Lien registration/perfection'
FROM jurisdictions j WHERE j.name='France';

INSERT OR IGNORE INTO actors(actor_name, actor_type, jurisdiction_id, notes)
SELECT 'Court (Judicial)', 'Legal', j.jurisdiction_id, 'Judicial dependency for enforcement actions'
FROM jurisdictions j WHERE j.name='France';

INSERT OR IGNORE INTO actors(actor_name, actor_type, jurisdiction_id, notes)
SELECT 'Bailiff (Commissaire de justice)', 'Legal', j.jurisdiction_id, 'Enforcement actions (service/collection/eviction steps)'
FROM jurisdictions j WHERE j.name='France';

INSERT OR IGNORE INTO actors(actor_name, actor_type, jurisdiction_id, notes)
SELECT 'Banque de France', 'Regulator', j.jurisdiction_id, 'Incident files / usury publications / ecosystem role'
FROM jurisdictions j WHERE j.name='France';

INSERT OR IGNORE INTO actors(actor_name, actor_type, jurisdiction_id, notes)
SELECT 'ACPR', 'Regulator', j.jurisdiction_id, 'Prudential supervision'
FROM jurisdictions j WHERE j.name='France';

INSERT OR IGNORE INTO actors(actor_name, actor_type, jurisdiction_id, notes)
SELECT 'HCSF', 'Regulator', j.jurisdiction_id, 'Macroprudential rules (DSTI/maturity constraints)'
FROM jurisdictions j WHERE j.name='France';

INSERT OR IGNORE INTO actors(actor_name, actor_type, jurisdiction_id, notes)
SELECT 'Mortgage Broker (Courtier)', 'Intermediary', j.jurisdiction_id, 'Intermediary channel (document pack + sourcing)'
FROM jurisdictions j WHERE j.name='France';
