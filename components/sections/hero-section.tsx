"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, MessageCircle } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Github, Whatsapp, Instagram, Twitter } from "@/components/ui/Icons";
import { useState } from "react";

const smoothEase = [0.22, 1, 0.36, 1] as const;

const revealTransition = {
  duration: 0.72,
  ease: smoothEase,
};

const socials = [
  { href: "https://github.com/miracleibanze", icon: Github, label: "GitHub" },
  {
    href: "https://www.instagram.com/miracle_ibanze/",
    icon: Instagram,
    label: "Instagram",
  },
  { href: "https://x.com/ibanzemiracle", icon: Twitter, label: "Twitter" },
  { href: "https://wa.me/+250794881466", icon: Whatsapp, label: "WhatsApp" },
];

export function HeroSection() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return "light";
  });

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
          <div className="w-full space-y-5 py-0 mt-8 lg:mt-4">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...revealTransition, delay: 0.14 }}
              className="text-sm font-semibold uppercase tracking-[0.34em] text-darkPrimary sm:text-base"
            >
              Full-Stack Developer
            </motion.p>
            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...revealTransition, delay: 0.1 }}
              className="px-0 text-balance font-semibold leading-[0.95] tracking-tight text-darkPrimary"
            >

              <span className="inline-block text-[clamp(2.5rem,10vw,6rem)] font pb-3 leading-[0] mt-3">
                Hi, I'm
              </span>
              <span className="hero-glass-text inline-block block text-[clamp(3rem,7vw,6rem)]">
                IBANZE <span className="text-secondary [-webkit-text-stroke:0]">Miracle</span>
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...revealTransition, delay: 0.14 }}
              className="text-sm font-semibold uppercase tracking-[0.24em] text-darkPrimary sm:text-base sm:tracking-[0.34em]"
            >
              Frontend & Web Applications
            </motion.p>
            <hr className="-mt-3 h-1 w-12 rounded-md border-0 bg-secondary" />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...revealTransition, delay: 0.18 }}
              className="max-w-md text-base leading-8 text-darkPrimary/70 sm:text-lg"
            >
              I build scalable and user-focused web applications that solve real
              world problems.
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

            <ButtonLink href="/IBANZE_Miracle_Resume.pdf" download>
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
              {socials.map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="button-gradient-secondary p-1 inline-flex size-11 items-center justify-center rounded-full border border-white text-darkPrimary shadow-watery outline-none transition-all hover:brightness-105 focus-visible:ring-4 focus-visible:ring-secondary/30"
                  aria-label={label}
                >
                  <Icon className="size-5" />
                </motion.a>
              ))}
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
            className="relative z-10 w-full overflow-hidden rounded-[2rem]"
          >
            <Image
              src="/profile.png"
              alt="Portrait of Ibanze Miracle"
              width={1600}
              height={1600}
              priority
              sizes="(min-width: 1024px) 38vw, 88vw"
              className="h-auto w-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
