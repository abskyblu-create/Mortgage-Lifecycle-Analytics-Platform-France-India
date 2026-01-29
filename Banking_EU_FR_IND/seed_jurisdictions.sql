INSERT OR IGNORE INTO jurisdictions (name, type, notes)
VALUES ('EU', 'REGION', 'EU-level baseline rules & regulators');

INSERT OR IGNORE INTO jurisdictions (name, type, parent_jurisdiction_id, iso_code, currency_code, notes)
SELECT 'France', 'COUNTRY', jurisdiction_id, 'FR', 'EUR', 'EU member state in focus'
FROM jurisdictions WHERE name = 'EU';

INSERT OR IGNORE INTO jurisdictions (name, type, iso_code, currency_code, notes)
VALUES ('India', 'COUNTRY', 'IN', 'INR', 'Non-EU comparison country');

SELECT * FROM jurisdictions;

COMMIT;