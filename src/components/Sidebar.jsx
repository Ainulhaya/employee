import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Award, 
  FolderKanban, 
  BrainCircuit, 
  ClipboardList,
  Menu,
  ChevronLeft
} from 'lucide-react';

export default function Sidebar({ activePage, setActivePage, sidebarOpen, setSidebarOpen }) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'employees', name: 'Employees', icon: Users, badge: '4' },
    { id: 'skills', name: 'Skills & Tech', icon: Award },
    { id: 'projects', name: 'Projects', icon: FolderKanban, badge: '4' },
    { id: 'ai-analysis', name: 'AI Analysis', icon: BrainCircuit, badge: '1' },
    { id: 'assignments', name: 'Assignments', icon: ClipboardList }
  ];

  return (
    <aside className={`bg-slate-950 border-r border-slate-900 transition-all duration-300 relative ${sidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
      {/* Sidebar Toggle button on desktop */}
      <button 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="absolute top-5 -right-3.5 bg-slate-900 border border-slate-800 hover:border-emerald-500/50 p-1.5 rounded-full text-slate-400 hover:text-emerald-400 cursor-pointer shadow-lg z-50 transition-all"
      >
        {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </button>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center justify-between gap-3 px-3 py-3 rounded-lg border transition-all cursor-pointer ${
                isActive 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-semibold' 
                  : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900 hover:border-slate-850'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span className={`text-[13px] whitespace-nowrap transition-all duration-300 ${sidebarOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 pointer-events-none'}`}>
                  {item.name}
                </span>
              </div>
              
              {/* Badge for items */}
              {item.badge && sidebarOpen && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                  isActive 
                    ? 'bg-emerald-500/20 text-emerald-300' 
                    : 'bg-slate-850 text-slate-400'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
      
      {/* Sidebar Footer info */}
      {sidebarOpen && (
        <div className="p-4 mx-3 my-4 bg-slate-900/40 border border-slate-900 rounded-xl">
          <p className="text-[11px] text-slate-500">Matching engine weight</p>
          <div className="flex justify-between items-center mt-1">
            <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-1 py-0.5 rounded">Deterministic Weights</span>
            <span className="text-[10px] text-slate-400 font-mono">v1.0</span>
          </div>
        </div>
      )}
    </aside>
  );
}
