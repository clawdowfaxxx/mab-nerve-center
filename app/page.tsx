"use client";

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  ShieldCheck, 
  Database, 
  Settings, 
  Cpu, 
  Target, 
  Activity, 
  Sparkles, 
  Shield, 
  PlusCircle, 
  AlertTriangle, 
  Plus, 
  Clock,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function NerveCenter() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="h-screen flex bg-[#020617] text-[#e2e8f0] font-inter overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 glass border-r border-slate-800 flex flex-col items-center py-8 gap-10 z-50">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 cursor-pointer">
          <span className="text-2xl font-bold text-white font-mono">M</span>
        </div>
        <nav className="flex flex-col gap-6">
          <div className="p-3 rounded-xl text-cyan-400 bg-slate-800/50 border border-cyan-500/30 cursor-pointer shadow-lg transition-all">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <div className="p-3 rounded-xl text-slate-500 hover:text-slate-200 transition-all cursor-pointer">
            <Users className="w-6 h-6" />
          </div>
          <div className="p-3 rounded-xl text-slate-500 hover:text-slate-200 transition-all cursor-pointer relative">
            <MessageSquare className="w-6 h-6" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
          </div>
          <div className="p-3 rounded-xl text-slate-500 hover:text-slate-200 transition-all cursor-pointer">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="p-3 rounded-xl text-slate-500 hover:text-slate-200 transition-all cursor-pointer">
            <Database className="w-6 h-6" />
          </div>
        </nav>
        <div className="mt-auto flex flex-col gap-6">
          <div className="p-3 rounded-xl text-slate-500 hover:text-slate-200 transition-all cursor-pointer">
            <Settings className="w-6 h-6" />
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs font-mono text-cyan-400">MB</div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[radial-gradient(circle_at_50%_0%,rgba(14,165,233,0.05),transparent)]">
        
        {/* Top Navigation / Search */}
        <header className="h-20 glass border-b border-slate-800 flex items-center justify-between px-10">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-3">
              MAB NERVE CENTER 
              <span className="text-[10px] font-mono text-cyan-500/60 bg-cyan-500/5 px-2 py-1 border border-cyan-500/20 rounded">STATUS: OPTIMAL</span>
            </h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] mt-1">Chief Delegation Officer • Live Interface</p>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="relative w-64 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-all" />
              <input type="text" placeholder="Search Agents, Skills, or Tasks..." className="w-full bg-slate-900/50 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-cyan-500/50 transition-all" />
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-emerald-500/5 border border-emerald-500/20 rounded-lg">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-mono text-emerald-400">GATEWAY: ONLINE</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          
          {/* Global Pulse Section */}
          <div className="grid grid-cols-4 gap-6">
            {[
              { label: 'Active Threads', value: '12', color: 'cyan', growth: '+3 since 08:00' },
              { label: 'Pending Approvals', value: '04', color: 'orange', growth: 'High Priority Required' },
              { label: 'Lead Velocity', value: '445', color: 'blue', growth: '82 Enriched Today' },
              { label: 'API Health', value: '98%', color: 'purple', growth: 'Apollo Reset: 1d' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`glass p-6 rounded-2xl transition-all relative overflow-hidden group border-${stat.color}-500/30`}
              >
                <div className={`absolute -right-4 -bottom-4 w-24 h-24 bg-${stat.color}-500/5 blur-2xl rounded-full group-hover:bg-${stat.color}-500/10 transition-all`}></div>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{stat.label}</p>
                <h3 className={`text-4xl font-bold mt-2 font-mono text-${stat.color}-400`}>{stat.value}</h3>
                <div className="mt-4 flex items-center gap-2">
                  <span className={`text-[10px] text-${stat.color}-400 bg-${stat.color}-400/10 px-2 py-0.5 rounded`}>{stat.growth}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Management Matrix */}
          <div className="grid grid-cols-12 gap-8">
            
            {/* Agent View */}
            <div className="col-span-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold flex items-center gap-3">
                  <Cpu className="w-5 h-5 text-cyan-400" />
                  Numenorean Leadership Matrix
                </h2>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-slate-800 border border-slate-700 rounded text-[10px] font-mono hover:bg-slate-700 transition-all">ALL</button>
                  <button className="px-3 py-1 glass border border-cyan-500/30 rounded text-[10px] font-mono text-cyan-400">GROWTH</button>
                  <button className="px-3 py-1 bg-slate-800 border border-slate-700 rounded text-[10px] font-mono hover:bg-slate-700 transition-all">CONTROL</button>
                </div>
              </div>

              {/* VP Grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'Sallah', role: 'VP OF SALES', project: 'DE Lead Enrichment', progress: 75, status: 'ACTIVE', color: 'cyan', icon: Target, quote: '"Scanning for high-propensity signals..."'},
                  { name: 'Opera', role: 'VP OF OPERATIONS', project: 'Wait for System Ingress', progress: 0, status: 'IDLE', color: 'blue', icon: Activity, quote: '"Standing by to crystallize enrichment SOPs."' },
                  { name: 'Marc', role: 'VP OF MARKETING', project: 'Nerve Center UI v1', progress: 45, status: 'DRAFTING', color: 'purple', icon: Sparkles, quote: '"Refining animations for tactical executive view."' },
                  { name: 'Knox', role: 'VP OF SECURITY', project: 'Key Scrambling Protocol', progress: 95, status: 'GUARDING', color: 'emerald', icon: Shield, quote: '"Audit complete. 0 vulnerabilities detected."' }
                ].map((vp, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -2 }}
                    className={`glass p-5 rounded-xl transition-all cursor-pointer border-${vp.color}-500/20`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <div className={`w-10 h-10 rounded-lg bg-${vp.color}-500/10 border border-${vp.color}-500/30 flex items-center justify-center`}>
                          <vp.icon className={`w-5 h-5 text-${vp.color}-400`} />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white">{vp.name}</h4>
                          <p className="text-[10px] text-slate-500 uppercase tracking-widest">{vp.role}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-mono text-${vp.color}-400 px-2 py-0.5 rounded bg-${vp.color}-400/10 border border-${vp.color}-400/20`}>{vp.status}</span>
                    </div>
                    <div className="mt-6 space-y-3">
                      <div className="flex justify-between text-[10px] font-mono">
                        <span className="text-slate-500">CURRENT PROJECT:</span>
                        <span className={`text-${vp.color}-400`}>{vp.project}</span>
                      </div>
                      <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full bg-${vp.color}-500`} style={{ width: `${vp.progress}%` }}></div>
                      </div>
                      <p className="text-[10px] text-slate-400 italic mt-2">{vp.quote}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Integration Tray */}
              <div className="glass rounded-2xl p-6 border-slate-700/50">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                    <PlusCircle className="w-4 h-4 text-cyan-400" />
                    INTEGRATION & SKILL COMMAND
                  </h3>
                  <span className="text-[10px] font-mono text-slate-500">ENCRYPTED INPUT ACTIVE</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-cyan-500/30 cursor-pointer transition-all flex flex-col items-center gap-3">
                    <Database className="w-6 h-6 text-slate-400" />
                    <span className="text-[10px] font-mono text-slate-500 uppercase">ADD MCP SERVER</span>
                  </div>
                  <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-cyan-500/30 cursor-pointer transition-all flex flex-col items-center gap-3">
                    <Cpu className="w-6 h-6 text-slate-400" />
                    <span className="text-[10px] font-mono text-slate-500 uppercase">BIND NEW API</span>
                  </div>
                  <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl cursor-pointer transition-all flex flex-col items-center justify-center gap-2 relative">
                    <MessageSquare className="w-6 h-6 text-emerald-400" />
                    <span className="text-[10px] font-mono text-emerald-400 uppercase">VP REQUESTS (2)</span>
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full text-[8px] flex items-center justify-center font-bold text-white">!</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Priority Intervention Hub */}
            <div className="col-span-4 flex flex-col gap-6">
              <div className="glass rounded-2xl p-6 border-orange-500/30 flex-1">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-sm font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-500 animate-pulse" />
                    INTERVENTION QUEUE
                  </h2>
                  <span className="text-[10px] font-mono text-orange-500">4 PENDING</span>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-slate-950/40 rounded-xl border-l-2 border-orange-500 hover:bg-slate-900/60 transition-all cursor-pointer group">
                    <div className="flex justify-between items-center">
                      <span className="text-[8px] font-mono text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded">URGENT</span>
                      <span className="text-[8px] font-mono text-slate-600">32M AGO</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-200 mt-2">Schlosser & Assoc. SOW</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Legolas needs final review of clause 4.2 before dispatch.</p>
                  </div>
                  <div className="p-4 bg-slate-950/40 rounded-xl border-l-2 border-orange-500/50 hover:bg-slate-900/60 transition-all cursor-pointer group">
                    <div className="flex justify-between items-center">
                      <span className="text-[8px] font-mono text-orange-400 bg-orange-400/10 px-2 py-0.5 rounded">HIGH</span>
                      <span className="text-[8px] font-mono text-slate-600">1H AGO</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-200 mt-2">Mercury EIN Binding</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Fin requires manual verification of the business EIN code.</p>
                  </div>
                </div>

                <div className="mt-8 border-t border-slate-800 pt-6">
                  <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-4">Strategic Backlog</h4>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-900/30 border border-dashed border-slate-800 hover:border-slate-700 cursor-pointer transition-all">
                    <Plus className="w-3 h-3 text-slate-600" />
                    <span className="text-[10px] text-slate-600 italic">Jot down a future project...</span>
                  </div>
                </div>
              </div>

              {/* Production Timeline */}
              <div className="glass rounded-2xl p-6 border-slate-800 h-64 overflow-hidden">
                <h2 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  PRODUCTION TIMELINE
                </h2>
                <div className="space-y-4 overflow-y-auto h-40 pr-2">
                  <div className="relative pl-6 border-l border-slate-800">
                    <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-emerald-500"></div>
                    <p className="text-[10px] font-mono text-slate-500">LIVE LAB: SCHLOSSER</p>
                    <p className="text-[11px] text-slate-200 mt-1 font-semibold">CRM Hub Enriched <span className="text-emerald-400 ml-2">PRODUCTION</span></p>
                  </div>
                  <div className="relative pl-6 border-l border-slate-800">
                    <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                    <p className="text-[10px] font-mono text-slate-500">INTERNAL: NERVE CENTER</p>
                    <p className="text-[11px] text-slate-200 mt-1 font-semibold">V1 Alpha Deployment <span className="text-blue-400 ml-2">ETD: 2H</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
