import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { 
  mockEmployees, 
  mockProjects, 
  mockSkills, 
  mockAssignments 
} from './data/mockData';
import { 
  Users, 
  Award, 
  Briefcase, 
  ClipboardList, 
  Plus, 
  CheckCircle,
  FileText
} from 'lucide-react';

export default function App() {
  const [adminUser, setAdminUser] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Authentication State Toggles
  const handleLoginSuccess = (user) => {
    setAdminUser(user);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    setAdminUser(null);
  };

  if (!adminUser) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar adminUser={adminUser} onLogout={handleLogout} />

      {/* Main Wrapper */}
      <div className="flex-grow flex overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar 
          activePage={activePage} 
          setActivePage={setActivePage} 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen} 
        />

        {/* Dynamic Route Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-900 flex flex-col">
          {activePage === 'dashboard' && <Dashboard />}

          {/* Sub-page 1: Employees CRUD */}
          {activePage === 'employees' && (
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center sm:flex-row flex-col gap-4">
                <div>
                  <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
                    Employee Registry
                  </h2>
                  <p className="text-xs text-slate-400 font-mono">HR Profiles & Detailed Skill Levels</p>
                </div>
                <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 font-bold border border-transparent rounded-lg text-xs tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md">
                  <Plus className="w-4 h-4" /> Add Specialist
                </button>
              </div>

              <div className="bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden shadow-2xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900/60 border-b border-slate-850 text-slate-400 font-mono">
                      <th className="p-4">Resource ID</th>
                      <th className="p-4">Full Name</th>
                      <th className="p-4">Job Title</th>
                      <th className="p-4">Department</th>
                      <th className="p-4">Total Experience</th>
                      <th className="p-4">Workload Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockEmployees.map((emp) => (
                      <tr key={emp.id} className="border-b border-slate-900 hover:bg-slate-900/40 transition-colors">
                        <td className="p-4 font-mono font-semibold text-slate-300">#E-{emp.id}</td>
                        <td className="p-4 font-bold text-slate-100">{emp.name}</td>
                        <td className="p-4 text-slate-350">{emp.designation}</td>
                        <td className="p-4 text-slate-350">{emp.department}</td>
                        <td className="p-4 font-mono text-slate-400">{emp.experience}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                            emp.availability === 'Available' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                          }`}>
                            {emp.availability}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Sub-page 2: Skills & Tech Inventory */}
          {activePage === 'skills' && (
            <div className="p-6 space-y-6">
              <div>
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
                  Global Skill Inventory
                </h2>
                <p className="text-xs text-slate-400 font-mono">Structured skill classifications in the organization</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {['Programming Languages', 'Frontend', 'Backend', 'Databases', 'Cloud/DevOps', 'Other'].map((cat) => {
                  const catSkills = mockSkills.filter((s) => s.category === cat);
                  return (
                    <div key={cat} className="p-5 bg-slate-950 border border-slate-850 rounded-2xl flex flex-col gap-3 shadow-xl">
                      <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-emerald-400 border-b border-slate-900 pb-2 flex items-center gap-2">
                        <Award className="w-4 h-4 text-emerald-500" /> {cat}
                      </h3>
                      <div className="flex flex-wrap gap-2 pt-1.5">
                        {catSkills.map((s) => (
                          <span 
                            key={s.id}
                            className="text-xs bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 px-3 py-1.5 rounded-lg font-mono flex flex-col gap-0.5 justify-start shadow-inner cursor-default"
                            title={s.description}
                          >
                            <span className="font-bold">{s.name}</span>
                            <span className="text-[9px] text-slate-500 font-normal">{s.description}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Sub-page 3: Projects CRUD */}
          {activePage === 'projects' && (
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center sm:flex-row flex-col gap-4">
                <div>
                  <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
                    Client Projects
                  </h2>
                  <p className="text-xs text-slate-400 font-mono">Incoming requirements documents backlog</p>
                </div>
                <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 font-bold border border-transparent rounded-lg text-xs tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md">
                  <Plus className="w-4 h-4" /> Create Project Record
                </button>
              </div>

              <div className="bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden shadow-2xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900/60 border-b border-slate-850 text-slate-400 font-mono">
                      <th className="p-4">Project ID</th>
                      <th className="p-4">Project Name</th>
                      <th className="p-4">Client Name</th>
                      <th className="p-4">Input Type</th>
                      <th className="p-4">Priority</th>
                      <th className="p-4">Deadline</th>
                      <th className="p-4">Pipeline Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockProjects.map((proj) => (
                      <tr key={proj.id} className="border-b border-slate-900 hover:bg-slate-900/40 transition-colors">
                        <td className="p-4 font-mono font-semibold text-slate-300">#P-{proj.id}</td>
                        <td className="p-4 font-bold text-slate-100">{proj.project_name}</td>
                        <td className="p-4 text-slate-350">{proj.client_name}</td>
                        <td className="p-4 text-slate-350 font-mono">{proj.source_type}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold ${
                            proj.priority === 'Critical' || proj.priority === 'High' ? 'bg-red-500/10 text-red-400' : 'bg-slate-850 text-slate-400'
                          }`}>
                            {proj.priority}
                          </span>
                        </td>
                        <td className="p-4 font-mono text-slate-400">{new Date(proj.deadline).toLocaleDateString()}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold ${
                            proj.status === 'Assigned' ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20' : 'bg-blue-500/10 text-blue-400 border border-blue-550/20'
                          }`}>
                            {proj.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Sub-page 4: AI Analysis */}
          {activePage === 'ai-analysis' && (
            <div className="p-6 space-y-6">
              <div>
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
                  AI Requirement Analysis Module
                </h2>
                <p className="text-xs text-slate-400 font-mono">LLM prompt design and requirement parsing sandbox</p>
              </div>

              <div className="p-5 bg-slate-950 border border-slate-855 rounded-2xl flex flex-col gap-4 shadow-xl">
                <div className="flex items-center gap-3 border-b border-slate-900 pb-3.5">
                  <FileText className="w-5 h-5 text-emerald-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono">Structured JSON Output Template</h3>
                    <p className="text-[10px] text-slate-500">Controlled model parsing output for local algorithm ingestion</p>
                  </div>
                </div>

                <pre className="p-4 bg-slate-900/60 border border-slate-850 text-emerald-400 font-mono text-xs rounded-xl overflow-x-auto shadow-inner leading-relaxed">
{`{
  "projectType": "AI-Powered Text Analytics Platform",
  "summary": "A secure legal document analyzer that parses PDF/Word files, extracts text, performs metadata parsing via Gemini API...",
  "complexity": "High",
  "programmingLanguages": ["Python", "TypeScript"],
  "frameworks": ["React.js", "Next.js", "Django"],
  "databases": ["PostgreSQL"],
  "tools": ["AI/ML Integration", "Docker"],
  "skills": ["Document Processing", "REST APIs", "JWT Security"],
  "experienceRequired": "3+ Years"
}`}
                </pre>
              </div>
            </div>
          )}

          {/* Sub-page 5: Assignments history */}
          {activePage === 'assignments' && (
            <div className="p-6 space-y-6">
              <div>
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
                  Historical Project Assignments
                </h2>
                <p className="text-xs text-slate-400 font-mono">Overview of resource allocations and approvals audit log</p>
              </div>

              <div className="bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden shadow-2xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900/60 border-b border-slate-850 text-slate-400 font-mono">
                      <th className="p-4">Audit ID</th>
                      <th className="p-4">Assigned Developer</th>
                      <th className="p-4">Target project</th>
                      <th className="p-4">Assigned By</th>
                      <th className="p-4">timestamp</th>
                      <th className="p-4 border-l border-slate-900">Allocation Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignments.map((assign) => (
                      <tr key={assign.id} className="border-b border-slate-900 hover:bg-slate-900/40 transition-colors">
                        <td className="p-4 font-mono font-semibold text-slate-350">#AUD-{assign.id.toString().slice(-4)}</td>
                        <td className="p-4 font-bold text-slate-100">{assign.employee_name}</td>
                        <td className="p-4 text-emerald-450 font-semibold">{assign.project_name}</td>
                        <td className="p-4 text-slate-300">{assign.assigned_by}</td>
                        <td className="p-4 font-mono text-slate-400">{new Date(assign.assigned_at).toLocaleString()}</td>
                        <td className="p-4 border-l border-slate-900">
                          <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded font-mono text-[9px] font-bold flex items-center gap-1.5 w-max">
                            <CheckCircle className="w-3 h-3 text-emerald-400" /> Active Assignment
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
