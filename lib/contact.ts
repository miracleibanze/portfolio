import { isValidObjectId } from "mongoose";
import { initialPortfolio } from "@/lib/constants";
import {
  connectToDatabase,
  isDatabaseUnavailableError,
  logDatabaseError,
} from "@/lib/mongodb";
import { ContactMessageModel } from "@/models/ContactMessage";
import { PortfolioModel } from "@/models/Portfolio";
import type {
  AdminData,
  ContactMessage,
  PortfolioContact,
  PortfolioData,
} from "@/lib/types";

export type {
  AdminData,
  ContactMessage,
  PortfolioContact,
  PortfolioData,
  PortfolioFeature,
  PortfolioProfile,
  PortfolioProject,
  PortfolioSkill,
} from "@/lib/types";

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

function isTextArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.length <= 30 &&
    value.every((item) => typeof item === "string" && item.length <= 80)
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
        isImagePath(skill.iconUrl),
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

async function getOrCreatePortfolio(): Promise<PortfolioData> {
  await connectToDatabase();
  let record;
  try {
    record = await PortfolioModel.findByIdAndUpdate(
      "main",
      { $setOnInsert: getInitialPortfolio() },
      {
        upsert: true,
        returnDocument: "after",
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    )
      .lean()
      .exec();
  } catch (error) {
    if (
      typeof error !== "object" ||
      error === null ||
      !("code" in error) ||
      error.code !== 11000
    ) {
      throw error;
    }
    record = await PortfolioModel.findById("main").lean().exec();
  }

  if (!record) {
    throw new Error("Portfolio document could not be loaded from MongoDB.");
  }

  const { _id, ...portfolio } = record;
  return portfolio;
}

export async function getPortfolioData(): Promise<PortfolioData> {
  try {
    return await getOrCreatePortfolio();
  } catch (error) {
    if (!isDatabaseUnavailableError(error)) throw error;
    logFallbackOnce(error, "loading public portfolio data");
    return getInitialPortfolio();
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
