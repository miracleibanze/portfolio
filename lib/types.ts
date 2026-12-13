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
  longDescription: string;
  problemSolved: string[];
  imageUrl: string;
  projectUrl: string;
  repositoryUrl: string;
  technologies: string[];
};

export type PortfolioProjectSummary = Pick<
  PortfolioProject,
  | "id"
  | "title"
  | "description"
  | "imageUrl"
  | "projectUrl"
  | "repositoryUrl"
  | "technologies"
>;

export type PortfolioSkill = {
  id: string;
  name: string;
  category: string;
  iconUrl?: string;
  description: string;
  highlights: string[];
  problemSolved: string[];
  projects: string[];
};

export type PortfolioSkillSummary = Pick<
  PortfolioSkill,
  "id" | "name" | "category" | "iconUrl" | "description"
>;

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

export type PortfolioSummary = {
  profile: PortfolioProfile;
  projects: PortfolioProjectSummary[];
  skills: PortfolioSkillSummary[];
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
