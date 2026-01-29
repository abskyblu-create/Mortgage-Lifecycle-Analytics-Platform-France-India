import sqlite3

# Connect to your database
conn = sqlite3.connect('banking_eu_fr_ind.db')  # Replace with your .db filename
cursor = conn.cursor()

# Read and execute the SQL file
with open('schema_sqlite.sql', 'r') as sql_file:  # Replace with your .sql filename
    sql_script = sql_file.read()
    cursor.executescript(sql_script)

# Commit and close
conn.commit()
conn.close()

print("Database tables created successfully!")