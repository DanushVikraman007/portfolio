export interface Contact {
  phone: string;
  email: string;
  linkedin: string;
  github: string;
}

export interface Education {
  degree: string;
  school: string;
  grade: string;
}

export interface Project {
  title: string;
  desc: string;
  tools: string[];
  link?: string;
}

export interface Skills {
  technical: string[];
  languages: string[];
  tools: string[];
}

export interface PortfolioData {
  name: string;
  contact: Contact;
  summary: string;
  education: Education[];
  projects: Project[];
  skills: Skills;
  certifications: string[];
  extracurricular: string[];
}

export type SectionName = 'header' | 'education' | 'projects' | 'skills' | 'certifications' | 'extracurricular';
