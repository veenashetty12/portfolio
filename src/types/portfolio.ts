export type SkillStatus = "production" | "exploring";

export type SkillCategory =
  | "Programming"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Tools";

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  status: SkillStatus;
  summary: string;
  projects: string[];
}

export interface ArchitectureNode {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  architecture?: ArchitectureNode[];
  statusNote?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  rank: string;
  year: string;
  category: "CTF" | "Competitive Coding";
  description: string;
  highlights: string[];
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: "Education" | "Engineering" | "Competition" | "Research";
  summary: string;
  details: string[];
}

export interface ResearchStage {
  id: string;
  step: string;
  title: string;
  status: "Implemented in Prototype" | "Ongoing Research";
  description: string;
  mechanisms: string[];
}

export interface PhilosophyPrinciple {
  number: string;
  title: string;
  summary: string;
  practice: string;
}

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "LeetCode";
  href: string;
  handle: string;
}
