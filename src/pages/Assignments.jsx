import React, { useState } from 'react';
import {
    ClipboardList,
    Search,
    UserMinus,
    Calendar,
    User,
    Activity,
    Briefcase,
    AlertCircle
} from 'lucide-react';

export default function Assignments({
    assignments,
    onReleaseResource,
    onViewEmployeeProfile
}) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredAssignments = assignments.filter(item => {
        return (
            item.employee_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.project_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.assigned_by.toLowerCase().includes(searchTerm.toLowerCase())
        );
    });

    const handleReleaseClick = (assign) => {
        if (window.confirm(`Are you sure you want to release ${assign.employee_name} from project "${assign.project_name}"?`)) {
            onReleaseResource(assign.project_id, assign.employee_id, assign.id);
        }
    };

    return (
        <div className="p-6 space-y-6 bg-slate-900 min-h-screen text-slate-100">
            {/* Header */}
            <div className="flex justify-between items-center sm:flex-row flex-col gap-4">
                <div>
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400 flex items-center gap-2">
                        <ClipboardList className="w-6 h-6 text-indigo-400" /> Project Directory Allocations
                    </h2>
                    <p className="text-xs text-slate-400 font-mono">Live operational auditing and developer workloads tracking</p>
                </div>
            </div>

            {/* Filter Row */}
            <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-2xl flex items-center justify-between gap-4 shadow-xl font-mono">
                <div className="flex-grow max-w-sm relative">
                    <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by developer, project content..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
                    />
                </div>

                <span className="text-[10px] bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full text-slate-400">
                    {filteredAssignments.length} Active Records
                </span>
            </div>

            {/* Assignments Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {filteredAssignments.map((assign) => (
                    <div
                        key={assign.id}
                        className="p-5 bg-slate-950/80 border border-slate-850 rounded-2xl flex flex-col justify-between gap-4 hover:border-indigo-500/30 transition-all font-sans relative overflow-hidden group shadow-xl"
                    >
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500"></div>

                        <div className="flex justify-between items-start gap-4">
                            <div className="space-y-1">
                                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">Allocated Specialist:</span>
                                <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors flex items-center gap-2">
                                    <User className="w-4 h-4 text-indigo-400 shrink-0" /> {assign.employee_name}
                                </h3>
                            </div>

                            <span className="text-[9px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full flex items-center gap-1 font-bold">
                                <Activity className="w-2.5 h-2.5 animate-pulse" /> Active Contract
                            </span>
                        </div>

                        <div className="space-y-1">
                            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">Assigned Project Task:</span>
                            <p className="text-xs text-slate-200 font-semibold flex items-center gap-2 font-mono">
                                <Briefcase className="w-4 h-4 text-slate-400 shrink-0" /> {assign.project_name}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 p-3 bg-slate-900/60 border border-slate-850 rounded-xl text-[10px] font-mono text-slate-400">
                            <div className="space-y-1">
                                <span className="text-[8px] text-slate-400 uppercase block">Approved By:</span>
                                <span className="text-slate-200 font-semibold block">{assign.assigned_by}</span>
                            </div>
                            <div className="space-y-1">
                                <span className="text-[8px] text-slate-400 uppercase block">Allocation Date:</span>
                                <span className="text-slate-300 block flex items-center gap-1">
                                    <Calendar className="w-3.5 h-3.5" />
                                    {new Date(assign.assigned_at).toLocaleDateString()} {new Date(assign.assigned_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center border-t border-slate-850 pt-3 font-mono">
                            <button
                                onClick={() => onViewEmployeeProfile(assign.employee_id)}
                                className="text-[11px] text-indigo-400 hover:text-indigo-300 cursor-pointer"
                            >
                                Inspect capability profile
                            </button>

                            <button
                                onClick={() => handleReleaseClick(assign)}
                                className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-xl text-[10px] font-bold border border-rose-500/20 uppercase transition-all flex items-center gap-1.5 cursor-pointer"
                            >
                                <UserMinus className="w-3.5 h-3.5" /> Release Developer
                            </button>
                        </div>
                    </div>
                ))}

                {filteredAssignments.length === 0 && (
                    <div className="col-span-full py-12 p-4 bg-slate-950/80 border border-slate-850 rounded-2xl text-center flex flex-col items-center justify-center gap-2 shadow-xl font-mono">
                        <AlertCircle className="w-8 h-8 text-slate-600" />
                        <p className="text-slate-400 text-xs">No active specialist allocations found in logs directory.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
