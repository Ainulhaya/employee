// Technical mock database conforming to Section 19 (Database Design) of Doc.md

export const mockUsers = [
  { id: 1, name: 'Momina Admin', email: 'admin@softwarehouse.com', role: 'Administrator', status: 'Active', created_at: '2026-06-03T12:00:00Z' },
  { id: 2, name: 'Aina Admin', email: 'aina@softwarehouse.com', role: 'Administrator', status: 'Active', created_at: '2026-06-04T12:00:00Z' },
];

export const mockSkills = [
  // Programming Languages
  { id: 1, name: 'JavaScript', category: 'Programming Languages', description: 'Core web scripting language' },
  { id: 2, name: 'TypeScript', category: 'Programming Languages', description: 'Strongly typed programming language built on JS' },
  { id: 3, name: 'Python', category: 'Programming Languages', description: 'High-level language for backend, AI, and scripts' },
  { id: 4, name: 'Java', category: 'Programming Languages', description: 'Heavy OOP enterprise language' },
  
  // Frontend
  { id: 5, name: 'React.js', category: 'Frontend', description: 'Main declarative component framework' },
  { id: 6, name: 'Next.js', category: 'Frontend', description: 'SSR React meta-framework' },
  { id: 7, name: 'Tailwind CSS', category: 'Frontend', description: 'Utility-first styling system' },
  { id: 8, name: 'HTML & CSS', category: 'Frontend', description: 'Base standards for markup and layout' },

  // Backend
  { id: 9, name: 'Node.js', category: 'Backend', description: 'Server runtime for Javascript' },
  { id: 10, name: 'Express.js', category: 'Backend', description: 'Node server routing framework' },
  { id: 11, name: 'Django', category: 'Backend', description: 'Python backend web framework' },

  // Databases
  { id: 12, name: 'MongoDB', category: 'Databases', description: 'NoSQL Document Store' },
  { id: 13, name: 'PostgreSQL', category: 'Databases', description: 'Advanced relational SQL database' },
  { id: 14, name: 'MySQL', category: 'Databases', description: 'High performance open-source SQL DB' },

  // Cloud/DevOps
  { id: 15, name: 'AWS', category: 'Cloud/DevOps', description: 'Amazon Web Services' },
  { id: 16, name: 'Docker', category: 'Cloud/DevOps', description: 'Containerization and isolation standard' },

  // Other/AI
  { id: 17, name: 'AI/ML Integration', category: 'Other', description: 'Integrating LLMs (OpenAI, Gemini) and modeling' },
  { id: 18, name: 'Stripe API', category: 'Other', description: 'Payment gateway integration' },
];

export const mockEmployees = [
  { 
    id: 101, 
    name: 'Sarah Khan', 
    email: 'sarah.k@softwarehouse.com', 
    designation: 'Senior Full-Stack Developer', 
    department: 'Web Development', 
    experience: '6 Years', 
    availability: 'Available', 
    status: 'Active', 
    profile_summary: 'Specialist in full-stack Node/React applications with AWS cloud deployment expertise.',
    skills: [
      { skill_id: 1, name: 'JavaScript', proficiency_level: 'Expert', years_of_experience: 6 },
      { skill_id: 2, name: 'TypeScript', proficiency_level: 'Advanced', years_of_experience: 4 },
      { skill_id: 5, name: 'React.js', proficiency_level: 'Expert', years_of_experience: 5 },
      { skill_id: 9, name: 'Node.js', proficiency_level: 'Expert', years_of_experience: 5 },
      { skill_id: 12, name: 'MongoDB', proficiency_level: 'Advanced', years_of_experience: 4 },
      { skill_id: 15, name: 'AWS', proficiency_level: 'Advanced', years_of_experience: 3 }
    ]
  },
  { 
    id: 102, 
    name: 'Zeeshan Ali', 
    email: 'zeeshan.a@softwarehouse.com', 
    designation: 'MERN Developer', 
    department: 'Web Development', 
    experience: '4 Years', 
    availability: 'Busy', 
    status: 'Active', 
    profile_summary: 'Focused on high-performance single page web applications and custom database design.',
    skills: [
      { skill_id: 1, name: 'JavaScript', proficiency_level: 'Expert', years_of_experience: 4 },
      { skill_id: 5, name: 'React.js', proficiency_level: 'Expert', years_of_experience: 4 },
      { skill_id: 9, name: 'Node.js', proficiency_level: 'Advanced', years_of_experience: 3 },
      { skill_id: 12, name: 'MongoDB', proficiency_level: 'Advanced', years_of_experience: 3 },
      { skill_id: 7, name: 'Tailwind CSS', proficiency_level: 'Expert', years_of_experience: 4 }
    ]
  },
  { 
    id: 103, 
    name: 'Mariam Fatima', 
    email: 'mariam.f@softwarehouse.com', 
    designation: 'AI Solutions Engineer', 
    department: 'AI & Data Science', 
    experience: '3 Years', 
    availability: 'Available', 
    status: 'Active', 
    profile_summary: 'Expert in integrating large language models, prompt engineering, and building Python backend pipelines.',
    skills: [
      { skill_id: 3, name: 'Python', proficiency_level: 'Expert', years_of_experience: 3 },
      { skill_id: 11, name: 'Django', proficiency_level: 'Advanced', years_of_experience: 2 },
      { skill_id: 17, name: 'AI/ML Integration', proficiency_level: 'Expert', years_of_experience: 3 },
      { skill_id: 13, name: 'PostgreSQL', proficiency_level: 'Advanced', years_of_experience: 2 }
    ]
  },
  { 
    id: 104, 
    name: 'Hamza Noman', 
    email: 'hamza.n@softwarehouse.com', 
    designation: 'Junior Frontend Developer', 
    department: 'UI/UX Design', 
    experience: '1 Year', 
    availability: 'Available', 
    status: 'Active', 
    profile_summary: 'Enthusiastic beginner developer learning advanced components and user experiences.',
    skills: [
      { skill_id: 1, name: 'JavaScript', proficiency_level: 'Intermediate', years_of_experience: 1 },
      { skill_id: 5, name: 'React.js', proficiency_level: 'Intermediate', years_of_experience: 1 },
      { skill_id: 8, name: 'HTML & CSS', proficiency_level: 'Advanced', years_of_experience: 2 },
      { skill_id: 7, name: 'Tailwind CSS', proficiency_level: 'Advanced', years_of_experience: 1 }
    ]
  },
];

export const mockProjects = [
  {
    id: 201,
    project_name: 'E-commerce Payments Overhaul',
    client_name: 'VapeCart Inc.',
    description: 'Requires migrating existing storefront to a Next.js SEO friendly layout, adding custom user accounts, and connecting Stripe API payments.',
    source_type: 'PDF Upload',
    status: 'Assigned',
    priority: 'High',
    deadline: '2026-09-15',
    created_at: '2026-07-20T10:00:00Z',
    assigned_to: 'Sarah Khan'
  },
  {
    id: 202,
    project_name: 'Smart Document Summarizer Client',
    client_name: 'Apex Legal Corp.',
    description: 'Build a portal that accepts legal contracts (PDF), runs AI-based clause classification and summary using OpenAI/Gemini APIs, and exports structured reports.',
    source_type: 'DOCX Upload',
    status: 'Analyzed',
    priority: 'Critical',
    deadline: '2026-10-01',
    created_at: '2026-07-28T14:30:00Z',
    assigned_to: null
  },
  {
    id: 203,
    project_name: 'HR Portal Mockup',
    client_name: 'Local Tech Co.',
    description: 'Basic database management system CRUD with employee forms.',
    source_type: 'Plain Text Input',
    status: 'Received',
    priority: 'Normal',
    deadline: '2026-11-20',
    created_at: '2026-07-28T22:00:00Z',
    assigned_to: null
  },
  {
    id: 204,
    project_name: 'Customer Support Bot Integration',
    client_name: 'FinBank Co.',
    description: 'Integrates secure banking questions vector store with OpenAI API.',
    source_type: 'Plain Text Input',
    status: 'In Progress',
    priority: 'High',
    deadline: '2026-08-30',
    created_at: '2026-07-15T09:00:00Z',
    assigned_to: 'Mariam Fatima'
  }
];

export const mockAIAnalyses = {
  // Project 202
  202: {
    id: 501,
    project_id: 202,
    project_type: 'AI-Powered Text Analytics Platform',
    summary: 'A secure legal document analyzer that parses PDF/Word files, extracts text, performs metadata parsing via Gemini API, and allows download of standardized reports.',
    complexity: 'High (Complex AI prompts & document parsing requirements)',
    structured_requirements: {
      programmingLanguages: ['Python', 'TypeScript'],
      frameworks: ['React.js', 'Next.js', 'Django'],
      databases: ['PostgreSQL'],
      tools: ['AI/ML Integration', 'Docker'],
      skills: ['Document Processing', 'REST APIs', 'JWT Security'],
      experienceRequired: '3+ Years'
    },
    raw_ai_response: '{ "projectType": "AI-Powered Text Analytics Platform", "summary": "...", "complexity": "High", "programmingLanguages": ["Python", "TypeScript"], "frameworks": ["React.js", "Next.js", "Django"], "databases": ["PostgreSQL"], "tools": ["AI/ML Integration", "Docker"] }',
    created_at: '2026-07-28T14:40:00Z'
  }
};

export const mockRecommendations = {
  // Recommendations for Project 202
  202: [
    {
      id: 901,
      project_id: 202,
      employee_id: 103, // Mariam Fatima
      name: 'Mariam Fatima',
      designation: 'AI Solutions Engineer',
      skills_score: 95,
      experience_score: 90,
      project_score: 85,
      availability_score: 100, // Available
      expertise_score: 95,
      overall_score: 93.5,
      rank: 1,
      matched_skills: ['Python', 'Django', 'AI/ML Integration', 'PostgreSQL'],
      missing_skills: ['Next.js', 'TypeScript'],
      workload: '0 active projects (Available)',
      reason: 'Perfect match for core AI/ML integrations and Python backend specifications.'
    },
    {
      id: 902,
      project_id: 202,
      employee_id: 101, // Sarah Khan
      name: 'Sarah Khan',
      designation: 'Senior Full-Stack Developer',
      skills_score: 80,
      experience_score: 95,
      project_score: 90,
      availability_score: 100, // Available
      expertise_score: 90,
      overall_score: 87.5,
      rank: 2,
      matched_skills: ['TypeScript', 'React.js', 'Next.js'],
      missing_skills: ['Python', 'Django', 'AI/ML Integration'],
      workload: '1 active project (Available)',
      reason: 'High overall software engineering experience, has complete coverage of Next.js frontend requirements.'
    },
    {
      id: 903,
      project_id: 202,
      employee_id: 102, // Zeeshan Ali
      name: 'Zeeshan Ali',
      designation: 'MERN Developer',
      skills_score: 60,
      experience_score: 75,
      project_score: 70,
      availability_score: 20, // Busy
      expertise_score: 80,
      overall_score: 59.0,
      rank: 3,
      matched_skills: ['React.js'],
      missing_skills: ['Python', 'Django', 'PostgreSQL', 'AI/ML Integration'],
      workload: '2 active projects (Busy)',
      reason: 'Limited tech stack overlap and currently fully occupied on client workloads.'
    }
  ]
};

export const mockAssignments = [
  { id: 301, project_id: 201, employee_id: 101, employee_name: 'Sarah Khan', project_name: 'E-commerce Payments Overhaul', assigned_by: 'Momina Admin', assigned_at: '2026-07-20T10:15:00Z', status: 'Assigned' },
  { id: 302, project_id: 204, employee_id: 103, employee_name: 'Mariam Fatima', project_name: 'Customer Support Bot Integration', assigned_by: 'Aina Admin', assigned_at: '2026-07-16T11:00:00Z', status: 'In Progress' }
];
