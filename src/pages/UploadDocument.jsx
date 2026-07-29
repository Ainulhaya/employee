import React, { useState } from 'react';
import {
    FileUp,
    FileText,
    Brain,
    CheckCircle,
    Loader2,
    ArrowRight,
    Sparkles,
    RefreshCw
} from 'lucide-react';

export default function UploadDocument({ onAddProject, onNavigateToRecommendations }) {
    const [dragActive, setDragActive] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [parsingState, setParsingState] = useState('idle'); // idle | parsing | parsed
    const [parseProgress, setParseProgress] = useState(0);

    const [extractedData, setExtractedData] = useState({
        project_name: 'AI Document Intelligence Suite',
        client_name: 'Enterprise Data Corp',
        description: 'Build an automated pipeline that ingests enterprise PDF/DOCX contracts, performs OCR text extraction, feeds structured prompt chunks to Gemini Pro model, and returns verified compliance JSON output.',
        priority: 'Critical',
        deadline: '2026-10-15',
        source_type: 'PDF Specification Document',
        structured_requirements: {
            projectType: 'Enterprise Contract Analyzer',
            complexity: 'High (Complex LLM Prompt Parsing & File I/O)',
            programmingLanguages: ['Python', 'TypeScript'],
            frameworks: ['React.js', 'Next.js', 'FastAPI'],
            databases: ['PostgreSQL', 'Redis'],
            tools: ['AI/ML Integration', 'Docker', 'OpenAI API'],
            experienceRequired: '4+ Years'
        }
    });

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
        }
    };

    const processFile = (file) => {
        setSelectedFile(file);
        setParsingState('parsing');
        setParseProgress(20);

        const interval = setInterval(() => {
            setParseProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setParsingState('parsed');
                    return 100;
                }
                return prev + 25;
            });
        }, 400);
    };

    const handleReset = () => {
        setSelectedFile(null);
        setParsingState('idle');
        setParseProgress(0);
    };

    const handleSaveToPipeline = () => {
        const newProjectId = Date.now();
        const newProject = {
            id: newProjectId,
            project_name: extractedData.project_name,
            client_name: extractedData.client_name,
            description: extractedData.description,
            source_type: extractedData.source_type,
            status: 'Analyzed',
            priority: extractedData.priority,
            deadline: extractedData.deadline,
            created_at: new Date().toISOString(),
            assigned_to: null
        };

        onAddProject(newProject);
        onNavigateToRecommendations(newProjectId);
    };

    return (
        <div className="p-6 space-y-6 max-w-5xl mx-auto bg-slate-50 min-h-screen text-slate-900 font-mono animate-fade-slide">
            {/* Header Banner */}
            <div>
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600 font-sans">
                    AI Document Requirement Parser
                </h2>
                <p className="text-xs text-slate-500 font-mono">
                    Upload client contract documents (PDF, DOCX, TXT) for instant requirement extraction
                </p>
            </div>

            {/* Main Container */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono flex items-center gap-2">
                            <FileUp className="w-4 h-4 text-indigo-650" /> Upload Document File
                        </h3>

                        {/* Dropzone Area */}
                        <div
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                            className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all flex flex-col items-center justify-center gap-3 relative overflow-hidden ${dragActive
                                ? 'border-indigo-500 bg-indigo-50/50'
                                : selectedFile
                                    ? 'border-emerald-400 bg-emerald-50/40'
                                    : 'border-slate-205 bg-slate-50 hover:border-slate-350 hover:bg-slate-100'
                                }`}
                        >
                            <input
                                type="file"
                                accept=".pdf,.docx,.doc,.txt,.json"
                                onChange={handleFileChange}
                                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                            />

                            {selectedFile ? (
                                <div className="space-y-2 z-20 font-mono">
                                    <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-2xl w-max mx-auto shadow-inner">
                                        <FileText className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-900 font-sans">{selectedFile.name}</h4>
                                        <p className="text-[11px] text-slate-500">
                                            {(selectedFile.size / 1024).toFixed(1)} KB • {selectedFile.type || 'Document'}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); handleReset(); }}
                                        className="text-[11px] text-rose-650 hover:text-rose-700 underline cursor-pointer font-bold"
                                    >
                                        Remove File
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="p-4 bg-white border border-slate-200 text-slate-500 rounded-2xl transition-colors shadow-inner">
                                        <FileUp className="w-8 h-8 text-indigo-605" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-slate-800 font-sans">
                                            Drag & drop your client requirement doc here
                                        </p>
                                        <p className="text-[11px] text-slate-500 font-mono mt-1">
                                            Supports PDF, DOCX, TXT, or JSON formats (Max 25MB)
                                        </p>
                                    </div>
                                    <span className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-mono font-bold transition-all shadow-sm">
                                        Browse Local File
                                    </span>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Progress */}
                    {parsingState === 'parsing' && (
                        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                            <div className="flex items-center justify-between text-xs font-mono">
                                <span className="text-indigo-650 font-bold flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                                    AI Parsing Engine Running...
                                </span>
                                <span className="text-slate-500">{parseProgress}%</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                                <div
                                    className="bg-indigo-600 h-full transition-all duration-300 rounded-full"
                                    style={{ width: `${parseProgress}%` }}
                                ></div>
                            </div>
                        </div>
                    )}

                    {parsingState === 'parsed' && (
                        <div className="p-4 bg-emerald-50 border border-emerald-150 rounded-xl flex items-center justify-between">
                            <div className="flex items-center gap-3 font-mono">
                                <CheckCircle className="w-5 h-5 text-emerald-600" />
                                <div>
                                    <h4 className="text-xs font-bold text-slate-905 font-sans">Parsing Completed</h4>
                                    <p className="text-[11px] text-emerald-600">Extracted 7 skill tags & complexity score</p>
                                </div>
                            </div>
                            <button
                                onClick={handleReset}
                                className="p-1.5 text-slate-550 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
                                title="Reset Document"
                            >
                                <RefreshCw className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>

                {/* Right Column */}
                <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-6 flex flex-col justify-between">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono flex items-center gap-2">
                                <Brain className="w-4 h-4 text-indigo-650" /> Extracted Requirements Spec
                            </h3>
                            <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-650 border border-indigo-150 rounded-full text-[10px] font-mono font-bold">
                                Gemini AI Parser
                            </span>
                        </div>

                        <div className="space-y-3 text-xs font-mono">
                            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                                <span className="text-[10px] text-slate-550 uppercase font-bold">Inferred Project Name</span>
                                <input
                                    type="text"
                                    value={extractedData.project_name}
                                    onChange={(e) => setExtractedData({ ...extractedData, project_name: e.target.value })}
                                    className="w-full bg-transparent font-bold text-slate-900 focus:outline-none focus:border-b focus:border-indigo-400/50"
                                />
                            </div>

                            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                                <span className="text-[10px] text-slate-550 uppercase font-bold">Client Organization</span>
                                <input
                                    type="text"
                                    value={extractedData.client_name}
                                    onChange={(e) => setExtractedData({ ...extractedData, client_name: e.target.value })}
                                    className="w-full bg-transparent text-indigo-650 font-bold focus:outline-none focus:border-b focus:border-indigo-405/50"
                                />
                            </div>

                            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                                <span className="text-[10px] text-slate-550 uppercase font-bold">Extracted Skill Tags</span>
                                <div className="flex flex-wrap gap-1.5">
                                    {[
                                        ...(extractedData.structured_requirements.programmingLanguages || []),
                                        ...(extractedData.structured_requirements.frameworks || []),
                                        ...(extractedData.structured_requirements.databases || [])
                                    ].map((skill, idx) => (
                                        <span key={idx} className="px-2.5 py-1 bg-white border border-slate-200 text-indigo-655 text-[10px] rounded-lg shadow-sm font-bold">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                                <span className="text-[10px] text-slate-550 uppercase font-bold">Extracted Summary</span>
                                <p className="text-[11px] text-slate-700 font-sans leading-relaxed">
                                    {extractedData.description}
                                </p>
                            </div>
                        </div>
                    </div>

                    <button
                        disabled={parsingState !== 'parsed'}
                        onClick={handleSaveToPipeline}
                        className={`w-full py-3 rounded-xl font-bold text-xs tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer font-mono shadow-sm ${parsingState === 'parsed'
                            ? 'bg-emerald-500 hover:bg-emerald-600 text-slate-955 shadow-md'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200 shadow-none'
                            }`}
                    >
                        <Sparkles className="w-4 h-4" /> Save Project & Launch AI Match Engine <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
