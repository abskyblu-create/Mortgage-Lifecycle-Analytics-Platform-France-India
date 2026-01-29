
import React, { useMemo, useState } from 'react';
import { 
  Building2, 
  Smartphone, 
  CreditCard, 
  Search, 
  Filter, 
  Globe2, 
  ChevronRight, 
  BarChart4, 
  ShieldCheck, 
  Zap, 
  MapPin, 
  Check, 
  AlertCircle,
  TrendingUp,
  Landmark,
  // Fix: Added missing icons for Activity and Info usage
  Activity,
  Info
} from 'lucide-react';

interface Institution {
  institution_id: number;
  name: string;
  home_country: 'France' | 'India' | 'EU-Lithuania' | 'EU-Germany' | 'EU-Belgium' | 'Denmark';
  type: string;
  ownership: string;
  has_mortgage: boolean;
  notes: string;
}

interface UnderwritingRule {
  criteria_id: number;
  jurisdiction: 'France' | 'India';
  metric: string;
  typical_range: string;
  verification: string;
  notes: string;
}

const RAW_INSTITUTIONS = `institution_id,name,home_country_jurisdiction_id,type_id,ownership,has_mortgage,notes
1,BNP Paribas,2,1,Private,1,Major French universal bank
2,Crédit Agricole,2,2,Cooperative/Mutual,1,Major French banking group
3,Groupe BPCE,2,2,Cooperative/Mutual,1,Banque Populaire & Caisse d’Epargne
4,Société Générale,2,1,Private,1,Major French universal bank
5,La Banque Postale,2,3,Public/State-linked,1,French retail bank
6,State Bank of India (SBI),3,1,Public,1,Largest Indian public sector bank
7,HDFC Bank,3,1,Private,1,Largest Indian private sector bank
8,ICICI Bank,3,1,Private,1,Major Indian private sector bank
9,Axis Bank,3,1,Private,1,Major Indian private sector bank
10,Kotak Mahindra Bank,3,1,Private,1,Major Indian private sector bank
21,Revolut Bank UAB,19,5,Private,0,"EU digital-only; Lithuania license; FR roadmap"
24,N26 Bank GmbH,23,5,Private,0,German digital-only bank
27,Wise Europe SA/NV,26,15,Public (Wise PLC group),0,Belgium entity; payments institution
30,Qonto (Olinda SAS),2,15,Private,0,French payment institution (ACPR)
35,Airtel Payments Bank Limited,3,23,Private,0,RBI-licensed payments bank
36,India Post Payments Bank (IPPB),3,23,Public,0,Government-owned payments bank
64,LIC Housing Finance Ltd,3,7,Public/State-linked,1,Major Indian HFC
66,PNB Housing Finance Ltd,3,7,Public/State-linked,1,Large housing finance company
71,Bajaj Housing Finance Ltd,3,7,Private,1,Private HFC; strong retail
75,Crédit Logement,2,45,Private,0,French mortgage guarantee provider
77,Nykredit Realkredit,36,47,Private/Mutual-group,1,Danish specialized mortgage`;

const RAW_UNDERWRITING = `criteria_id,jurisdiction_id,metric,typical_range_or_policy,verification_methods,notes
1,2,DSTI (Debt service-to-income),≤ 35%,"Payslips, tax notice, bank statements",Key affordability gate in France
2,2,Maturity / Tenor,≤ 25 years,Amortization schedule review,Policy cap affects eligibility
3,2,Employment stability,CDI preferred,Contract type + history,Stability impacts approval
4,2,Down payment (apport),Commonly expected,Savings proof,Lower risk with apport
6,3,FOIR/DTI (Fixed obligation),Typically 40–60%,Income docs + bureau report,Core affordability metric in India
7,3,Credit bureau score (CIBIL),Thresholds vary by lender,Bureau pull + history,Strong determinant for approval
8,3,LTV (Loan-to-value),Often capped by policy,Valuation report + property docs,Controls collateral risk
10,3,Property due diligence,Title chain & legal opinion,Legal report + registry checks,Critical to enforceability`;

const parseInstitutions = (csv: string): Institution[] => {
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
    
    const jId = values[2];
    let country: Institution['home_country'] = 'France';
    if (jId === '3') country = 'India';
    else if (jId === '19') country = 'EU-Lithuania';
    else if (jId === '23') country = 'EU-Germany';
    else if (jId === '26') country = 'EU-Belgium';
    else if (jId === '36') country = 'Denmark';

    return {
      institution_id: parseInt(values[0]),
      name: values[1],
      home_country: country,
      type: values[3],
      ownership: values[4],
      has_mortgage: values[5] === '1',
      notes: values[6].replace(/"/g, '')
    };
  });
};

const parseUnderwriting = (csv: string): UnderwritingRule[] => {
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
      criteria_id: parseInt(values[0]),
      jurisdiction: values[1] === '2' ? 'France' : 'India',
      metric: values[2],
      typical_range: values[3].replace(/"/g, ''),
      verification: values[4].replace(/"/g, ''),
      notes: values[5].replace(/"/g, '')
    };
  });
};

const MarketTab: React.FC = () => {
  const institutions = useMemo(() => parseInstitutions(RAW_INSTITUTIONS), []);
  const underwriting = useMemo(() => parseUnderwriting(RAW_UNDERWRITING), []);
  
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filteredInstitutions = useMemo(() => {
    return institutions.filter(inst => {
      const matchSearch = inst.name.toLowerCase().includes(search.toLowerCase());
      const isDigital = inst.type === '5' || inst.type === '15' || inst.type === '23';
      const matchType = filterType === 'All' || 
                        (filterType === 'Traditional' && !isDigital) ||
                        (filterType === 'Digital/Fintech' && isDigital);
      return matchSearch && matchType;
    });
  }, [institutions, search, filterType]);

  const stats = useMemo(() => {
    const digitalCount = institutions.filter(inst => ['5', '15', '23'].includes(inst.type)).length;
    return {
      total: institutions.length,
      mortgageActive: institutions.filter(i => i.has_mortgage).length,
      digitalPercentage: Math.round((digitalCount / institutions.length) * 100)
    };
  }, [institutions]);

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
          <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
            <Landmark className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Monitored Entities</span>
            <span className="text-2xl font-extrabold text-slate-800">{stats.total}</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Mortgage Active</span>
            <span className="text-2xl font-extrabold text-slate-800">{stats.mortgageActive}</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
            <Smartphone className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Digital/Fintech Share</span>
            <span className="text-2xl font-extrabold text-slate-800">{stats.digitalPercentage}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Institution Browser */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-600" />
                Institution Directory
              </h3>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search bank..."
                    className="pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-48"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <select 
                  className="bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-3 text-xs font-bold text-slate-600 focus:outline-none"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="All">All Tiers</option>
                  <option value="Traditional">Traditional</option>
                  <option value="Digital/Fintech">Digital/Fintech</option>
                </select>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Name & Origin</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Mortgage?</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredInstitutions.map(inst => (
                    <tr key={inst.institution_id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800">{inst.name}</span>
                          <span className="text-[10px] text-slate-400 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {inst.home_country}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${['5', '15', '23'].includes(inst.type) ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>
                          {['5', '15', '23'].includes(inst.type) ? 'Digital' : 'Universal/HFC'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {inst.has_mortgage ? (
                          <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-[10px] uppercase">
                            <Check className="w-3.5 h-3.5" /> Core Product
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-slate-300 font-bold text-[10px] uppercase">
                            <AlertCircle className="w-3.5 h-3.5" /> No Core
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-indigo-600 p-1.5 hover:bg-indigo-50 rounded-lg transition-colors">
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Underwriting Benchmark */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 text-white rounded-2xl shadow-xl p-8 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <BarChart4 className="w-6 h-6 text-amber-400" />
                <h3 className="text-xl font-bold">Underwriting Benchmark</h3>
              </div>
              
              <div className="space-y-8">
                {/* France Group */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe2 className="w-4 h-4 text-blue-400" />
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-400">France (HCSF Compliant)</span>
                    </div>
                    <TrendingUp className="w-4 h-4 text-blue-400 opacity-50" />
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {underwriting.filter(u => u.jurisdiction === 'France').map(u => (
                      <div key={u.criteria_id} className="bg-white/5 border border-white/10 p-3 rounded-xl">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-[10px] font-bold text-slate-500">{u.metric}</span>
                          <span className="text-xs font-bold text-indigo-400">{u.typical_range}</span>
                        </div>
                        <p className="text-[10px] text-slate-300 leading-tight">{u.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* India Group */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe2 className="w-4 h-4 text-orange-400" />
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-400">India (RBI Framework)</span>
                    </div>
                    <Zap className="w-4 h-4 text-orange-400 opacity-50" />
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {underwriting.filter(u => u.jurisdiction === 'India').map(u => (
                      <div key={u.criteria_id} className="bg-white/5 border border-white/10 p-3 rounded-xl">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-[10px] font-bold text-slate-500">{u.metric}</span>
                          <span className="text-xs font-bold text-orange-400">{u.typical_range}</span>
                        </div>
                        <p className="text-[10px] text-slate-300 leading-tight">{u.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Background Icon */}
            <div className="absolute -right-16 -bottom-16 opacity-5">
              <Landmark className="w-64 h-64 transform -rotate-12" />
            </div>
          </div>

          {/* Product Spotlight */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-indigo-600" />
              <h4 className="font-bold text-slate-800">Product Highlights</h4>
            </div>
            <div className="space-y-4">
               <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-800">Max Tenor (France)</span>
                    <p className="text-[10px] text-slate-500">Strictly 25 years (HCSF) with rare 2-year deferrals for new builds.</p>
                  </div>
               </div>
               <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <Activity className="w-4 h-4 text-orange-600" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-800">Max Tenor (India)</span>
                    <p className="text-[10px] text-slate-500">Up to 30 years common; influenced by retirement age and CIBIL tier.</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex items-start gap-4">
        <div className="bg-blue-600 p-2 rounded-lg flex-shrink-0">
          <Info className="w-5 h-5 text-white" />
        </div>
        <div>
          <h4 className="font-bold text-blue-900 text-sm">Structural Intelligence Insight</h4>
          <p className="text-xs text-blue-800 leading-relaxed mt-1">
            The banking landscape shows a marked contrast between the mutual/cooperative heavy French market (BPCE, Crédit Agricole) and the private-public mix of the Indian market (SBI vs HDFC). While Revolut and N26 dominate the digital narrative in Europe, their mortgage footprint in France remains in the "roadmap" phase compared to the aggressive retail mortgage focus of Indian Housing Finance Companies (HFCs) like Bajaj or LIC Housing.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MarketTab;
