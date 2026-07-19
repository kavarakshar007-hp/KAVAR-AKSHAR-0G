export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'technical' | 'soft';
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  tag?: string;
  details?: string[];
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
}
