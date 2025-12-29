import React from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  Layers, 
  Cpu, 
  Clock, 
  CheckCircle2, 
  Zap,
  ArrowUpRight,
  Code2,
  FileJson,
  Users
} from 'lucide-react';

interface DashboardProps {
  projectId: string;
  onBack: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ projectId, onBack }) => {
  return (
    <div className="min-h-screen bg-[#F9FBFA] text-slate-900 selection:bg-emerald-500/20">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-100/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-50/50 rounded-full blur-[120px]" />
      </div>

      <div className="relative flex min-h-screen">
        {/* Sidebar */}
        <aside className="w-64 border-r border-gray-200 bg-white/60 backdrop-blur-2xl hidden lg:flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <div className="w-2 h-4 bg-[#C9F270] rounded-full rotate-45"></div>
            </div>
            <span className="font-bold text-lg tracking-tight">Console</span>
          </div>

          <nav className="space-y-2 flex-1">
            {[
              { icon: LayoutDashboard, label: 'Overview', active: true },
              { icon: Activity, label: 'Performance' },
              { icon: Layers, label: 'Architecture' },
              { icon: FileJson, label: 'API Docs' },
              { icon: Users, label: 'Team' },
            ].map((item) => (
              <button 
                key={item.label}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${item.active ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:text-slate-900 hover:bg-gray-50'}`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </nav>

          <button 
            onClick={onBack}
            className="mt-auto flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-400 hover:text-slate-900 transition-colors"
          >
            <Clock size={18} />
            Exit Dashboard
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded">Active Build</span>
                <span className="text-xs text-slate-400 font-mono">{projectId}</span>
              </div>
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Project Horizon</h1>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl text-sm font-bold transition-all flex items-center gap-2 shadow-sm">
                <Code2 size={18} className="text-emerald-600" /> View Repository
              </button>
              <button className="px-6 py-3 bg-slate-900 hover:opacity-90 text-white rounded-xl text-sm font-bold shadow-xl transition-all">
                Request Meeting
              </button>
            </div>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: 'Build Progress', value: '64%', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
              { label: 'Sprint Velocity', value: '92 pts', icon: Activity, color: 'text-indigo-600', bg: 'bg-indigo-50' },
              { label: 'Uptime (Dev)', value: '99.9%', icon: Cpu, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Team Pulse', value: 'High', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
            ].map((stat) => (
              <div 
                key={stat.label}
                className="group p-6 bg-white border border-gray-100 rounded-[2rem] hover:border-emerald-200 transition-all hover:-translate-y-1 shadow-sm"
              >
                <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <stat.icon size={24} />
                </div>
                <p className="text-sm font-medium text-slate-400">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Timeline Section */}
            <div className="lg:col-span-2 space-y-8">
              <section className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-slate-900">Development Timeline</h3>
                  <button className="text-xs font-bold text-emerald-600 hover:underline">View Roadmap</button>
                </div>
                
                <div className="space-y-6">
                  {[
                    { label: 'Discovery & Spec', status: 'completed', date: 'Oct 12' },
                    { label: 'Architecture Design', status: 'completed', date: 'Oct 18' },
                    { label: 'Frontend Development', status: 'active', date: 'In Progress' },
                    { label: 'API Implementation', status: 'pending', date: 'Next Week' },
                    { label: 'Quality Assurance', status: 'pending', date: 'Nov 10' },
                  ].map((phase, i) => (
                    <div key={i} className="flex items-center gap-6 relative">
                      {i !== 4 && <div className="absolute left-[15px] top-[30px] bottom-[-20px] w-0.5 bg-gray-100" />}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                        phase.status === 'completed' ? 'bg-emerald-500 text-white' : 
                        phase.status === 'active' ? 'bg-slate-900 text-white animate-pulse' : 
                        'bg-gray-100 text-slate-300'
                      }`}>
                        {phase.status === 'completed' ? <CheckCircle2 size={16} /> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                      </div>
                      <div className="flex-1 flex items-center justify-between">
                        <span className={`font-bold ${phase.status === 'pending' ? 'text-slate-300' : 'text-slate-900'}`}>{phase.label}</span>
                        <span className="text-xs font-mono text-slate-400">{phase.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Health Section */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="p-8 bg-slate-900 text-white border border-gray-100 rounded-[2.5rem] shadow-xl">
                    <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                      <Zap size={16} className="text-[#C9F270]" />
                      Tech Stack Audit
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                        <span className="text-xs font-medium text-slate-400">Framework</span>
                        <span className="text-xs font-bold">Next.js 15</span>
                      </div>
                      <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                        <span className="text-xs font-medium text-slate-400">Persistence</span>
                        <span className="text-xs font-bold">Supabase</span>
                      </div>
                      <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                        <span className="text-xs font-medium text-slate-400">Styles</span>
                        <span className="text-xs font-bold">Tailwind</span>
                      </div>
                    </div>
                 </div>
                 <div className="p-8 bg-white border border-gray-100 rounded-[2.5rem] flex flex-col justify-center items-center text-center shadow-sm">
                    <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
                      <Activity size={24} className="text-emerald-500" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Architecture Health</p>
                    <p className="text-2xl font-bold text-slate-900">98.4%</p>
                 </div>
              </section>
            </div>

            {/* Panel */}
            <div className="space-y-8">
              <section className="bg-emerald-600 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                      <Cpu size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold">Architect AI</h3>
                      <p className="text-[10px] text-emerald-100/60 font-bold uppercase tracking-widest">Live Analysis</p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed mb-6 italic">
                    "The current build cycle is focusing on database normalization and high-concurrency stress testing. We expect to move into full UI integration by early next week."
                  </p>
                  <button className="w-full py-3 bg-white text-emerald-600 rounded-xl text-sm font-bold flex items-center justify-center gap-2 group-hover:gap-3 transition-all">
                    Full Architecture Audit <ArrowUpRight size={16} />
                  </button>
                </div>
              </section>

              <section className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Activity</h3>
                <div className="space-y-6">
                  {[
                    { user: 'Alex (Lead Dev)', action: 'Pushed API updates to main', time: '2h ago' },
                    { user: 'Sarah (UI/UX)', action: 'Approved mobile prototypes', time: '5h ago' },
                    { user: 'System', action: 'Automated test suite passed', time: '12h ago' },
                  ].map((act, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">{act.user}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{act.action}</p>
                        <p className="text-[10px] text-emerald-600 mt-1 font-bold">{act.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};