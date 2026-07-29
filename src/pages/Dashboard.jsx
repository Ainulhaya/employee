import React, { useState } from 'react';
import { 
  Users, 
  Briefcase, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Brain,
  Wrench,
  UserCheck,
  ChevronRight,
  TrendingUp,
  Sliders,
  DollarSign
} from 'lucide-react';
import { 
  mockEmployees, 
  mockProjects, 
  mockAIAnalyses, 
  mockRecommendations, 
  mockAssignments 
} from '../data/mockData';

export default function Dashboard() {
  const [projects, setProjects] = useState(mockProjects);
  const [employees, setEmployees] = useState(mockEmployees);
  const [assignments, setAssignments] = useState(mockAssignments);
  
  // Selected project for matching recommendation view
  const [selectedProjectId, setSelectedProjectId] = useState(202); 
  const [activeTab, setActiveTab] = useState('overview');

  // Calculates metrics dynamically
  const totalEmployees = employees.length;
  const availableEmployees = employees.filter(e => e.availability === 'Available').length;
  const busyEmployees = employees.filter(e => e.availability === 'Busy').length;

  const totalProjects = projects.length;
  const pendingProjects = projects.filter(p => p.status === 'Received').length;
  const inProgressProjects = projects.filter(p => p.status === 'In Progress').length;
  const assignedProjects = projects.filter(p => p.status === 'Assigned').length;
  const analyzedProjects = projects.filter(p => p.status === 'Analyzed').length;

  const currentAnalysis = mockAIAnalyses[selectedProjectId];
  const currentRecs = mockRecommendations[selectedProjectId] || [];

  const handleAssign = (empId, empName) => {
    // Perform assignment process
    setProjects(prev => prev.map(p => {
      if (p.id === selectedProjectId) {
        return { ...p, status: 'Assigned', assigned_to: empName };
      }
      return p;
    }));

    setEmployees(prev => prev.map(e => {
      if (e.id === empId) {
        return { ...e, availability: 'Busy' };
      }
      return e;
    }));

    // Add entry to assignments
    const newAssign = {
      id: Date.now(),
      project_id: selectedProjectId,
      employee_id: empId,
      employee_name: empName,
      project_name: projects.find(p => p.id === selectedProjectId)?.project_name || 'Project Name',
      assigned_by: 'Momina Admin',
      assigned_at: new Date().toISOString(),
      status: 'Assigned'
    };
    setAssignments(prev => [newAssign, ...prev]);
    alert(`${empName} successfully assigned to ${newAssign.project_name}!`);
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-slate-900 text-slate-100">
      {/* Page Header */}
      <div className="flex justify-between items-center sm:flex-row flex-col gap-4">
        <div>
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
            System Operations Dashboard
          </h2>
          <p className="text-xs text-slate-400">Deterministic scoring & AI project requirements mapping</p>
        </div>
        <div className="flex gap-2.5 font-mono text-xs">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
              activeTab === 'overview' 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Metrics Overview
          </button>
          <button 
            onClick={() => setActiveTab('matching')}
            className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
              activeTab === 'matching' 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            AI Matching Engine
          </button>
        </div>
      </div>

      {activeTab === 'overview' ? (
        <>
          {/* Stats Grids Section 10 */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Employees */}
            <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Total Employees</span>
                <span className="text-2xl font-mono font-bold mt-1 block">{totalEmployees}</span>
                <span className="text-[9px] text-slate-450 mt-1 flex items-center gap-1 font-mono">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span> 100% Active in HR
                </span>
              </div>
              <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl">
                <Users className="w-5 h-5" />
              </div>
            </div>

            {/* Availability */}
            <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Availability Status</span>
                <div className="flex gap-2 items-baseline mt-1">
                  <span className="text-2xl font-mono font-bold text-emerald-405">{availableEmployees}</span>
                  <span className="text-xs text-slate-500 font-mono">/ {busyEmployees} busy</span>
                </div>
                <span className="text-[9px] text-emerald-400 mt-1 flex items-center gap-1 font-mono">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span> {Math.round((availableEmployees/totalEmployees)*100)}% Available
                </span>
              </div>
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-450 rounded-xl">
                <UserCheck className="w-5 h-5" />
              </div>
            </div>

            {/* Total Projects */}
            <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Total Projects</span>
                <span className="text-2xl font-mono font-bold mt-1 block">{totalProjects}</span>
                <span className="text-[9px] text-slate-450 mt-1 flex items-center gap-1 font-mono">
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span> Mapped from Client Doc
                </span>
              </div>
              <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl">
                <Briefcase className="w-5 h-5" />
              </div>
            </div>

            {/* Status Breakdown Combined */}
            <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Pipeline Status</span>
                <div className="flex gap-3 text-xs font-mono font-bold mt-2">
                  <span className="text-orange-400 flex items-center gap-1" title="Received/Pending">
                    <Clock className="w-3.5 h-3.5" />{pendingProjects}
                  </span>
                  <span className="text-yellow-405 flex items-center gap-1" title="Analyzed & Need Matching">
                    <Brain className="w-3.5 h-3.5 text-yellow-400" />{analyzedProjects}
                  </span>
                  <span className="text-blue-400 flex items-center gap-1" title="In Progress">
                    <TrendingUp className="w-3.5 h-3.5" />{inProgressProjects}
                  </span>
                </div>
              </div>
              <div className="p-3 bg-orange-500/10 border border-orange-500/20 text-orange-450 rounded-xl">
                <Sliders className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Interactive Visualizations & Workload Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* SVG Visualizations of Tech Distribution (Left) */}
            <div className="lg:col-span-2 p-5 bg-slate-950 border border-slate-850 rounded-2xl flex flex-col gap-4">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Team Skills Distribution</h3>
                <p className="text-[11px] text-slate-500">Frequency of technical expertise in mock database</p>
              </div>

              {/* Render visual SVG chart columns represent skill counts (JavaScript: 3, React: 3, Node: 2, Python: 1, etc.) */}
              <div className="py-2 flex items-end justify-around h-40 border-b border-slate-800 font-mono text-xs text-slate-400">
                <div className="flex flex-col items-center gap-2 w-12">
                  <div className="text-[10px] font-bold text-white">3</div>
                  <div className="w-8 bg-emerald-500 rounded-t-md hover:bg-emerald-400 transition-all h-24"></div>
                  <span className="text-[9px] uppercase">JS</span>
                </div>
                <div className="flex flex-col items-center gap-2 w-12">
                  <div className="text-[10px] font-bold text-white">3</div>
                  <div className="w-8 bg-emerald-600 rounded-t-md hover:bg-emerald-500 transition-all h-24"></div>
                  <span className="text-[9px] uppercase">React</span>
                </div>
                <div className="flex flex-col items-center gap-2 w-12">
                  <div className="text-[10px] font-bold text-white">2</div>
                  <div className="w-8 bg-blue-500 rounded-t-md hover:bg-blue-400 transition-all h-16"></div>
                  <span className="text-[9px] uppercase">Node</span>
                </div>
                <div className="flex flex-col items-center gap-2 w-12">
                  <div className="text-[10px] font-bold text-white">1</div>
                  <div className="w-8 bg-yellow-500 rounded-t-md hover:bg-yellow-450 transition-all h-8"></div>
                  <span className="text-[9px] uppercase">Python</span>
                </div>
                <div className="flex flex-col items-center gap-2 w-12">
                  <div className="text-[10px] font-bold text-white">1</div>
                  <div className="w-8 bg-indigo-500 rounded-t-md hover:bg-indigo-400 transition-all h-8"></div>
                  <span className="text-[9px] uppercase">Docker</span>
                </div>
              </div>
            </div>

            {/* Employee Workloading Summary (Right) */}
            <div className="p-5 bg-slate-950 border border-slate-850 rounded-2xl flex flex-col gap-4">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 font-mono">Resource Availability</h3>
                <p className="text-[11px] text-slate-500 mt-0.5">Workload allocations for active staff</p>
              </div>
              <div className="space-y-3">
                {employees.map((emp) => (
                  <div key={emp.id} className="p-2.5 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-semibold text-white">{emp.name}</h4>
                      <p className="text-[10px] text-slate-505">{emp.designation}</p>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                      emp.availability === 'Available'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {emp.availability}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom lists (Recent assignments and processes) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Recent Assignments */}
            <div className="p-5 bg-slate-950 border border-slate-850 rounded-2xl flex flex-col gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-450 font-mono flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400" /> Recent Project Assignments
              </h3>
              <div className="space-y-2">
                {assignments.map((assign) => (
                  <div key={assign.id} className="p-3 bg-slate-900 rounded-xl border border-slate-850 flex justify-between items-start gap-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">{assign.project_name}</h4>
                      <p className="text-[10px] text-slate-500 mt-1">Assigned Developer: <span className="text-emerald-400 font-semibold">{assign.employee_name}</span></p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] bg-slate-850 text-slate-400 px-1.5 py-0.5 rounded font-mono block">By {assign.assigned_by}</span>
                      <span className="text-[9px] text-slate-500 mt-1 block font-mono">{new Date(assign.assigned_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Projects Needing Review */}
            <div className="p-5 bg-slate-950 border border-slate-850 rounded-2xl flex flex-col gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-450 font-mono flex items-center gap-2">
                <Brain className="w-4 h-4 text-emerald-450" /> Projects Needing Matching Setup
              </h3>
              <div className="space-y-2">
                {projects.filter(p => p.status === 'Analyzed' || p.status === 'Received').map((proj) => (
                  <div key={proj.id} className="p-3 bg-slate-900 rounded-xl border border-slate-850 flex justify-between items-center gap-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">{proj.project_name}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Client: {proj.client_name}</p>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedProjectId(proj.id);
                        setActiveTab('matching');
                      }}
                      className="px-2.5 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-md text-[10px] font-semibold transition-all flex items-center gap-1 cursor-pointer"
                    >
                      Match Staff <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        /* AI MATCHING ENGINE SHEET */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Extracted Project Metadata Box (Left) */}
          <div className="lg:col-span-1 p-5 bg-slate-950 border border-slate-855 rounded-2xl flex flex-col gap-4">
            <div className="flex justify-between items-start border-b border-slate-850 pb-3">
              <div>
                <h3 className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 font-mono">Current Matching Project</h3>
                <h2 className="text-md font-bold text-white mt-1">
                  {projects.find(p => p.id === selectedProjectId)?.project_name || 'Apex Document Summarizer'}
                </h2>
                <p className="text-[11px] text-slate-400 mt-1">Client: {projects.find(p => p.id === selectedProjectId)?.client_name}</p>
              </div>
              <span className={`text-[9px] px-2 py-0.5 rounded font-mono font-bold ${
                projects.find(p => p.id === selectedProjectId)?.priority === 'Critical' || projects.find(p => p.id === selectedProjectId)?.priority === 'High'
                  ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                  : 'bg-blue-500/10 text-blue-400 border border-blue-550/20'
              }`}>
                {projects.find(p => p.id === selectedProjectId)?.priority}
              </span>
            </div>

            {/* AI Summary and Complexity */}
            {currentAnalysis ? (
              <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] font-mono text-slate-450 uppercase tracking-widest flex items-center gap-1">
                    <Brain className="w-3.5 h-3.5 text-emerald-400" /> AI Requirement Summary
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1.5 bg-slate-900 p-2.5 border border-slate-850 rounded-lg">
                    {currentAnalysis.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="bg-slate-900 border border-slate-850 p-2 rounded-lg text-center">
                    <span className="text-[9px] text-slate-500 block uppercase">Project Type</span>
                    <span className="text-white font-bold text-[10px] mt-1 block truncate">{currentAnalysis.project_type}</span>
                  </div>
                  <div className="bg-slate-900 border border-slate-850 p-2 rounded-lg text-center">
                    <span className="text-[9px] text-slate-500 block uppercase">Complexity</span>
                    <span className="text-red-400 font-bold text-[10px] mt-1 block truncate">High</span>
                  </div>
                </div>

                {/* AI Extracted Technologies List */}
                <div className="space-y-2 border-t border-slate-900 pt-3">
                  <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1">
                    <Wrench className="w-3.5 h-3.5 text-emerald-400" /> Extracted Skill Spec
                  </h4>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {currentAnalysis.structured_requirements.frameworks.map((fw, i) => (
                      <span key={i} className="text-[10px] bg-blue-500/10 border border-blue-500/20 text-blue-450 px-2 py-0.5 rounded font-mono">{fw}</span>
                    ))}
                    {currentAnalysis.structured_requirements.programmingLanguages.map((pl, i) => (
                      <span key={i} className="text-[10px] bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">{pl}</span>
                    ))}
                    {currentAnalysis.structured_requirements.databases.map((db, i) => (
                      <span key={i} className="text-[10px] bg-purple-500/10 border border-purple-550/20 text-purple-400 px-2 py-0.5 rounded font-mono">{db}</span>
                    ))}
                    {currentAnalysis.structured_requirements.tools.map((tl, i) => (
                      <span key={i} className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-mono">{tl}</span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-slate-900 border border-slate-850 rounded-xl flex items-center justify-center text-center">
                <div>
                  <AlertTriangle className="w-7 h-7 text-yellow-405 mx-auto mb-2" />
                  <p className="text-xs text-slate-400 leading-normal">This project is not yet processed by the AI engine. Click below to simulate AI extraction.</p>
                  <button 
                    onClick={() => {
                      // Trigger mockup analysis parsing of incoming document
                      alert("Analyzing file client_requirements.txt via Gemini API...");
                      setSelectedProjectId(202); 
                    }}
                    className="mt-3 px-3 py-1.5 bg-emerald-500 text-slate-950 font-bold border border-transparent rounded-lg text-[10px] cursor-pointer"
                  >
                    Simulate Gemini Analysis Pipeline
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* AI Recommendation Engine Ranked Outputs (Right) */}
          <div className="lg:col-span-2 p-5 bg-slate-950 border border-slate-850 rounded-2xl flex flex-col gap-4">
            <div>
              <h3 className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 font-mono">Ranked Recommendation Output</h3>
              <p className="text-xs text-slate-400 mt-0.5">Calculated using Weighted Metric Model (Section 16.1 weight breakdown)</p>
            </div>

            <div className="space-y-4">
              {currentRecs.map((rec) => {
                const targetProject = projects.find(p => p.id === selectedProjectId);
                const isProjectAssigned = targetProject?.status === 'Assigned';
                const isThisDevAssigned = targetProject?.assigned_to === rec.name;

                return (
                  <div key={rec.id} className="p-4 bg-slate-900 rounded-xl border border-slate-850 flex flex-col gap-3 relative hover:border-slate-700/50 transition-all">
                    {/* Rank Badge */}
                    <div className="absolute top-4 left-4 h-6 w-6 rounded-full bg-slate-800 border border-slate-750 flex items-center justify-center font-mono font-bold text-xs text-white">
                      #{rec.rank}
                    </div>

                    <div className="pl-8 flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                          {rec.name}
                          {isThisDevAssigned && (
                            <span className="text-[9px] bg-emerald-500/20 text-emerald-450 border border-emerald-500/30 px-1.5 py-0.5 rounded font-mono font-bold">Assigned</span>
                          )}
                        </h4>
                        <p className="text-[11px] text-slate-500">{rec.designation} • Experience: 3 Years</p>
                      </div>

                      {/* Overall Compatibility Score */}
                      <div className="text-right">
                        <span className="text-xs text-slate-550 block font-mono">Compatibility Score</span>
                        <span className="text-lg font-mono font-black text-emerald-400">{rec.overall_score}%</span>
                      </div>
                    </div>

                    {/* Score Weight Breakdown Bar */}
                    <div className="pl-8 grid grid-cols-5 gap-2 text-[9px] font-mono text-slate-500 border-t border-b border-slate-950 py-2">
                      <div>
                        <span>Skills (50%):</span>
                        <span className="text-slate-300 font-bold block">{rec.skills_score}%</span>
                      </div>
                      <div>
                        <span>Exp (20%):</span>
                        <span className="text-slate-300 font-bold block">{rec.experience_score}%</span>
                      </div>
                      <div>
                        <span>Relevance (15%):</span>
                        <span className="text-slate-300 font-bold block">{rec.project_score}%</span>
                      </div>
                      <div>
                        <span>Workload (10%):</span>
                        <span className="text-slate-300 font-bold block">{rec.availability_score}%</span>
                      </div>
                      <div>
                        <span>Expertise (5%):</span>
                        <span className="text-slate-305 font-bold block">{rec.expertise_score}%</span>
                      </div>
                    </div>

                    {/* Matched and Missing Tech Tags */}
                    <div className="pl-8 space-y-2">
                      <div className="flex gap-2 flex-wrap items-center">
                        <span className="text-[9px] uppercase font-mono tracking-wider text-slate-500">Matched:</span>
                        {rec.matched_skills.map((s, i) => (
                          <span key={i} className="text-[9px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-mono font-semibold">{s}</span>
                        ))}
                      </div>
                      
                      {rec.missing_skills.length > 0 && (
                        <div className="flex gap-2 flex-wrap items-center">
                          <span className="text-[9px] uppercase font-mono tracking-wider text-slate-500">Missing/Weak:</span>
                          {rec.missing_skills.map((s, i) => (
                            <span key={i} className="text-[9px] bg-red-500/5 border border-red-500/10 text-red-400/80 px-1.5 py-0.5 rounded font-mono">{s}</span>
                          ))}
                        </div>
                      )}

                      <p className="text-[11px] text-slate-400 bg-slate-950/40 p-2 border border-slate-950 rounded-lg">
                        <strong>AI Rationale:</strong> {rec.reason}
                      </p>
                    </div>

                    {/* Assign Action Wrapper */}
                    <div className="pl-8 flex justify-end items-center mt-1">
                      {isProjectAssigned ? (
                        <span className="text-[10px] text-slate-500 font-mono italic">
                          {isThisDevAssigned ? 'Assigned to this resource.' : `Project assigned to active developer.`}
                        </span>
                      ) : (
                        <button
                          onClick={() => handleAssign(rec.employee_id, rec.name)}
                          className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 font-bold border border-transparent rounded-lg text-[10px] uppercase font-mono transition-all flex items-center gap-1.5 cursor-pointer shadow-md hover:shadow-emerald-500/10"
                        >
                          <UserCheck className="w-3.5 h-3.5" /> Approve & Assign Developer
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
