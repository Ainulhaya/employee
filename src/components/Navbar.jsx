import React, { useState } from 'react';
import { Bell, User, LogOut, Cpu, Sparkles } from 'lucide-react';

export default function Navbar({ adminUser, onLogout }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const notifications = [
    { id: 1, text: "AI Analysis complete for Apex Legal Corp.", time: "10 mins ago", unread: true },
    { id: 2, text: "Sarah Khan assigned to E-commerce Payments Overhaul", time: "2 hrs ago", unread: false }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl px-6 py-3.5 flex items-center justify-between">
      {/* Brand Logo */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400 shadow-lg shadow-indigo-500/5">
          <Cpu className="w-5 h-5 micro-pulse text-indigo-400" />
        </div>
        <div>
          <h1 className="font-bold text-base tracking-tight text-white flex items-center gap-2">
            SkillMatch <span className="text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded-full font-mono font-semibold">AI Platform</span>
          </h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Enterprise Resource Staffing</p>
        </div>
      </div>

      {/* Admin Information & Controls */}
      <div className="flex items-center gap-4">
        {/* Notification bell */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl hover:bg-slate-900 border border-transparent hover:border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-400 rounded-full border border-slate-950"></span>
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl p-4 z-50">
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">System Activity</h4>
                <span className="text-[10px] bg-slate-900 text-slate-300 px-2 py-0.5 rounded-full border border-slate-800 font-mono">2 Recent</span>
              </div>
              <div className="space-y-2">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-slate-850 flex flex-col gap-1 transition-colors cursor-pointer">
                    <p className="text-xs text-slate-200 leading-normal">{n.text}</p>
                    <span className="text-[9px] text-slate-500 font-mono">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Card Summary */}
        <div className="h-5 w-px bg-slate-800"></div>

        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-indigo-500/20 to-sky-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold font-mono text-xs shadow-inner">
            {adminUser?.name?.slice(0, 2).toUpperCase() || 'AD'}
          </div>
          <div className="hidden sm:block">
            <h4 className="text-xs font-semibold text-white">{adminUser?.name || 'Administrator'}</h4>
            <p className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span> Admin Session
            </p>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 hover:border-rose-500/30 text-rose-400 hover:text-rose-300 transition-all cursor-pointer"
          title="Logout Session"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
