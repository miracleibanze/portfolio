import { model, models, Schema } from "mongoose";
import type {
  PortfolioContact,
  PortfolioData,
  PortfolioFeature,
  PortfolioProject,
  PortfolioSkill,
} from "@/lib/types";

type PortfolioRecord = PortfolioData & { _id: string };

const ProfileSchema = new Schema<PortfolioData["profile"]>(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    eyebrow: { type: String, required: true },
    description: { type: String, required: true },
    footerBlurb: { type: String, required: true },
    resumeUrl: { type: String, required: true },
    portraitUrl: { type: String, required: true },
  },
  { _id: false },
);

const ProjectSchema = new Schema<PortfolioProject>(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    longDescription: { type: String, default: "" },
    problemSolved: { type: [String], default: [] },
    imageUrl: { type: String, default: "" },
    projectUrl: { type: String, default: "" },
    repositoryUrl: { type: String, default: "" },
    technologies: { type: [String], required: true, default: [] },
  },
  { _id: false },
);

const SkillSchema = new Schema<PortfolioSkill>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    iconUrl: { type: String},
    description: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    problemSolved: { type: [String], default: [] },
    projects: { type: [String], default: [] },
  },
  { _id: false },
);

const FeatureSchema = new Schema<PortfolioFeature>(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { _id: false },
);

const ContactSchema = new Schema<PortfolioContact>(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    value: { type: String, required: true },
    href: { type: String, required: true },
    icon: {
      type: String,
      enum: ["email", "phone", "location", "github", "instagram", "twitter", "whatsapp"],
      required: true,
    },
  },
  { _id: false },
);

const PortfolioSchema = new Schema<PortfolioRecord>(
  {
    _id: { type: String, default: "main" },
    profile: { type: ProfileSchema, required: true },
    projects: { type: [ProjectSchema], required: true, default: [] },
    skills: { type: [SkillSchema], required: true, default: [] },
    features: { type: [FeatureSchema], required: true, default: [] },
    contacts: { type: [ContactSchema], required: true, default: [] },
  },
  { timestamps: true, versionKey: false, collection: "Portfolio" },
);

export const PortfolioModel =
  models.Portfolio ?? model<PortfolioRecord>("Portfolio", PortfolioSchema);
