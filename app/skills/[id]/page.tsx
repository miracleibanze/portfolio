import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
} from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { PageShell } from "@/components/ui/page-shell";
import { getPortfolioSummary, getSkillDetail } from "@/lib/contact";

export const dynamic = "force-dynamic";

export default async function SkillDetailPage({
  params,
}: PageProps<"/skills/[id]">) {
  const { id } = await params;
  const [detail, portfolio] = await Promise.all([
    getSkillDetail(id),
    getPortfolioSummary(),
  ]);
  if (!detail) notFound();

  const { skill, projects } = detail;

  return (
    <PageShell>
      <main className="mx-auto min-h-screen max-w-5xl px-6 pb-20 pt-32 md:px-12">
        <Link
          href="/#skills"
          className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline"
        >
          <ArrowLeft size={17} />
          Back to skills
        </Link>

        <article className="mt-8">
          <div className="flex items-center gap-5">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-secondary/30 bg-secondary/10">
              {skill.iconUrl ? (
                <Image
                  src={skill.iconUrl}
                  alt=""
                  width={38}
                  height={38}
                  unoptimized
                  className="size-10 object-contain"
                />
              ) : (
                <Code2 className="size-9 text-secondary" />
              )}
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                {skill.category}
              </p>
              <h1 className="mt-1 text-4xl font-bold md:text-6xl">
                {skill.name}
              </h1>
            </div>
          </div>

          <section className="glass-panel mt-9 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-semibold">About this skill</h2>
            <p className="mt-4 whitespace-pre-line leading-8 text-darkPrimary/75">
              {skill.description ||
                `I use ${skill.name} to build reliable, user-focused digital experiences.`}
            </p>
          </section>

          <section className="glass-panel mt-6 rounded-2xl border-l-4 border-l-secondary p-6 md:p-8">
            <h2 className="text-2xl font-semibold">Problem solved</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-8 text-darkPrimary/75 marker:text-secondary">
              {(skill.problemSolved.length
                ? skill.problemSolved
                : [
                    `I apply ${skill.name} to address practical product and development challenges.`,
                  ]
              ).map((problem, index) => (
                <li key={`${index}-${problem}`}>{problem}</li>
              ))}
            </ul>
          </section>

          {skill.highlights.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold">What I do with it</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {skill.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="glass-panel flex items-start gap-3 rounded-xl p-4 text-darkPrimary/75"
                  >
                    <Check className="mt-1 size-4 shrink-0 text-secondary" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                  In practice
                </p>
                <h2 className="mt-2 text-2xl font-semibold">
                  Projects using {skill.name}
                </h2>
              </div>
            </div>
            {projects.length === 0 ? (
              <p className="mt-5 text-darkPrimary/65">
                No linked projects yet.
              </p>
            ) : (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {projects.map((project) => (
                  <article
                    key={project.id}
                    className="glass-panel rounded-2xl p-5"
                  >
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-darkPrimary/70">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        href={`/projects/${encodeURIComponent(project.id)}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:underline"
                      >
                        Read case study
                        <ArrowUpRight size={16} />
                      </Link>
                      {project.projectUrl && (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-darkPrimary/70 hover:text-secondary"
                        >
                          Visit project
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </article>
      </main>
      
    </PageShell>
  );
}
