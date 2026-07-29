import React from 'react';
import {
    ArrowLeft,
    Calendar,
    User,
    Brain,
    Code,
    Database,
    CheckCircle,
    FileText
} from 'lucide-react';
import { mockAIAnalyses } from '../data/mockData';

export default function ProjectDetails({ project, onBack, onNavigateToRecommendations }) {
    if (!project) {
        return (
            <div className="p-6 text-center text-slate-400 space-y-4">
                <p>Project record not found.</p>
                <button onClick={onBack} className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs">
                    Back to Projects
                </button>
            </div>
        );
    }

    const aiAnalysis = mockAIAnalyses[project.id];
    const reqs = aiAnalysis?.structured_requirements;

    return (
        <div className="p-6 space-y-6 max-w-6xl mx-auto bg-slate-900 min-h-screen text-slate-100">
            {/* Top Bar */}
            <div className="flex items-center justify-between">
                <button
                    onClick={onBack}
                    className="px-4 py-2 bg-slate-950 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-850 rounded-xl text-xs font-mono flex items-center gap-2 transition-colors cursor-pointer"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Backlog
                </button>

                <button
                    onClick={() => onNavigateToRecommendations(project.id)}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl text-xs tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/10 cursor-pointer font-mono"
                >
                    <Brain className="w-4 h-4" /> Run AI Skill Match Engine
                </button>
            </div>

            {/* Main Card */}
            <div className="p-6 bg-slate-950/80 border border-slate-850 rounded-2xl shadow-xl space-y-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-slate-850 pb-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3 flex-wrap">
                            <span className="font-mono text-xs text-slate-400 font-bold">#P-{project.id}</span>
                            <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold border ${project.priority === 'Critical' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                                    project.priority === 'High' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                        'bg-slate-900 text-slate-400 border-slate-800'
                                }`}>
                                {project.priority} Priority
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold border ${project.status === 'Assigned' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                    project.status === 'In Progress' ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' :
                                        'bg-slate-900 text-slate-400 border-slate-800'
                                }`}>
                                {project.status}
                            </span>
                        </div>

                        <h1 className="text-2xl font-bold text-white">{project.project_name}</h1>
                        <p className="text-xs text-indigo-300 font-mono font-medium">Client: {project.client_name}</p>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 font-mono text-xs text-slate-400">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-slate-400" />
                            <span>Deadline: {project.deadline ? new Date(project.deadline).toLocaleDateString() : 'N/A'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-slate-400" />
                            <span>Input Format: {project.source_type}</span>
                        </div>
                    </div>
                </div>

                {/* Scope */}
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-2">Scope & Overview</h3>
                    <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/60 p-4 border border-slate-850 rounded-xl">
                        {project.description}
                    </p>
                </div>

                {/* Allocation Card */}
                <div className="p-4 bg-slate-900/60 border border-slate-850 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-slate-400" />
                        <div>
                            <h4 className="text-xs font-semibold text-white">Assigned Specialist</h4>
                            <p className="text-[11px] text-slate-400 font-mono">
                                {project.assigned_to ? project.assigned_to : 'No developer allocated yet'}
                            </p>
                        </div>
                    </div>

                    {project.assigned_to ? (
                        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-mono font-bold flex items-center gap-1.5">
                            <CheckCircle className="w-4 h-4 text-emerald-400" /> Active Contract
                        </span>
                    ) : (
                        <button
                            onClick={() => onNavigateToRecommendations(project.id)}
                            className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl text-xs font-mono transition-colors cursor-pointer"
                        >
                            Match Candidate
                        </button>
                    )}
                </div>
            </div>

            {/* AI Requirements */}
            {reqs ? (
                <div className="p-6 bg-slate-950/80 border border-slate-850 rounded-2xl shadow-xl space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-850 pb-4">
                        <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                            <Brain className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-white">AI Extracted Skill Requirements</h3>
                            <p className="text-xs text-slate-400 font-mono">Automated LLM requirement extraction output</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                        <div className="p-4 bg-slate-900/60 border border-slate-850 rounded-xl space-y-2">
                            <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-2">
                                <Code className="w-4 h-4 text-emerald-400" /> Languages & Frameworks
                            </span>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {[...(reqs.programmingLanguages || []), ...(reqs.frameworks || [])].map((item, idx) => (
                                    <span key={idx} className="px-2.5 py-1 bg-slate-950 border border-slate-800 text-emerald-400 rounded-lg">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 bg-slate-900/60 border border-slate-850 rounded-xl space-y-2">
                            <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-2">
                                <Database className="w-4 h-4 text-sky-400" /> Databases & DevOps
                            </span>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {[...(reqs.databases || []), ...(reqs.tools || [])].map((item, idx) => (
                                    <span key={idx} className="px-2.5 py-1 bg-slate-950 border border-slate-800 text-sky-400 rounded-lg">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-slate-900/60 border border-slate-850 rounded-xl space-y-2 font-mono text-xs">
                        <span className="text-slate-400 text-[10px] uppercase font-bold block">Raw Structured JSON Output</span>
                        <pre className="p-3 bg-slate-950 border border-slate-850 text-indigo-300 rounded-xl text-[11px] overflow-x-auto">
                            {JSON.stringify(aiAnalysis.structured_requirements, null, 2)}
                        </pre>
                    </div>
                </div>
            ) : (
                <div className="p-6 bg-slate-950/80 border border-slate-850 rounded-2xl text-center space-y-3 shadow-xl">
                    <Brain className="w-8 h-8 text-slate-600 mx-auto" />
                    <h4 className="text-sm font-semibold text-slate-300">No AI Analysis Run Yet</h4>
                    <p className="text-xs text-slate-400 font-mono">Run the AI requirement parser or upload a document to generate structured specs.</p>
                </div>
            )}
        </div>
    );
}
