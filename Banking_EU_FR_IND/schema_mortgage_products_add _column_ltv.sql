ALTER TABLE mortgage_products
ADD COLUMN ltv_typical_max_pct REAL;    


PRAGMA table_info(mortgage_products);   

SELECT * FROM mortgage_products; 


