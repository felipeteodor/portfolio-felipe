// ─── Profile ──────────────────────────────────────────────────────────────────
export interface Profile {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  whatsapp: string;
  resumeUrl: string;
  about: string;
}

// ─── Skills ───────────────────────────────────────────────────────────────────
export interface Skill {
  name: string;
  level?: number; // 0-100
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

// ─── Experience ───────────────────────────────────────────────────────────────
export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  activities: string[];
  results: string[];
  current?: boolean;
}

// ─── Certification ────────────────────────────────────────────────────────────
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  credentialUrl?: string;
  logo?: string;
  status: "active" | "in-progress" | "planned";
}

// ─── Project ──────────────────────────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  result: string;
  githubUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
  category: "network" | "security" | "infra" | "cloud" | "automation";
  featured?: boolean;
}

// ─── Stat ─────────────────────────────────────────────────────────────────────
export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  icon: string;
}

// ─── HomeLab ──────────────────────────────────────────────────────────────────
export interface LabDevice {
  name: string;
  type: string;
  specs?: string;
  icon: string;
}

export interface HomeLab {
  devices: LabDevice[];
  topology: string; // SVG or description
}
