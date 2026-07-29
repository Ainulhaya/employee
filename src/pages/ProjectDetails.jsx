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
            <div className="p-6 text-center text-slate-500 space-y-4 font-mono">
                <p>Project record not found.</p>
                <button onClick={onBack} className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs cursor-pointer">
                    Back to Projects
                </button>
            </div>
        );
    }

    const aiAnalysis = mockAIAnalyses[project.id];
    const reqs = aiAnalysis?.structured_requirements;

    return (
        <div className="p-6 space-y-6 max-w-6xl mx-auto bg-slate-50 min-h-screen text-slate-900 font-mono animate-fade-slide">
            {/* Top Bar */}
            <div className="flex items-center justify-between">
                <button
                    onClick={onBack}
                    className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-650 hover:text-slate-900 border border-slate-200 rounded-xl text-xs font-mono flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Backlog
                </button>

                <button
                    onClick={() => onNavigateToRecommendations(project.id)}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-955 font-bold rounded-xl text-xs tracking-wider transition-all flex items-center gap-2 shadow-md cursor-pointer font-mono"
                >
                    <Brain className="w-4 h-4" /> Run AI Skill Match Engine
                </button>
            </div>

            {/* Main Card */}
            <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-slate-100 pb-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3 flex-wrap">
                            <span className="font-mono text-xs text-slate-500 font-bold">#P-{project.id}</span>
                            <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold border ${project.priority === 'Critical' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                                project.priority === 'High' ? 'bg-amber-50 text-amber-605 border-amber-100' :
                                    'bg-slate-50 text-slate-600 border-slate-200'
                                }`}>
                                {project.priority} Priority
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold border ${project.status === 'Assigned' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                project.status === 'In Progress' ? 'bg-sky-50 text-sky-600 border-sky-100' :
                                    'bg-slate-50 text-slate-600 border-slate-200'
                                }`}>
                                {project.status}
                            </span>
                        </div>

                        <h1 className="text-2xl font-bold text-slate-900 font-sans">{project.project_name}</h1>
                        <p className="text-xs text-indigo-650 font-mono font-bold">Client: {project.client_name}</p>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 font-mono text-xs text-slate-500">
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
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">Scope & Overview</h3>
                    <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 border border-slate-200 rounded-xl font-sans">
                        {project.description}
                    </p>
                </div>

                {/* Allocation Card */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-slate-400" />
                        <div>
                            <h4 className="text-xs font-semibold text-slate-900">Assigned Specialist</h4>
                            <p className="text-[11px] text-slate-500 font-mono">
                                {project.assigned_to ? project.assigned_to : 'No developer allocated yet'}
                            </p>
                        </div>
                    </div>

                    {project.assigned_to ? (
                        <span className="px-3 py-1 bg-emerald-55/15 text-emerald-600 border border-emerald-100 rounded-full text-xs font-mono font-bold flex items-center gap-1.5">
                            <CheckCircle className="w-4 h-4 text-emerald-600" /> Active Contract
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
                <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                        <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 shadow-inner">
                            <Brain className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-slate-900 font-sans">AI Extracted Skill Requirements</h3>
                            <p className="text-xs text-slate-550 font-mono">Automated LLM requirement extraction output</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                            <span className="text-slate-500 text-[10px] uppercase font-bold flex items-center gap-2">
                                <Code className="w-4 h-4 text-emerald-500" /> Languages & Frameworks
                            </span>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {[...(reqs.programmingLanguages || []), ...(reqs.frameworks || [])].map((item, idx) => (
                                    <span key={idx} className="px-2.5 py-1 bg-white border border-slate-200 text-emerald-600 shadow-sm rounded-lg font-bold">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                            <span className="text-slate-500 text-[10px] uppercase font-bold flex items-center gap-2">
                                <Database className="w-4 h-4 text-sky-500" /> Databases & DevOps
                            </span>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {[...(reqs.databases || []), ...(reqs.tools || [])].map((item, idx) => (
                                    <span key={idx} className="px-2.5 py-1 bg-white border border-slate-200 text-sky-600 shadow-sm rounded-lg font-bold">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 font-mono text-xs">
                        <span className="text-slate-500 text-[10px] uppercase font-bold block">Raw Structured JSON Output</span>
                        <pre className="p-3 bg-white border border-slate-200 text-indigo-650 rounded-xl text-[11px] overflow-x-auto shadow-inner">
                            {JSON.stringify(aiAnalysis.structured_requirements, null, 2)}
                        </pre>
                    </div>
                </div>
            ) : (
                <div className="p-6 bg-white border border-slate-200 rounded-2xl text-center space-y-3 shadow-sm font-mono">
                    <Brain className="w-8 h-8 text-slate-400 mx-auto" />
                    <h4 className="text-sm font-semibold text-slate-805">No AI Analysis Run Yet</h4>
                    <p className="text-xs text-slate-500">Run the AI requirement parser or upload a document to generate structured specs.</p>
                </div>
            )}
        </div>
    );
}
