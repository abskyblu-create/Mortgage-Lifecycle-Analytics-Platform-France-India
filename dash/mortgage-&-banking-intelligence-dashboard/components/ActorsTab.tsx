
import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Shield, 
  Search, 
  Filter, 
  Globe2, 
  UserCircle2, 
  PieChart as PieIcon, 
  Grid3X3,
  Info,
  ChevronDown
} from 'lucide-react';
import { MortgageCheckWithActor } from '../types';

const RAW_ACTOR_DATA = `jurisdiction,phase_order,phase_name,check_order,check_name,check_category,is_mandatory,required_evidence,check_notes,actor_name,actor_type,role_name,is_primary,actor_notes
France,1,Onboarding & Documentation,1,Identity & address verification (KYC),KYC/AML,1,"Pièce d’identité, justificatif de domicile, verification record",Standard onboarding in France,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,1,Onboarding & Documentation,1,Identity & address verification (KYC),KYC/AML,1,"Pièce d’identité, justificatif de domicile, verification record",Standard onboarding in France,ACPR,Regulator,Oversight,0.0,Prudential supervision
France,1,Onboarding & Documentation,2,Income documentation (payslips / tax / bank statements),Income,1,"Bulletins de salaire, avis d’imposition, relevés bancaires",Used for affordability and stability checks,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,1,Onboarding & Documentation,3,Debt/obligations assessment and DSTI estimate,Credit,1,Loan obligations summary + affordability worksheet,Focus on ability-to-pay,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,1,Onboarding & Documentation,3,Debt/obligations assessment and DSTI estimate,Credit,1,Loan obligations summary + affordability worksheet,Focus on ability-to-pay,HCSF,Regulator,Oversight,0.0,Macroprudential oversight
France,1,Onboarding & Documentation,4,Credit incident / payment incident checks (where applicable),Credit,0,Registry/incident check evidence (France-specific registers if used),Varies by institution and process,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,1,Onboarding & Documentation,5,Customer information & disclosure acknowledgement,Compliance,1,Disclosure pack + acknowledgement,Mortgage transparency requirements,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,1,Onboarding & Documentation,5,Customer information & disclosure acknowledgement,Compliance,1,Disclosure pack + acknowledgement,Mortgage transparency requirements,ACPR,Regulator,Oversight,0.0,Prudential supervision
France,1,Onboarding & Documentation,6,Data privacy notice & consent/lawful basis logging,Compliance,1,CNIL/GDPR privacy notice + consent/lawful basis record,Operational GDPR compliance,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,1,Onboarding & Documentation,6,Data privacy notice & consent/lawful basis logging,Compliance,1,CNIL/GDPR privacy notice + consent/lawful basis record,Operational GDPR compliance,ACPR,Regulator,Oversight,0.0,Prudential supervision
France,2,Pre-Sanction Verification,1,Completeness check of borrower file (dossier),Process,1,Document checklist; missing-doc tracker,Operational “dossier” discipline,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,2,Pre-Sanction Verification,2,Affordability stress check (rate/expense sensitivity),Credit,1,Stress scenario worksheet; decision notes,Prudent underwriting practice,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,2,Pre-Sanction Verification,3,Broker file validation (if broker channel),Process,0,Broker pack; validation checklist; fee transparency,Common channel in France,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,2,Pre-Sanction Verification,4,Anti-fraud controls (identity/doc anomalies),Fraud,1,Red-flag list; verification record; escalation ticket,Fraud prevention,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,3,Credit Approval & Legal Due Diligence,1,HCSF compliance check (DSTI + maturity),Compliance,1,DSTI worksheet + maturity; exception log if any,Macroprudential compliance,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,3,Credit Approval & Legal Due Diligence,1,HCSF compliance check (DSTI + maturity),Compliance,1,DSTI worksheet + maturity; exception log if any,Macroprudential compliance,HCSF,Regulator,Oversight,0.0,Macroprudential oversight
France,3,Credit Approval & Legal Due Diligence,1,HCSF compliance check (DSTI + maturity),Compliance,1,DSTI worksheet + maturity; exception log if any,Macroprudential compliance,ACPR,Regulator,Oversight,0.0,Prudential supervision
France,3,Credit Approval & Legal Due Diligence,2,Property valuation (policy compliant),Property,1,Valuation report,Collateral adequacy,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,3,Credit Approval & Legal Due Diligence,3,Security choice: guarantee (caution) vs mortgage charge,Legal,1,Security selection note; guarantor/guarantee docs OR mortgage deed path,France uses guarantee frequently; mortgage via notary possible,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,3,Credit Approval & Legal Due Diligence,4,Usury cap (taux d’usure) final check on full cost,Compliance,1,APR/cost vs usury threshold snapshot,Legal cap must not be exceeded,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,3,Credit Approval & Legal Due Diligence,4,Usury cap (taux d’usure) final check on full cost,Compliance,1,APR/cost vs usury threshold snapshot,Legal cap must not be exceeded,Banque de France,Regulator,Oversight,0.0,Ecosystem / reference data / incident files
France,3,Credit Approval & Legal Due Diligence,4,Usury cap (taux d’usure) final check on full cost,Compliance,1,APR/cost vs usury threshold snapshot,Legal cap must not be exceeded,ACPR,Regulator,Oversight,0.0,Prudential supervision
France,3,Credit Approval & Legal Due Diligence,5,Offer pack prepared (offre de prêt) incl. mandatory information,Process,1,Offer pack; acceptance workflow prepared,Formal offer stage,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,3,Credit Approval & Legal Due Diligence,6,Mandatory reflection period controls prepared (10 days),Compliance,1,Offer sent date; acceptance earliest date controls,Borrower protection timing rule,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,3,Credit Approval & Legal Due Diligence,6,Mandatory reflection period controls prepared (10 days),Compliance,1,Offer sent date; acceptance earliest date controls,Borrower protection timing rule,ACPR,Regulator,Oversight,0.0,Prudential supervision
France,4,Disbursement & Security Perfection,1,Offer acceptance after reflection period (>=10 days),Compliance,1,Accepted offer date vs received date proof,Cannot accept before the allowed date,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,4,Disbursement & Security Perfection,1,Offer acceptance after reflection period (>=10 days),Compliance,1,Accepted offer date vs received date proof,Cannot accept before the allowed date,ACPR,Regulator,Oversight,0.0,Prudential supervision
France,4,Disbursement & Security Perfection,2,Notary coordination for purchase deed and fund release,Process,1,"Notary appointment, deed schedule, funds call",France: notary central in property transfer,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,4,Disbursement & Security Perfection,2,Notary coordination for purchase deed and fund release,Process,1,"Notary appointment, deed schedule, funds call",France: notary central in property transfer,Notaire,Legal,Executor,1.0,Notary-led execution
France,4,Disbursement & Security Perfection,3,Security implementation: guarantee/caution or mortgage registration,Legal,1,Guarantee certificate OR notarial mortgage filing proof,Security must be in place,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,4,Disbursement & Security Perfection,3,Security implementation: guarantee/caution or mortgage registration,Legal,1,Guarantee certificate OR notarial mortgage filing proof,Security must be in place,Land Registry (Service de publicité foncière),Registry,Executor,1.0,Registry perfection
France,4,Disbursement & Security Perfection,4,Final disbursement to notary/seller and accounting posting,Process,1,Funds transfer proof; ledger postings,Controlled disbursement,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,4,Disbursement & Security Perfection,4,Final disbursement to notary/seller and accounting posting,Process,1,Funds transfer proof; ledger postings,Controlled disbursement,Notaire,Legal,Executor,1.0,Notary-led execution
France,4,Disbursement & Security Perfection,5,Borrower insurance effective (date aligned with disbursement),Process,0,Insurance effective date + policy record,Commonly required,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,5,Post-Disbursement Monitoring,1,EMI monitoring & incident detection,Monitoring,1,Payment incident log; arrears dashboard,Servicing discipline,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,5,Post-Disbursement Monitoring,2,Early engagement / hardship handling (forbearance options),Servicing,0,Hardship assessment; forbearance decision record,Before default escalation,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,5,Post-Disbursement Monitoring,3,Insurance continuity checks (if lender requires),Process,0,Policy status; renewal record,Risk control,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,6,"Delinquency, Recovery & Closure",1,Arrears detection + soft collections,Collections,1,Arrears dashboard; call/email logs; payment promises,Early collections,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,6,"Delinquency, Recovery & Closure",2,Rescheduling/forbearance decision (if eligible),Servicing,0,Decision note; revised schedule,Before legal,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,6,"Delinquency, Recovery & Closure",3,Legal escalation (notices/court as applicable),Legal,0,Notice file; legal counsel notes; filings if any,Depends on security type and case,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,6,"Delinquency, Recovery & Closure",3,Legal escalation (notices/court as applicable),Legal,0,Notice file; legal counsel notes; filings if any,Depends on security type and case,Court (Judicial),Legal,Executor,1.0,Judicial enforcement
France,6,"Delinquency, Recovery & Closure",4,Security enforcement / recovery proceeds handling,Recovery,0,Recovery allocation sheet; settlement record,Outcome stage,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control
France,6,"Delinquency, Recovery & Closure",4,Security enforcement / recovery proceeds handling,Recovery,0,Recovery allocation sheet; settlement record,Outcome stage,Court (Judicial),Legal,Executor,1.0,Judicial enforcement
France,6,"Delinquency, Recovery & Closure",5,Closure + security release (mainlevée / guarantee closure),Legal,1,Release document; registry update if mortgage; closure record,Final closure hygiene,Bank (Lender),Bank,Owner,1.0,Default: lender owns the control`;

const parseActorCSV = (csv: string): MortgageCheckWithActor[] => {
  const lines = csv.trim().split('\n');
  const headers = lines[0].split(',');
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

    const obj: any = {};
    headers.forEach((h, i) => {
      let val: any = values[i]?.trim();
      if (h === 'phase_order' || h === 'check_order' || h === 'is_mandatory' || h === 'is_primary') {
        val = parseFloat(val) || 0;
      }
      obj[h] = val;
    });
    return obj as MortgageCheckWithActor;
  });
};

const ActorsTab: React.FC = () => {
  const allData = useMemo(() => parseActorCSV(RAW_ACTOR_DATA), []);

  const [selActor, setSelActor] = useState('All');
  const [selRole, setSelRole] = useState('All');
  const [selJurisdiction, setSelJurisdiction] = useState('All');
  const [search, setSearch] = useState('');

  const filterOptions = useMemo(() => ({
    actors: ['All', ...new Set(allData.map(d => d.actor_name).filter(Boolean))],
    roles: ['All', ...new Set(allData.map(d => d.role_name).filter(Boolean))],
    jurisdictions: ['All', ...new Set(allData.map(d => d.jurisdiction).filter(Boolean))]
  }), [allData]);

  const filteredData = useMemo(() => {
    return allData.filter(d => {
      const matchA = selActor === 'All' || d.actor_name === selActor;
      const matchR = selRole === 'All' || d.role_name === selRole;
      const matchJ = selJurisdiction === 'All' || d.jurisdiction === selJurisdiction;
      const matchS = d.check_name.toLowerCase().includes(search.toLowerCase()) || 
                     d.actor_name.toLowerCase().includes(search.toLowerCase());
      return matchA && matchR && matchJ && matchS;
    }).filter(d => d.actor_name); // Only show rows with actors
  }, [allData, selActor, selRole, selJurisdiction, search]);

  const actorStats = useMemo(() => {
    const counts: Record<string, number> = {};
    allData.forEach(d => {
      if (d.actor_type) {
        counts[d.actor_type] = (counts[d.actor_type] || 0) + 1;
      }
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [allData]);

  // FIX: Explicitly cast the unique phase names to string[] to resolve the 'unknown[]' type error on line 127
  const phases: string[] = ([...new Set(allData.map(d => d.phase_name))] as string[]).sort((a, b) => {
      const aOrder = allData.find(d => d.phase_name === a)?.phase_order || 0;
      const bOrder = allData.find(d => d.phase_name === b)?.phase_order || 0;
      return aOrder - bOrder;
  });

  // FIX: Explicitly cast the unique actor names to string[] to ensure type consistency
  const actors = [...new Set(allData.map(d => d.actor_name).filter(Boolean))] as string[];

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      
      {/* Filters */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div className="md:col-span-1">
             <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Search Scope</label>
             <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Filter actor or check..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
             </div>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Actor</label>
            <div className="relative">
              <UserCircle2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select className="w-full pl-10 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none outline-none cursor-pointer"
                value={selActor} onChange={e => setSelActor(e.target.value)}>
                {filterOptions.actors.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Role</label>
            <div className="relative">
              <Shield className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select className="w-full pl-10 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none outline-none cursor-pointer"
                value={selRole} onChange={e => setSelRole(e.target.value)}>
                {filterOptions.roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Jurisdiction</label>
            <div className="relative">
              <Globe2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select className="w-full pl-10 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none outline-none cursor-pointer"
                value={selJurisdiction} onChange={e => setSelJurisdiction(e.target.value)}>
                {filterOptions.jurisdictions.map(j => <option key={j} value={j}>{j}</option>)}
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pie Chart: Actor Type Distribution */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <PieIcon className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-slate-800">Actor Type Distribution</h3>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center">
            <div className="w-48 h-48 rounded-full border-[16px] border-slate-50 relative flex items-center justify-center">
               <div className="text-center">
                 <span className="block text-2xl font-bold text-slate-800">{allData.length}</span>
                 <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Total Ops</span>
               </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-2 w-full">
              {actorStats.map((stat, idx) => (
                <div key={stat.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${idx === 0 ? 'bg-indigo-600' : idx === 1 ? 'bg-blue-400' : 'bg-emerald-400'}`} />
                    <span className="text-slate-500 font-medium">{stat.name}</span>
                  </div>
                  <span className="font-bold text-slate-800">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Heatmap: Actors vs Phases */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center gap-2 mb-6">
            <Grid3X3 className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-slate-800">Responsibility Heatmap (Check Density)</h3>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              <div className="flex mb-4">
                <div className="w-32 flex-shrink-0" />
                {phases.map(p => (
                  <div key={p} className="flex-1 text-[8px] font-bold text-slate-400 uppercase tracking-tight text-center px-1 leading-tight break-words min-w-[70px]">
                    {p}
                  </div>
                ))}
              </div>
              {actors.slice(0, 10).map(actor => (
                <div key={actor} className="flex items-center mb-1">
                  <div className="w-32 flex-shrink-0 text-xs font-semibold text-slate-600 truncate pr-2">{actor}</div>
                  {phases.map(p => {
                    const count = allData.filter(d => d.actor_name === actor && d.phase_name === p).length;
                    const opacity = Math.min(count * 0.2 + 0.1, 1);
                    return (
                      <div 
                        key={p} 
                        className="flex-1 h-8 m-0.5 rounded-sm transition-all hover:ring-2 hover:ring-indigo-300 relative group cursor-help"
                        style={{ backgroundColor: count > 0 ? `rgba(79, 70, 229, ${opacity})` : '#f8fafc' }}
                      >
                         <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white opacity-0 group-hover:opacity-100">
                           {count}
                         </div>
                         <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-50 pointer-events-none">
                            <div className="bg-slate-800 text-white text-[10px] py-1.5 px-3 rounded shadow-xl leading-snug text-center">
                              <span className="font-bold block mb-0.5">{actor}</span>
                              {count} checks in {p}
                            </div>
                         </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex items-center justify-end gap-3">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Check Intensity:</span>
             <div className="flex gap-1">
               <div className="w-3 h-3 bg-indigo-50 rounded-sm" />
               <div className="w-3 h-3 bg-indigo-200 rounded-sm" />
               <div className="w-3 h-3 bg-indigo-400 rounded-sm" />
               <div className="w-3 h-3 bg-indigo-600 rounded-sm" />
             </div>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-800">Responsibility Matrix</h3>
            <p className="text-xs text-slate-500 mt-1">Direct mapping of actors to mortgage lifecycle controls.</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-lg text-blue-700">
             <Shield className="w-4 h-4" />
             <span className="text-xs font-bold">{filteredData.length} Mapped Actions</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-widest border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Actor & Type</th>
                <th className="px-6 py-4">Phase & Check</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Strategic Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800">{item.actor_name}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.actor_type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-tight mb-1">{item.phase_name}</span>
                      <span className="text-slate-700 font-medium">{item.check_name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${
                      item.role_name === 'Owner' ? 'bg-emerald-50 text-emerald-700' :
                      item.role_name === 'Executor' ? 'bg-blue-50 text-blue-700' :
                      'bg-amber-50 text-amber-700'
                    }`}>
                      {item.role_name}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {item.is_primary === 1 ? (
                      <span className="flex items-center gap-1.5 text-indigo-600 font-bold text-[10px] uppercase tracking-wider">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" /> Primary
                      </span>
                    ) : (
                      <span className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">Auxiliary</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="max-w-xs">
                      <p className="text-xs text-slate-500 italic line-clamp-1 group-hover:line-clamp-none transition-all">
                        {item.actor_notes || 'No specific strategic notes recorded.'}
                      </p>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
           <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            <Info className="w-3.5 h-3.5" />
            Showing full stakeholder interaction log
          </div>
          <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
            View All Governance Policies
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActorsTab;
