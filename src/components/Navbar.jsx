import React, { useState } from 'react';
import { Bell, LogOut, Cpu } from 'lucide-react';

export default function Navbar({ adminUser, onLogout }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const notifications = [
    { id: 1, text: "AI Analysis complete for Apex Legal Corp.", time: "10 mins ago", unread: true },
    { id: 2, text: "Sarah Khan assigned to E-commerce Payments Overhaul", time: "2 hrs ago", unread: false }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-slate-50/90 backdrop-blur-xl px-6 py-3.5 flex items-center justify-between">
      {/* Brand Logo */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-600 shadow-sm">
          <Cpu className="w-5 h-5 micro-pulse text-indigo-600" />
        </div>
        <div>
          <h1 className="font-bold text-base tracking-tight text-slate-900 flex items-center gap-2">
            SkillMatch <span className="text-[10px] bg-indigo-500/10 text-indigo-600 border border-indigo-500/20 px-2 py-0.5 rounded-full font-mono font-semibold">AI Platform</span>
          </h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Enterprise Resource Staffing</p>
        </div>
      </div>

      {/* Admin Information & Controls */}
      <div className="flex items-center gap-4">
        {/* Notification bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl hover:bg-slate-100 border border-transparent hover:border-slate-200 text-slate-500 hover:text-slate-900 transition-all cursor-pointer relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full border border-white"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl p-4 z-50">
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 font-mono">System Activity</h4>
                <span className="text-[10px] bg-slate-150 text-slate-700 px-2 py-0.5 rounded-full border border-slate-200 font-mono">2 Recent</span>
              </div>
              <div className="space-y-2">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 flex flex-col gap-1 transition-colors cursor-pointer">
                    <p className="text-xs text-slate-800 leading-normal">{n.text}</p>
                    <span className="text-[9px] text-slate-400 font-mono">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Card Summary */}
        <div className="h-5 w-px bg-slate-200"></div>

        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-indigo-500/20 to-sky-500/20 border border-indigo-500/10 flex items-center justify-center text-indigo-600 font-bold font-mono text-xs shadow-inner">
            {adminUser?.name?.slice(0, 2).toUpperCase() || 'AD'}
          </div>
          <div className="hidden sm:block">
            <h4 className="text-xs font-semibold text-slate-900">{adminUser?.name || 'Administrator'}</h4>
            <p className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Admin Session
            </p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-100 hover:border-rose-200 text-rose-600 transition-all cursor-pointer"
          title="Logout Session"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
