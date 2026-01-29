
export interface ManifestItem {
  run_id: string;
  db_path: string;
  object_type: 'table' | 'view';
  object_name: string;
  rows: number;
  cols: number;
  csv_file: string;
}

export interface MortgageCheck {
  jurisdiction: string;
  phase_order: number;
  phase_name: string;
  check_order: number;
  check_name: string;
  check_category: string;
  required_evidence: string;
  is_mandatory: number;
  notes: string;
}

export interface MortgageCheckWithActor extends MortgageCheck {
  check_notes: string;
  actor_name: string;
  actor_type: string;
  role_name: string;
  is_primary: number;
  actor_notes: string;
}

export enum DashboardTab {
  OVERVIEW = 'overview',
  MORTGAGE_CHECKS = 'mortgage_checks',
  ACTORS = 'actors',
  RECOVERY = 'recovery',
  MARKET = 'market',
  REVOLUT = 'revolut'
}

export interface ManifestStats {
  totalTables: number;
  totalViews: number;
  totalRecords: number;
  totalColumns: number;
}
