-- France-oriented (operational buckets)
INSERT OR IGNORE INTO delinquency_stages (name, description) VALUES
('FR_Current', '0 DPD, performing'),
('FR_1_30_DPD', '1–30 days past due: early delinquency / incident'),
('FR_31_60_DPD', '31–60 DPD: escalation, payment plan options'),
('FR_61_90_DPD', '61–90 DPD: pre-contentious zone (précontentieux)'),
('FR_90p_DPD_Contentious', '90+ DPD: contentious / legal track likely, judicial dependency');

-- India-oriented (RBI-style monitoring buckets)
INSERT OR IGNORE INTO delinquency_stages (name, description) VALUES
('IN_Current', '0 DPD, standard/performance'),
('IN_SMA_0', '1–30 DPD: Special Mention Account SMA-0'),
('IN_SMA_1', '31–60 DPD: Special Mention Account SMA-1'),
('IN_SMA_2', '61–90 DPD: Special Mention Account SMA-2'),
('IN_NPA', '90+ DPD: Non-Performing Asset (NPA) classification trigger');


SELECT * FROM delinquency_stages ORDER BY stage_id;
