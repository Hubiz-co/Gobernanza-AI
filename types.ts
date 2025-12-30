export interface Prompt {
  id: number;
  title: string;
  category: string;
  content: string;
  tags: string[];
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  adoption: number;
  status: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export type TabId = 'home' | 'dashboard' | 'prompts' | 'team' | 'governance';

export interface GovernanceRule {
  title: string;
  desc: string;
  icon: 'ShieldCheck' | 'Users' | 'Search';
}

export type UserRole = 'admin' | 'user';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}