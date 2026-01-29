ALTER TABLE mortgage_recovery_process
ADD COLUMN typical_timeline;

SELECT * FROM mortgage_recovery_process;

PRAGMA mortgage_recovery_process; 