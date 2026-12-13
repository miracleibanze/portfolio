import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Code2, ExternalLink } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { PageShell } from "@/components/ui/page-shell";
import { ProjectImage } from "@/components/ui/project-image";
import { getProjectDetail, getPortfolioSummary } from "@/lib/contact";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const [detail, portfolio] = await Promise.all([
    getProjectDetail(id),
    getPortfolioSummary(),
  ]);
  if (!detail) notFound();

  const { project } = detail;

  return (
    <PageShell>
      <main className="mx-auto min-h-screen max-w-5xl px-6 pb-20 pt-32 md:px-12">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline"
        >
          <ArrowLeft size={17} />
          Back to projects
        </Link>

        <article className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Project case study
          </p>
          <h1 className="mt-3 text-4xl font-bold md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-darkPrimary/70">
            {project.description}
          </p>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl border border-white/30 bg-white/40 shadow-xl">
            <ProjectImage
              src={project.imageUrl}
              alt={`${project.title} project preview`}
              sizes="(max-width: 768px) 100vw, 1024px"
            />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-[1.4fr_0.8fr]">
            <div className="space-y-6">
              <section className="glass-panel rounded-2xl p-6 md:p-8">
                <h2 className="text-2xl font-semibold">About the project</h2>
                <p className="mt-4 whitespace-pre-line leading-8 text-darkPrimary/75">
                  {project.longDescription || project.description}
                </p>
              </section>
              <section className="glass-panel rounded-2xl border-l-4 border-l-secondary p-6 md:p-8">
                <h2 className="text-2xl font-semibold">Problem solved</h2>
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-8 text-darkPrimary/75 marker:text-secondary">
                  {(project.problemSolved.length
                    ? project.problemSolved
                    : [
                        "This project addresses the needs described above with a focused, accessible digital experience.",
                      ]
                  ).map((problem, index) => (
                    <li key={`${index}-${problem}`}>{problem}</li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="glass-panel h-fit rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-semibold">Skills & technologies</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-secondary/30 bg-secondary/[0.08] px-3 py-1.5 text-sm text-darkPrimary/80"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3">
                {project.projectUrl && (
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-secondary px-5 text-sm font-semibold text-white hover:opacity-90"
                  >
                    Visit live project
                    <ExternalLink size={16} />
                  </a>
                )}
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-darkPrimary/20 px-5 text-sm font-semibold text-darkPrimary hover:bg-darkPrimary/5"
                  >
                    View source code
                    <Code2 size={17} />
                  </a>
                )}
              </div>
            </aside>
          </div>
        </article>
      </main>
    </PageShell>
  );
}
