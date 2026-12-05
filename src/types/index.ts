export interface Project {
  id: string;
  name: string;
  tagline: string;
  overview: string;
  problem: string;
  features: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  badge?: string;
  stats?: { label: string; value: string }[];
  accentColor?: string;
  category: 'Full-Stack' | 'AI & Autonomous' | 'Web App';
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    icon?: string;
    tags?: string[];
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  partner?: string;
  details?: string[];
  coursework: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  credentialId?: string;
  verificationUrl?: string;
  previewUrl?: string;
  mediaType?: 'image' | 'pdf';
  description: string;
  tags: string[];
  badge?: string;
}

