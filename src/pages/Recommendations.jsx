import React, { useState, useEffect } from 'react';
import {
    Brain,
    Settings,
    Award,
    Sliders,
    ChevronDown,
    UserCheck
} from 'lucide-react';
import { mockAIAnalyses } from '../data/mockData';

export default function Recommendations({
    projects,
    employees,
    onAssignResource,
    onViewEmployeeProfile
}) {
    const [selectedProjId, setSelectedProjId] = useState('');

    const [skillsWeight, setSkillsWeight] = useState(50);
    const [expWeight, setExpWeight] = useState(20);
    const [relevanceWeight, setRelevanceWeight] = useState(15);
    const [workloadWeight, setWorkloadWeight] = useState(10);
    const [expertiseWeight, setExpertiseWeight] = useState(5);

    useEffect(() => {
        const list = projects.filter(p => p.status === 'Analyzed' || p.status === 'Received');
        if (list.length > 0) {
            setSelectedProjId(list[0].id.toString());
        } else if (projects.length > 0) {
            setSelectedProjId(projects[0].id.toString());
        }
    }, [projects]);

    const activeProject = projects.find(p => p.id === parseInt(selectedProjId));
    const activeAnalysis = mockAIAnalyses[selectedProjId];

    const calculateCompatibilityRankings = () => {
        if (!activeProject || !activeAnalysis) return [];

        const reqs = activeAnalysis.structured_requirements;
        const requiredSkillsList = [
            ...(reqs.programmingLanguages || []),
            ...(reqs.frameworks || []),
            ...(reqs.databases || []),
            ...(reqs.tools || [])
        ].map(s => s.toLowerCase());

        const resultList = employees.map(emp => {
            const empSkillsLower = emp.skills.map(s => s.name.toLowerCase());
            const matchedSkills = emp.skills.filter(s => requiredSkillsList.includes(s.name.toLowerCase())).map(s => s.name);

            const missingSkills = reqs.frameworks.filter(s => !empSkillsLower.includes(s.toLowerCase()));

            let skillsScoreVal = 0;
            if (requiredSkillsList.length > 0) {
                skillsScoreVal = Math.round((matchedSkills.length / requiredSkillsList.length) * 100);
            } else {
                skillsScoreVal = 100;
            }

            const empExpYrs = parseInt(emp.experience) || 0;
            let expScoreVal = Math.min(Math.round((empExpYrs / 4) * 100), 100);

            let relevanceScoreVal = 40;
            const des = emp.designation.toLowerCase();
            const projType = activeAnalysis.project_type.toLowerCase();
            if (des.includes('ai') && projType.includes('ai')) relevanceScoreVal = 100;
            else if (des.includes('frontend') && projType.includes('frontend')) relevanceScoreVal = 100;
            else if (des.includes('backend') && projType.includes('backend')) relevanceScoreVal = 100;
            else if (des.includes('developer') && projType.includes('web')) relevanceScoreVal = 85;

            let workloadScoreVal = 0;
            if (emp.availability === 'Available') workloadScoreVal = 100;
            else if (emp.availability === 'Busy') workloadScoreVal = 25;
            else if (emp.availability === 'On Leave') workloadScoreVal = 0;

            let expCategoryScoreVal = 50;
            if (emp.skills.some(s => s.proficiency_level === 'Expert')) expCategoryScoreVal = 100;
            else if (emp.skills.some(s => s.proficiency_level === 'Advanced')) expCategoryScoreVal = 80;

            const totalWeights = skillsWeight + expWeight + relevanceWeight + workloadWeight + expertiseWeight;
            const multiplier = totalWeights > 0 ? (100 / totalWeights) : 1;

            const finalCompatibility = Math.round(
                (
                    (skillsScoreVal * (skillsWeight / 100)) +
                    (expScoreVal * (expWeight / 100)) +
                    (relevanceScoreVal * (relevanceWeight / 100)) +
                    (workloadScoreVal * (workloadWeight / 100)) +
                    (expCategoryScoreVal * (expertiseWeight / 100))
                ) * multiplier
            );

            let rationale = '';
            if (finalCompatibility >= 75) {
                rationale = `${emp.name} is an exceptional fit since they match key skills (${matchedSkills.slice(0, 2).join(', ')}) with ${emp.experience} experience.`;
            } else if (finalCompatibility >= 50) {
                rationale = `${emp.name} is a moderate match, but lacks proficiency in some required skills.`;
            } else {
                rationale = `Low compatibility due to availability limits or missing skillset requirements.`;
            }

            return {
                id: emp.id,
                name: emp.name,
                designation: emp.designation,
                totalScore: Math.min(finalCompatibility, 100),
                breakdown: {
                    skills: skillsScoreVal,
                    exp: expScoreVal,
                    relevance: relevanceScoreVal,
                    workload: workloadScoreVal,
                    expertise: expCategoryScoreVal
                },
                matched: matchedSkills,
                missing: missingSkills,
                reason: rationale
            };
        });

        return resultList.sort((a, b) => b.totalScore - a.totalScore);
    };

    const rankedScores = calculateCompatibilityRankings();

    const handleAssignResourceClick = (empId, empName) => {
        if (!activeProject) return;
        onAssignResource(activeProject.id, empId, empName);
    };

    return (
        <div className="p-6 space-y-6 bg-slate-900 min-h-screen text-slate-100">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400 flex items-center gap-2">
                    <Brain className="w-6 h-6 text-indigo-400" /> AI Recommendation Engine
                </h2>
                <p className="text-xs text-slate-400 font-mono">Weighted capability allocation algorithms & prompt analysis</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                {/* Left Side */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Project selector */}
                    <div className="p-5 bg-slate-950/80 border border-slate-850 rounded-2xl flex flex-col gap-3 shadow-xl">
                        <label className="block text-[11px] font-bold font-mono text-slate-400 uppercase tracking-wider">
                            1. Choose Targeting Project
                        </label>
                        <div className="relative">
                            <select
                                value={selectedProjId}
                                onChange={(e) => setSelectedProjId(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500/50 appearance-none font-semibold font-mono cursor-pointer"
                            >
                                {projects.map((p) => (
                                    <option key={p.id} value={p.id}>
                                        {p.project_name} ({p.status})
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-3 pointer-events-none" />
                        </div>

                        {activeProject && (
                            <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-xl mt-1 relative font-mono">
                                <span className="text-[9px] text-slate-400 uppercase block mb-1">Status Badge:</span>
                                <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${activeProject.status === 'Assigned'
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                    : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                    }`}>
                                    {activeProject.status}
                                </span>

                                {activeProject.assigned_to && (
                                    <p className="text-[11px] text-slate-400 mt-2 font-mono">
                                        Assigned: <strong className="text-white">{activeProject.assigned_to}</strong>
                                    </p>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Spec tags */}
                    {activeAnalysis && (
                        <div className="p-5 bg-slate-950/80 border border-slate-850 rounded-2xl space-y-3.5 shadow-xl">
                            <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 border-b border-slate-850 pb-2 flex items-center gap-1.5">
                                <Award className="w-4 h-4 text-indigo-400" /> Extracted Spec Tags
                            </h3>

                            <div className="space-y-3">
                                <p className="text-xs text-slate-300 leading-normal bg-slate-900/60 p-3 rounded-xl border border-slate-850 font-sans">
                                    {activeAnalysis.summary}
                                </p>

                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    {activeAnalysis.structured_requirements.frameworks.map((fw, idx) => (
                                        <span key={idx} className="text-[10px] bg-sky-500/10 text-sky-400 border border-sky-500/20 py-0.5 px-2 rounded-lg font-mono font-semibold">{fw}</span>
                                    ))}
                                    {activeAnalysis.structured_requirements.programmingLanguages.map((pl, idx) => (
                                        <span key={idx} className="text-[10px] bg-slate-900 border border-slate-800 text-slate-300 py-0.5 px-2 rounded-lg font-mono">{pl}</span>
                                    ))}
                                    {activeAnalysis.structured_requirements.databases.map((db, idx) => (
                                        <span key={idx} className="text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 py-0.5 px-2 rounded-lg font-mono">{db}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Sliders */}
                    <div className="p-5 bg-slate-950/80 border border-slate-850 rounded-2xl space-y-4 shadow-xl font-mono">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-850 pb-2.5 flex items-center gap-1.5">
                            <Settings className="w-4 h-4 text-indigo-400" /> Adjust Scoring Parameters
                        </h3>

                        <div className="space-y-4">
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                    <span className="text-slate-300 font-bold">Skills Match</span>
                                    <span className="text-indigo-400">{skillsWeight}%</span>
                                </div>
                                <input
                                    type="range" min="0" max="100"
                                    value={skillsWeight}
                                    onChange={(e) => setSkillsWeight(parseInt(e.target.value))}
                                    className="w-full accent-indigo-400 bg-slate-900 rounded-lg h-1.5 cursor-pointer"
                                />
                            </div>

                            <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                    <span className="text-slate-300 font-bold">Experience Match</span>
                                    <span className="text-indigo-400">{expWeight}%</span>
                                </div>
                                <input
                                    type="range" min="0" max="100"
                                    value={expWeight}
                                    onChange={(e) => setExpWeight(parseInt(e.target.value))}
                                    className="w-full accent-indigo-400 bg-slate-900 rounded-lg h-1.5 cursor-pointer"
                                />
                            </div>

                            <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                    <span className="text-slate-300 font-bold">Role Relevance</span>
                                    <span className="text-indigo-400">{relevanceWeight}%</span>
                                </div>
                                <input
                                    type="range" min="0" max="100"
                                    value={relevanceWeight}
                                    onChange={(e) => setRelevanceWeight(parseInt(e.target.value))}
                                    className="w-full accent-indigo-400 bg-slate-900 rounded-lg h-1.5 cursor-pointer"
                                />
                            </div>

                            <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                    <span className="text-slate-300 font-bold">Workload availability</span>
                                    <span className="text-indigo-400">{workloadWeight}%</span>
                                </div>
                                <input
                                    type="range" min="0" max="100"
                                    value={workloadWeight}
                                    onChange={(e) => setWorkloadWeight(parseInt(e.target.value))}
                                    className="w-full accent-indigo-400 bg-slate-900 rounded-lg h-1.5 cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-2xl flex items-center justify-between shadow-xl">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center gap-1.5">
                            <Sliders className="w-4 h-4 text-indigo-400" /> Matching Output Ranked Log
                        </span>
                        <span className="text-[10px] font-mono bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full text-slate-400">
                            {rankedScores.length} Profiles Graded
                        </span>
                    </div>

                    <div className="space-y-4">
                        {rankedScores.map((score, i) => {
                            const worksLimit = activeProject?.status === 'Assigned';
                            const isThisTarget = activeProject?.assigned_to === score.name;

                            return (
                                <div
                                    key={score.id}
                                    className="p-5 bg-slate-950/80 border border-slate-850 rounded-2xl flex flex-col gap-3.5 relative hover:border-indigo-500/30 transition-all shadow-xl font-sans"
                                >
                                    <div className="absolute top-5 left-5 h-7 w-7 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-mono font-bold text-xs text-white shadow-inner">
                                        #{i + 1}
                                    </div>

                                    <div className="pl-10 flex justify-between items-start flex-wrap gap-2 text-xs">
                                        <div>
                                            <h4 className="text-sm font-bold text-white flex items-center gap-2">
                                                {score.name}
                                                {isThisTarget && (
                                                    <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono font-bold">Bound</span>
                                                )}
                                            </h4>
                                            <p className="text-[11px] text-slate-400 font-mono mt-0.5">{score.designation}</p>
                                        </div>

                                        <div className="text-right font-mono">
                                            <span className="text-[10px] text-slate-400 uppercase block">Match Score</span>
                                            <span className="text-xl font-extrabold text-emerald-400">{score.totalScore}%</span>
                                        </div>
                                    </div>

                                    <div className="pl-10 grid grid-cols-4 gap-2 text-[9px] font-mono text-slate-400 border-t border-b border-slate-850 py-2">
                                        <div>
                                            <span>Skills Match:</span>
                                            <span className="text-slate-200 font-bold block">{score.breakdown.skills}%</span>
                                        </div>
                                        <div>
                                            <span>Exp Ratio:</span>
                                            <span className="text-slate-200 font-bold block">{score.breakdown.exp}%</span>
                                        </div>
                                        <div>
                                            <span>Relevance:</span>
                                            <span className="text-slate-200 font-bold block">{score.breakdown.relevance}%</span>
                                        </div>
                                        <div>
                                            <span>Availability:</span>
                                            <span className="text-slate-200 font-bold block">{score.breakdown.workload}%</span>
                                        </div>
                                    </div>

                                    <div className="pl-10 space-y-2 font-mono">
                                        {score.matched.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 items-center">
                                                <span className="text-[9px] uppercase tracking-wider text-slate-400">Matching tags:</span>
                                                {score.matched.map((m, idx) => (
                                                    <span key={idx} className="text-[9px] font-medium bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-lg">{m}</span>
                                                ))}
                                            </div>
                                        )}

                                        {score.missing.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 items-center">
                                                <span className="text-[9px] uppercase tracking-wider text-slate-400">Gaps/Deficiencies:</span>
                                                {score.missing.map((m, idx) => (
                                                    <span key={idx} className="text-[9px] bg-rose-500/10 border border-rose-500/20 text-rose-400 px-2 py-0.5 rounded-lg">{m}</span>
                                                ))}
                                            </div>
                                        )}

                                        <p className="text-[11px] text-slate-300 bg-slate-900/60 p-3 border border-slate-850 rounded-xl leading-relaxed mt-1 font-sans">
                                            <strong className="font-mono text-slate-400">Scoring Rationale:</strong> {score.reason}
                                        </p>
                                    </div>

                                    <div className="pl-10 flex justify-end items-center pt-2 font-mono">
                                        <button
                                            onClick={() => onViewEmployeeProfile(score.id)}
                                            className="px-3 py-1.5 text-xs text-slate-400 hover:text-white border border-transparent mr-2 cursor-pointer"
                                        >
                                            View CV
                                        </button>

                                        {worksLimit ? (
                                            <span className="text-[10px] text-slate-500 italic">
                                                {isThisTarget ? 'Resource assigned to project contract.' : 'Project capacity locked.'}
                                            </span>
                                        ) : (
                                            <button
                                                onClick={() => handleAssignResourceClick(score.id, score.name)}
                                                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl text-[10px] uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-500/10"
                                            >
                                                <UserCheck className="w-3.5 h-3.5" /> Allocate Consultant
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
