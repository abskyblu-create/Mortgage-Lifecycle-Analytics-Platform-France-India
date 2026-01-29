import sqlite3
import pandas as pd
from pathlib import Path
from datetime import datetime

# ✅ Your REAL DB path (from your scan)
DB_PATH = Path(r"C:\Users\Ankit\yt_finance\project_1\Banking_EU_FR_IND\banking_eu_fr_ind.db")

# Output folder (inside the project)
PROJECT_ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = PROJECT_ROOT / "outputs"
OUT_DIR.mkdir(exist_ok=True)

def assert_db_ok() -> None:
    """Fail fast if DB is missing or empty (prevents SQLite creating a blank DB)."""
    if not DB_PATH.exists():
        raise FileNotFoundError(f"DB file not found: {DB_PATH}")
    if DB_PATH.stat().st_size == 0:
        raise FileNotFoundError(f"DB file is empty (0 bytes): {DB_PATH}")

def read_sql(conn: sqlite3.Connection, query: str) -> pd.DataFrame:
    return pd.read_sql_query(query, conn)

def export_df(df: pd.DataFrame, filename: str) -> Path:
    """Export DataFrame to CSV and return output path."""
    out_path = OUT_DIR / filename
    df.to_csv(out_path, index=False, encoding="utf-8")
    return out_path

def main() -> None:
    assert_db_ok()

    with sqlite3.connect(DB_PATH) as conn:
        # Optional safety: ensures foreign keys behave correctly in SQLite session
        conn.execute("PRAGMA foreign_keys = ON;")

        # 1) Canonical mortgage lifecycle dataset (view)
        df_mortgage_checks = read_sql(conn, """
            SELECT *
            FROM vw_mortgage_checks
            ORDER BY jurisdiction, phase_order, check_order;
        """)
        export_df(df_mortgage_checks, "01_vw_mortgage_checks.csv")

        # 2) Institutions (banks/fintechs) incl. Revolut
        df_institutions = read_sql(conn, """
            SELECT
              i.institution_id,
              i.name AS institution_name,
              it.name AS institution_type,
              j.name AS home_jurisdiction
            FROM institutions i
            JOIN institution_types it ON it.type_id = i.type_id
            JOIN jurisdictions j ON j.jurisdiction_id = i.home_country_jurisdiction_id
            ORDER BY home_jurisdiction, institution_type, institution_name;
        """)
        export_df(df_institutions, "02_institutions.csv")

        # 3) Comparison points (gap analysis)
        df_comparison_points = read_sql(conn, """
            SELECT
              cp.title AS comparison_project,
              p.point_id,
              p.topic,
              p.eu_baseline,
              p.france_focus,
              p.india_view,
              p.key_differences,
              p.operational_impact,
              p.confidence,
              p.sources_notes
            FROM comparison_projects cp
            JOIN comparison_points p ON p.comparison_id = cp.comparison_id
            ORDER BY cp.title, p.point_id;
        """)
        export_df(df_comparison_points, "03_comparison_points.csv")

        # 4) Phase coverage summary (counts)
        df_phase_counts = read_sql(conn, """
            SELECT
              jurisdiction,
              phase_order,
              phase_name,
              COUNT(*) AS checks_count,
              SUM(is_mandatory) AS mandatory_count
            FROM vw_mortgage_checks
            GROUP BY jurisdiction, phase_order, phase_name
            ORDER BY jurisdiction, phase_order;
        """)
        export_df(df_phase_counts, "04_mortgage_phase_counts.csv")

        # 5) Data-quality: missing evidence fields
        df_missing_evidence = read_sql(conn, """
            SELECT
              jurisdiction,
              phase_order,
              phase_name,
              check_order,
              check_name
            FROM vw_mortgage_checks
            WHERE required_evidence IS NULL OR TRIM(required_evidence) = ''
            ORDER BY jurisdiction, phase_order, check_order;
        """)
        export_df(df_missing_evidence, "05_mortgage_missing_evidence.csv")

        # (Optional) Small run log so you know it executed
        log_df = pd.DataFrame([{
            "run_at": datetime.now().isoformat(timespec="seconds"),
            "db_path": str(DB_PATH),
            "out_dir": str(OUT_DIR),
            "mortgage_checks_rows": len(df_mortgage_checks),
            "institutions_rows": len(df_institutions),
            "comparison_points_rows": len(df_comparison_points),
            "phase_counts_rows": len(df_phase_counts),
            "missing_evidence_rows": len(df_missing_evidence),
        }])
        export_df(log_df, "00_export_run_log.csv")

if __name__ == "__main__":
    main()
