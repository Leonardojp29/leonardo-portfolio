export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  type: string;
  startDate: string;
  endDate: string;
  duration: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  logo?: string;
}

export interface Skill {
  name: string;
  category: 'backend' | 'frontend' | 'database' | 'cloud' | 'devops' | 'other';
  level: 1 | 2 | 3 | 4 | 5;
  icon?: string;
  experience?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  category: 'backend' | 'fullstack' | 'infrastructure' | 'automation';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  readingTime: number;
  tags: string[];
  featured: boolean;
  slug: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  location: string;
  bio: string;
  avatar: string;
  resume: string;
  socialLinks: SocialLink[];
}