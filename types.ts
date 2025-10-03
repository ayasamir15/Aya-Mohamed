
import React from 'react';

export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  projectUrl: string;
}

export interface Skill {
  name: string;
  icon: React.ReactNode;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: React.ReactNode;
}

export interface PortfolioData {
  name: string;
  title: string;
  email: string;
  bio: string;
  projects: Project[];
  skills: Skill[];
  socials: SocialLink[];
}
