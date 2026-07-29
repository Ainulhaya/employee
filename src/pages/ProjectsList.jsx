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
        <div className="p-6 space-y-6 bg-slate-900 min-h-screen text-slate-100">
            {/* Header Banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
                        Client Projects Backlog
                    </h2>
                    <p className="text-xs text-slate-400 font-mono">
                        Incoming requirement specifications and active contract allocations
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={onNavigateToUpload}
                        className="px-4 py-2.5 bg-slate-950 hover:bg-slate-850 text-white font-semibold border border-slate-800 rounded-xl text-xs tracking-wider transition-all flex items-center gap-2 cursor-pointer font-mono shadow-md"
                    >
                        <FileUp className="w-4 h-4 text-indigo-400" /> Upload Requirements Doc
                    </button>

                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl text-xs tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/10 cursor-pointer font-mono"
                    >
                        <Plus className="w-4 h-4" /> Add Project Record
                    </button>
                </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="bg-slate-950/80 p-4 border border-slate-850 rounded-2xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-xl">
                <div className="relative flex-grow max-w-md">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search project name, client, or description..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 font-mono"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-slate-400">Status:</span>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500/50 font-mono"
                        >
                            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-slate-400">Priority:</span>
                        <select
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value)}
                            className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500/50 font-mono"
                        >
                            {priorities.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-slate-950/80 border border-slate-850 rounded-2xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-slate-900/60 border-b border-slate-850 text-slate-400 font-mono">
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
                        <tbody className="divide-y divide-slate-900">
                            {filteredProjects.map((proj) => (
                                <tr key={proj.id} className="hover:bg-slate-900/50 transition-colors">
                                    <td className="p-4 font-mono text-slate-400 font-bold">#P-{proj.id}</td>
                                    <td className="p-4">
                                        <div className="font-bold text-white text-sm">{proj.project_name}</div>
                                        <div className="text-[11px] text-slate-400 line-clamp-1 max-w-xs mt-0.5 font-sans">
                                            {proj.description}
                                        </div>
                                    </td>
                                    <td className="p-4 font-medium text-slate-300">{proj.client_name}</td>
                                    <td className="p-4 font-mono text-[11px] text-slate-400">{proj.source_type}</td>
                                    <td className="p-4">
                                        <span className={`px-2.5 py-0.5 rounded-full font-mono text-[9px] font-bold border ${proj.priority === 'Critical' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                                                proj.priority === 'High' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                                    'bg-slate-900 text-slate-400 border-slate-800'
                                            }`}>
                                            {proj.priority}
                                        </span>
                                    </td>
                                    <td className="p-4 font-mono text-slate-400">
                                        {proj.deadline ? new Date(proj.deadline).toLocaleDateString() : 'N/A'}
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2.5 py-0.5 rounded-full font-mono text-[9px] font-bold border ${proj.status === 'Assigned' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                                proj.status === 'In Progress' ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' :
                                                    proj.status === 'Analyzed' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                                                        'bg-slate-900 text-slate-400 border-slate-800'
                                            }`}>
                                            {proj.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2 font-mono">
                                            <button
                                                onClick={() => onViewProjectDetails(proj.id)}
                                                className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 rounded-xl text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                                                title="View Details"
                                            >
                                                <Eye className="w-3.5 h-3.5" /> Specs
                                            </button>

                                            <button
                                                onClick={() => onNavigateToRecommendations(proj.id)}
                                                className="px-2.5 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-xl text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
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
                        <Briefcase className="w-10 h-10 text-slate-600 mx-auto" />
                        <h3 className="text-sm font-semibold text-slate-300">No project records found</h3>
                        <p className="text-xs text-slate-400">Try adjusting your filters or upload a new requirement document.</p>
                    </div>
                )}
            </div>

            {/* Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="w-full max-w-lg bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-6">
                        <div className="flex items-center justify-between border-b border-slate-850 pb-4">
                            <h3 className="text-base font-bold text-white flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-indigo-400" />
                                Add New Client Project
                            </h3>
                            <button
                                onClick={() => setIsAddModalOpen(false)}
                                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateProject} className="space-y-4 text-xs font-mono">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-400 font-medium mb-1.5">Project Title</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Next.js SaaS Portal"
                                        value={formData.project_name}
                                        onChange={(e) => setFormData({ ...formData, project_name: e.target.value })}
                                        className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
                                    />
                                </div>

                                <div>
                                    <label className="block text-slate-400 font-medium mb-1.5">Client Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Apex Corp"
                                        value={formData.client_name}
                                        onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                                        className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-400 font-medium mb-1.5">Priority</label>
                                    <select
                                        value={formData.priority}
                                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                        className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500/50"
                                    >
                                        <option value="Critical">Critical</option>
                                        <option value="High">High</option>
                                        <option value="Normal">Normal</option>
                                        <option value="Low">Low</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-slate-400 font-medium mb-1.5">Target Deadline</label>
                                    <input
                                        type="date"
                                        required
                                        value={formData.deadline}
                                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                                        className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500/50 font-mono"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-slate-400 font-medium mb-1.5">Project Scope / Requirements</label>
                                <textarea
                                    rows="4"
                                    required
                                    placeholder="Describe technical requirements, core features, and expected framework deliverables..."
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 resize-none font-sans"
                                />
                            </div>

                            <div className="pt-4 border-t border-slate-850 flex justify-end gap-3 font-mono">
                                <button
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white rounded-xl transition-colors cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl transition-colors cursor-pointer shadow-lg shadow-emerald-500/10"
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
