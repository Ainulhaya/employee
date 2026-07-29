import React from 'react';
import {
  LayoutDashboard,
  Users,
  Award,
  FolderKanban,
  BrainCircuit,
  ClipboardList,
  Menu,
  ChevronLeft,
  FileUp
} from 'lucide-react';

export default function Sidebar({ activePage, setActivePage, sidebarOpen, setSidebarOpen }) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'employees', name: 'Employees', icon: Users },
    { id: 'skills', name: 'Skills & Tech', icon: Award },
    { id: 'projects', name: 'Projects', icon: FolderKanban },
    { id: 'upload-document', name: 'Upload Requirement', icon: FileUp, badge: 'New' },
    { id: 'ai-analysis', name: 'AI Analysis', icon: BrainCircuit },
    { id: 'assignments', name: 'Assignments', icon: ClipboardList }
  ];

  return (
    <aside className={`bg-slate-950/90 border-r border-slate-850/80 backdrop-blur-xl transition-all duration-300 relative ${sidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
      {/* Sidebar Toggle button on desktop */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="absolute top-5 -right-3 bg-slate-900 border border-slate-800 hover:border-indigo-500/50 p-1.5 rounded-full text-slate-400 hover:text-indigo-400 cursor-pointer shadow-lg z-50 transition-all"
      >
        {sidebarOpen ? <ChevronLeft className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
      </button>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-6 space-y-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id ||
            (item.id === 'employees' && activePage.startsWith('employees-')) ||
            (item.id === 'projects' && activePage.startsWith('projects-'));

          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer relative group ${isActive
                  ? 'bg-indigo-500/10 text-indigo-300 font-semibold border border-indigo-500/20 shadow-inner'
                  : 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
            >
              {/* Active Tab Glow Bar */}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-indigo-400 rounded-r-full shadow-sm shadow-indigo-400"></span>
              )}

              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-300'}`} />
                <span className={`text-xs whitespace-nowrap transition-all duration-200 ${sidebarOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 pointer-events-none'}`}>
                  {item.name}
                </span>
              </div>

              {/* Badge for items */}
              {item.badge && sidebarOpen && (
                <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-bold ${isActive
                    ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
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
        <div className="p-3.5 mx-3 my-4 bg-slate-900/50 border border-slate-850 rounded-2xl space-y-1">
          <p className="text-[10px] text-slate-400 font-mono">Matching Engine Weights</p>
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
              Deterministic v1.0
            </span>
            <span className="text-[10px] text-slate-400 font-mono">Active</span>
          </div>
        </div>
      )}
    </aside>
  );
}
