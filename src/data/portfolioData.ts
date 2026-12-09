import type { Project, SkillCategory, ExperienceItem, EducationItem } from '../types';

export const PERSONAL_INFO = {
  name: 'NEELA SAI KUMAR',
  fullName: 'Neela Sai Kumar',
  shortIdentity: 'NSK',
  title: 'B.Tech Computer Science & Engineering student',
  specialization: 'Generative AI Specialization',
  role: 'Full-Stack Developer',
  subtitle: 'B.Tech CSE — Generative AI • Full-Stack Developer',
  tagline: "I'm Neela Sai Kumar, a second-year Computer Science and Engineering student specializing in Generative AI. I enjoy building full-stack applications, exploring modern web technologies and using AI-assisted development to solve practical problems.",
  availability: 'Available for Engineering Roles & Internships',
  email: 'neelasaikumar2020@gmail.com',
  phone: '+91 89779 55040',
  whatsapp: 'https://wa.me/918977955040?text=Hi%20Sai%20Kumar,%20I%20viewed%20your%20portfolio',
  location: 'Hyderabad, Telangana, India',
  profileImage: '/profile_dev.png',
  github: 'https://github.com/SAIKUMAR-31-TECH',
  linkedin: 'https://www.linkedin.com/in/neela-sai-kumar-733869371/',
  portfolioUrl: 'https://neelasaikumar.dev',
  resumeUrl: '/Neela_Sai_Kumar_Resume.pdf',
  institution: 'Aurora Higher Education and Research Academy',
  department: 'Computer Science & Engineering (Generative AI Specialization)',
  collaboration: 'NIAT Collaborated',
  bioParagraphs: [
    "I'm Neela Sai Kumar, a second-year Computer Science and Engineering student specializing in Generative AI. I enjoy building full-stack applications, exploring modern web technologies and using AI-assisted development to solve practical problems.",
    "Pursuing my B.Tech at Aurora Higher Education and Research Academy in collaboration with NIAT, I combine solid algorithmic foundations with hands-on full-stack development, database architecture, and Generative AI tools to accelerate development and deliver dependable software solutions."
  ],
  strengths: [
    {
      title: 'Algorithmic Problem Solving',
      description: 'Strong foundation in Data Structures, Object-Oriented Programming, and algorithmic analysis to architect efficient and scalable code.'
    },
    {
      title: 'Full-Stack Engineering',
      description: 'End-to-end expertise spanning responsive React frontends, robust Express.js RESTful APIs, and relational/document databases (MongoDB & MySQL).'
    },
    {
      title: 'AI-Assisted Development',
      description: 'Leveraging Generative AI, prompt engineering, and modern AI developer tools to accelerate engineering velocity and solve practical problems.'
    },
    {
      title: 'Hands-on Application Development',
      description: 'Delivering practical, well-tested, and containerized web applications deployed seamlessly across Vercel, Render, and cloud platforms.'
    },
    {
      title: 'Continuous Learning',
      description: 'Consistently deepening expertise across modern web stacks, database management systems, and emerging AI technologies with persistent curiosity.'
    }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Web Development',
    description: 'Modern frontend and backend frameworks for responsive, interactive web applications',
    skills: [
      { name: 'HTML', tags: ['Semantic Markup', 'Accessibility', 'Standards'] },
      { name: 'CSS', tags: ['Responsive Styling', 'Flexbox & Grid', 'Layouts'] },
      { name: 'JavaScript', tags: ['DOM Manipulation', 'Event-Driven', 'Full-Stack'] },
      { name: 'React', tags: ['Component Architecture', 'Hooks', 'Virtual DOM'] },
      { name: 'Node.js', tags: ['Backend Runtime', 'Asynchronous I/O', 'Servers'] },
      { name: 'Express.js', tags: ['RESTful APIs', 'Middleware', 'Route Handlers'] }
    ]
  },
  {
    title: 'Databases',
    description: 'Document and relational persistence architectures for reliable data management',
    skills: [
      { name: 'MongoDB', tags: ['NoSQL', 'Document Storage', 'Flexible Schemas'] },
      { name: 'MySQL', tags: ['Relational Modeling', 'ACID Transactions', 'Foreign Keys'] },
      { name: 'Supabase', tags: ['Postgres', 'Auth', 'Realtime'] },
      { name: 'DBMS', tags: ['Database Normalization', 'Indexing', 'Data Integrity'] }
    ]
  },
  {
    title: 'CS Fundamentals',
    description: 'Foundational principles of computer science, algorithmic complexity, and clean code',
    skills: [
      { name: 'Data Structures', tags: ['Arrays', 'Trees', 'Graphs', 'Linked Lists'] },
      { name: 'Object-Oriented Programming', tags: ['Encapsulation', 'Inheritance', 'Polymorphism'] },
      { name: 'Problem Solving', tags: ['Algorithmic Logic', 'Edge Case Analysis', 'Optimization'] }
    ]
  },
  {
    title: 'Tools & Platforms',
    description: 'Essential developer tools, version control, and production cloud deployment platforms',
    skills: [
      { name: 'Git', tags: ['Version Control', 'Branch Management', 'Collaboration'] },
      { name: 'GitHub', tags: ['Code Hosting', 'CI/CD Pipelines', 'Open Source'] },
      { name: 'VS Code', tags: ['Integrated Debugging', 'Extensions', 'Development'] },
      { name: 'Postman', tags: ['API Testing', 'Endpoint Validation', 'Payload Inspection'] },
      { name: 'Vercel', tags: ['Frontend Hosting', 'Global Edge CDN', 'Fast Deployments'] },
      { name: 'Render', tags: ['Cloud Backend Hosting', 'API Services', 'Continuous Delivery'] }
    ]
  },
  {
    title: 'AI & Design',
    description: 'Generative AI tools, prompt engineering workflows, and UI/UX design software',
    skills: [
      { name: 'Generative AI', tags: ['AI Workflows', 'LLM Acceleration', 'Practical Solutions'] },
      { name: 'Prompt Engineering', tags: ['Structured Context', 'Few-Shot', 'AI Efficiency'] },
      { name: 'ChatGPT', tags: ['AI-Assisted Development', 'Code Synthesis', 'Problem Deconstruction'] },
      { name: 'Figma', tags: ['UI/UX Prototyping', 'Component Layouts', 'Visual Design'] }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'viksit-civifix',
    name: 'Viksit Civifix',
    tagline: 'Smart Civic Resolution Platform',
    overview: 'A full-stack civic issue reporting platform that enables citizens to report local problems and government or department users to manage and track resolutions.',
    problem: 'Local communities face persistent civic infrastructure hazards with zero transparent feedback, while municipal departments lack streamlined role-based dispatching and automated issue tracking.',
    features: [
      'Built a full-stack civic issue reporting platform enabling citizens to report local problems and government/department users to manage and track resolutions',
      'Designed a MongoDB/Mongoose data model and implemented RESTful APIs with Express.js to support role-based issue tracking workflows',
      'Implemented authentication separating citizen and government/department access',
      'Built transparent lifecycle stages: Reported, Under Review, Dispatched, and Resolved with status indicators',
      'Deployed application in production using Vercel (frontend) and Render (backend services)'
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    liveUrl: 'https://viksit-citizen.vercel.app/',
    badge: 'Civic Governance Platform',
    stats: [
      { label: 'Architecture', value: 'Full-Stack MERN' },
      { label: 'Access Control', value: 'Citizen & Govt Portals' },
      { label: 'Cloud Hosting', value: 'Vercel + Render' }
    ],
    accentColor: '#E07A38',
    category: 'Full-Stack'
  },
  {
    id: 'employee-attendance',
    name: 'Employee Attendance Tracking System',
    tagline: 'Enterprise Attendance Dashboard & Analytics',
    overview: 'A high-performance employee attendance tracking and workforce analytics platform engineered with React, Vite, and Chart.js for real-time reporting.',
    problem: 'Manual workforce tracking leads to logging inaccuracies, delayed payroll computation, and lack of visual analytics for departmental attendance patterns.',
    features: [
      'Engineered interactive employee attendance marking interface with check-in, check-out, and status tagging',
      'Built dynamic attendance analytics dashboards utilizing Chart.js to visualize daily, weekly, and monthly trends',
      'Implemented real-time filtering, search capabilities, and department-wise attendance summaries',
      'Optimized component rendering with React and Vite for sub-second UI interactions',
      'Developed comprehensive reporting modules and technical documentation for enterprise deployment'
    ],
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Chart.js', 'JavaScript'],
    liveUrl: 'https://github.com/SAIKUMAR-31-TECH',
    badge: 'Enterprise Workforce System',
    stats: [
      { label: 'Frontend', value: 'React 19 + Vite' },
      { label: 'Visualization', value: 'Chart.js Dynamic' },
      { label: 'Styling', value: 'Tailwind CSS' }
    ],
    accentColor: '#B17A48',
    category: 'Full-Stack'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'skdiv-internship',
    role: 'Frontend Developer Intern',
    organization: 'SKDIV Industries Pvt. Ltd.',
    location: 'Hyderabad, Telangana, India',
    period: 'June 2026',
    type: 'Industry Internship',
    responsibilities: [
      'Completed a one-month Frontend Developer internship building a real-world web application under the guidance of a company mentor and internal TA.',
      'Built and deployed a frontend-only Employee Attendance Tracking System (React, Vite, Tailwind CSS, Chart.js) with dashboard, attendance marking, and analytics modules.',
      'Delivered project documentation including a presentation and detailed internship report.',
      'Developed website/demo web solutions for school and business use cases, covering frontend design, backend integration and deployment.'
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Chart.js', 'JavaScript', 'Git'],
    contributions: [
      'Built and deployed a frontend-only Employee Attendance Tracking System',
      'Developed dashboard functionality and interactive attendance marking',
      'Developed dynamic analytics modules using Chart.js',
      'Delivered project documentation including presentation and detailed internship report'
    ]
  }
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'aurora-btech',
    institution: 'Aurora Higher Education and Research Academy',
    degree: 'B.Tech in Computer Science and Engineering (Generative AI Specialization)',
    period: '2025 — 2029',
    partner: 'In collaboration with NIAT (NxtWave of Innovation in Advanced Technologies)',
    details: [
      'NIAT Collaborated Program in Advanced Technologies and Generative AI',
      'Rigorous academic curriculum focusing on core Computer Science principles, Data Structures, Algorithms, and specialized Generative AI engineering',
      'Hands-on laboratory training and project coursework covering relational and NoSQL databases, modern web development, and object-oriented systems'
    ],
    coursework: [
      'C++',
      'Data Structures',
      'OOP',
      'DBMS',
      'SQL',
      'Web Development',
      'Generative AI'
    ]
  }
];
