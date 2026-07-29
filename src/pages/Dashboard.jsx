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
  Sparkles,
  Layers
} from 'lucide-react';
import { mockAIAnalyses, mockRecommendations } from '../data/mockData';

export default function Dashboard({
  projects,
  setProjects,
  employees,
  setEmployees,
  assignments,
  setAssignments
}) {
  const [selectedProjectId, setSelectedProjectId] = useState(202);
  const [activeTab, setActiveTab] = useState('overview');
  const [highlightedSkill, setHighlightedSkill] = useState('React');

  // Calculate metrics dynamically
  const totalEmployees = employees.length;
  const availableEmployees = employees.filter(e => e.availability === 'Available').length;
  const busyEmployees = employees.filter(e => e.availability === 'Busy').length;

  const totalProjects = projects.length;
  const pendingProjects = projects.filter(p => p.status === 'Received').length;
  const inProgressProjects = projects.filter(p => p.status === 'In Progress').length;
  const analyzedProjects = projects.filter(p => p.status === 'Analyzed').length;

  const currentAnalysis = mockAIAnalyses[selectedProjectId];
  const currentRecs = mockRecommendations[selectedProjectId] || [];

  const getSkillCount = (skillName) => {
    return employees.filter(e =>
      e.skills.some(s => s.name.toLowerCase().includes(skillName.toLowerCase()))
    ).length;
  };

  const skillsDistribution = [
    { code: 'JS', name: 'JavaScript', count: getSkillCount('javascript') + getSkillCount('js') - getSkillCount('json'), color: 'from-sky-500 to-indigo-500' },
    { code: 'React', name: 'React', count: getSkillCount('react'), color: 'from-emerald-400 to-teal-500' },
    { code: 'Node', name: 'Node.js', count: getSkillCount('node'), color: 'from-indigo-500 to-purple-500' },
    { code: 'Python', name: 'Python', count: getSkillCount('python'), color: 'from-amber-400 to-orange-500' },
    { code: 'Docker', name: 'Docker', count: getSkillCount('docker'), color: 'from-cyan-400 to-blue-500' }
  ];

  const handleAssign = (empId, empName) => {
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
  };

  return (
    <div className="flex-1 p-6 space-y-6 bg-slate-50 text-slate-900 min-h-screen animate-fade-slide">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600">
            System Operations Dashboard
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            Resource allocation metrics & AI deterministic match breakdown
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-1.5 p-1 bg-slate-200/60 border border-slate-300/40 rounded-xl font-mono text-xs shadow-inner">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer font-medium ${activeTab === 'overview'
              ? 'bg-white text-indigo-650 font-bold shadow-sm'
              : 'text-slate-650 hover:text-slate-900'
              }`}
          >
            Metrics Overview
          </button>
          <button
            onClick={() => setActiveTab('matching')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer font-medium ${activeTab === 'matching'
              ? 'bg-white text-indigo-650 font-bold shadow-sm'
              : 'text-slate-655 hover:text-slate-900'
              }`}
          >
            AI Match Sheet
          </button>
        </div>
      </div>

      {activeTab === 'overview' ? (
        <>
          {/* KPI Stat Cards Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Employees */}
            <div className="p-5 bg-white border border-slate-200/80 rounded-2xl flex items-center justify-between shadow-sm hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Total Engineers</span>
                <span className="text-2xl font-mono font-bold text-slate-900 mt-1 block">{totalEmployees}</span>
                <span className="text-[9px] text-emerald-600 mt-1 flex items-center gap-1 font-mono font-medium">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Active Staff
                </span>
              </div>
              <div className="p-3 bg-indigo-50 border border-indigo-150 text-indigo-600 rounded-xl">
                <Users className="w-5 h-5" />
              </div>
            </div>

            {/* Availability */}
            <div className="p-5 bg-white border border-slate-200/80 rounded-2xl flex items-center justify-between shadow-sm hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Staff Availability</span>
                <div className="flex gap-1.5 items-baseline mt-1">
                  <span className="text-2xl font-mono font-bold text-emerald-600">{availableEmployees}</span>
                  <span className="text-xs text-slate-500 font-mono">/ {busyEmployees} Busy</span>
                </div>
                <span className="text-[9px] text-emerald-600 mt-1 flex items-center gap-1 font-mono font-medium">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span> {Math.round((availableEmployees / totalEmployees) * 100)}% Capacity Free
                </span>
              </div>
              <div className="p-3 bg-emerald-50 border border-emerald-150 text-emerald-605 rounded-xl">
                <UserCheck className="w-5 h-5" />
              </div>
            </div>

            {/* Total Projects */}
            <div className="p-5 bg-white border border-slate-200/80 rounded-2xl flex items-center justify-between shadow-sm hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Client Contracts</span>
                <span className="text-2xl font-mono font-bold text-slate-900 mt-1 block">{totalProjects}</span>
                <span className="text-[9px] text-sky-600 mt-1 flex items-center gap-1 font-mono font-medium">
                  <span className="w-1.5 h-1.5 bg-sky-500 rounded-full"></span> Backlog Active
                </span>
              </div>
              <div className="p-3 bg-sky-50 border border-sky-150 text-sky-600 rounded-xl">
                <Briefcase className="w-5 h-5" />
              </div>
            </div>

            {/* Pipeline Status Breakdown */}
            <div className="p-5 bg-white border border-slate-200/80 rounded-2xl flex items-center justify-between shadow-sm hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Pipeline Breakdown</span>
                <div className="flex gap-3 text-xs font-mono font-bold mt-2">
                  <span className="text-amber-600 flex items-center gap-1" title="Pending">
                    <Clock className="w-3.5 h-3.5" />{pendingProjects}
                  </span>
                  <span className="text-purple-600 flex items-center gap-1" title="Analyzed">
                    <Brain className="w-3.5 h-3.5" />{analyzedProjects}
                  </span>
                  <span className="text-sky-655 flex items-center gap-1" title="In Progress">
                    <TrendingUp className="w-3.5 h-3.5" />{inProgressProjects}
                  </span>
                </div>
              </div>
              <div className="p-3 bg-amber-50 border border-amber-150 text-amber-600 rounded-xl">
                <Sliders className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Interactive Visualizations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Tech Distribution SVG Chart */}
            <div className="p-6 bg-white border border-slate-200/80 rounded-2xl flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-all">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600" /> Team Skill Spectrum
                </h3>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Click any skill bar to inspect specialist allocation</p>
              </div>

              {/* Bar Visualizer */}
              <div className="py-4 flex items-end justify-around h-44 border-b border-slate-150 font-mono text-xs text-slate-500">
                {skillsDistribution.map((skill) => {
                  const isActive = highlightedSkill === skill.code;
                  const heightPx = Math.max(skill.count * 34, 12);
                  return (
                    <div
                      key={skill.code}
                      onClick={() => setHighlightedSkill(skill.code)}
                      className="flex flex-col items-center gap-2 w-16 cursor-pointer group"
                    >
                      <div className={`text-[10px] font-bold transition-opacity font-mono ${isActive ? 'text-emerald-600 opacity-100' : 'text-slate-400 opacity-0 group-hover:opacity-100'}`}>
                        {skill.count} Staff
                      </div>
                      <div
                        style={{ height: `${heightPx}px` }}
                        className={`w-9 rounded-t-xl bg-gradient-to-t ${skill.color} transition-all duration-300 animate-bar-grow ${isActive
                          ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-white scale-105 shadow-md shadow-indigo-500/10'
                          : 'opacity-70 group-hover:opacity-100'
                          }`}
                      ></div>
                      <span className={`text-[10px] font-mono font-bold transition-colors mt-1 ${isActive ? 'text-indigo-600' : 'text-slate-500 group-hover:text-slate-800'}`}>
                        {skill.code}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Specialists Drawer */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1.5">
                  Certified Specialists ({highlightedSkill}):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {employees
                    .filter(e => e.skills.some(s => s.name.toLowerCase().includes(highlightedSkill.toLowerCase()) || (highlightedSkill === 'JS' && s.name.toLowerCase() === 'javascript')))
                    .map(e => (
                      <span key={e.id} className="bg-white border border-slate-200 text-indigo-600 px-2.5 py-1 rounded-lg font-mono text-[10px] shadow-sm">
                        {e.name}
                      </span>
                    ))}
                </div>
              </div>
            </div>

            {/* Workload Donut SVG Chart */}
            <div className="p-6 bg-white border border-slate-200/80 rounded-2xl flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-all">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-600" /> Workload Utilization
                </h3>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Engineering capacity availability ratio</p>
              </div>

              <div className="flex items-center sm:flex-row flex-col justify-center gap-8 py-2">
                {/* SVG Donut */}
                <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                  <svg width="130" height="130" viewBox="0 0 130 130" className="transform -rotate-90">
                    <circle cx="65" cy="65" r="42" fill="transparent" stroke="#f1f5f9" strokeWidth="14" />
                    {totalEmployees > 0 && availableEmployees > 0 && (
                      <circle
                        cx="65" cy="65" r="42" fill="transparent"
                        stroke="#10b981" strokeWidth="14"
                        strokeDasharray={`${(availableEmployees / totalEmployees) * 263.8} 263.8`}
                        style={{ '--dashoffset': '0px' }}
                        className="transition-all duration-500 animate-circle-draw"
                      />
                    )}
                    {totalEmployees > 0 && busyEmployees > 0 && (
                      <circle
                        cx="65" cy="65" r="42" fill="transparent"
                        stroke="#f43f5e" strokeWidth="14"
                        strokeDasharray={`${(busyEmployees / totalEmployees) * 263.8} 263.8`}
                        style={{ '--dashoffset': `${-((availableEmployees / totalEmployees) * 263.8)}px` }}
                        strokeDashoffset={-((availableEmployees / totalEmployees) * 263.8)}
                        className="transition-all duration-500 animate-circle-draw"
                      />
                    )}
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-2xl font-mono font-bold text-slate-900">{totalEmployees}</span>
                    <span className="text-[9px] text-slate-500 font-mono block uppercase">Engineers</span>
                  </div>
                </div>

                {/* Legend */}
                <div className="flex-grow space-y-2.5 text-xs font-mono w-full sm:w-auto">
                  <div className="flex items-center justify-between p-2 bg-slate-50 border border-slate-200 rounded-lg">
                    <span className="flex items-center gap-2 text-slate-700 font-semibold">
                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></span> Available
                    </span>
                    <span className="text-emerald-600 font-bold">{availableEmployees}</span>
                  </div>

                  <div className="flex items-center justify-between p-2 bg-slate-50 border border-slate-200 rounded-lg">
                    <span className="flex items-center gap-2 text-slate-700 font-semibold">
                      <span className="w-2.5 h-2.5 bg-rose-500 rounded-full"></span> Fully Occupied
                    </span>
                    <span className="text-rose-600 font-bold">{busyEmployees}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* AI Matching Engine Sheet */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-1 p-6 bg-white border border-slate-200/80 rounded-2xl space-y-4 shadow-sm">
            <div className="border-b border-slate-200 pb-3">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Selected Project</span>
              <h2 className="text-base font-bold text-slate-900 mt-1">
                {projects.find(p => p.id === selectedProjectId)?.project_name || 'Project'}
              </h2>
              <p className="text-xs text-indigo-650 font-mono mt-0.5">
                Client: {projects.find(p => p.id === selectedProjectId)?.client_name}
              </p>
            </div>

            {currentAnalysis && (
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 bg-slate-50 border border-slate-205 rounded-xl space-y-1">
                  <span className="text-[9px] text-slate-500 uppercase block font-bold">Requirement Summary</span>
                  <p className="text-slate-700 font-sans text-xs leading-relaxed">{currentAnalysis.summary}</p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-205 rounded-xl space-y-1">
                  <span className="text-[9px] text-slate-500 uppercase block font-bold">Required Tech Stack</span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[
                      ...(currentAnalysis.structured_requirements.frameworks || []),
                      ...(currentAnalysis.structured_requirements.programmingLanguages || []),
                      ...(currentAnalysis.structured_requirements.tools || [])
                    ].map((item, i) => (
                      <span key={i} className="px-2.5 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] rounded-lg">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 p-6 bg-white border border-slate-200/80 rounded-2xl space-y-4 shadow-sm">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 shadow-sm" /> Ranked Candidate Matches
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-0.5">Calculated using multi-criteria weighted scoring engine</p>
            </div>

            <div className="space-y-4">
              {currentRecs.map((rec) => {
                const targetProject = projects.find(p => p.id === selectedProjectId);
                const isThisDevAssigned = targetProject?.assigned_to === rec.name;

                return (
                  <div key={rec.id} className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 hover:border-indigo-305 transition-all">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                          #{rec.rank} {rec.name}
                          {isThisDevAssigned && (
                            <span className="text-[9px] bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded-full font-mono font-bold">Assigned</span>
                          )}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-mono">{rec.designation}</p>
                      </div>

                      <div className="text-right">
                        <span className="text-xs text-slate-500 font-mono block">Overall Compatibility</span>
                        <span className="text-lg font-mono font-bold text-emerald-600">{rec.overall_score}%</span>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1.5 text-xs font-mono">
                      <div className="flex justify-between text-slate-500 text-[10px]">
                        <span>Skill Match Score</span>
                        <span className="text-emerald-600 font-bold">{rec.skills_score}%</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${rec.skills_score}%` }}></div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-1">
                      {!targetProject?.assigned_to && (
                        <button
                          onClick={() => handleAssign(rec.employee_id, rec.name)}
                          className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl text-xs font-mono transition-colors cursor-pointer shadow-md shadow-emerald-505/10"
                        >
                          Approve & Assign Developer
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
