import React, { useState, useEffect } from 'react';
import { Save, Plus, Trash2, ArrowLeft, Cpu } from 'lucide-react';
import { mockSkills } from '../data/mockData';

export default function AddEditEmployee({ employee, onSave, onCancel }) {
    const isEdit = !!employee;

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [designation, setDesignation] = useState('');
    const [department, setDepartment] = useState('Web Development');
    const [experience, setExperience] = useState('');
    const [availability, setAvailability] = useState('Available');
    const [profileSummary, setProfileSummary] = useState('');
    const [errors, setErrors] = useState({});

    const [skills, setSkills] = useState([]);

    const [selectedSkillId, setSelectedSkillId] = useState('');
    const [customSkillName, setCustomSkillName] = useState('');
    const [tempProficiency, setTempProficiency] = useState('Intermediate');
    const [tempYrsExp, setTempYrsExp] = useState(1);

    useEffect(() => {
        if (employee) {
            setName(employee.name);
            setEmail(employee.email);
            setPhone(employee.phone || '');
            setDesignation(employee.designation);
            setDepartment(employee.department);
            setExperience(employee.experience.replace(' Years', ''));
            setAvailability(employee.availability);
            setProfileSummary(employee.profile_summary || '');
            setSkills(employee.skills || []);
        } else {
            setName('');
            setEmail('');
            setPhone('');
            setDesignation('');
            setDepartment('Web Development');
            setExperience('');
            setAvailability('Available');
            setProfileSummary('');
            setSkills([]);
        }
    }, [employee]);

    const availableInventorySkills = mockSkills.filter(
        (invSkill) => !skills.some((s) => s.skill_id === invSkill.id)
    );

    const handleAddSkill = () => {
        let skillObj = null;

        if (selectedSkillId) {
            const match = mockSkills.find((s) => s.id === parseInt(selectedSkillId));
            if (match) {
                skillObj = { skill_id: match.id, name: match.name };
            }
        } else if (customSkillName.trim()) {
            const customId = Date.now();
            skillObj = { skill_id: customId, name: customSkillName.trim() };
        }

        if (skillObj) {
            const newEntry = {
                ...skillObj,
                proficiency_level: tempProficiency,
                years_of_experience: parseInt(tempYrsExp) || 1,
            };

            setSkills([...skills, newEntry]);
            setSelectedSkillId('');
            setCustomSkillName('');
            setTempYrsExp(1);
        }
    };

    const handleRemoveSkill = (skillId) => {
        setSkills(skills.filter((s) => s.skill_id !== skillId));
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const validationErrors = {};

        if (!name.trim()) validationErrors.name = 'Full Name is required.';
        if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) validationErrors.email = 'Valid email is required.';
        if (!designation.trim()) validationErrors.designation = 'Designation is required.';
        if (!experience || isNaN(experience) || parseInt(experience) < 0) {
            validationErrors.experience = 'Valid experience years are required.';
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const finalData = {
            id: isEdit ? employee.id : Date.now(),
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim() ? phone.trim() : null,
            designation: designation.trim(),
            department,
            experience: `${experience} Years`,
            availability,
            status: 'Active',
            profile_summary: profileSummary.trim(),
            skills: skills,
        };

        onSave(finalData);
    };

    const departmentsList = [
        'Web Development',
        'AI & Data Science',
        'UI/UX Design',
        'DevOps & Support',
        'Project Management',
    ];

    return (
        <div className="p-6 space-y-6 bg-slate-50 min-h-screen text-slate-900 font-mono animate-fade-slide">
            {/* Header */}
            <div className="flex items-center justify-between">
                <button
                    onClick={onCancel}
                    className="flex items-center gap-2 text-xs text-slate-550 hover:text-slate-900 transition-colors font-mono cursor-pointer"
                >
                    <ArrowLeft className="w-4 h-4" /> Cancel & Return
                </button>
                <h3 className="text-xs uppercase font-mono tracking-widest text-slate-500 font-bold">
                    System Registry Module
                </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                <form
                    onSubmit={handleFormSubmit}
                    className="lg:col-span-2 p-6 bg-white border border-slate-200/80 rounded-2xl space-y-4 shadow-sm"
                >
                    <h2 className="text-base font-bold text-slate-900 border-b border-slate-150 pb-3 flex items-center gap-2 font-sans">
                        <Cpu className="w-5 h-5 text-indigo-650" />
                        {isEdit ? 'Update Developer Registry' : 'Register New Specialist'}
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5 font-mono">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Mariam Fatima"
                                className={`w-full bg-slate-50 border ${errors.name ? 'border-rose-500' : 'border-slate-200'
                                    } rounded-xl px-3.5 py-2.5 text-xs text-slate-905 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 focus:bg-white transition-all`}
                            />
                            {errors.name && <p className="text-[10px] text-rose-600 mt-1 font-mono">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5 font-mono">
                                Designation *
                            </label>
                            <input
                                type="text"
                                value={designation}
                                onChange={(e) => setDesignation(e.target.value)}
                                placeholder="e.g. AI Solutions Engineer"
                                className={`w-full bg-slate-50 border ${errors.designation ? 'border-rose-500' : 'border-slate-200'
                                    } rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 focus:bg-white transition-all font-mono`}
                            />
                            {errors.designation && <p className="text-[10px] text-rose-600 mt-1 font-mono">{errors.designation}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5 font-mono">
                                Official Email *
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="e.g. mariam.f@company.com"
                                className={`w-full bg-slate-50 border ${errors.email ? 'border-rose-500' : 'border-slate-200'
                                    } rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 focus:bg-white transition-all font-mono`}
                            />
                            {errors.email && <p className="text-[10px] text-rose-600 mt-1 font-mono">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5 font-mono">
                                Phone Number (Optional)
                            </label>
                            <input
                                type="text"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="e.g. +92 300 1234567"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 focus:bg-white transition-all font-mono"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-1">
                            <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5 font-mono">
                                Department
                            </label>
                            <select
                                value={department}
                                onChange={(e) => setDepartment(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-indigo-500/50 focus:bg-white font-mono cursor-pointer"
                            >
                                {departmentsList.map((dept, i) => (
                                    <option key={i} value={dept}>{dept}</option>
                                ))}
                            </select>
                        </div>

                        <div className="col-span-1">
                            <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5 font-mono">
                                Exp (Yrs) *
                            </label>
                            <input
                                type="number"
                                min="0"
                                value={experience}
                                onChange={(e) => setExperience(e.target.value)}
                                placeholder="e.g. 5"
                                className={`w-full bg-slate-50 border ${errors.experience ? 'border-rose-500' : 'border-slate-200'
                                    } rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500/50 focus:bg-white transition-all font-mono`}
                            />
                            {errors.experience && <p className="text-[10px] text-rose-600 mt-1 font-mono">{errors.experience}</p>}
                        </div>

                        <div className="col-span-1">
                            <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5 font-mono">
                                Availability
                            </label>
                            <select
                                value={availability}
                                onChange={(e) => setAvailability(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-indigo-500/50 focus:bg-white font-mono cursor-pointer"
                            >
                                <option value="Available">Available</option>
                                <option value="Busy">Busy</option>
                                <option value="On Leave">On Leave</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5 font-mono">
                            Professional Biography
                        </label>
                        <textarea
                            rows="4"
                            value={profileSummary}
                            onChange={(e) => setProfileSummary(e.target.value)}
                            placeholder="Provide a summary representing developers technical achievements..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 focus:bg-white transition-all leading-relaxed"
                        ></textarea>
                    </div>

                    <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-4 py-2 border border-slate-200 hover:border-slate-350 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-705 transition-all cursor-pointer font-mono"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-md font-mono"
                        >
                            <Save className="w-4 h-4" /> Save Specialist Profile
                        </button>
                    </div>
                </form>

                <div className="lg:col-span-1 p-6 bg-white border border-slate-200/80 rounded-2xl space-y-4 shadow-sm">
                    <div>
                        <h2 className="text-base font-bold text-slate-900 border-b border-slate-150 pb-3 font-sans">
                            Technology Mapping
                        </h2>
                        <p className="text-[10px] text-slate-500 mt-1 font-mono">
                            Apply technical expertise tags to this developer profile
                        </p>
                    </div>

                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                        <h3 className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">
                            Apply Expertise Tag
                        </h3>

                        <div>
                            <label className="block text-[9px] uppercase tracking-wider text-slate-500 mb-1 font-mono">
                                Resource Inventory Tech
                            </label>
                            <select
                                value={selectedSkillId}
                                onChange={(e) => {
                                    setSelectedSkillId(e.target.value);
                                    if (e.target.value) setCustomSkillName('');
                                }}
                                className="w-full bg-white border border-slate-200 text-xs text-slate-700 rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500/50 font-mono cursor-pointer"
                            >
                                <option value="">-- Select from Catalog --</option>
                                {availableInventorySkills.map((sk) => (
                                    <option key={sk.id} value={sk.id}>{sk.name} ({sk.category})</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <span className="text-[9px] font-mono text-slate-400 block text-center py-1">-- OR CUSTOM TYPED TECH --</span>
                            <input
                                type="text"
                                value={customSkillName}
                                onChange={(e) => {
                                    setCustomSkillName(e.target.value);
                                    if (e.target.value) setSelectedSkillId('');
                                }}
                                placeholder="e.g. Go Programming Language"
                                className="w-full bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500/50 font-mono"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                            <div>
                                <label className="block text-[9px] text-slate-550 mb-1 uppercase">Level</label>
                                <select
                                    value={tempProficiency}
                                    onChange={(e) => setTempProficiency(e.target.value)}
                                    className="w-full bg-white border border-slate-200 text-slate-700 rounded-lg px-2 py-1.5 cursor-pointer"
                                >
                                    <option value="Beginner">Beginner</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Advanced">Advanced</option>
                                    <option value="Expert">Expert</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[9px] text-slate-550 mb-1 uppercase">Yrs Experience</label>
                                <input
                                    type="number"
                                    min="1"
                                    max="40"
                                    value={tempYrsExp}
                                    onChange={(e) => setTempYrsExp(e.target.value)}
                                    className="w-full bg-white border border-slate-200 text-slate-700 rounded-lg px-2 py-1.5 font-mono"
                                />
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleAddSkill}
                            disabled={!selectedSkillId && !customSkillName.trim()}
                            className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 disabled:opacity-40 text-indigo-650 border border-indigo-200 rounded-xl text-[10px] font-bold uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer font-mono"
                        >
                            <Plus className="w-3.5 h-3.5" /> Bind Capability Tag
                        </button>
                    </div>

                    <div className="space-y-2 border-t border-slate-150 pt-3.5">
                        <h3 className="text-[10px] uppercase font-mono tracking-widest text-slate-500">
                            Active Capability Mappings ({skills.length})
                        </h3>

                        <div className="space-y-2 max-h-56 overflow-y-auto">
                            {skills.map((s, i) => (
                                <div
                                    key={i}
                                    className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs"
                                >
                                    <div>
                                        <span className="font-bold text-slate-800 block">{s.name}</span>
                                        <span className="text-[9px] text-slate-500 font-mono">
                                            {s.proficiency_level} • {s.years_of_experience} yrs exp
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveSkill(s.skill_id)}
                                        className="p-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-all border border-transparent cursor-pointer"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            ))}

                            {skills.length === 0 && (
                                <p className="text-[10px] text-slate-400 italic text-center py-4 font-mono">
                                    No technology tags bound yet.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
