"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import type {
  ContactMessage,
  PortfolioContact,
  PortfolioData,
  PortfolioFeature,
  PortfolioProject,
  PortfolioSkill,
} from "@/lib/contact";
import { getProjectImageApiUrl } from "@/lib/project-image-urls";
import { ProjectImage } from "@/components/ui/project-image";
import {
  getPortfolioAssetUrl,
  type PortfolioAssetId,
} from "@/lib/portfolio-asset-urls";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

type AdminResponse = {
  portfolio: PortfolioData;
  messages: ContactMessage[];
  storageAvailable: boolean;
};

type ApiError = {
  error?: string;
};

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);
  const body = (await response.json()) as T & ApiError;
  if (!response.ok) {
    throw new Error(body.error ?? "The request could not be completed.");
  }
  return body;
}

const fieldClass =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200";
const cardClass =
  "rounded-2xl border border-slate-200 bg-white/50 backdrop z-0 relative p-5 shadow-sm";

function TextField({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        className={fieldClass}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <textarea
        className={fieldClass}
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

function newId() {
  return globalThis.crypto.randomUUID();
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadAdminData() {
    const data = await request<AdminResponse>("/api/admin/portfolio");
    setPortfolio(data.portfolio);
    setMessages(data.messages);
    setStorageAvailable(data.storageAvailable);
  }

  useEffect(() => {
    async function initialize() {
      try {
        const response = await fetch("/api/admin/session");
        if (!response.ok) return;
        setAuthenticated(true);
        await loadAdminData();
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load the admin dashboard.",
        );
      } finally {
        setLoading(false);
      }
    }

    void initialize();
  }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      await request("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      setAuthenticated(true);
      setPassword("");
      await loadAdminData();
    } catch (loginError) {
      setError(
        loginError instanceof Error ? loginError.message : "Unable to sign in.",
      );
    }
  }

  async function signOut() {
    setError("");
    try {
      await request("/api/admin/session", { method: "DELETE" });
      setAuthenticated(false);
      setPortfolio(null);
      setMessages([]);
      setStorageAvailable(true);
    } catch (logoutError) {
      setError(
        logoutError instanceof Error
          ? logoutError.message
          : "Unable to sign out.",
      );
    }
  }

  function updatePortfolio(update: (current: PortfolioData) => PortfolioData) {
    setPortfolio((current) => (current ? update(current) : current));
    setNotice("");
  }

  async function savePortfolio(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!portfolio) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await request("/api/admin/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portfolio }),
      });
      setNotice("Portfolio changes saved.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save changes.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function updateMessage(
    message: ContactMessage,
    action: "read" | "unread" | "delete",
  ) {
    setError("");
    try {
      const url = `/api/admin/messages/${encodeURIComponent(message.id)}`;
      await request(
        url,
        action === "delete"
          ? { method: "DELETE" }
          : {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ read: action === "read" }),
            },
      );
      await loadAdminData();
    } catch (messageError) {
      setError(
        messageError instanceof Error
          ? messageError.message
          : "Unable to update the message.",
      );
    }
  }

  if (loading) {
    return (
      <main className="mx-auto min-h-screen max-w-6xl px-6 pb-16 pt-32">
        <p role="status">Loading admin dashboard…</p>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="mx-auto flex min-h-screen max-w-lg items-center px-6 pb-16 pt-32">
        <form onSubmit={signIn} className={`${cardClass} w-full`}>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
            Portfolio admin
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Sign in</h1>
          <p className="mt-2 text-slate-600">
            Enter your admin password to manage portfolio content and messages.
          </p>
          <label className="mt-6 block text-sm font-medium text-slate-700">
            Admin password
            <input
              className={fieldClass}
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          {error && (
            <p role="alert" className="mt-4 text-sm text-red-700">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="mt-6 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Sign in
          </button>
        </form>
      </main>
    );
  }

  if (!portfolio) {
    return (
      <main className="mx-auto min-h-screen max-w-6xl px-6 pb-16 pt-32">
        <p role="alert" className="text-red-700">
          {error || "Admin data is unavailable."}
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 pb-16 pt-32 text-slate-800">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
            Portfolio admin
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            Manage your portfolio
          </h1>
        </div>
        <button
          type="button"
          onClick={() => void signOut()}
          className="rounded-lg border border-slate-300 px-4 py-2 font-semibold hover:bg-white"
        >
          Sign out
        </button>
      </header>

      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-red-800">
          {error}
        </p>
      )}
      {!storageAvailable && (
        <p
          role="status"
          className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-amber-950"
        >
          MongoDB is unavailable. You are viewing the built-in default content;
          edits and contact messages cannot be saved until the database
          reconnects.
        </p>
      )}
      {notice && (
        <p
          role="status"
          className="mb-4 rounded-lg bg-green-50 p-3 text-green-800"
        >
          {notice}
        </p>
      )}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <form onSubmit={savePortfolio} className="space-y-6">
          <section className={cardClass} id="home">
            <SectionHeading
              title="Profile"
              description="These details appear in the homepage hero."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Name"
                value={portfolio.profile.name}
                onChange={(name) =>
                  updatePortfolio((current) => ({
                    ...current,
                    profile: { ...current.profile, name },
                  }))
                }
                required
              />
              <TextField
                label="Role"
                value={portfolio.profile.role}
                onChange={(role) =>
                  updatePortfolio((current) => ({
                    ...current,
                    profile: { ...current.profile, role },
                  }))
                }
                required
              />
              <TextField
                label="Eyebrow"
                value={portfolio.profile.eyebrow}
                onChange={(eyebrow) =>
                  updatePortfolio((current) => ({
                    ...current,
                    profile: { ...current.profile, eyebrow },
                  }))
                }
              />
              <TextField
                label="Resume URL (used when no CV is uploaded)"
                value={portfolio.profile.resumeUrl}
                onChange={(resumeUrl) =>
                  updatePortfolio((current) => ({
                    ...current,
                    profile: { ...current.profile, resumeUrl },
                  }))
                }
              />
              <TextField
                label="Portrait image path (used when no photo is uploaded)"
                value={portfolio.profile.portraitUrl}
                onChange={(portraitUrl) =>
                  updatePortfolio((current) => ({
                    ...current,
                    profile: { ...current.profile, portraitUrl },
                  }))
                }
              />
              <div className="sm:col-span-2 grid gap-6 md:grid-cols-2">
                <PortfolioAssetUploader
                  assetId="profile-image"
                  fallbackUrl={portfolio.profile.portraitUrl}
                />
                <PortfolioAssetUploader
                  assetId="resume"
                  fallbackUrl={portfolio.profile.resumeUrl}
                />
              </div>
              <TextField
                label="Footer tagline"
                value={portfolio.profile.footerBlurb}
                onChange={(footerBlurb) =>
                  updatePortfolio((current) => ({
                    ...current,
                    profile: { ...current.profile, footerBlurb },
                  }))
                }
              />
              <div className="sm:col-span-2">
                <TextAreaField
                  label="Introduction"
                  value={portfolio.profile.description}
                  onChange={(description) =>
                    updatePortfolio((current) => ({
                      ...current,
                      profile: { ...current.profile, description },
                    }))
                  }
                />
              </div>
            </div>
          </section>

          <section className={cardClass} id="projects">
            <SectionHeading
              title="Projects"
              description="Add projects and their links, images, and technologies."
              action={
                <button
                  type="button"
                  onClick={() =>
                    updatePortfolio((current) => ({
                      ...current,
                      projects: [
                        ...current.projects,
                        {
                          id: newId(),
                          title: "",
                          description: "",
                          longDescription: "",
                          problemSolved: [],
                          imageUrl: "",
                          projectUrl: "",
                          repositoryUrl: "",
                          technologies: [],
                        },
                      ],
                    }))
                  }
                  className="rounded-lg border border-blue-700 px-3 py-2 text-sm font-semibold text-blue-700"
                >
                  Add project
                </button>
              }
            />
            <div className="space-y-4">
              {portfolio.projects.map((project, index) => (
                <ProjectEditor
                  key={project.id}
                  project={project}
                  onChange={(changes) =>
                    updatePortfolio((current) => ({
                      ...current,
                      projects: current.projects.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, ...changes } : item,
                      ),
                    }))
                  }
                  onRemove={() =>
                    updatePortfolio((current) => ({
                      ...current,
                      projects: current.projects.filter(
                        (item) => item.id !== project.id,
                      ),
                    }))
                  }
                />
              ))}
              {portfolio.projects.length === 0 && (
                <p className="text-sm text-slate-500">No projects added yet.</p>
              )}
            </div>
          </section>

          <section className={cardClass} id="skills">
            <SectionHeading
              title="Skills"
              description="Group skills by category, for example Frontend or Backend."
              action={
                <button
                  type="button"
                  onClick={() =>
                    updatePortfolio((current) => ({
                      ...current,
                      skills: [
                        ...current.skills,
                        {
                          id: newId(),
                          name: "",
                          category: "",
                          iconUrl: "",
                          problemSolved: [],
                          description: "",
                          highlights: [],
                          projects: [],
                        },
                      ],
                    }))
                  }
                  className="rounded-lg border border-blue-700 px-3 py-2 text-sm font-semibold text-blue-700"
                >
                  Add skill
                </button>
              }
            />
            <div className="space-y-4">
              {portfolio.skills.map((skill, index) => (
                <SkillEditor
                  key={skill.id}
                  skill={skill}
                  projects={portfolio.projects}
                  onChange={(changes) =>
                    updatePortfolio((current) => ({
                      ...current,
                      skills: current.skills.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, ...changes } : item,
                      ),
                    }))
                  }
                  onRemove={() =>
                    updatePortfolio((current) => ({
                      ...current,
                      skills: current.skills.filter(
                        (item) => item.id !== skill.id,
                      ),
                    }))
                  }
                />
              ))}
              {portfolio.skills.length === 0 && (
                <p className="text-sm text-slate-500">No skills added yet.</p>
              )}
            </div>
          </section>

          <section className={cardClass} id="what-i-bring">
            <SectionHeading
              title="What I bring"
              description="Edit the strengths shown on your homepage."
              action={
                <button
                  type="button"
                  onClick={() =>
                    updatePortfolio((current) => ({
                      ...current,
                      features: [
                        ...current.features,
                        { id: newId(), title: "", description: "" },
                      ],
                    }))
                  }
                  className="rounded-lg border border-blue-700 px-3 py-2 text-sm font-semibold text-blue-700"
                >
                  Add item
                </button>
              }
            />
            <div className="space-y-4">
              {portfolio.features.map((feature, index) => (
                <FeatureEditor
                  key={feature.id}
                  feature={feature}
                  onChange={(changes) =>
                    updatePortfolio((current) => ({
                      ...current,
                      features: current.features.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, ...changes } : item,
                      ),
                    }))
                  }
                  onRemove={() =>
                    updatePortfolio((current) => ({
                      ...current,
                      features: current.features.filter(
                        (item) => item.id !== feature.id,
                      ),
                    }))
                  }
                />
              ))}
            </div>
          </section>

          <section className={cardClass} id="contact">
            <SectionHeading
              title="Contact details"
              description="These links appear beside the contact form."
              action={
                <button
                  type="button"
                  onClick={() =>
                    updatePortfolio((current) => ({
                      ...current,
                      contacts: [
                        ...current.contacts,
                        {
                          id: newId(),
                          title: "",
                          value: "",
                          href: "",
                          icon: "email",
                        },
                      ],
                    }))
                  }
                  className="rounded-lg border border-blue-700 px-3 py-2 text-sm font-semibold text-blue-700"
                >
                  Add contact
                </button>
              }
            />
            <div className="space-y-4">
              {portfolio.contacts.map((contact, index) => (
                <ContactEditor
                  key={contact.id}
                  contact={contact}
                  onChange={(changes) =>
                    updatePortfolio((current) => ({
                      ...current,
                      contacts: current.contacts.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, ...changes } : item,
                      ),
                    }))
                  }
                  onRemove={() =>
                    updatePortfolio((current) => ({
                      ...current,
                      contacts: current.contacts.filter(
                        (item) => item.id !== contact.id,
                      ),
                    }))
                  }
                />
              ))}
            </div>
          </section>

          <button
            type="submit"
            disabled={saving || !storageAvailable}
            className="sticky bottom-4 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white shadow-lg hover:bg-blue-800 disabled:opacity-60"
          >
            {saving
              ? "Saving…"
              : storageAvailable
                ? "Save portfolio changes"
                : "Database unavailable"}
          </button>
        </form>

        <aside className={`${cardClass} h-fit lg:sticky lg:top-28`}>
          <SectionHeading
            title={`Messages (${messages.length})`}
            description="Contact form submissions are stored here."
          />
          <div className="max-h-[70vh] space-y-4 overflow-y-auto">
            {messages.map((message) => (
              <article
                key={message.id}
                className={`rounded-xl border p-4 ${message.read ? "border-slate-200" : "border-blue-300 bg-blue-50/60"}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold">{message.name}</h3>
                  {!message.read && (
                    <span className="rounded-full bg-blue-700 px-2 py-1 text-xs text-white">
                      New
                    </span>
                  )}
                </div>
                <a
                  href={`mailto:${message.email}`}
                  className="mt-1 block break-all text-sm text-blue-700 underline"
                >
                  {message.email}
                </a>
                {message.phone && (
                  <p className="mt-1 text-sm text-slate-600">{message.phone}</p>
                )}
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6">
                  {message.message}
                </p>
                <time
                  className="mt-3 block text-xs text-slate-500"
                  dateTime={message.submittedAt}
                >
                  {new Date(message.submittedAt).toLocaleString()}
                </time>
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  <button
                    type="button"
                    onClick={() =>
                      void updateMessage(
                        message,
                        message.read ? "unread" : "read",
                      )
                    }
                    className="font-semibold text-blue-700 underline"
                  >
                    Mark {message.read ? "unread" : "read"}
                  </button>
                  <button
                    type="button"
                    onClick={() => void updateMessage(message, "delete")}
                    className="font-semibold text-red-700 underline"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
            {messages.length === 0 && (
              <p className="text-sm text-slate-500">
                No messages received yet.
              </p>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-sm font-semibold text-red-700 underline"
    >
      Remove
    </button>
  );
}

function PortfolioAssetUploader({
  assetId,
  fallbackUrl,
}: {
  assetId: PortfolioAssetId;
  fallbackUrl: string;
}) {
  const imageEndpoint = getPortfolioAssetUrl(assetId, true);
  const isImage = assetId === "profile-image";
  const [uploaded, setUploaded] = useState(false);
  const [cacheKey, setCacheKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function checkUploadedAsset() {
      try {
        const response = await fetch(imageEndpoint, { method: "HEAD" });
        if (!active) return;
        if (response.ok) {
          setUploaded(true);
          setCacheKey(Date.now());
        } else if (response.status === 404) {
          setUploaded(false);
        } else {
          throw new Error("Unable to check the uploaded file.");
        }
      } catch (checkError) {
        if (!active) return;
        setError(
          checkError instanceof Error
            ? checkError.message
            : "Unable to check the uploaded file.",
        );
      }
    }

    void checkUploadedAsset();
    return () => {
      active = false;
    };
  }, [imageEndpoint]);

  async function uploadFile(file: File) {
    setBusy(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      await request(imageEndpoint, { method: "POST", body: formData });
      setUploaded(true);
      setCacheKey(Date.now());
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Unable to upload the file.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function deleteFile() {
    setBusy(true);
    setError("");
    try {
      await request(imageEndpoint, { method: "DELETE" });
      setUploaded(false);
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Unable to delete the file.",
      );
    } finally {
      setBusy(false);
    }
  }

  const assetUrl = uploaded
    ? `${imageEndpoint}${isImage ? `?v=${cacheKey}` : ""}`
    : fallbackUrl;

  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <p className="text-sm font-semibold text-slate-800">
        {isImage ? "Profile photo" : "Curriculum vitae"}
      </p>
      {isImage ? (
        <div className="relative mt-3 aspect-square w-40 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <ProjectImage
            src={assetUrl}
            alt="Profile photo preview"
            sizes="160px"
          />
        </div>
      ) : (
        <div className="mt-3 min-h-10 text-sm text-slate-600">
          {assetUrl ? (
            <a
              href={assetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-700 underline"
            >
              {uploaded ? "View uploaded CV" : "Open current CV URL"}
            </a>
          ) : (
            <span>No CV uploaded.</span>
          )}
        </div>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="inline-flex min-h-10 cursor-pointer items-center rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white hover:bg-blue-800">
          {busy ? "Working..." : uploaded ? "Change file" : "Upload file"}
          <input
            type="file"
            accept={isImage ? "image/jpeg,image/png,image/webp" : "application/pdf,.pdf"}
            disabled={busy}
            className="sr-only"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0];
              if (file) void uploadFile(file);
              event.currentTarget.value = "";
            }}
          />
        </label>
        {uploaded && (
          <button
            type="button"
            disabled={busy}
            onClick={() => void deleteFile()}
            className="min-h-10 rounded-lg border border-red-300 px-4 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
          >
            Delete upload
          </button>
        )}
      </div>
      <p className="mt-2 text-xs text-slate-500">
        {isImage
          ? "JPEG, PNG, or WebP up to 2 MB."
          : "PDF up to 5 MB."}{" "}
        Uploading a file overrides the URL above; deleting it restores that URL.
      </p>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function ProjectEditor({
  project,
  onChange,
  onRemove,
}: {
  project: PortfolioProject;
  onChange: (changes: Partial<PortfolioProject>) => void;
  onRemove: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const imageEndpoint = getProjectImageApiUrl(project.id, true);
  const [imageSrc, setImageSrc] = useState(project.imageUrl);
  const [hasUploadedImage, setHasUploadedImage] = useState(false);
  const [imageBusy, setImageBusy] = useState(false);
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    let active = true;

    async function checkUploadedImage() {
      try {
        const response = await fetch(imageEndpoint, { method: "HEAD" });
        if (!active) return;
        if (response.ok) {
          setHasUploadedImage(true);
          setImageSrc(`${imageEndpoint}?v=${Date.now()}`);
        } else if (response.status === 404) {
          setHasUploadedImage(false);
          setImageSrc(project.imageUrl);
        } else {
          throw new Error("Unable to check the current project image.");
        }
      } catch (error) {
        if (!active) return;
        setImageError(
          error instanceof Error
            ? error.message
            : "Unable to check the current project image.",
        );
      }
    }

    void checkUploadedImage();
    return () => {
      active = false;
    };
  }, [imageEndpoint, project.imageUrl]);

  async function uploadImage(file: File) {
    setImageBusy(true);
    setImageError("");
    try {
      const formData = new FormData();
      formData.append("image", file);
      await request(imageEndpoint, { method: "POST", body: formData });
      setHasUploadedImage(true);
      setImageSrc(`${imageEndpoint}?v=${Date.now()}`);
    } catch (error) {
      setImageError(
        error instanceof Error ? error.message : "Unable to upload the image.",
      );
    } finally {
      setImageBusy(false);
    }
  }

  async function deleteImage() {
    setImageBusy(true);
    setImageError("");
    try {
      await request(imageEndpoint, { method: "DELETE" });
      setHasUploadedImage(false);
      setImageSrc("");
      onChange({ imageUrl: "" });
    } catch (error) {
      setImageError(
        error instanceof Error ? error.message : "Unable to delete the image.",
      );
    } finally {
      setImageBusy(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={`project-editor-${project.id}`}
          onClick={() => setExpanded((current) => !current)}
          className="flex min-h-11 flex-1 items-center justify-between gap-3 rounded-lg px-2 text-left font-semibold text-slate-800 hover:bg-slate-50"
        >
          <span>{project.title || "Untitled project"}</span>
          <ChevronDown
            aria-hidden="true"
            className={`size-5 shrink-0 text-slate-500 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
        <RemoveButton onClick={onRemove} />
      </div>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={`project-editor-${project.id}`}
            key="project-fields"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <p className="text-sm font-medium text-slate-700">
                  Project image
                </p>
                <div className="relative mt-2 aspect-[16/9] max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                  <ProjectImage
                    src={imageSrc}
                    alt={`${project.title || "Project"} preview`}
                    sizes="(max-width: 768px) 100vw, 576px"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <label className="inline-flex min-h-10 cursor-pointer items-center rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white hover:bg-blue-800">
                    {imageBusy
                      ? "Working..."
                      : hasUploadedImage
                        ? "Change image"
                        : "Upload image"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      disabled={imageBusy}
                      className="sr-only"
                      onChange={(event) => {
                        const file = event.currentTarget.files?.[0];
                        if (file) void uploadImage(file);
                        event.currentTarget.value = "";
                      }}
                    />
                  </label>
                  {(hasUploadedImage || project.imageUrl) && (
                    <button
                      type="button"
                      disabled={imageBusy}
                      onClick={() => void deleteImage()}
                      className="min-h-10 rounded-lg border border-red-300 px-4 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                    >
                      Delete image
                    </button>
                  )}
                  <span className="text-xs text-slate-500">
                    JPEG, PNG, or WebP up to 2 MB. Save new projects before
                    uploading; leave blank for the SVG placeholder.
                  </span>
                </div>
                {imageError && (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    {imageError}
                  </p>
                )}
              </div>
              <TextField
                label="Project title"
                value={project.title}
                onChange={(title) => onChange({ title })}
                required
              />
              <TextField
                label="Live project URL"
                value={project.projectUrl}
                onChange={(projectUrl) => onChange({ projectUrl })}
              />
              <TextField
                label="Repository URL"
                value={project.repositoryUrl}
                onChange={(repositoryUrl) => onChange({ repositoryUrl })}
              />
              <TextField
                label="Skills & technologies (comma separated)"
                value={project.technologies.join(", ")}
                onChange={(value) =>
                  onChange({
                    technologies: value
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean),
                  })
                }
              />
              <div className="sm:col-span-2">
                <TextAreaField
                  label="Short description"
                  value={project.description}
                  onChange={(description) => onChange({ description })}
                />
              </div>
              <div className="sm:col-span-2">
                <TextAreaField
                  label="Full project description"
                  value={project.longDescription}
                  onChange={(longDescription) => onChange({ longDescription })}
                  rows={5}
                />
              </div>
              <div className="sm:col-span-2">
                <TextAreaField
                  label="Problems solved (one per line)"
                  value={project.problemSolved.join("\n")}
                  onChange={(value) =>
                    onChange({
                      problemSolved: value
                        .split(/\r?\n/)
                        .map((item) => item.trim())
                        .filter(Boolean),
                    })
                  }
                  rows={4}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SkillEditor({
  skill,
  projects,
  onChange,
  onRemove,
}: {
  skill: PortfolioSkill;
  projects: PortfolioProject[];
  onChange: (changes: Partial<PortfolioSkill>) => void;
  onRemove: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={`skill-editor-${skill.id}`}
          onClick={() => setExpanded((current) => !current)}
          className="flex min-h-11 flex-1 items-center justify-between gap-3 rounded-lg px-2 text-left font-semibold text-slate-800 hover:bg-slate-50"
        >
          <span>{skill.name || "Untitled skill"}</span>
          <ChevronDown
            aria-hidden="true"
            className={`size-5 shrink-0 text-slate-500 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
        <RemoveButton onClick={onRemove} />
      </div>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={`skill-editor-${skill.id}`}
            key="skill-fields"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              <TextField
                label="Skill"
                value={skill.name}
                onChange={(name) => onChange({ name })}
                required
              />
              <TextField
                label="Category"
                value={skill.category}
                onChange={(category) => onChange({ category })}
                required
              />
              <TextField
                label="Icon path or URL (optional)"
                value={skill.iconUrl ?? ""}
                onChange={(iconUrl) => onChange({ iconUrl })}
              />
              <div className="sm:col-span-2">
                <TextAreaField
                  label="Full skill description"
                  value={skill.description}
                  onChange={(description) => onChange({ description })}
                  rows={4}
                />
              </div>
              <div className="sm:col-span-2">
                <TextAreaField
                  label="Problems solved (one per line)"
                  value={skill.problemSolved.join("\n")}
                  onChange={(value) =>
                    onChange({
                      problemSolved: value
                        .split(/\r?\n/)
                        .map((item) => item.trim())
                        .filter(Boolean),
                    })
                  }
                  rows={4}
                />
              </div>
              <TextField
                label="Highlights (comma separated)"
                value={skill.highlights.join(", ")}
                onChange={(value) =>
                  onChange({
                    highlights: value
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean),
                  })
                }
              />
              {projects.length > 0 && (
                <fieldset className="sm:col-span-2">
                  <legend className="text-sm font-medium text-slate-700">
                    Projects demonstrating this skill
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {projects.map((project) => (
                      <label
                        key={project.id}
                        className="flex items-center gap-2 text-sm text-slate-600"
                      >
                        <input
                          type="checkbox"
                          checked={skill.projects.includes(project.id)}
                          onChange={(event) =>
                            onChange({
                              projects: event.target.checked
                                ? [...skill.projects, project.id]
                                : skill.projects.filter(
                                    (id) => id !== project.id,
                                  ),
                            })
                          }
                        />
                        {project.title || "Untitled project"}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FeatureEditor({
  feature,
  onChange,
  onRemove,
}: {
  feature: PortfolioFeature;
  onChange: (changes: Partial<PortfolioFeature>) => void;
  onRemove: () => void;
}) {
  return (
    <div className="grid gap-4 rounded-xl border border-slate-200 p-4 sm:grid-cols-2">
      <TextField
        label="Title"
        value={feature.title}
        onChange={(title) => onChange({ title })}
        required
      />
      <div className="flex items-end justify-end pb-2">
        <RemoveButton onClick={onRemove} />
      </div>
      <div className="sm:col-span-2">
        <TextAreaField
          label="Description"
          value={feature.description}
          onChange={(description) => onChange({ description })}
        />
      </div>
    </div>
  );
}

function ContactEditor({
  contact,
  onChange,
  onRemove,
}: {
  contact: PortfolioContact;
  onChange: (changes: Partial<PortfolioContact>) => void;
  onRemove: () => void;
}) {
  return (
    <div className="grid gap-4 rounded-xl border border-slate-200 p-4 sm:grid-cols-2">
      <TextField
        label="Label"
        value={contact.title}
        onChange={(title) => onChange({ title })}
        required
      />
      <TextField
        label="Display value"
        value={contact.value}
        onChange={(value) => onChange({ value })}
        required
      />
      <TextField
        label="Link (https://, mailto:, tel:)"
        value={contact.href}
        onChange={(href) => onChange({ href })}
        required
      />
      <label className="block text-sm font-medium text-slate-700">
        Icon
        <select
          className={fieldClass}
          value={contact.icon}
          onChange={(event) =>
            onChange({ icon: event.target.value as PortfolioContact["icon"] })
          }
        >
          <option value="email">Email</option>
          <option value="phone">Phone</option>
          <option value="location">Location</option>
          <option value="github">GitHub</option>
          <option value="instagram">Instagram</option>
          <option value="twitter">Twitter</option>
          <option value="whatsapp">WhatsApp</option>
        </select>
      </label>
      <div className="sm:col-span-2">
        <RemoveButton onClick={onRemove} />
      </div>
    </div>
  );
}
