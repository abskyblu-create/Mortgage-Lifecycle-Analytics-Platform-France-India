import sqlite3
import pandas as pd
from pathlib import Path
from datetime import datetime

# ✅ Your REAL DB file
DB_PATH = Path(r"C:\Users\Ankit\yt_finance\project_1\Banking_EU_FR_IND\banking_eu_fr_ind.db")

# Output folder
PROJECT_ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = PROJECT_ROOT / "outputs_all_csv"
OUT_DIR.mkdir(exist_ok=True)

def safe_filename(name: str) -> str:
    # Keep it simple + filesystem-safe
    return name.replace("/", "_").replace("\\", "_").replace(" ", "_")

def main():
    if not DB_PATH.exists() or DB_PATH.stat().st_size == 0:
        raise FileNotFoundError(f"DB file missing or empty: {DB_PATH}")

    manifest_rows = []
    run_id = datetime.now().strftime("%Y%m%d_%H%M%S")

    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("PRAGMA foreign_keys = ON;")

        # Get all tables + views except internal sqlite_* objects
        objects = pd.read_sql_query(
            """
            SELECT name, type
            FROM sqlite_master
            WHERE type IN ('table','view')
              AND name NOT LIKE 'sqlite_%'
            ORDER BY type, name;
            """,
            conn
        )

        # Export each table/view to a CSV
        for _, row in objects.iterrows():
            obj_name = row["name"]
            obj_type = row["type"]

            # Optional: skip sqlite_sequence if it appears (sometimes it does)
            if obj_name == "sqlite_sequence":
                continue

            try:
                df = pd.read_sql_query(f"SELECT * FROM '{obj_name}';", conn)

                out_file = OUT_DIR / f"{obj_type}__{safe_filename(obj_name)}.csv"
                df.to_csv(out_file, index=False, encoding="utf-8")

                manifest_rows.append({
                    "run_id": run_id,
                    "db_path": str(DB_PATH),
                    "object_type": obj_type,
                    "object_name": obj_name,
                    "rows": int(df.shape[0]),
                    "cols": int(df.shape[1]),
                    "csv_file": str(out_file)
                })

            except Exception as e:
                # Log failures but don't stop the export
                manifest_rows.append({
                    "run_id": run_id,
                    "db_path": str(DB_PATH),
                    "object_type": obj_type,
                    "object_name": obj_name,
                    "rows": None,
                    "cols": None,
                    "csv_file": None,
                    "error": str(e)
                })

    # Save manifest (this is your "ultimate list" of everything exported)
    manifest_df = pd.DataFrame(manifest_rows)
    manifest_path = OUT_DIR / f"MANIFEST__export_all__{run_id}.csv"
    manifest_df.to_csv(manifest_path, index=False, encoding="utf-8")

if __name__ == "__main__":
    main()
