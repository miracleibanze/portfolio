"use client";

import Image from "next/image";
import type { PortfolioProject } from "@/lib/contact";
import { Reveal } from "@/components/ui/reveal";
import { ArrowUpRight, ExternalLink } from "lucide-react";

type ProjectsSectionProps = {
  projects: PortfolioProject[];
};

const fallbackProjectImages: Record<string, string> = {
  "imboni-learn": "/IMBONILearn.png",
  imconnect: "/IMConnectProject.jpg",
  "duhuze-real-estate": "/DuhuzeProject.png",
  immovies: "/IMMoviesProject.png",
  "mukingi-secondary-school": "/MukingiSSProject.png",
  brainwave: "/brainwaveProject.png",
};

const truncateText = (text: string, maxLength = 110) =>
  text.length > maxLength ? `${text.slice(0, maxLength).trim()}...` : text;

function ProjectCard({ project }: { project: PortfolioProject }) {
  function getTechnologyIcon(name: string) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]/g, "");
    return slug ? `https://cdn.simpleicons.org/${slug}` : null;
  }

  const Github = getTechnologyIcon("github");

  return (
    <article className="glass-panel group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40">
      {project.imageUrl && (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/5">
          <Image
            src={project.imageUrl}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized
            onError={(event) => {
              const fallback = fallbackProjectImages[project.id];
              if (fallback) event.currentTarget.src = fallback;
            }}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

          <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white opacity-0 shadow-lg backdrop-blur-xl transition-opacity duration-300 group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex-1">
          <h3 className="text-xl font-semibold tracking-tight text-darkPrimary">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-darkPrimary/70">
            {truncateText(project.description)}
          </p>
          {project.description.length > 110 && (
            <p className="mt-1 text-sm font-semibold text-secondary">
              More about this project
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-secondary/30 bg-secondary/[0.06] px-3 py-1.5 text-xs font-medium text-darkPrimary/80"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex items-center gap-3 border-t border-darkPrimary/10 pt-5">
          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-secondary px-5 text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.97]"
            >
              Live project
              <ExternalLink size={15} />
            </a>
          )}

          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-darkPrimary/15 text-darkPrimary transition-all hover:bg-darkPrimary/5 active:scale-[0.95]"
            >
              <Image
                src={Github || ""}
                alt=""
                width={36}
                height={36}
                unoptimized
                className="size-9 object-contain"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="mx-auto max-w-7xl px-6 py-16 md:px-12 lg:px-20"
    >
      <Reveal className="mb-12 text-center">
        <h2 id="projects-title" className="text-3xl font-bold md:text-4xl">
          Featured Projects
        </h2>
        <hr className="mx-auto mt-3 h-1 w-16 rounded-full border-0 bg-secondary" />
      </Reveal>

      {projects.length === 0 ? (
        <p className="text-center text-darkPrimary/70">
          Projects will be added here soon.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
