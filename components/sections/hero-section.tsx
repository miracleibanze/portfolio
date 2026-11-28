"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import { LiquidGlass } from "liquid-glass-web-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Github, Whatsapp, Instagram, Twitter } from "@/components/ui/Icons";
import type { PortfolioContact, PortfolioProfile } from "@/lib/contact";

const smoothEase = [0.22, 1, 0.36, 1] as const;

const revealTransition = {
  duration: 0.72,
  ease: smoothEase,
};

const socialIcons = {
  github: Github,
  instagram: Instagram,
  twitter: Twitter,
  whatsapp: Whatsapp,
} as const;

type HeroSectionProps = {
  profile: PortfolioProfile;
  contacts: PortfolioContact[];
};

export function HeroSection({ profile, contacts }: HeroSectionProps) {
  const socials = contacts.filter(
    (
      contact,
    ): contact is PortfolioContact & {
      icon: keyof typeof socialIcons;
    } => contact.icon in socialIcons,
  );
  const nameParts = profile.name.trim().split(/\s+/);
  const highlightedName = nameParts.pop() ?? "";
  const primaryName = nameParts.join(" ");
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-12 pt-26 lg:pt-32"
    >
      {/* <div className="absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.18),transparent_38%),radial-gradient(circle_at_top_right,rgba(11,28,44,0.06),transparent_42%)]" /> */}
      <div className="mx-auto grid max-w-7xl px-6 md:px-12 lg:grid-cols-2 lg:items-center lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={revealTransition}
          className="flex w-full max-w-2xl flex-col items-start gap-5 text-left"
        >
          <div className="w-full space-y-2 py-0 mt-8 lg:mt-4">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...revealTransition, delay: 0.14 }}
              className="text-sm font-semibold uppercase tracking-[0.34em] text-darkPrimary sm:text-base"
            >
              {profile.role}
            </motion.p>
            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...revealTransition, delay: 0.1 }}
              className="px-0 text-balance font-display font-semibold leading-tight tracking-tight text-darkPrimary"
            >
              <span className="block text-[clamp(2rem,5vw,3.25rem)] font-medium leading-tight mb-0">
                Hi, I'm
              </span>
              <span className="hero-glass-text mt-1 block text-[clamp(2.7rem,8vw,5.75rem)] font-bold leading-[1.04] tracking-[-0.06em]">
                {primaryName}{" "}
                <span className="hero-name-highlight">{highlightedName}</span>
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...revealTransition, delay: 0.14 }}
              className="text-sm font-semibold uppercase tracking-[0.24em] text-darkPrimary sm:text-base sm:tracking-[0.34em]"
            >
              {profile.eyebrow}
            </motion.p>
            <hr className="-mt-3 h-1 w-12 rounded-md border-0 bg-secondary" />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...revealTransition, delay: 0.18 }}
              className="max-w-md text-base leading-8 text-darkPrimary/70 sm:text-lg"
            >
              {profile.description}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...revealTransition, delay: 0.24 }}
            className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row"
          >
            <ButtonLink href="#projects" variant="primary">
              View Projects
              <ArrowRight className="size-4" />
            </ButtonLink>

            <ButtonLink href={profile.resumeUrl} download>
              Download CV
              <Download className="size-4" />
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...revealTransition, delay: 0.28 }}
            className="w-full sm:w-auto"
          >
            <p className="text-sm font-semibold text-darkPrimary mb-3">
              Connect with me
            </p>
            <div className="flex gap-3">
              {socials.map(({ href, icon, title }) => {
                const Icon = socialIcons[icon];
                return (
                  <motion.a
                    key={title}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="glass-panel inline-flex size-11 items-center justify-center rounded-full text-darkPrimary outline-none transition-all hover:brightness-105 focus-visible:ring-4 focus-visible:ring-secondary/30 p-1 shadow-watery"
                    aria-label={title}
                  >
                    <Icon className="size-5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...revealTransition, delay: 0.12 }}
          className="relative isolate mx-auto mt-10 w-full max-w-[31rem] lg:mt-0"
        >
          <div className="hero-image-glow" aria-hidden="true" />
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
            className="relative z-10 w-full"
          >
            <LiquidGlass
              className="portrait-liquid-glass"
              width={164}
              height={132}
              radius={32}
              x={0.78}
              y={0.78}
              strength={0.1}
              chromaticAberration={0.12}
              blur={0}
              depth={20}
              curvature={0.78}
              glow={0.08}
              edgeHighlight={0.36}
              quality={256}
              // shadow="0 24px 70px rgba(9, 59, 224, 0.2)"
            >
              <Image
                src={profile.portraitUrl || "/profile.png"}
                alt={`Portrait of ${profile.name}`}
                width={1600}
                height={1600}
                priority
                sizes="(min-width: 1024px) 38vw, 88vw"
                className="h-auto w-full object-cover"
              />
            </LiquidGlass>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
