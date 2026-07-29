import React, { useState } from 'react';
import {
    Award,
    Search,
    Plus,
    Edit3,
    Trash2,
    X,
    Tag,
    Users
} from 'lucide-react';

export default function SkillsList({ skills, employees, onAddSkill, onEditSkill, onDeleteSkill }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSkill, setEditingSkill] = useState(null);
    const [formData, setFormData] = useState({ name: '', category: 'Programming Languages', description: '' });

    const categories = [
        'All',
        'Programming Languages',
        'Frontend',
        'Backend',
        'Databases',
        'Cloud/DevOps',
        'Other'
    ];

    const getSpecialistCount = (skillName) => {
        if (!employees) return 0;
        return employees.filter(e =>
            e.skills.some(s => s.name.toLowerCase() === skillName.toLowerCase())
        ).length;
    };

    const filteredSkills = skills.filter(skill => {
        const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
        const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            skill.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleOpenAddModal = () => {
        setEditingSkill(null);
        setFormData({ name: '', category: 'Programming Languages', description: '' });
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (skill) => {
        setEditingSkill(skill);
        setFormData({ name: skill.name, category: skill.category, description: skill.description });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim()) return;

        if (editingSkill) {
            onEditSkill({
                ...editingSkill,
                name: formData.name,
                category: formData.category,
                description: formData.description
            });
        } else {
            onAddSkill({
                id: Date.now(),
                name: formData.name,
                category: formData.category,
                description: formData.description
            });
        }

        setIsModalOpen(false);
    };

    return (
        <div className="p-6 space-y-6 bg-slate-900 min-h-screen text-slate-100">
            {/* Top Banner & Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
                        Skills & Technical Competencies
                    </h2>
                    <p className="text-xs text-slate-400 font-mono">
                        Catalog of organization capabilities and specialist mappings
                    </p>
                </div>

                <button
                    onClick={handleOpenAddModal}
                    className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl text-xs tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 cursor-pointer font-mono"
                >
                    <Plus className="w-4 h-4" /> Add Technical Skill
                </button>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-slate-950/80 p-4 border border-slate-850 rounded-2xl shadow-xl">
                {/* Category Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-thin">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all whitespace-nowrap cursor-pointer ${selectedCategory === cat
                                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold shadow-sm'
                                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-850'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Search Input */}
                <div className="relative min-w-[240px]">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search skill or description..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 font-mono"
                    />
                </div>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSkills.map((skill) => {
                    const specialistCount = getSpecialistCount(skill.name);
                    return (
                        <div
                            key={skill.id}
                            className="p-5 bg-slate-950/80 border border-slate-850 hover:border-indigo-500/30 rounded-2xl flex flex-col justify-between gap-4 shadow-xl transition-all group"
                        >
                            <div>
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                                            <Tag className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                                                {skill.name}
                                            </h3>
                                            <span className="text-[10px] text-indigo-400 font-mono uppercase tracking-wider block font-semibold">
                                                {skill.category}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => handleOpenEditModal(skill)}
                                            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                                            title="Edit Skill"
                                        >
                                            <Edit3 className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                            onClick={() => onDeleteSkill(skill.id)}
                                            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                                            title="Delete Skill"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>

                                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                                    {skill.description}
                                </p>
                            </div>

                            <div className="pt-3 border-t border-slate-850 flex items-center justify-between text-[11px] font-mono">
                                <span className="text-slate-400 flex items-center gap-1.5">
                                    <Users className="w-3.5 h-3.5 text-slate-400" /> Specialist Coverage:
                                </span>
                                <span className={`px-2.5 py-0.5 rounded-full font-bold ${specialistCount > 0
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                    }`}>
                                    {specialistCount} Staff
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredSkills.length === 0 && (
                <div className="p-12 text-center bg-slate-950/80 border border-slate-850 rounded-2xl space-y-3 shadow-xl">
                    <Award className="w-10 h-10 text-slate-600 mx-auto" />
                    <h3 className="text-sm font-semibold text-slate-300">No skills found</h3>
                    <p className="text-xs text-slate-400 font-mono">Try adjusting your filter or search query.</p>
                </div>
            )}

            {/* Add / Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-6">
                        <div className="flex items-center justify-between border-b border-slate-850 pb-4">
                            <h3 className="text-base font-bold text-white flex items-center gap-2">
                                <Award className="w-5 h-5 text-indigo-400" />
                                {editingSkill ? 'Edit Skill Record' : 'Add Technical Skill'}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                            <div>
                                <label className="block text-slate-400 font-mono mb-1.5">Skill Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. GraphQL, Vue.js, PyTorch"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 font-mono"
                                />
                            </div>

                            <div>
                                <label className="block text-slate-400 font-mono mb-1.5">Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500/50 font-mono"
                                >
                                    {categories.filter(c => c !== 'All').map((cat) => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-slate-400 font-mono mb-1.5">Description</label>
                                <textarea
                                    rows="3"
                                    placeholder="Brief description of technology capability..."
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 resize-none font-sans"
                                />
                            </div>

                            <div className="pt-4 border-t border-slate-850 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white rounded-xl transition-colors cursor-pointer font-mono"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl transition-colors cursor-pointer shadow-lg shadow-emerald-500/10 font-mono"
                                >
                                    {editingSkill ? 'Save Changes' : 'Create Skill'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
