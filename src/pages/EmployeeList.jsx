import React, { useState } from 'react';
import {
    Search,
    UserPlus,
    Trash2,
    Edit3,
    Eye,
    Filter,
    Mail,
    Phone,
    Users
} from 'lucide-react';

export default function EmployeeList({ employees, onDeleteEmployee, onViewEmployee, onEditEmployee, onAddEmployee }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDept, setSelectedDept] = useState('All');
    const [selectedAvail, setSelectedAvail] = useState('All');

    const filteredEmployees = employees.filter(emp => {
        const matchesSearch =
            emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.skills.some(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesDept = selectedDept === 'All' || emp.department === selectedDept;
        const matchesAvail = selectedAvail === 'All' || emp.availability === selectedAvail;

        return matchesSearch && matchesDept && matchesAvail;
    });

    const handleDeleteClick = (id, name) => {
        if (window.confirm(`Are you sure you want to remove ${name} from key directories?`)) {
            onDeleteEmployee(id);
        }
    };

    const departments = ['All', ...new Set(employees.map(e => e.department))];

    return (
        <div className="p-6 space-y-6 bg-slate-50 min-h-screen text-slate-900 animate-fade-slide">
            {/* Page Header */}
            <div className="flex justify-between items-center sm:flex-row flex-col gap-4">
                <div>
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600">
                        Specialist Directories
                    </h2>
                    <p className="text-xs text-slate-500 font-mono">Resource allocation status with detailed capability vectors</p>
                </div>
                <button
                    onClick={onAddEmployee}
                    className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl text-xs tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-md"
                >
                    <UserPlus className="w-4 h-4" /> Add Specialist
                </button>
            </div>

            {/* Filter Controls Row */}
            <div className="p-4 bg-white border border-slate-205 rounded-xl flex flex-wrap gap-4 items-center shadow-sm">
                {/* Search */}
                <div className="flex-1 min-w-[240px] relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by name, role or skill technology..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-900 placeholder-slate-450 focus:outline-none focus:border-indigo-500/50 focus:bg-white transition-all font-mono"
                    />
                </div>

                {/* Department Filter */}
                <div className="flex items-center gap-2 font-mono">
                    <Filter className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs text-slate-500">Dept:</span>
                    <select
                        value={selectedDept}
                        onChange={(e) => setSelectedDept(e.target.value)}
                        className="bg-slate-50 border border-slate-200 text-xs text-slate-700 rounded-xl px-3 py-1.5 focus:outline-none focus:border-indigo-500/50 focus:bg-white cursor-pointer"
                    >
                        {departments.map((dept, i) => (
                            <option key={i} value={dept}>{dept}</option>
                        ))}
                    </select>
                </div>

                {/* Availability Filter */}
                <div className="flex items-center gap-2 font-mono">
                    <span className="text-xs text-slate-500">Status:</span>
                    <select
                        value={selectedAvail}
                        onChange={(e) => setSelectedAvail(e.target.value)}
                        className="bg-slate-50 border border-slate-200 text-xs text-slate-700 rounded-xl px-3 py-1.5 focus:outline-none focus:border-indigo-500/50 focus:bg-white cursor-pointer"
                    >
                        <option value="All">All Resources</option>
                        <option value="Available">Available Only</option>
                        <option value="Busy">Busy Only</option>
                        <option value="On Leave">On Leave</option>
                    </select>
                </div>

                {/* Results Badge */}
                <span className="text-[10px] font-mono bg-slate-50 border border-slate-200 text-slate-655 px-3 py-1.5 rounded-xl ms-auto">
                    {filteredEmployees.length} Found
                </span>
            </div>

            {/* Grid of Employee Profiles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredEmployees.map((emp) => (
                    <div
                        key={emp.id}
                        className="p-5 bg-white border border-slate-200/80 rounded-2xl hover:border-indigo-500/40 hover:shadow-md transition-all flex flex-col justify-between gap-4 shadow-sm group relative"
                    >
                        <div className="flex justify-between items-start gap-4">
                            <div className="flex gap-3">
                                {/* Avatar Badge */}
                                <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-tr from-indigo-500/10 to-sky-500/10 border border-indigo-500/10 flex items-center justify-center font-bold text-indigo-650 font-mono text-xs shadow-inner">
                                    {emp.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{emp.name}</h3>
                                    <p className="text-xs text-slate-500 font-mono mt-0.5">{emp.designation}</p>

                                    {/* Department & Exp Badge */}
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="text-[10px] text-slate-600 bg-slate-50 border border-slate-150 px-2 py-0.5 rounded-lg font-mono">
                                            {emp.department}
                                        </span>
                                        <span className="text-[10px] text-slate-505 font-mono">
                                            • {emp.experience} Exp
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Availability Tag */}
                            <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-mono font-bold border ${emp.availability === 'Available'
                                ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                                : 'bg-rose-50 text-rose-600 border-rose-100'
                                }`}>
                                {emp.availability}
                            </span>
                        </div>

                        {/* Tech Profile */}
                        <div className="space-y-1.5 font-mono">
                            <h4 className="text-[9px] uppercase tracking-widest text-slate-500">Known Tech Profile:</h4>
                            <div className="flex flex-wrap gap-1.5">
                                {emp.skills.map((skill, index) => (
                                    <span
                                        key={index}
                                        className="text-[9px] bg-slate-50 border border-slate-150 text-indigo-655 px-2.5 py-1 rounded-lg transition-all cursor-default"
                                        title={`${skill.proficiency_level} (${skill.years_of_experience} yrs)`}
                                    >
                                        {skill.name} <span className="text-slate-400 text-[8px]">({skill.years_of_experience}y)</span>
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Actions Footer */}
                        <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500 font-mono">
                            <div className="flex gap-3">
                                <span className="flex items-center gap-1 hover:text-slate-900 transition-colors" title={emp.email}>
                                    <Mail className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                                </span>
                                {emp.phone && (
                                    <span className="flex items-center gap-1 hover:text-slate-900 transition-colors" title={emp.phone}>
                                        <Phone className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                                    </span>
                                )}
                            </div>

                            <div className="flex gap-1.5">
                                <button
                                    onClick={() => onViewEmployee(emp.id)}
                                    className="p-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-all cursor-pointer"
                                    title="View Profile Details"
                                >
                                    <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    onClick={() => onEditEmployee(emp.id)}
                                    className="p-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-605 hover:text-slate-900 transition-all cursor-pointer"
                                    title="Edit Profile"
                                >
                                    <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    onClick={() => handleDeleteClick(emp.id, emp.name)}
                                    className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-600 hover:text-rose-700 transition-all cursor-pointer"
                                    title="Delete Specialist"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {filteredEmployees.length === 0 && (
                    <div className="col-span-full py-12 p-4 bg-white border border-slate-200 rounded-2xl text-center space-y-2 shadow-sm font-mono">
                        <Users className="w-8 h-8 text-slate-400 mx-auto" />
                        <p className="text-slate-500 text-xs">No active staff matches query criteria. Try adjusting input filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
