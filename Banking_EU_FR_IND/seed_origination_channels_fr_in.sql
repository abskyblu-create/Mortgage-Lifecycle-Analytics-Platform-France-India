INSERT OR IGNORE INTO origination_channels (name, notes) VALUES
('Branch', 'Traditional in-person channel'),
('Broker/Courtier', 'Intermediary channel (France courtier / India DSA-like)'),
('Online/Web', 'Website application + uploads'),
('Mobile App', 'Digital onboarding via app'),
('Developer/Builder Channel', 'Builder tie-ups / on-site sourcing'),
('Corporate/Employer Tie-up', 'Preferential offers via employer relationships');


SELECT * FROM origination_channels ORDER BY channel_id;
