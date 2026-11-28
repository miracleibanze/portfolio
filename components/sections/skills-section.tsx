"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import type { PortfolioSkill } from "@/lib/contact";
import { ArrowUpRight, Code2, Orbit } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

type SkillsSectionProps = {
  skills: PortfolioSkill[];
};

const technologyIcons: Record<string, string> = {
  html: "html5",
  html5: "html5",
  css: "css",
  css3: "css3",
  javascript: "javascript",
  js: "javascript",
  typescript: "typescript",
  ts: "typescript",
  react: "react",
  nextjs: "nextdotjs",
  tailwindcss: "tailwindcss",
  sass: "sass",
  scss: "sass",
  redux: "redux",
  reduxtoolkit: "redux",
  zustand: "zustand",
  nodejs: "nodedotjs",
  node: "nodedotjs",
  express: "express",
  expressjs: "express",
  mongodb: "mongodb",
  mysql: "mysql",
  postgresql: "postgresql",
  postgres: "postgresql",
  prisma: "prisma",
  supabase: "supabase",
  git: "git",
  github: "github",
  vite: "vite",
  socketio: "socketdotio",
  visualstudiocode: "visualstudiocode",
  vscode: "visualstudiocode",
};

function getTechnologyIcon(name: string) {
  const normalizedName = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const slug = technologyIcons[normalizedName];

  return slug ? `https://cdn.simpleicons.org/${slug}` : null;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 1,
  }),
  center: {
    x: "0%",
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 1,
  }),
};

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const [view, setView] = useState<"overview" | "orbit">("overview");
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(
    skills[0]?.id ?? null,
  );
  const [direction, setDirection] = useState(1);

  const changeView = (nextView: "overview" | "orbit") => {
    if (nextView === view) return;

    setDirection(nextView === "orbit" ? 1 : -1);
    setView(nextView);
  };

  const categories = [...new Set(skills.map((skill) => skill.category))];

  const selectedSkill = useMemo(
    () => skills.find((skill) => skill.id === selectedSkillId) ?? skills[0],
    [skills, selectedSkillId],
  );

  const selectedIcon =
    selectedSkill?.iconUrl || getTechnologyIcon(selectedSkill?.name);

  const orbitSkills = skills.slice(0, 12);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="mx-auto max-w-7xl px-6 py-20 md:px-12 lg:px-20"
    >
      <Reveal className="mb-14 text-center">
        <h2 id="skills-title" className="text-3xl font-bold md:text-4xl">
          Core Competencies
        </h2>
        <hr className="mx-auto mt-3 h-1 w-16 rounded-full border-0 bg-secondary" />
        <p className="mx-auto mt-5 max-w-xl text-sm text-darkPrimary/60">
          The technologies and tools I use to turn ideas into practical digital
          solutions.
        </p>
      </Reveal>

      {skills.length === 0 ? (
        <p className="text-center text-darkPrimary/70">
          Skills will be added here soon.
        </p>
      ) : (
        <Reveal className="glass-panel overflow-hidden rounded-3xl border border-white/10">
          <div
            role="tablist"
            aria-label="Skills display"
            className="flex rounded-xl border border-secondary/30 bg-secondary/5 p-1 w-fit mx-auto mt-6 mb-4"
          >
            <button
              role="tab"
              aria-selected={view === "overview"}
              onClick={() => changeView("overview")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                view === "overview"
                  ? "bg-secondary text-white shadow"
                  : "text-darkPrimary/60 hover:text-darkPrimary"
              }`}
            >
              Overview
            </button>

            <button
              role="tab"
              aria-selected={view === "orbit"}
              onClick={() => changeView("orbit")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                view === "orbit"
                  ? "bg-secondary text-white shadow"
                  : "text-darkPrimary/60 hover:text-darkPrimary"
              }`}
            >
              <Orbit size={14} />
              Interactive
            </button>
          </div>
          {/* Keep directional tab feedback even when global motion is reduced. */}
          <MotionConfig reducedMotion="never">
            <motion.div
              layout="size"
              transition={{
                layout: { type: "spring", stiffness: 300, damping: 32 },
              }}
              className="relative grid overflow-hidden"
            >
              <AnimatePresence initial={false} custom={direction} mode="sync">
                <motion.div
                  key={view}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: {
                      type: "tween",
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  className="col-start-1 row-start-1 w-full"
                >
                  {view === "overview" && (
                    <div
                      role="tabpanel"
                      className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-7 xl:grid-cols-3"
                    >
                      {categories.map((category, categoryIndex) => {
                        const categorySkills = skills.filter(
                          (skill) => skill.category === category,
                        );

                        return (
                          <div
                            key={category}
                            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:bg-secondary/10 ${categoryIndex === 0 ? "sm:row-span-2" : ""} ${categoryIndex === 3 ? "sm:col-span-2" : ""}`}
                          >
                            {/* Decorative accent */}
                            <div className="absolute left-0 top-0 h-20 w-1 rounded-r-full bg-secondary/70 opacity-60 transition-all group-hover:h-full group-hover:opacity-100" />

                            {/* Category heading */}
                            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4 pl-2">
                              <div>
                                <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary/70">
                                  0{categoryIndex + 1} / Expertise
                                </span>

                                <h3 className="text-base font-bold">
                                  {category}
                                </h3>
                              </div>

                              <span className="flex size-8 items-center justify-center rounded-lg bg-secondary/10 text-xs font-semibold text-secondary">
                                {String(categorySkills.length).padStart(2, "0")}
                              </span>
                            </div>

                            {/* Vertical technology list */}
                            <div className="space-y-1">
                              {categorySkills.map((skill, index) => {
                                const iconUrl =
                                  skill.iconUrl ||
                                  getTechnologyIcon(skill.name);

                                return (
                                  <div
                                    key={skill.id}
                                    className="group/item flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 hover:bg-white"
                                  >
                                    {/* Technology icon */}
                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] transition-colors group-hover/item:border-secondary/30 group-hover/item:bg-secondary/20">
                                      {iconUrl ? (
                                        <Image
                                          src={iconUrl}
                                          alt=""
                                          width={23}
                                          height={23}
                                          unoptimized
                                          className="size-6 object-contain"
                                        />
                                      ) : (
                                        <Code2 className="size-5 text-secondary" />
                                      )}
                                    </div>

                                    {/* Technology details */}
                                    <div className="min-w-0 flex-1">
                                      <p className="text-sm font-medium transition-colors group-hover/item:text-secondary">
                                        {skill.name}
                                      </p>

                                      <p className="mt-0.5 line-clamp-1 text-xs text-darkPrimary/50">
                                        {skill.description ||
                                          `I use ${skill.name} in developing practical software solutions.`}
                                      </p>
                                    </div>

                                    {/* Index */}
                                    <span className="text-[10px] tabular-nums text-darkPrimary/30">
                                      {String(index + 1).padStart(2, "0")}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {view === "orbit" && (
                    <div className="grid items-center gap-12 px-6 py-12 md:grid-cols-[0.8fr_1.2fr] md:px-12 lg:gap-16">
                      {/* Left content */}
                      <div className="flex flex-col items-center text-center md:items-start md:text-left">
                        <span className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-secondary">
                          My toolkit
                        </span>

                        <h3 className="mb-5 text-3xl font-bold md:text-4xl">
                          What I bring
                        </h3>

                        <p className="mb-8 max-w-sm text-sm leading-7 text-darkPrimary/70">
                          Tap any icon to explore my technical skills, the tools
                          I work with, and how I apply them in real-world
                          projects.
                        </p>

                        {selectedSkill && (
                          <div
                            key={selectedSkill.id}
                            className="mb-8 w-full max-w-sm rounded-2xl border max-sm:hidden border-secondary/35 bg-secondary/5 p-5 text-left"
                            aria-live="polite"
                          >
                            <div className="mb-3 flex items-center gap-3">
                              {selectedIcon ? (
                                <Image
                                  src={selectedIcon}
                                  alt=""
                                  width={36}
                                  height={36}
                                  unoptimized
                                  className="size-9 object-contain"
                                />
                              ) : (
                                <Code2 className="size-8 text-secondary" />
                              )}

                              <div>
                                <h4 className="font-semibold">
                                  {selectedSkill.name}
                                </h4>
                                <p className="text-xs text-darkPrimary/60">
                                  {selectedSkill.category}
                                </p>
                              </div>
                            </div>

                            <p className="text-sm leading-6 text-darkPrimary/70">
                              {selectedSkill.problemSolved ||
                                `I use ${selectedSkill.name} in developing practical software solutions.`}
                            </p>
                          </div>
                        )}

                        <Link
                          href="/#projects"
                          className="inline-flex items-center gap-2 rounded-lg bg-secondary px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 max-md:hidden"
                        >
                          View Projects
                          <ArrowUpRight className="size-4" />
                        </Link>
                      </div>

                      {/* Circular skills orbit */}
                      <div className="flex w-full items-center justify-center">
                        <div className="relative aspect-square w-full max-w-97.5">
                          {/* Outer orbit */}
                          <div className="absolute inset-[4%] rounded-full border border-secondary/40" />

                          {/* Inner orbit */}
                          <div className="absolute inset-[19%] rounded-full border border-secondary/35" />

                          {/* Center */}
                          <div className="absolute inset-[32%] flex flex-col items-center justify-center rounded-full border border-secondary/20 bg-secondary/10 shadow-inner">
                            {selectedIcon ? (
                              <Image
                                src={selectedIcon}
                                alt=""
                                width={64}
                                height={64}
                                unoptimized
                                className="mb-2 size-12 object-contain md:size-16"
                              />
                            ) : (
                              <Code2 className="mb-2 size-12 text-secondary" />
                            )}

                            <span className="max-w-[90%] text-center text-xs font-bold md:text-sm">
                              {selectedSkill?.name || "My Stack"}
                            </span>
                          </div>

                          {/* Orbit icons */}
                          {orbitSkills.map((skill, index) => {
                            const angle =
                              (index / orbitSkills.length) * 2 * Math.PI;
                            const radius = 44;
                            const iconUrl =
                              skill.iconUrl || getTechnologyIcon(skill.name);
                            const x = 50 + radius * Math.sin(angle);
                            const y = 50 - radius * Math.cos(angle);

                            const isSelected = selectedSkill?.id === skill.id;

                            return (
                              <button
                                key={skill.id}
                                type="button"
                                onClick={() => setSelectedSkillId(skill.id)}
                                aria-label={`Explore ${skill.name}`}
                                aria-pressed={isSelected}
                                title={skill.name}
                                style={{
                                  left: `${x}%`,
                                  top: `${y}%`,
                                }}
                                className={`absolute z-10 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border p-2 shadow-lg transition-all duration-300 hover:scale-110 sm:size-12 ${
                                  isSelected
                                    ? "scale-110 border-secondary backdrop-blur-2xl bg-secondary/20 ring-2 ring-secondary/40"
                                    : "border-secondary/15 bg-white hover:border-secondary/50"
                                }`}
                              >
                                {iconUrl ? (
                                  <Image
                                    src={iconUrl}
                                    alt=""
                                    width={23}
                                    height={23}
                                    unoptimized
                                    className="size-6 object-contain"
                                  />
                                ) : (
                                  <Code2 className="size-5 text-secondary" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </MotionConfig>

          {/* Category overview */}
          <div className="border-t border-white/10 px-6 py-8 md:px-12">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => {
                const count = skills.filter(
                  (skill) => skill.category === category,
                ).length;

                return (
                  <div
                    key={category}
                    className="rounded-full border border-secondary/50 px-4 py-2 text-xs font-medium text-darkPrimary/70"
                  >
                    {category}
                    <span className="ml-2 text-secondary">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      )}
    </section>
  );
}
