import { isValidObjectId } from "mongoose";
import { initialPortfolio } from "@/lib/constants";
import {
  connectToDatabase,
  isDatabaseUnavailableError,
  logDatabaseError,
} from "@/lib/mongodb";
import { ContactMessageModel } from "@/models/ContactMessage";
import { PortfolioModel } from "@/models/Portfolio";
import { PortfolioAssetModel } from "@/models/PortfolioAsset";
import { ProjectImageModel } from "@/models/ProjectImage";
import { getProjectImageApiUrl } from "@/lib/project-image-urls";
import {
  getPortfolioAssetUrl,
  type PortfolioAssetId,
} from "@/lib/portfolio-asset-urls";
import type {
  AdminData,
  ContactMessage,
  PortfolioContact,
  PortfolioData,
  PortfolioProject,
  PortfolioProjectSummary,
  PortfolioSkill,
  PortfolioSkillSummary,
  PortfolioSummary,
} from "@/lib/types";

export type {
  AdminData,
  ContactMessage,
  PortfolioContact,
  PortfolioData,
  PortfolioFeature,
  PortfolioProfile,
  PortfolioProject,
  PortfolioProjectSummary,
  PortfolioSkill,
  PortfolioSkillSummary,
  PortfolioSummary,
} from "@/lib/types";

export type ProjectDetailData = {
  project: PortfolioProject;
};

export type SkillDetailData = {
  skill: PortfolioSkill;
  projects: PortfolioProject[];
};

const contactIcons = new Set<PortfolioContact["icon"]>([
  "email",
  "phone",
  "location",
  "github",
  "instagram",
  "twitter",
  "whatsapp",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasText(value: unknown, maxLength: number): value is string {
  return typeof value === "string" && value.length <= maxLength;
}

function hasRequiredText(value: unknown, maxLength: number): value is string {
  return hasText(value, maxLength) && value.trim().length > 0;
}

function isSafeHref(value: unknown): value is string {
  return (
    typeof value === "string" &&
    (value === "" ||
      (value.startsWith("/") && !value.startsWith("//")) ||
      /^(https?:\/\/|mailto:|tel:)/i.test(value))
  );
}

function isImagePath(value: unknown): value is string {
  return (
    typeof value === "string" &&
    (value === "" ||
      (value.startsWith("/") && !value.startsWith("//")) ||
      /^https:\/\//i.test(value))
  );
}

function isTextArray(
  value: unknown,
  maxItemLength = 80,
): value is string[] {
  return (
    Array.isArray(value) &&
    value.length <= 30 &&
    value.every(
      (item) => typeof item === "string" && item.length <= maxItemLength,
    )
  );
}

function normalizeTextList(value: unknown): string[] {
  if (typeof value === "string") {
    const text = value.trim();
    return text ? [text] : [];
  }
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is string =>
      typeof item === "string" && item.trim().length > 0,
  );
}

export function isPortfolioData(value: unknown): value is PortfolioData {
  if (!isRecord(value) || !isRecord(value.profile)) return false;
  const { profile, projects, skills, features, contacts } = value;

  return (
    hasRequiredText(profile.name, 120) &&
    hasRequiredText(profile.role, 120) &&
    hasText(profile.eyebrow, 160) &&
    hasText(profile.description, 1000) &&
    hasText(profile.footerBlurb, 500) &&
    isSafeHref(profile.resumeUrl) &&
    isImagePath(profile.portraitUrl) &&
    Array.isArray(projects) &&
    projects.length <= 100 &&
    projects.every(
      (project) =>
        isRecord(project) &&
        hasText(project.id, 100) &&
        hasRequiredText(project.title, 160) &&
        hasText(project.description, 2000) &&
        hasText(project.longDescription, 6000) &&
        isTextArray(project.problemSolved, 3000) &&
        isImagePath(project.imageUrl) &&
        isSafeHref(project.projectUrl) &&
        isSafeHref(project.repositoryUrl) &&
        isTextArray(project.technologies),
    ) &&
    Array.isArray(skills) &&
    skills.length <= 200 &&
    skills.every(
      (skill) =>
        isRecord(skill) &&
        hasText(skill.id, 100) &&
        hasRequiredText(skill.name, 120) &&
        hasRequiredText(skill.category, 120) &&
        isImagePath(skill.iconUrl) &&
        hasText(skill.description, 2000) &&
        isTextArray(skill.highlights, 500) &&
        isTextArray(skill.problemSolved, 3000) &&
        isTextArray(skill.projects),
    ) &&
    Array.isArray(features) &&
    features.length <= 100 &&
    features.every(
      (feature) =>
        isRecord(feature) &&
        hasText(feature.id, 100) &&
        hasRequiredText(feature.title, 160) &&
        hasText(feature.description, 1000),
    ) &&
    Array.isArray(contacts) &&
    contacts.length <= 50 &&
    contacts.every(
      (contact) =>
        isRecord(contact) &&
        hasText(contact.id, 100) &&
        hasRequiredText(contact.title, 100) &&
        hasText(contact.value, 200) &&
        isSafeHref(contact.href) &&
        typeof contact.icon === "string" &&
        contactIcons.has(contact.icon as PortfolioContact["icon"]),
    )
  );
}

export function getInitialPortfolio(): PortfolioData {
  return structuredClone(initialPortfolio);
}

let fallbackWarningLogged = false;

function logFallbackOnce(error: unknown, context: string) {
  logDatabaseError(error, context);
  if (fallbackWarningLogged) return;
  fallbackWarningLogged = true;
  console.warn(
    "[portfolio] MongoDB is unavailable; serving default portfolio data from lib/constants.ts.",
  );
}

function normalizePortfolio(portfolio: PortfolioData): PortfolioData {
  return {
    ...portfolio,
    projects: portfolio.projects.map((project) => ({
      ...project,
      longDescription: project.longDescription || project.description,
      problemSolved: normalizeTextList(project.problemSolved),
      imageUrl: project.imageUrl ?? "",
      projectUrl: project.projectUrl ?? "",
      repositoryUrl: project.repositoryUrl ?? "",
      technologies: project.technologies ?? [],
    })),
    skills: portfolio.skills.map((skill) => ({
      ...skill,
      iconUrl: skill.iconUrl ?? "",
      description: skill.description || "",
      highlights: skill.highlights ?? [],
      problemSolved: normalizeTextList(skill.problemSolved),
      projects: skill.projects ?? [],
    })),
  };
}

async function applyUploadedProjectImages<
  T extends { id: string; imageUrl: string },
>(projects: T[]): Promise<T[]> {
  if (projects.length === 0) return projects;

  const uploadedImages = await ProjectImageModel.find({
    projectId: { $in: projects.map((project) => project.id) },
  })
    .select("projectId")
    .lean()
    .exec();
  const uploadedProjectIds = new Set(
    uploadedImages.map((image) => image.projectId),
  );

  return projects.map((project) =>
    uploadedProjectIds.has(project.id)
      ? { ...project, imageUrl: getProjectImageApiUrl(project.id) }
      : project,
  );
}

async function applyUploadedProfileAssets<T extends { profile: PortfolioData["profile"] }>(
  portfolio: T,
): Promise<T> {
  const uploadedAssets = await PortfolioAssetModel.find({
    assetId: { $in: ["profile-image", "resume"] },
  })
    .select("assetId")
    .lean()
    .exec();
  const uploadedAssetIds = new Set(
    uploadedAssets.map((asset) => asset.assetId as PortfolioAssetId),
  );

  return {
    ...portfolio,
    profile: {
      ...portfolio.profile,
      portraitUrl: uploadedAssetIds.has("profile-image")
        ? getPortfolioAssetUrl("profile-image")
        : portfolio.profile.portraitUrl,
      resumeUrl: uploadedAssetIds.has("resume")
        ? getPortfolioAssetUrl("resume")
        : portfolio.profile.resumeUrl,
    },
  };
}

async function getOrCreatePortfolio(): Promise<PortfolioData> {
  await connectToDatabase();
  await ensurePortfolioExists();
  const record = await PortfolioModel.findById("main").lean().exec();

  if (!record) {
    throw new Error("Portfolio document could not be loaded from MongoDB.");
  }

  const { _id, ...portfolio } = record;
  return normalizePortfolio(portfolio);
}

async function ensurePortfolioExists(): Promise<void> {
  const existing = await PortfolioModel.findById("main")
    .select("_id")
    .lean()
    .exec();
  if (existing) return;

  try {
    await PortfolioModel.create({ _id: "main", ...getInitialPortfolio() });
  } catch (error) {
    if (
      typeof error !== "object" ||
      error === null ||
      !("code" in error) ||
      error.code !== 11000
    ) {
      throw error;
    }
    const racedRecord = await PortfolioModel.findById("main")
      .select("_id")
      .lean()
      .exec();
    if (!racedRecord) throw error;
  }
}

export async function getPortfolioData(): Promise<PortfolioData> {
  try {
    return await applyUploadedProfileAssets(await getOrCreatePortfolio());
  } catch (error) {
    if (!isDatabaseUnavailableError(error)) throw error;
    logFallbackOnce(error, "loading public portfolio data");
    return normalizePortfolio(getInitialPortfolio());
  }
}

export async function getPortfolioSummary(): Promise<PortfolioSummary> {
  try {
    await connectToDatabase();
    await ensurePortfolioExists();
    const [summary] = await PortfolioModel.aggregate<PortfolioSummary>([
      { $match: { _id: "main" } },
      {
        $project: {
          _id: 0,
          profile: 1,
          projects: {
            $map: {
              input: { $ifNull: ["$projects", []] },
              as: "project",
              in: {
                id: "$$project.id",
                title: "$$project.title",
                description: "$$project.description",
                imageUrl: "$$project.imageUrl",
                projectUrl: "$$project.projectUrl",
                repositoryUrl: "$$project.repositoryUrl",
                technologies: "$$project.technologies",
              },
            },
          },
          skills: {
            $map: {
              input: { $ifNull: ["$skills", []] },
              as: "skill",
              in: {
                id: "$$skill.id",
                name: "$$skill.name",
                category: "$$skill.category",
                iconUrl: "$$skill.iconUrl",
                description: "$$skill.description",
              },
            },
          },
          features: 1,
          contacts: 1,
        },
      },
    ]).exec();

    if (!summary) {
      throw new Error("Portfolio summary could not be loaded from MongoDB.");
    }
    const summaryWithAssets = await applyUploadedProfileAssets(summary);
    return {
      ...summaryWithAssets,
      projects: await applyUploadedProjectImages(summary.projects),
    };
  } catch (error) {
    if (!isDatabaseUnavailableError(error)) throw error;
    logFallbackOnce(error, "loading public portfolio summary");
    const portfolio = normalizePortfolio(getInitialPortfolio());
    return {
      profile: portfolio.profile,
      projects: portfolio.projects.map(
        ({
          id,
          title,
          description,
          imageUrl,
          projectUrl,
          repositoryUrl,
          technologies,
        }) => ({
          id,
          title,
          description,
          imageUrl,
          projectUrl,
          repositoryUrl,
          technologies,
        }),
      ),
      skills: portfolio.skills.map(
        ({ id, name, category, iconUrl, description }) => ({
          id,
          name,
          category,
          iconUrl,
          description,
        }),
      ),
      features: portfolio.features,
      contacts: portfolio.contacts,
    };
  }
}

export async function getProjectDetail(
  id: string,
): Promise<ProjectDetailData | null> {
  try {
    await connectToDatabase();
    await ensurePortfolioExists();
    const [result] = await PortfolioModel.aggregate<{ projects: PortfolioProject[] }>([
      { $match: { _id: "main" } },
      {
        $project: {
          projects: {
            $filter: {
              input: { $ifNull: ["$projects", []] },
              as: "project",
              cond: { $eq: ["$$project.id", id] },
            },
          },
        },
      },
    ]).exec();
    const project = result?.projects[0];
    if (!project) return null;
    const normalizedProject = normalizePortfolio({
      ...getInitialPortfolio(),
      projects: [project],
    }).projects[0];
    const [projectWithImage] = await applyUploadedProjectImages([
      normalizedProject,
    ]);
    return {
      project: projectWithImage,
    };
  } catch (error) {
    if (!isDatabaseUnavailableError(error)) throw error;
    logFallbackOnce(error, "loading project details");
    const project = normalizePortfolio(getInitialPortfolio()).projects.find(
      (item) => item.id === id,
    );
    return project ? { project } : null;
  }
}

export async function getSkillDetail(
  id: string,
): Promise<SkillDetailData | null> {
  try {
    await connectToDatabase();
    await ensurePortfolioExists();
    const [result] = await PortfolioModel.aggregate<{
      skill: PortfolioSkill;
      projects: PortfolioProject[];
    }>([
      { $match: { _id: "main" } },
      {
        $project: {
          skill: {
            $arrayElemAt: [
              {
                $filter: {
                  input: { $ifNull: ["$skills", []] },
                  as: "skill",
                  cond: { $eq: ["$$skill.id", id] },
                },
              },
              0,
            ],
          },
        },
      },
      {
        $project: {
          skill: 1,
          projects: {
            $filter: {
              input: { $ifNull: ["$projects", []] },
              as: "project",
              cond: { $in: ["$$project.id", { $ifNull: ["$skill.projects", []] }] },
            },
          },
        },
      },
    ]).exec();

    if (!result?.skill) return null;
    const normalized = normalizePortfolio({
      ...getInitialPortfolio(),
      skills: [result.skill],
      projects: result.projects,
    });
    return {
      skill: normalized.skills[0],
      projects: await applyUploadedProjectImages(normalized.projects),
    };
  } catch (error) {
    if (!isDatabaseUnavailableError(error)) throw error;
    logFallbackOnce(error, "loading skill details");
    const portfolio = normalizePortfolio(getInitialPortfolio());
    const skill = portfolio.skills.find((item) => item.id === id);
    if (!skill) return null;
    return {
      skill,
      projects: portfolio.projects.filter((project) =>
        skill.projects.includes(project.id),
      ),
    };
  }
}

export async function getAdminData(): Promise<AdminData> {
  try {
    await connectToDatabase();
    const [portfolio, messageRecords] = await Promise.all([
      getOrCreatePortfolio(),
      ContactMessageModel.find()
        .sort({ submittedAt: -1 })
        .limit(500)
        .lean()
        .exec(),
    ]);
    const messages: ContactMessage[] = messageRecords.map((record) => ({
      id: record._id.toString(),
      name: record.name,
      email: record.email,
      phone: record.phone,
      message: record.message,
      submittedAt: record.submittedAt.toISOString(),
      read: record.read,
    }));
    return { portfolio, messages, storageAvailable: true };
  } catch (error) {
    if (!isDatabaseUnavailableError(error)) throw error;
    logFallbackOnce(error, "loading admin data");
    return {
      portfolio: getInitialPortfolio(),
      messages: [],
      storageAvailable: false,
    };
  }
}

export async function savePortfolioData(
  portfolio: PortfolioData,
): Promise<void> {
  await connectToDatabase();
  const record = await PortfolioModel.findByIdAndUpdate(
    "main",
    { $set: portfolio },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).exec();
  if (!record) {
    throw new Error("Portfolio changes could not be saved to MongoDB.");
  }
  await ProjectImageModel.deleteMany({
    projectId: { $nin: portfolio.projects.map((project) => project.id) },
  }).exec();
}

export async function saveContactMessage(
  message: Omit<ContactMessage, "id" | "submittedAt" | "read">,
): Promise<ContactMessage> {
  await connectToDatabase();
  const record = await ContactMessageModel.create(message);
  return {
    id: record._id.toString(),
    name: record.name,
    email: record.email,
    phone: record.phone,
    message: record.message,
    submittedAt: record.submittedAt.toISOString(),
    read: record.read,
  };
}

export async function updateContactMessage(
  id: string,
  update: Partial<Pick<ContactMessage, "read">> | null,
): Promise<boolean> {
  if (!isValidObjectId(id)) return false;
  await connectToDatabase();
  if (update === null) {
    const result = await ContactMessageModel.deleteOne({ _id: id }).exec();
    return result.deletedCount > 0;
  }
  const record = await ContactMessageModel.findByIdAndUpdate(
    id,
    { $set: update },
    { runValidators: true, returnDocument: "after" },
  ).exec();
  return record !== null;
}
