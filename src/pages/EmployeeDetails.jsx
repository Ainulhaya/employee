import React from 'react';
import {
    ArrowLeft,
    Edit3,
    Mail,
    Phone,
    Calendar,
    Briefcase,
    Award,
    BookOpen
} from 'lucide-react';

export default function EmployeeDetails({ employee, onBack, onEdit }) {
    if (!employee) {
        return (
            <div className="p-6 text-center text-slate-400">
                <p>No specialist selected.</p>
                <button onClick={onBack} className="mt-4 px-4 py-2 bg-slate-800 text-white rounded-xl">Go Back</button>
            </div>
        );
    }

    const getProficiencyPercentage = (level) => {
        switch (level?.toLowerCase()) {
            case 'expert': return '100%';
            case 'advanced': return '75%';
            case 'intermediate': return '50%';
            case 'beginner': return '25%';
            default: return '40%';
        }
    };

    const getProficiencyColor = (level) => {
        switch (level?.toLowerCase()) {
            case 'expert': return 'bg-emerald-400';
            case 'advanced': return 'bg-sky-400';
            case 'intermediate': return 'bg-indigo-400';
            case 'beginner': return 'bg-slate-500';
            default: return 'bg-indigo-400';
        }
    };

    return (
        <div className="p-6 space-y-6 bg-slate-900 min-h-screen text-slate-100">
            {/* Header top row */}
            <div className="flex items-center justify-between">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer font-mono"
                >
                    <ArrowLeft className="w-4 h-4" /> Return to Directory
                </button>

                <button
                    onClick={() => onEdit(employee.id)}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl text-xs tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10"
                >
                    <Edit3 className="w-4 h-4" /> Edit Profile
                </button>
            </div>

            {/* Profile Overview Card */}
            <div className="p-6 bg-slate-950/80 border border-slate-850 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[160px] h-[160px] bg-indigo-500/10 rounded-full blur-[60px] pointer-events-none"></div>

                <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-indigo-500/20 to-sky-500/20 border border-indigo-500/30 flex items-center justify-center text-2xl font-bold text-indigo-300 font-mono shadow-inner shrink-0 mx-auto md:mx-0">
                    {employee.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>

                <div className="flex-1 space-y-2 text-center md:text-left">
                    <div className="flex flex-col md:flex-row md:items-center gap-2.5 justify-center md:justify-start">
                        <h2 className="text-xl font-bold text-white">{employee.name}</h2>
                        <span className={`w-max mx-auto md:mx-0 text-[10px] px-2.5 py-0.5 rounded-full font-mono font-bold border ${employee.availability === 'Available'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                            }`}>
                            {employee.availability}
                        </span>
                    </div>

                    <p className="text-xs text-indigo-300 font-mono">{employee.designation} • {employee.department}</p>

                    <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start text-xs text-slate-400 font-mono pt-1">
                        <span className="flex items-center gap-1.5" title={employee.email}>
                            <Mail className="w-4 h-4 text-slate-400" /> {employee.email}
                        </span>
                        {employee.phone && (
                            <span className="flex items-center gap-1.5" title={employee.phone}>
                                <Phone className="w-4 h-4 text-slate-400" /> {employee.phone}
                            </span>
                        )}
                        <span className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-slate-400" /> Exp: {employee.experience}
                        </span>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-6">
                    <div className="p-5 bg-slate-950/80 border border-slate-850 rounded-2xl flex flex-col gap-3 shadow-xl">
                        <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 border-b border-slate-850 pb-2.5 flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-indigo-400" /> Profile Background
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed font-normal bg-slate-900/60 p-3 border border-slate-850 rounded-xl">
                            {employee.profile_summary || 'No professional background summary provided.'}
                        </p>
                    </div>

                    <div className="p-5 bg-slate-950/80 border border-slate-850 rounded-2xl flex flex-col gap-3 shadow-xl">
                        <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 border-b border-slate-850 pb-2.5 flex items-center gap-2">
                            <Award className="w-4 h-4 text-indigo-400" /> Credentials & Track Record
                        </h3>
                        <div className="space-y-2">
                            <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-850 flex flex-col gap-1">
                                <span className="text-xs font-bold text-white">AWS Solutions Architect - Associate</span>
                                <span className="text-[10px] text-slate-400 font-mono">Issued 2025 • Validation Active</span>
                            </div>
                            <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-850 flex flex-col gap-1">
                                <span className="text-xs font-bold text-white">Advancing React Patterns</span>
                                <span className="text-[10px] text-slate-400 font-mono">Issued 2026 • Verified</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 p-5 bg-slate-950/80 border border-slate-850 rounded-2xl flex flex-col gap-4 shadow-xl">
                    <div>
                        <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 border-b border-slate-850 pb-2.5 flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-indigo-400" /> Technology Skill Proficiency
                        </h3>
                        <p className="text-[11px] text-slate-400 mt-1 font-mono">Calculated skill weights dynamically used by AI matching engine</p>
                    </div>

                    <div className="space-y-4 pt-1.5">
                        {employee.skills.map((skill, index) => (
                            <div key={index} className="space-y-1.5">
                                <div className="flex justify-between items-center text-xs font-mono">
                                    <span className="font-bold text-slate-200">{skill.name}</span>
                                    <span className="text-[10px] text-slate-400 font-semibold uppercase">
                                        {skill.proficiency_level} • ({skill.years_of_experience} yrs)
                                    </span>
                                </div>
                                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-850">
                                    <div
                                        className={`h-full ${getProficiencyColor(skill.proficiency_level)} rounded-full`}
                                        style={{ width: getProficiencyPercentage(skill.proficiency_level) }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
