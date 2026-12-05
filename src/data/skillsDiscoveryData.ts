export interface TechnologyItem {
  id: string;
  name: string;
  role: string;
  description: string;
  highlights: string[];
  tags: string[];
  iconKey: string;
}

export interface SkillCategoryDefinition {
  id: string;
  indexStr: string;
  title: string;
  subtitle: string;
  description: string;
  themeColor: string;
  ambientHex: number;
  accentHex: number;
  environmentType: 'frontend' | 'database' | 'tools' | 'ai-design';
  imageSrc: string;
  imageAlt: string;
  technologies: TechnologyItem[];
}

export const SKILL_DISCOVERY_CATEGORIES: SkillCategoryDefinition[] = [
  {
    id: 'web-dev',
    indexStr: '01',
    title: 'Web Development',
    subtitle: 'Responsive Interfaces & Scalable Backend Services',
    description: 'Full-stack engineering stack spanning responsive frontends, server runtimes, and RESTful API endpoints.',
    themeColor: '#E07A38',
    ambientHex: 0x1a0b05,
    accentHex: 0xe07a38,
    environmentType: 'frontend',
    imageSrc: '/skills/frontend.jpg',
    imageAlt: '3D full-stack web interface and server node visualization',
    technologies: [
      {
        id: 'html',
        name: 'HTML',
        role: 'Semantic Document Structure',
        description: 'Semantic markup creating accessible, SEO-optimized structural skeletons for web interfaces.',
        highlights: [
          'Modern semantic elements and accessible hierarchy',
          'Cross-browser structure standard compliance'
        ],
        tags: ['HTML5', 'Accessibility'],
        iconKey: 'layers'
      },
      {
        id: 'css',
        name: 'CSS',
        role: 'Responsive Styling & Layouts',
        description: 'Responsive styling using Flexbox, CSS Grid, and modern layout techniques.',
        highlights: [
          'Responsive design across mobile, tablet, and desktop',
          'Custom animations and visual styling'
        ],
        tags: ['CSS3', 'Flexbox & Grid'],
        iconKey: 'layers'
      },
      {
        id: 'js-web',
        name: 'JavaScript',
        role: 'Interactive Web Logic',
        description: 'Client-side interactivity, DOM manipulation, asynchronous fetching, and event handling.',
        highlights: [
          'Dynamic UI updates and client-side state handling',
          'RESTful API integration and JSON payloads'
        ],
        tags: ['ES6+', 'Async'],
        iconKey: 'code'
      },
      {
        id: 'react',
        name: 'React',
        role: 'Component-Based UI Architecture',
        description: 'Declarative component architecture using functional components, custom hooks, and state management.',
        highlights: [
          'Modular component design and reusability',
          'Virtual DOM rendering and responsive routing'
        ],
        tags: ['Hooks', 'Components'],
        iconKey: 'cpu'
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        role: 'Asynchronous Server Runtime',
        description: 'Event-driven JavaScript runtime executing backend services and asynchronous I/O operations.',
        highlights: [
          'Non-blocking event-driven backend service architecture',
          'Seamless integration with Express.js and databases'
        ],
        tags: ['Runtime', 'Async I/O'],
        iconKey: 'server'
      },
      {
        id: 'express',
        name: 'Express.js',
        role: 'RESTful API Engineering',
        description: 'Backend framework providing modular routing, middleware pipelines, and structured REST endpoints.',
        highlights: [
          'RESTful API endpoint design and error handling',
          'Authentication middleware and request validation'
        ],
        tags: ['REST APIs', 'Middleware'],
        iconKey: 'server'
      }
    ]
  },
  {
    id: 'databases',
    indexStr: '02',
    title: 'Databases',
    subtitle: 'Document & Relational Persistence Architectures',
    description: 'Data persistence solutions covering document NoSQL collections and structured relational schemas.',
    themeColor: '#C87536',
    ambientHex: 0x190a04,
    accentHex: 0xc87536,
    environmentType: 'database',
    imageSrc: '/skills/database.jpg',
    imageAlt: '3D database clusters and relational data structures',
    technologies: [
      {
        id: 'mongodb',
        name: 'MongoDB',
        role: 'Document NoSQL Database',
        description: 'Flexible document database utilizing JSON-like collections for full-stack applications.',
        highlights: [
          'Schema design and data modeling using Mongoose ODM',
          'CRUD operations and aggregation pipelines'
        ],
        tags: ['NoSQL', 'Mongoose'],
        iconKey: 'database'
      },
      {
        id: 'mysql',
        name: 'MySQL',
        role: 'Relational Persistence',
        description: 'Structured relational database ensuring ACID transaction integrity and foreign key relations.',
        highlights: [
          'Structured schema definition and normalization',
          'Relational integrity and join optimization'
        ],
        tags: ['Relational DB', 'ACID'],
        iconKey: 'database'
      },
      {
        id: 'supabase',
        name: 'Supabase',
        role: 'Managed Postgres & Auth',
        description: 'Open-source Postgres backend providing row-level security, auth, and realtime subscriptions.',
        highlights: [
          'PostgreSQL relational storage and Auth policies',
          'Real-time event subscriptions for web apps'
        ],
        tags: ['Postgres', 'Auth & RLS'],
        iconKey: 'database'
      }
    ]
  },
  {
    id: 'tools-platforms',
    indexStr: '03',
    title: 'Tools & Platforms',
    subtitle: 'Version Control, Developer Workflows & Cloud Hosting',
    description: 'Industry-standard developer tooling, API testing, and production cloud deployment platforms.',
    themeColor: '#B17A48',
    ambientHex: 0x241208,
    accentHex: 0xb17a48,
    environmentType: 'tools',
    imageSrc: '/skills/tools.jpg',
    imageAlt: '3D developer tools, cloud deployment pipelines, and terminal consoles',
    technologies: [
      {
        id: 'git',
        name: 'Git',
        role: 'Version Control',
        description: 'Distributed version control managing code history, branches, and merges.',
        highlights: ['Branch management and merge resolution', 'Commit history tracking'],
        tags: ['Branching', 'Commits'],
        iconKey: 'wrench'
      },
      {
        id: 'github',
        name: 'GitHub',
        role: 'Cloud Repositories',
        description: 'Remote repository hosting for collaboration, pull requests, and CI deployment triggers.',
        highlights: ['Open-source collaboration', 'Automated cloud hosting integration'],
        tags: ['Collaboration', 'Repos'],
        iconKey: 'layers'
      },
      {
        id: 'vscode',
        name: 'VS Code',
        role: 'Primary IDE',
        description: 'Integrated debugging, terminal workflows, linting, and extensions.',
        highlights: ['Integrated debugging and Git tooling', 'High-velocity editor setup'],
        tags: ['Debugging', 'Tooling'],
        iconKey: 'code'
      },
      {
        id: 'postman',
        name: 'Postman',
        role: 'API Validation',
        description: 'Testing and documenting HTTP RESTful endpoints and JSON payload responses.',
        highlights: ['Endpoint verification and status checks', 'Auth header inspection'],
        tags: ['REST Testing', 'Payloads'],
        iconKey: 'server'
      },
      {
        id: 'vercel',
        name: 'Vercel',
        role: 'Frontend Edge Cloud',
        description: 'Automated frontend deployment with global CDN distribution.',
        highlights: ['Git-connected continuous deployment', 'Fast edge delivery'],
        tags: ['Frontend Hosting', 'CDN'],
        iconKey: 'server'
      },
      {
        id: 'render',
        name: 'Render',
        role: 'Backend Web Services',
        description: 'Cloud hosting for Node/Express backend services and live APIs.',
        highlights: ['Production API service deployments', 'Environment configuration'],
        tags: ['Backend Cloud', 'APIs'],
        iconKey: 'server'
      }
    ]
  },
  {
    id: 'ai-design',
    indexStr: '04',
    title: 'AI & Design',
    subtitle: 'Generative AI, Prompt Engineering & Prototyping',
    description: 'Generative AI tools and interface design workflows accelerating engineering velocity.',
    themeColor: '#FFB070',
    ambientHex: 0x2a1207,
    accentHex: 0xffb070,
    environmentType: 'ai-design',
    imageSrc: '/skills/backend.jpg',
    imageAlt: '3D neural network connections and generative design interfaces',
    technologies: [
      {
        id: 'gen-ai',
        name: 'Generative AI',
        role: 'AI-Assisted Workflows',
        description: 'Applying Generative AI techniques to accelerate full-stack development.',
        highlights: ['Generative AI specialization', 'Applied LLM workflows'],
        tags: ['LLM Workflows', 'AI Dev'],
        iconKey: 'cpu'
      },
      {
        id: 'prompt-eng',
        name: 'Prompt Engineering',
        role: 'Structured AI Context',
        description: 'Designing structured prompts and context for deterministic LLM outputs.',
        highlights: ['Few-shot and structured prompt design', 'Deterministic AI outputs'],
        tags: ['Few-Shot', 'Context'],
        iconKey: 'code'
      },
      {
        id: 'chatgpt',
        name: 'ChatGPT',
        role: 'AI Engineering Partner',
        description: 'Problem deconstruction, code synthesis, and rapid architectural prototyping.',
        highlights: ['Code synthesis and refactoring', 'Architecture ideation'],
        tags: ['Synthesis', 'Iteration'],
        iconKey: 'cpu'
      },
      {
        id: 'figma',
        name: 'Figma',
        role: 'UI/UX Prototyping',
        description: 'Wireframing responsive flows, layout systems, and interface mockups.',
        highlights: ['Responsive UI wireframing', 'Component prototyping'],
        tags: ['Wireframing', 'UI/UX'],
        iconKey: 'layers'
      }
    ]
  }
];
