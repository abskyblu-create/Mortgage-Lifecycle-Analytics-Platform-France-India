
import React, { useMemo, useState } from 'react';
import { 
  ShieldAlert, 
  Scale, 
  Clock, 
  Gavel, 
  ArrowRight, 
  AlertTriangle, 
  Info,
  Globe2,
  FileText,
  Activity,
  History
} from 'lucide-react';

interface DelinquencyStage {
  stage_id: number;
  name: string;
  description: string;
  jurisdiction: 'France' | 'India';
}

const RAW_STAGES = `stage_id,name,description
1,FR_Current,"0 DPD, performing"
2,FR_1_30_DPD,1–30 days past due: early delinquency / incident
3,FR_31_60_DPD,"31–60 DPD: escalation, payment plan options"
4,FR_61_90_DPD,61–90 DPD: pre-contentious zone (précontentieux)
5,FR_90p_DPD_Contentious,"90+ DPD: contentious / legal track likely, judicial dependency"
6,IN_Current,"0 DPD, standard/performance"
7,IN_SMA_0,1–30 DPD: Special Mention Account SMA-0
8,IN_SMA_1,31–60 DPD: Special Mention Account SMA-1
9,IN_SMA_2,61–90 DPD: Special Mention Account SMA-2
10,IN_NPA,90+ DPD: Non-Performing Asset (NPA) classification trigger`;

const RECOVERY_TOOLS = [
  { id: 1, jurisdiction: 'India', name: 'SARFAESI Act Section 13(2)', timeline: '60 Days', protection: 'Borrower appeal rights to DRT', notes: 'Secured creditor can take possession without court' },
  { id: 2, jurisdiction: 'India', name: 'SARFAESI Act Section 13(4)', timeline: 'Post 60 Days', protection: 'Mandatory valuation and notice', notes: 'Actual possession and auction trigger' },
  { id: 3, jurisdiction: 'India', name: 'Debt Recovery Tribunal (DRT)', timeline: '1-3 Years', protection: 'Judicial oversight', notes: 'Used for complex or unsecured recoveries' },
  { id: 4, jurisdiction: 'France', name: 'Mise en Demeure', timeline: '8-15 Days', protection: 'Legal notice requirement', notes: 'Mandatory precursor to any legal action' },
  { id: 5, jurisdiction: 'France', name: 'Commandement de payer', timeline: '1 Month', protection: 'Huissier (Bailiff) service', notes: 'Delivered by Bailiff, starts formal contentious phase' },
  { id: 6, jurisdiction: 'France', name: 'Saisie Immobilière', timeline: '12-24 Months', protection: 'Judicial control (JEX)', notes: 'Foreclosure procedure under High Court supervision' },
];

const parseStages = (csv: string): DelinquencyStage[] => {
  const lines = csv.trim().split('\n');
  return lines.slice(1).map(line => {
    const values: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') inQuotes = !inQuotes;
      else if (char === ',' && !inQuotes) {
        values.push(current);
        current = '';
      } else current += char;
    }
    values.push(current);
    
    return {
      stage_id: parseInt(values[0]),
      name: values[1],
      description: values[2].replace(/"/g, ''),
      jurisdiction: values[1].startsWith('FR') ? 'France' : 'India'
    } as DelinquencyStage;
  });
};

const RecoveryTab: React.FC = () => {
  const stages = useMemo(() => parseStages(RAW_STAGES), []);
  const [activeJurisdiction, setActiveJurisdiction] = useState<'All' | 'France' | 'India'>('All');

  const filteredTools = RECOVERY_TOOLS.filter(t => activeJurisdiction === 'All' || t.jurisdiction === activeJurisdiction);

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* Overview Switcher */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveJurisdiction('All')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeJurisdiction === 'All' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            Dual View
          </button>
          <button 
            onClick={() => setActiveJurisdiction('France')}
            className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${activeJurisdiction === 'France' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <div className="w-3 h-2 bg-blue-700 rounded-sm" /> France
          </button>
          <button 
            onClick={() => setActiveJurisdiction('India')}
            className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${activeJurisdiction === 'India' ? 'bg-orange-500 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <div className="w-3 h-2 bg-orange-400 rounded-sm" /> India
          </button>
        </div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Activity className="w-3.5 h-3.5" />
          Risk Engine Staging: Ready
        </div>
      </div>

      {/* DPD Flow Visualization */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <Clock className="w-6 h-6 text-indigo-600" />
          <h3 className="text-xl font-bold text-slate-800">Delinquency Timeline (DPD Zones)</h3>
        </div>

        <div className={`grid gap-12 ${activeJurisdiction === 'All' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
          {/* France Timeline */}
          {(activeJurisdiction === 'All' || activeJurisdiction === 'France') && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <Globe2 className="w-4 h-4 text-blue-600" />
                <h4 className="font-bold text-slate-700 uppercase tracking-wider text-xs">France: Procedural Arrears</h4>
              </div>
              <div className="relative pl-8 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                {stages.filter(s => s.jurisdiction === 'France').map((s, idx) => (
                  <div key={s.stage_id} className="relative">
                    <div className={`absolute -left-[27px] w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center transition-all ${
                      idx === 0 ? 'bg-emerald-500' : idx < 3 ? 'bg-amber-400' : 'bg-rose-500'
                    }`} />
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 hover:border-indigo-200 transition-colors">
                      <span className="text-[10px] font-bold text-slate-400 block mb-1">{s.name}</span>
                      <p className="text-sm font-semibold text-slate-800">{s.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* India Timeline */}
          {(activeJurisdiction === 'All' || activeJurisdiction === 'India') && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <Globe2 className="w-4 h-4 text-orange-500" />
                <h4 className="font-bold text-slate-700 uppercase tracking-wider text-xs">India: Regulatory Staging (RBI)</h4>
              </div>
              <div className="relative pl-8 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                {stages.filter(s => s.jurisdiction === 'India').map((s, idx) => (
                  <div key={s.stage_id} className="relative">
                    <div className={`absolute -left-[27px] w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center transition-all ${
                      idx === 0 ? 'bg-emerald-500' : idx < 4 ? 'bg-amber-400' : 'bg-rose-500'
                    }`} />
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 hover:border-indigo-200 transition-colors">
                      <span className="text-[10px] font-bold text-slate-400 block mb-1">{s.name}</span>
                      <p className="text-sm font-semibold text-slate-800">{s.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recovery Tools & Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Gavel className="w-5 h-5 text-indigo-600" />
                Legal Recovery Instruments
              </h3>
              <span className="text-xs text-slate-400 font-bold uppercase">Enforcement Track</span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                  <tr>
                    <th className="pb-4 px-2">Jurisdiction</th>
                    <th className="pb-4 px-2">Legal Tool</th>
                    <th className="pb-4 px-2">Typical Timeline</th>
                    <th className="pb-4 px-2">Primary Constraint</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredTools.map(tool => (
                    <tr key={tool.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${tool.jurisdiction === 'France' ? 'bg-blue-50 text-blue-700' : 'bg-orange-50 text-orange-700'}`}>
                          {tool.jurisdiction}
                        </span>
                      </td>
                      <td className="py-4 px-2 font-bold text-slate-800">{tool.name}</td>
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <History className="w-3.5 h-3.5" />
                          {tool.timeline}
                        </div>
                      </td>
                      <td className="py-4 px-2">
                        <p className="text-xs text-slate-500 line-clamp-1 group-hover:line-clamp-none">{tool.protection}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Risk Metrics / Summary Card */}
        <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <ShieldAlert className="w-6 h-6 text-rose-400" />
              <h3 className="font-bold text-lg">Risk Intelligence</h3>
            </div>
            
            <div className="space-y-8">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Critical Comparison</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-200">
                  <strong>India</strong> favors extra-judicial enforcement (SARFAESI) which is significantly faster for secured assets compared to <strong>France</strong>, where judicial oversight is mandatory for property auctions.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-3 rounded-lg">
                  <span className="block text-[10px] font-bold text-slate-500 mb-1">FRA AVG RECOVERY</span>
                  <span className="text-xl font-bold">18-24 Mo</span>
                </div>
                <div className="bg-white/5 p-3 rounded-lg">
                  <span className="block text-[10px] font-bold text-slate-500 mb-1">IND AVG RECOVERY</span>
                  <span className="text-xl font-bold">6-12 Mo</span>
                </div>
              </div>

              <button className="w-full py-3 bg-rose-500 hover:bg-rose-400 transition-colors rounded-xl font-bold flex items-center justify-center gap-2 group">
                Simulate Default Event
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
          <div className="absolute -right-12 -bottom-12 opacity-5">
            <Scale className="w-48 h-48 transform -rotate-12" />
          </div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="flex items-start gap-4 p-6 bg-amber-50 border border-amber-100 rounded-2xl">
        <Info className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
        <div className="space-y-2">
          <h4 className="font-bold text-amber-900 text-sm">Legal Framework Context</h4>
          <p className="text-xs text-amber-800 leading-relaxed">
            While technical DPD classifications are similar (typically 90 days for NPA/Contentious), the operational path diverges wildly. India's Special Mention Account (SMA) categories act as early warning signals mandated by the RBI, whereas the French system emphasizes consumer protection through mandatory bailiff mediation and judicial checks before asset disposition.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecoveryTab;
