
import React, { useState, useMemo } from 'react';
import { 
  Table as TableIcon, 
  Layers, 
  Hash, 
  Database, 
  FileText, 
  Search, 
  ArrowUpRight,
  Upload
} from 'lucide-react';
import { ManifestItem, ManifestStats } from '../types';

// Pre-loaded sample data based on user input
const SAMPLE_MANIFEST = `run_id,db_path,object_type,object_name,rows,cols,csv_file
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,actor_roles,5,3,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__actor_roles.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,actors,9,5,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__actors.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,banking_structure_elements,12,6,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__banking_structure_elements.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,comparison_points,309,10,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__comparison_points.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,comparison_projects,11,3,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__comparison_projects.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,delinquency_stages,10,3,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__delinquency_stages.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,framework_applicability,12,5,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__framework_applicability.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,frameworks,7,5,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__frameworks.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,institution_presence_yearly,0,5,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__institution_presence_yearly.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,institution_types,12,3,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__institution_types.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,institutions,28,7,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__institutions.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,jurisdictions,7,7,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__jurisdictions.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,mortgage_check_actors,112,6,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__mortgage_check_actors.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,mortgage_lifecycle_phases,6,4,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__mortgage_lifecycle_phases.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,mortgage_marketing_practices,0,7,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__mortgage_marketing_practices.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,mortgage_phase_checks,177,9,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__mortgage_phase_checks.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,mortgage_products,0,10,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__mortgage_products.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,mortgage_recovery_process,0,7,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__mortgage_recovery_process.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,origination_channels,6,3,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__origination_channels.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,recovery_tools,0,7,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__recovery_tools.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,regulators,9,6,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__regulators.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,servicing_practices,0,5,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__servicing_practices.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,table,underwriting_criteria,22,6,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\table__underwriting_criteria.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,view,vw_mortgage_checks,177,9,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\view__vw_mortgage_checks.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,view,vw_mortgage_checks_compact,177,7,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\view__vw_mortgage_checks_compact.csv
20260129_002850,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\banking_eu_fr_ind.db,view,vw_mortgage_checks_with_actors,219,14,C:\\Users\\Ankit\\yt_finance\\project_1\\Banking_EU_FR_IND\\outputs_all_csv\\view__vw_mortgage_checks_with_actors.csv`;

const parseCSV = (csvText: string): ManifestItem[] => {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',');
  return lines.slice(1).map(line => {
    const values = line.split(',');
    const obj: any = {};
    headers.forEach((header, i) => {
      let val: any = values[i];
      if (header === 'rows' || header === 'cols') val = parseInt(val, 10);
      obj[header] = val;
    });
    return obj as ManifestItem;
  });
};

const KPICard: React.FC<{ 
  title: string; 
  value: string | number; 
  icon: React.FC<{className?: string}>; 
  color: string;
  description: string;
}> = ({ title, value, icon: Icon, color, description }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <ArrowUpRight className="w-4 h-4 text-slate-300" />
    </div>
    <div className="space-y-1">
      <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">{title}</p>
      <h3 className="text-3xl font-bold text-slate-800">{value.toLocaleString()}</h3>
      <p className="text-xs text-slate-400">{description}</p>
    </div>
  </div>
);

const OverviewTab: React.FC = () => {
  const [data, setData] = useState<ManifestItem[]>(parseCSV(SAMPLE_MANIFEST));
  const [searchTerm, setSearchTerm] = useState('');

  const stats: ManifestStats = useMemo(() => {
    return data.reduce((acc, item) => ({
      totalTables: acc.totalTables + (item.object_type === 'table' ? 1 : 0),
      totalViews: acc.totalViews + (item.object_type === 'view' ? 1 : 0),
      totalRecords: acc.totalRecords + item.rows,
      totalColumns: acc.totalColumns + item.cols,
    }), { totalTables: 0, totalViews: 0, totalRecords: 0, totalColumns: 0 });
  }, [data]);

  const filteredData = useMemo(() => {
    return data.filter(item => 
      item.object_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.object_type.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setData(parseCSV(text));
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Total Tables" 
          value={stats.totalTables} 
          icon={TableIcon} 
          color="bg-blue-600"
          description="Source data repositories"
        />
        <KPICard 
          title="Total Views" 
          value={stats.totalViews} 
          icon={Layers} 
          color="bg-purple-600"
          description="Calculated analytical layers"
        />
        <KPICard 
          title="Total Records" 
          value={stats.totalRecords} 
          icon={Hash} 
          color="bg-emerald-600"
          description="Cumulative data points"
        />
        <KPICard 
          title="Total Columns" 
          value={stats.totalColumns} 
          icon={Database} 
          color="bg-amber-600"
          description="Combined schema width"
        />
      </div>

      {/* Manifest Management Section */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Upload className="w-5 h-5 text-indigo-600" />
            Manifest Management
          </h3>
          <label className="cursor-pointer bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold transition-colors border border-indigo-200">
            Update Manifest
            <input type="file" className="hidden" accept=".csv" onChange={handleFileUpload} />
          </label>
        </div>
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-4">
           <div className="bg-white p-2 rounded-md shadow-sm">
              <FileText className="w-8 h-8 text-slate-400" />
           </div>
           <div className="flex-1">
              <p className="text-sm font-semibold text-slate-700">Currently Loaded: MANIFEST_export_all_*.csv</p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 mt-1">
                <p className="text-xs text-slate-500">Database Run ID: <span className="font-mono">{data[0]?.run_id || 'N/A'}</span></p>
                <p className="text-xs text-slate-500">System Path: <span className="font-mono">{data[0]?.db_path.substring(0, 80)}...</span></p>
              </div>
           </div>
        </div>
      </div>

      {/* Data Explorer Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="font-bold text-slate-800">Database Object Inventory</h3>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Filter objects..."
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-widest border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Object Name</th>
                <th className="px-6 py-4 text-right">Rows</th>
                <th className="px-6 py-4 text-right">Cols</th>
                <th className="px-6 py-4">Context</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                      item.object_type === 'table' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
                    }`}>
                      {item.object_type}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-700 font-medium">
                    {item.object_name}
                  </td>
                  <td className="px-6 py-4 text-right font-semibold text-slate-900">
                    {item.rows.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right text-slate-500">
                    {item.cols}
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-xs truncate max-w-[200px]">
                    {item.object_name.includes('mortgage') ? 'Mortgage Core' : 
                     item.object_name.includes('comparison') ? 'Cross-Border' : 
                     item.object_name.includes('actor') ? 'Governance' : 'General Banking'}
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    No database objects match your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          Showing {filteredData.length} of {data.length} Total Objects
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;
