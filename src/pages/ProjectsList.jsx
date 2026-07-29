import React, { useState } from 'react';
import {
    Briefcase,
    Search,
    Plus,
    FileUp,
    Brain,
    Eye,
    X
} from 'lucide-react';

export default function ProjectsList({
    projects,
    onViewProjectDetails,
    onNavigateToRecommendations,
    onNavigateToUpload,
    onAddProject
}) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const [formData, setFormData] = useState({
        project_name: '',
        client_name: '',
        description: '',
        priority: 'High',
        deadline: '',
        source_type: 'Manual Entry'
    });

    const statuses = ['All', 'Received', 'Analyzed', 'In Progress', 'Assigned'];
    const priorities = ['All', 'Critical', 'High', 'Normal', 'Low'];

    const filteredProjects = projects.filter(p => {
        const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
        const matchesPriority = priorityFilter === 'All' || p.priority === priorityFilter;
        const matchesSearch = p.project_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesStatus && matchesPriority && matchesSearch;
    });

    const handleCreateProject = (e) => {
        e.preventDefault();
        if (!formData.project_name || !formData.client_name) return;

        const newProject = {
            id: Date.now(),
            ...formData,
            status: 'Received',
            created_at: new Date().toISOString(),
            assigned_to: null
        };

        onAddProject(newProject);
        setIsAddModalOpen(false);
        setFormData({
            project_name: '',
            client_name: '',
            description: '',
            priority: 'High',
            deadline: '',
            source_type: 'Manual Entry'
        });
    };

    return (
        <div className="p-6 space-y-6 bg-slate-50 min-h-screen text-slate-900 font-mono animate-fade-slide">
            {/* Header Banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600 font-sans">
                        Client Projects Backlog
                    </h2>
                    <p className="text-xs text-slate-500 font-mono">
                        Incoming requirement specifications and active contract allocations
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={onNavigateToUpload}
                        className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-805 border border-slate-200 rounded-xl text-xs tracking-wider transition-all flex items-center gap-2 cursor-pointer font-mono shadow-sm"
                    >
                        <FileUp className="w-4 h-4 text-indigo-600" /> Upload Requirements Doc
                    </button>

                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl text-xs tracking-wider transition-all flex items-center gap-2 shadow-md cursor-pointer font-mono"
                    >
                        <Plus className="w-4 h-4" /> Add Project Record
                    </button>
                </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="bg-white p-4 border border-slate-205 rounded-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-sm">
                <div className="relative flex-grow max-w-md">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search project name, client, or description..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 focus:bg-white font-mono"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-500">Status:</span>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-indigo-500/50 focus:bg-white font-mono cursor-pointer"
                        >
                            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-500">Priority:</span>
                        <select
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value)}
                            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-indigo-500/50 focus:bg-white font-mono cursor-pointer"
                        >
                            {priorities.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono">
                                <th className="p-4">Project ID</th>
                                <th className="p-4">Project Title</th>
                                <th className="p-4">Client Name</th>
                                <th className="p-4">Source Input</th>
                                <th className="p-4">Priority</th>
                                <th className="p-4">Deadline</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredProjects.map((proj) => (
                                <tr key={proj.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="p-4 font-mono text-slate-500 font-bold">#P-{proj.id}</td>
                                    <td className="p-4">
                                        <div className="font-bold text-slate-900 text-sm font-sans">{proj.project_name}</div>
                                        <div className="text-[11px] text-slate-500 line-clamp-1 max-w-xs mt-0.5 font-sans">
                                            {proj.description}
                                        </div>
                                    </td>
                                    <td className="p-4 font-medium text-slate-700">{proj.client_name}</td>
                                    <td className="p-4 font-mono text-[11px] text-slate-500">{proj.source_type}</td>
                                    <td className="p-4">
                                        <span className={`px-2.5 py-0.5 rounded-full font-mono text-[9px] font-bold border ${proj.priority === 'Critical' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                                            proj.priority === 'High' ? 'bg-amber-50 text-amber-605 border-amber-100' :
                                                'bg-slate-50 text-slate-600 border-slate-200'
                                            }`}>
                                            {proj.priority}
                                        </span>
                                    </td>
                                    <td className="p-4 font-mono text-slate-500">
                                        {proj.deadline ? new Date(proj.deadline).toLocaleDateString() : 'N/A'}
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2.5 py-0.5 rounded-full font-mono text-[9px] font-bold border ${proj.status === 'Assigned' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                            proj.status === 'In Progress' ? 'bg-sky-50 text-sky-600 border-sky-100' :
                                                proj.status === 'Analyzed' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                                                    'bg-slate-50 text-slate-655 border-slate-200'
                                            }`}>
                                            {proj.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2 font-mono">
                                            <button
                                                onClick={() => onViewProjectDetails(proj.id)}
                                                className="px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-650 hover:text-slate-900 border border-slate-200 rounded-xl text-[11px] flex items-center gap-1 transition-all cursor-pointer font-bold"
                                                title="View Details"
                                            >
                                                <Eye className="w-3.5 h-3.5" /> Specs
                                            </button>

                                            <button
                                                onClick={() => onNavigateToRecommendations(proj.id)}
                                                className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-650 border border-indigo-200 rounded-xl text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                                                title="Run AI Skill Match"
                                            >
                                                <Brain className="w-3.5 h-3.5" /> AI Match
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredProjects.length === 0 && (
                    <div className="p-12 text-center space-y-3 font-mono">
                        <Briefcase className="w-10 h-10 text-slate-400 mx-auto" />
                        <h3 className="text-sm font-semibold text-slate-800">No project records found</h3>
                        <p className="text-xs text-slate-500">Try adjusting your filters or upload a new requirement document.</p>
                    </div>
                )}
            </div>

            {/* Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-xl p-6 space-y-6">
                        <div className="flex items-center justify-between border-b border-slate-150 pb-4">
                            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 font-sans">
                                <Briefcase className="w-5 h-5 text-indigo-650" />
                                Add New Client Project
                            </h3>
                            <button
                                onClick={() => setIsAddModalOpen(false)}
                                className="text-slate-450 hover:text-slate-900 transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateProject} className="space-y-4 text-xs font-mono">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-500 font-medium mb-1.5">Project Title</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Next.js SaaS Portal"
                                        value={formData.project_name}
                                        onChange={(e) => setFormData({ ...formData, project_name: e.target.value })}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-405 focus:outline-none focus:border-indigo-500/50 focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-slate-500 font-medium mb-1.5">Client Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Apex Corp"
                                        value={formData.client_name}
                                        onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-405 focus:outline-none focus:border-indigo-500/50 focus:bg-white"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-500 font-medium mb-1.5">Priority</label>
                                    <select
                                        value={formData.priority}
                                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500/50 focus:bg-white cursor-pointer"
                                    >
                                        <option value="Critical">Critical</option>
                                        <option value="High">High</option>
                                        <option value="Normal">Normal</option>
                                        <option value="Low">Low</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-slate-500 font-medium mb-1.5">Target Deadline</label>
                                    <input
                                        type="date"
                                        required
                                        value={formData.deadline}
                                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500/50 focus:bg-white font-mono cursor-pointer"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-slate-500 font-medium mb-1.5 font-mono">Project Scope / Requirements</label>
                                <textarea
                                    rows="4"
                                    required
                                    placeholder="Describe technical requirements, core features, and expected framework deliverables..."
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 focus:bg-white resize-none font-sans"
                                />
                            </div>

                            <div className="pt-4 border-t border-slate-150 flex justify-end gap-3 font-mono">
                                <button
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="px-4 py-2 border border-slate-205 hover:border-slate-350 hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-xl transition-all cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl transition-colors cursor-pointer shadow-md"
                                >
                                    Create Project
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
