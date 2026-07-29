import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import EmployeeDetails from './pages/EmployeeDetails';
import AddEditEmployee from './pages/AddEditEmployee';
import Recommendations from './pages/Recommendations';
import Assignments from './pages/Assignments';
import SkillsList from './pages/SkillsList';
import ProjectsList from './pages/ProjectsList';
import ProjectDetails from './pages/ProjectDetails';
import UploadDocument from './pages/UploadDocument';
import {
  mockEmployees,
  mockProjects,
  mockSkills,
  mockAssignments
} from './data/mockData';

export default function App() {
  const [adminUser, setAdminUser] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Hoisted state values
  const [employees, setEmployees] = useState(mockEmployees);
  const [projects, setProjects] = useState(mockProjects);
  const [skills, setSkills] = useState(mockSkills);
  const [assignments, setAssignments] = useState(mockAssignments);

  // Specialist & Project Routing Trackers
  const [activeEmployeeId, setActiveEmployeeId] = useState(null);
  const [activeProjectId, setActiveProjectId] = useState(202);

  // Authentication State Toggles
  const handleLoginSuccess = (user) => {
    setAdminUser(user);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    setAdminUser(null);
  };

  // Employee CRUD Action Triggers
  const handleDeleteEmployee = (id) => {
    setEmployees(employees.filter(e => e.id !== id));
  };

  const handleSaveEmployee = (updatedEmp) => {
    const exists = employees.some(e => e.id === updatedEmp.id);
    if (exists) {
      setEmployees(employees.map(e => e.id === updatedEmp.id ? updatedEmp : e));
    } else {
      setEmployees([...employees, updatedEmp]);
    }
    setActivePage('employees');
  };

  const handleViewEmployee = (id) => {
    setActiveEmployeeId(id);
    setActivePage('employees-view');
  };

  const handleEditEmployee = (id) => {
    setActiveEmployeeId(id);
    setActivePage('employees-edit');
  };

  const handleAddEmployee = () => {
    setActiveEmployeeId(null);
    setActivePage('employees-add');
  };

  // Skills CRUD Handlers
  const handleAddSkill = (newSkill) => {
    setSkills(prev => [...prev, newSkill]);
  };

  const handleEditSkill = (updatedSkill) => {
    setSkills(prev => prev.map(s => s.id === updatedSkill.id ? updatedSkill : s));
  };

  const handleDeleteSkill = (id) => {
    setSkills(prev => prev.filter(s => s.id !== id));
  };

  // Projects CRUD & Navigation Handlers
  const handleAddProject = (newProject) => {
    setProjects(prev => [newProject, ...prev]);
  };

  const handleViewProjectDetails = (id) => {
    setActiveProjectId(id);
    setActivePage('projects-view');
  };

  const handleNavigateToRecommendations = (projectId) => {
    if (projectId) setActiveProjectId(projectId);
    setActivePage('ai-analysis');
  };

  const handleNavigateToUpload = () => {
    setActivePage('upload-document');
  };

  // Operational Resource Assignment Helpers
  const handleAssignResource = (projectId, employeeId, employeeName) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, status: 'Assigned', assigned_to: employeeName };
      }
      return p;
    }));

    setEmployees(prev => prev.map(e => {
      if (e.id === employeeId) {
        return { ...e, availability: 'Busy' };
      }
      return e;
    }));

    const projTitle = projects.find(p => p.id === projectId)?.project_name || 'Core project';
    const newRecord = {
      id: Date.now(),
      project_id: projectId,
      employee_id: employeeId,
      employee_name: employeeName,
      project_name: projTitle,
      assigned_by: 'Momina Admin',
      assigned_at: new Date().toISOString(),
      status: 'Assigned'
    };
    setAssignments(prev => [newRecord, ...prev]);
  };

  const handleReleaseResource = (projectId, employeeId, auditId) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, status: 'Analyzed', assigned_to: null };
      }
      return p;
    }));

    setEmployees(prev => prev.map(e => {
      if (e.id === employeeId) {
        return { ...e, availability: 'Available' };
      }
      return e;
    }));

    setAssignments(prev => prev.filter(r => r.id !== auditId));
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
          {activePage === 'dashboard' && (
            <Dashboard
              projects={projects}
              setProjects={setProjects}
              employees={employees}
              setEmployees={setEmployees}
              assignments={assignments}
              setAssignments={setAssignments}
            />
          )}

          {activePage === 'employees' && (
            <EmployeeList
              employees={employees}
              onDeleteEmployee={handleDeleteEmployee}
              onViewEmployee={handleViewEmployee}
              onEditEmployee={handleEditEmployee}
              onAddEmployee={handleAddEmployee}
            />
          )}

          {activePage === 'employees-view' && (
            <EmployeeDetails
              employee={employees.find(e => e.id === activeEmployeeId)}
              onBack={() => setActivePage('employees')}
              onEdit={handleEditEmployee}
            />
          )}

          {activePage === 'employees-add' && (
            <AddEditEmployee
              employee={null}
              onSave={handleSaveEmployee}
              onCancel={() => setActivePage('employees')}
            />
          )}

          {activePage === 'employees-edit' && (
            <AddEditEmployee
              employee={employees.find(e => e.id === activeEmployeeId)}
              onSave={handleSaveEmployee}
              onCancel={() => setActivePage('employees')}
            />
          )}

          {/* Sub-page 2: Skills & Tech Inventory */}
          {activePage === 'skills' && (
            <SkillsList
              skills={skills}
              employees={employees}
              onAddSkill={handleAddSkill}
              onEditSkill={handleEditSkill}
              onDeleteSkill={handleDeleteSkill}
            />
          )}

          {/* Sub-page 3: Projects Module */}
          {activePage === 'projects' && (
            <ProjectsList
              projects={projects}
              onViewProjectDetails={handleViewProjectDetails}
              onNavigateToRecommendations={handleNavigateToRecommendations}
              onNavigateToUpload={handleNavigateToUpload}
              onAddProject={handleAddProject}
            />
          )}

          {activePage === 'projects-view' && (
            <ProjectDetails
              project={projects.find(p => p.id === activeProjectId)}
              onBack={() => setActivePage('projects')}
              onNavigateToRecommendations={handleNavigateToRecommendations}
            />
          )}

          {/* Sub-page 4: Upload Requirement Document */}
          {activePage === 'upload-document' && (
            <UploadDocument
              onAddProject={handleAddProject}
              onNavigateToRecommendations={handleNavigateToRecommendations}
            />
          )}

          {/* Sub-page 5: AI Analysis / Recommendations */}
          {activePage === 'ai-analysis' && (
            <Recommendations
              projects={projects}
              employees={employees}
              onAssignResource={handleAssignResource}
              onViewEmployeeProfile={handleViewEmployee}
            />
          )}

          {/* Sub-page 6: Assignments history */}
          {activePage === 'assignments' && (
            <Assignments
              assignments={assignments}
              onReleaseResource={handleReleaseResource}
              onViewEmployeeProfile={handleViewEmployee}
            />
          )}
        </main>
      </div>
    </div>
  );
}

