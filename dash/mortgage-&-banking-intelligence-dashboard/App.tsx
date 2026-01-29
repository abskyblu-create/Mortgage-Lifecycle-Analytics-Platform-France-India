
import React, { useState } from 'react';
import { Layout, Database, ShieldCheck, Users, ChevronRight, Info, ShieldAlert, Landmark, Zap } from 'lucide-react';
import { DashboardTab } from './types';
import OverviewTab from './components/OverviewTab';
import MortgageChecksTab from './components/MortgageChecksTab';
import ActorsTab from './components/ActorsTab';
import RecoveryTab from './components/RecoveryTab';
import MarketTab from './components/MarketTab';
import RevolutTab from './components/RevolutTab';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DashboardTab>(DashboardTab.OVERVIEW);

  const tabs = [
    { id: DashboardTab.OVERVIEW, label: 'Overview & Context', icon: Database },
    { id: DashboardTab.MORTGAGE_CHECKS, label: 'Mortgage Checks', icon: ShieldCheck },
    { id: DashboardTab.ACTORS, label: 'Stakeholders & Actors', icon: Users },
    { id: DashboardTab.RECOVERY, label: 'Recovery & Risk', icon: ShieldAlert },
    { id: DashboardTab.MARKET, label: 'Market Landscape', icon: Landmark },
    { id: DashboardTab.REVOLUT, label: 'Revolut', icon: Zap },
  ];

  const getBreadcrumb = () => {
    switch(activeTab) {
      case DashboardTab.OVERVIEW: return "Initial Data Audit";
      case DashboardTab.MORTGAGE_CHECKS: return "Mortgage Lifecycle (Core View)";
      case DashboardTab.ACTORS: return "Actors & Responsibilities";
      case DashboardTab.RECOVERY: return "Recovery & Risk Analytics";
      case DashboardTab.MARKET: return "Banking Landscape (Market View)";
      case DashboardTab.REVOLUT: return "Revolut Spotlight — Digital Challenger";
      default: return "";
    }
  };

  const getTitle = () => {
    switch(activeTab) {
      case DashboardTab.OVERVIEW: return "System Overview & Context";
      case DashboardTab.MORTGAGE_CHECKS: return "Mortgage Lifecycle Architecture";
      case DashboardTab.ACTORS: return "Governance & Stakeholder Mapping";
      case DashboardTab.RECOVERY: return "Delinquency & Recovery Management";
      case DashboardTab.MARKET: return "Banking Market Intelligence";
      case DashboardTab.REVOLUT: return "Change the way you money";
      default: return "";
    }
  };

  const getSubTitle = () => {
    switch(activeTab) {
      case DashboardTab.OVERVIEW: return "Prove data completeness and explore the structural integrity of the Mortgage & Banking Intelligence system.";
      case DashboardTab.MORTGAGE_CHECKS: return "Explore the end-to-end check logic across jurisdictions, from onboarding to recovery.";
      case DashboardTab.ACTORS: return "Identify who owns, executes, and oversees every critical control in the banking ecosystem.";
      case DashboardTab.RECOVERY: return "Analyze the strategies and tools used to mitigate risk and recover assets across jurisdictions.";
      case DashboardTab.MARKET: return "Real-world institutional presence, product benchmarks, and underwriting constraints across France and India.";
      case DashboardTab.REVOLUT: return "Enterprise intelligence summary focusing on the strategic trajectory of the world's leading financial super-app.";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="bg-indigo-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-1.5 rounded-lg">
              <Layout className="w-6 h-6 text-indigo-900" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-3">
                <h1 className="text-lg font-bold leading-none tracking-tight">Banking Intelligence</h1>
                <div className="h-4 w-px bg-indigo-500/50 hidden sm:block" />
                <span className="text-[10px] font-semibold bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-transparent italic tracking-wider uppercase hidden sm:block">
                  created by Ankit Bhatt
                </span>
              </div>
              <span className="text-xs text-indigo-200">EU-France–India Mortgage Ecosystem</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-indigo-200">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              System Live
            </div>
            <button className="bg-indigo-700 hover:bg-indigo-600 px-4 py-2 rounded-md text-sm font-medium transition-colors">
              Export Report
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-slate-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
          <div className="flex gap-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-indigo-600 text-indigo-600 font-semibold'
                    : 'border-transparent text-slate-500 hover:text-indigo-600 hover:border-indigo-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 mb-1">
              <ChevronRight className="w-4 h-4" />
              <span className="text-sm font-semibold uppercase tracking-widest">{getBreadcrumb()}</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-800">{getTitle()}</h2>
            <p className="text-slate-500 max-w-2xl mt-2">{getSubTitle()}</p>
          </div>
          <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 p-3 rounded-lg">
            <Info className="w-5 h-5 text-blue-500 flex-shrink-0" />
            <p className="text-xs text-blue-700 leading-tight">
              <strong>Context:</strong> {activeTab === DashboardTab.REVOLUT ? 'This view focuses on Revolut as a specific neobank challenger as part of the market disruption study.' : 'This intelligence view aggregates institutional data and regulatory frameworks.'}
            </p>
          </div>
        </div>

        {activeTab === DashboardTab.OVERVIEW && <OverviewTab />}
        {activeTab === DashboardTab.MORTGAGE_CHECKS && <MortgageChecksTab />}
        {activeTab === DashboardTab.ACTORS && <ActorsTab />}
        {activeTab === DashboardTab.RECOVERY && <RecoveryTab />}
        {activeTab === DashboardTab.MARKET && <MarketTab />}
        {activeTab === DashboardTab.REVOLUT && <RevolutTab />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-400">
          &copy; 2025 Banking Intelligence Group. All Rights Reserved. Data current as of Run {new Date().toLocaleDateString()}.
        </div>
      </footer>
    </div>
  );
};

export default App;
