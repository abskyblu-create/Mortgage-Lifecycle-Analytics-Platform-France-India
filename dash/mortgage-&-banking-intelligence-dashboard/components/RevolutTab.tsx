
import React, { useState } from 'react';
import { 
  Building2, 
  Target, 
  Calendar, 
  Users, 
  MapPin, 
  Zap, 
  TrendingUp, 
  DollarSign, 
  ShieldCheck, 
  Rocket,
  ArrowUpRight,
  Globe2,
  ArrowRight,
  Smartphone,
  PieChart,
  Coins,
  Briefcase,
  UserCircle2,
  BarChart3,
  Activity,
  History,
  TrendingDown,
  LayoutGrid
} from 'lucide-react';

enum RevolutSubTab {
  PERFORMANCE = 'performance',
  REACH = 'reach',
  PRODUCT = 'product',
  STRATEGY = 'strategy'
}

const RevolutTab: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<RevolutSubTab>(RevolutSubTab.PERFORMANCE);

  const subTabs = [
    { id: RevolutSubTab.PERFORMANCE, label: 'Performance & Valuation', icon: TrendingUp },
    { id: RevolutSubTab.REACH, label: 'Global Reach & Scale', icon: Globe2 },
    { id: RevolutSubTab.PRODUCT, label: 'Super-App Ecosystem', icon: Smartphone },
    { id: RevolutSubTab.STRATEGY, label: 'Strategic Roadmap', icon: Rocket },
  ];

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* Corporate Profile Header */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
        <div className="p-8 flex flex-col md:flex-row justify-between gap-8 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-2xl shadow-indigo-500/20">
                <span className="text-slate-900 font-black text-3xl italic tracking-tighter">R</span>
              </div>
              <div>
                <h3 className="text-2xl font-black tracking-tight">Revolut Group Holdings Ltd</h3>
                <div className="flex items-center gap-4 mt-1">
                  <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    <ShieldCheck className="w-3 h-3" /> Live & Verified
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Snapshot: Jan 2026</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 pt-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-indigo-400" />
                  <span className="text-slate-400">Founded:</span>
                  <span className="text-white font-bold">July 1, 2015</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-indigo-400" />
                  <span className="text-slate-400">Founders:</span>
                  <span className="text-white font-bold">Nik Storonsky, Vlad Yatsenko</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span className="text-slate-400">Global HQ:</span>
                  <span className="text-white font-bold">London, UK</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span className="text-slate-400">Western EU HQ:</span>
                  <span className="text-white font-bold">Paris, France</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="md:w-80 bg-white/5 border border-white/10 p-6 rounded-2xl relative overflow-hidden group backdrop-blur-sm">
            <div className="relative z-10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-2">Corporate Vision</h4>
              <p className="text-sm font-medium leading-relaxed italic text-slate-200">
                "To build the world’s first truly global financial super-app, creating a borderless economy with instant, transparent financial services."
              </p>
            </div>
            <Target className="absolute -right-4 -bottom-4 w-24 h-24 text-white opacity-5 group-hover:scale-110 transition-transform duration-500" />
          </div>
        </div>
      </div>

      {/* Internal Sub-Navigation */}
      <div className="bg-white border border-slate-200 rounded-xl p-1 shadow-sm flex items-center overflow-x-auto">
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
              activeSubTab === tab.id
                ? 'bg-slate-900 text-white shadow-lg'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <tab.icon className={`w-4 h-4 ${activeSubTab === tab.id ? 'text-indigo-400' : 'text-slate-400'}`} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content: Performance */}
      {activeSubTab === RevolutSubTab.PERFORMANCE && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-300">
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden h-full">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-2">Enterprise Valuation</span>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-black text-slate-900 tracking-tighter">$75B</span>
                <span className="flex items-center gap-1 text-sm font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
                  <ArrowUpRight className="w-4 h-4" /> 66%
                </span>
              </div>
              <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex justify-between items-center text-xs mb-3">
                  <span className="text-slate-400 font-bold uppercase">Growth Trend</span>
                  <span className="text-slate-900 font-black">+$30B YoY</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-900 w-[60%]" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">Nov 2025</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-4 leading-relaxed font-medium">
                  Valuation surge driven by <strong>Nov 2025 Secondary Share Sale</strong>. Up from $45B in early 2024.
                </p>
              </div>
              <Activity className="absolute -right-8 -bottom-8 w-32 h-32 text-slate-100 -rotate-12" />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 text-white relative overflow-hidden shadow-2xl">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-500/20 p-2 rounded-lg border border-indigo-500/30">
                       <DollarSign className="w-5 h-5 text-indigo-400" />
                    </div>
                    <h4 className="text-xl font-black tracking-tight italic">FY 2024 Actuals & Health</h4>
                  </div>
                  <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-black text-emerald-400 uppercase tracking-widest">Highly Profitable</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div>
                      <div className="flex justify-between items-end mb-3">
                        <div>
                          <span className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.2em] block mb-1">Total Revenue</span>
                          <span className="text-3xl font-black">$4.0 Billion</span>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-black text-indigo-400 block">72%</span>
                          <span className="text-[8px] font-black uppercase text-slate-500">YoY Growth</span>
                        </div>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <div className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 w-[72%]" />
                      </div>
                      <p className="text-[10px] text-slate-400 mt-3 font-medium">Equiv. £3.1bn — Sustained hyper-growth trajectory.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                        <span className="block text-[9px] font-bold text-slate-500 uppercase mb-1 tracking-widest">Net Profit</span>
                        <span className="text-xl font-black text-white">$1.0B</span>
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-[10px] text-indigo-400 font-bold">~26% Net Margin</span>
                        </div>
                      </div>
                      <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                        <span className="block text-[9px] font-bold text-slate-500 mb-1 tracking-widest">Pre-Tax Profit</span>
                        <span className="text-xl font-black text-white">$1.4B</span>
                        <span className="block text-[10px] text-slate-500 font-medium mt-1">4th Profitable Year</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-600/5 border border-indigo-500/10 p-6 rounded-2xl relative">
                    <h5 className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.2em] mb-4">Balance Sheet Structure</h5>
                    <div className="space-y-6">
                       <div>
                         <div className="flex justify-between text-xs mb-2">
                           <span className="text-slate-400 font-bold uppercase">Customer Deposits</span>
                           <span className="text-white font-black">$38B</span>
                         </div>
                         <div className="flex items-center gap-1.5">
                            <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Surged 66% YoY</span>
                         </div>
                       </div>
                       <ul className="space-y-3">
                         <li className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5" />
                            <div>
                               <span className="block text-xs font-bold text-slate-200">High Liquidity Profile</span>
                               <span className="text-[10px] text-slate-500 leading-tight block mt-0.5">Primarily cash equivalents to meet regulatory capital.</span>
                            </div>
                         </li>
                         <li className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5" />
                            <div>
                               <span className="block text-xs font-bold text-slate-200">Minimal External Debt</span>
                               <span className="text-[10px] text-slate-500 leading-tight block mt-0.5">Growth funded by equity and retained earnings.</span>
                            </div>
                         </li>
                       </ul>
                    </div>
                  </div>
                </div>
              </div>
              <BarChart3 className="absolute -left-16 -bottom-16 w-64 h-64 text-white opacity-[0.02]" />
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: Reach */}
      {activeSubTab === RevolutSubTab.REACH && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in slide-in-from-right-4 duration-300">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <UserCircle2 className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Global Customer Base</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-slate-900 tracking-tighter">65M+</span>
                <span className="text-xs font-black text-blue-600">+38% YoY</span>
              </div>
              <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                Aggressive expansion in late 2025 target markets. Customer acquisition efficiency remains top-decile among fintechs.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Target (Mid-2027)</span>
              <span className="text-sm font-black text-slate-900">100 Million</span>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="bg-indigo-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-indigo-600" />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Human Capital</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-slate-900 tracking-tighter">10,000+</span>
                <span className="text-xs font-bold text-slate-400 uppercase italic">Efficiency Focus</span>
              </div>
              <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                Global workforce spread across major hubs: <strong>London, Paris, New York, Mumbai, and Vilnius.</strong>
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
              <div>
                <span className="block text-[8px] font-black text-slate-400 uppercase mb-1">EVP</span>
                <span className="text-[10px] font-bold text-slate-900 italic">"Never Settle"</span>
              </div>
              <div>
                <span className="block text-[8px] font-black text-slate-400 uppercase mb-1">Comp Model</span>
                <span className="text-[10px] font-bold text-slate-900">Cash + Equity</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Banking Footprint</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-slate-900 tracking-tighter">30+</span>
                <span className="text-xs font-black text-emerald-600">Licenses (EEA)</span>
              </div>
              <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                Core license in <strong>Lithuania</strong> serving as passport hub. Rapidly launching local branches for French IBANs and Indian market entry.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Operational Markets</span>
              <span className="text-sm font-black text-slate-900">38 Countries</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: Product */}
      {activeSubTab === RevolutSubTab.PRODUCT && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-300">
           <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Smartphone className="w-6 h-6 text-indigo-600" />
                <h4 className="text-lg font-black text-slate-900 italic">The Super-App Ecosystem</h4>
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Organized by Business Unit</span>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
              <div className="p-8 space-y-6">
                 <div className="flex items-center gap-2 text-indigo-600">
                    <UserCircle2 className="w-4 h-4" />
                    <span className="text-xs font-black uppercase tracking-widest">Retail Banking</span>
                 </div>
                 <ul className="space-y-4">
                    <li className="flex gap-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-1.5" />
                       <div>
                          <span className="block text-xs font-bold text-slate-900">Core Accounts</span>
                          <p className="text-[10px] text-slate-500">Multi-currency (30+), Instant Global Transfers.</p>
                       </div>
                    </li>
                    <li className="flex gap-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-1.5" />
                       <div>
                          <span className="block text-xs font-bold text-slate-900">Credit Solutions</span>
                          <p className="text-[10px] text-slate-500">Personal Loans, Cards, "Pay Later" (BNPL).</p>
                       </div>
                    </li>
                    <li className="flex gap-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-1.5" />
                       <div>
                          <span className="block text-xs font-bold text-slate-900">Lifestyle Verticals</span>
                          <p className="text-[10px] text-slate-500">Stays (10% Cashback), Experiences, eSIM Data.</p>
                       </div>
                    </li>
                 </ul>
              </div>

              <div className="p-8 space-y-6 bg-slate-50/30">
                 <div className="flex items-center gap-2 text-indigo-600">
                    <Coins className="w-4 h-4" />
                    <span className="text-xs font-black uppercase tracking-widest">Wealth & Trading</span>
                 </div>
                 <ul className="space-y-4">
                    <li className="flex gap-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-1.5" />
                       <div>
                          <span className="block text-xs font-bold text-slate-900">Crypto Exchange</span>
                          <p className="text-[10px] text-slate-500">100+ tokens. Major revenue driver in bull markets.</p>
                       </div>
                    </li>
                    <li className="flex gap-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-1.5" />
                       <div>
                          <span className="block text-xs font-bold text-slate-900">Stock Investments</span>
                          <p className="text-[10px] text-slate-500">Commission-free US/EEA Stocks, ETFs, Commodities.</p>
                       </div>
                    </li>
                    <li className="flex gap-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-1.5" />
                       <div>
                          <span className="block text-xs font-bold text-slate-900">Robo-Advisor</span>
                          <p className="text-[10px] text-slate-500">Algorithmic portfolio management for retail users.</p>
                       </div>
                    </li>
                 </ul>
              </div>

              <div className="p-8 space-y-6">
                 <div className="flex items-center gap-2 text-indigo-600">
                    <Briefcase className="w-4 h-4" />
                    <span className="text-xs font-black uppercase tracking-widest">B2B Business</span>
                 </div>
                 <ul className="space-y-4">
                    <li className="flex gap-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-1.5" />
                       <div>
                          <span className="block text-xs font-bold text-slate-900">Revolut Business</span>
                          <p className="text-[10px] text-slate-500">Borderless company accounts, Spend Management.</p>
                       </div>
                    </li>
                    <li className="flex gap-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-1.5" />
                       <div>
                          <span className="block text-xs font-bold text-slate-900">Revolut Pay / Reader</span>
                          <p className="text-[10px] text-slate-500">Merchant acquiring and POS hardware solutions.</p>
                       </div>
                    </li>
                 </ul>
              </div>
           </div>
        </div>
      )}

      {/* Tab Content: Strategy */}
      {activeSubTab === RevolutSubTab.STRATEGY && (
        <div className="animate-in slide-in-from-left-4 duration-300">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-black text-slate-900 italic flex items-center gap-3">
                <LayoutGrid className="w-6 h-6 text-indigo-600" />
                Regional Expansion (2025/2026)
              </h3>
              <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-[0.2em]">Priority View</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 bg-blue-50 border border-blue-100 rounded-2xl relative overflow-hidden group">
                 <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-black text-blue-800 uppercase tracking-widest">France (Paris Hub)</span>
                 </div>
                 <div className="grid grid-cols-2 gap-4 relative z-10 mb-4">
                    <div>
                       <span className="block text-[8px] font-black text-blue-400 uppercase">Investment</span>
                       <span className="text-lg font-black text-slate-900">€1.2 Billion</span>
                    </div>
                    <div>
                       <span className="block text-[8px] font-black text-blue-400 uppercase">Hiring</span>
                       <span className="text-lg font-black text-slate-900">200+ Roles</span>
                    </div>
                 </div>
                 <p className="text-xs text-blue-800/70 leading-relaxed">
                   Goal: Secure full French IBAN and lending license to capture <strong>Primary Salary Accounts</strong>. This investment hub serves as the central command for Western European operations.
                 </p>
                 <Globe2 className="absolute -right-4 -bottom-4 w-24 h-24 text-blue-600/5 group-hover:scale-125 transition-transform" />
              </div>

              <div className="p-6 bg-orange-50 border border-orange-100 rounded-2xl relative overflow-hidden group">
                 <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-orange-600" />
                    <span className="text-xs font-black text-orange-800 uppercase tracking-widest">India (Market Entry)</span>
                 </div>
                 <div className="grid grid-cols-2 gap-4 relative z-10 mb-4">
                    <div>
                       <span className="block text-[8px] font-black text-orange-400 uppercase">Status</span>
                       <span className="text-lg font-black text-slate-900">RBI Authorized</span>
                    </div>
                    <div>
                       <span className="block text-[8px] font-black text-orange-400 uppercase">Target (2030)</span>
                       <span className="text-lg font-black text-slate-900">20M Users</span>
                    </div>
                 </div>
                 <p className="text-xs text-orange-800/70 leading-relaxed">
                   Authorized by RBI in <strong>April 2025</strong>. Launching localized UPI solutions integrated with Global Forex Cards, targeting the mass-affluent cross-border demographic.
                 </p>
                 <Globe2 className="absolute -right-4 -bottom-4 w-24 h-24 text-orange-600/5 group-hover:scale-125 transition-transform" />
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />
                  ))}
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Strategy Team: Active Deployment</p>
              </div>
              <div className="flex items-center gap-2 bg-slate-900 rounded-xl px-4 py-2 text-white">
                 <span className="text-[10px] font-black uppercase text-slate-400">Next Pivot</span>
                 <span className="text-xs font-black italic">The "100 Million" Milestone (Mid-2027)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Insight Banner */}
      <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl flex items-start gap-5 shadow-sm">
        <div className="bg-indigo-600 p-3 rounded-xl shadow-lg flex-shrink-0">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h4 className="font-black text-indigo-900 text-sm italic tracking-tight uppercase">Strategic Challenger Profile Summary</h4>
          <p className="text-xs text-indigo-800 leading-relaxed mt-2 font-medium">
            Revolut has achieved a critical $75B valuation milestone while demonstrating a rare combination of <strong>72% YoY Revenue Growth</strong> and sustained net profitability ($1.0B). The entity's 2026 trajectory is defined by a shift from "Travel & FX" into high-margin lending and a major strategic pivot toward the <strong>Indian market</strong> where it recently secured RBI authorization. This dual-pronged expansion in France and India positions it as a direct threat to legacy incumbents in both jurisdictions.
          </p>
        </div>
        <button className="hidden md:flex self-center bg-white border border-indigo-200 text-indigo-600 px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-indigo-100 transition-all flex items-center gap-2 group shadow-sm active:scale-95">
          Download PDF Audit
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default RevolutTab;
