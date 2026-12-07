import { StaticImageData } from 'next/image';
  
export type PortfolioProfile = {
  name: string;
  role: string;
  eyebrow: string;
  description: string;
  footerBlurb: string;
  resumeUrl: string;
  portraitUrl: string;
};

export type PortfolioProject = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | StaticImageData;
  projectUrl: string;
  repositoryUrl: string;
  technologies: string[];
};

export type PortfolioSkill = {
  id: string;
  name: string;
  category: string;
  iconUrl?: string;
  description: string;
  highlights: string[];
  problemSolved: string;
  projects: string[];
};

export type PortfolioFeature = {
  id: string;
  title: string;
  description: string;
};

export type PortfolioContact = {
  id: string;
  title: string;
  value: string;
  href: string;
  icon:
    | "email"
    | "phone"
    | "location"
    | "github"
    | "instagram"
    | "twitter"
    | "whatsapp";
};

export type PortfolioData = {
  profile: PortfolioProfile;
  projects: PortfolioProject[];
  skills: PortfolioSkill[];
  features: PortfolioFeature[];
  contacts: PortfolioContact[];
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  submittedAt: string;
  read: boolean;
};

export type AdminData = {
  portfolio: PortfolioData;
  messages: ContactMessage[];
  storageAvailable: boolean;
};
