import Image from "next/image";
import type { PortfolioProject } from "@/lib/contact";
import { Reveal } from "@/components/ui/reveal";

type ProjectsSectionProps = {
  projects: PortfolioProject[];
};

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
              <article className="glass-panel group h-full overflow-hidden rounded-2xl transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-lg">
                {project.imageUrl && (
                  <Image
                    src={project.imageUrl}
                    alt=""
                    width={900}
                    height={560}
                    unoptimized
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <div className="flex h-full flex-col p-6">
                  <h3 className="text-xl font-semibold text-darkPrimary">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 leading-7 text-darkPrimary/70">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-secondary/50 px-3 py-1 text-sm"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-4">
                    {project.projectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-blue-700 underline"
                      >
                        Live project
                      </a>
                    )}
                    {project.repositoryUrl && (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-blue-700 underline"
                      >
                        Source code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
