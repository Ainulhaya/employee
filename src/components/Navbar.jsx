import React, { useState } from 'react';
import { Bell, User, LogOut, Cpu } from 'lucide-react';

export default function Navbar({ adminUser, onLogout }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const notifications = [
    { id: 1, text: "AI Analysis complete for Apex Legal Corp.", time: "10 mins ago", unread: true },
    { id: 2, text: "Sarah Khan assigned to E-commerce Payments Overhaul", time: "2 hrs ago", unread: false }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 glass bg-slate-900/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
      {/* Brand Logo */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20 text-emerald-400">
          <Cpu className="w-6 h-6 micro-pulse" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight text-white flex items-center gap-2">
            SkillMatch <span className="text-xs bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono font-normal">AI Engine</span>
          </h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Software House Staffing Platform</p>
        </div>
      </div>

      {/* Admin Information & Controls */}
      <div className="flex items-center gap-4">
        {/* Notification bell */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg hover:bg-slate-800 border border-transparent hover:border-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-[6px] right-[6px] w-2.5 h-2.5 bg-emerald-400 rounded-full border border-slate-950"></span>
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2.5 w-80 bg-slate-950 border border-slate-850 rounded-xl shadow-2xl p-4 z-50">
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">System Notifications</h4>
                <span className="text-[10px] bg-slate-850 text-slate-300 px-1.5 py-0.5 rounded">2 Total</span>
              </div>
              <div className="space-y-2.5">
                {notifications.map((n) => (
                  <div key={n.id} className="p-2.5 rounded-lg bg-slate-900/50 hover:bg-slate-900 border border-slate-850 flex flex-col gap-1 cursor-pointer">
                    <p className="text-xs text-slate-200 leading-normal">{n.text}</p>
                    <span className="text-[9px] text-slate-500">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Card Summary */}
        <div className="h-6 w-px bg-slate-800"></div>

        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400 font-bold font-mono">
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
          className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/30 text-red-400 hover:text-red-300 transition-all cursor-pointer ml-1"
          title="Logout Sessions"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
