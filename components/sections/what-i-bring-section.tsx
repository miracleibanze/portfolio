"use client";

import { motion } from "framer-motion";
import { Code, Target, Users, Zap } from "lucide-react";
import type { PortfolioFeature } from "@/lib/contact";

const smoothEase = [0.22, 1, 0.36, 1] as const;

type WhatIBringSectionProps = {
  features: PortfolioFeature[];
};

const featureIcons = [Zap, Target, Users, Code];

export function WhatIBringSection({ features }: WhatIBringSectionProps) {
  return (
    <section
      id="what-i-bring"
      aria-labelledby="whatibring-title"
      className="mx-auto max-w-7xl px-6 py-16 md:px-12 lg:px-20"
    >
      <motion.h2
        id="whatibring-title"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.7, ease: smoothEase }}
        className="mb-4 text-center font-display text-2xl font-bold tracking-tight text-darkPrimary md:text-4xl"
      >
        What I Bring
      </motion.h2>
      <hr className="mb-14 bg-secondary h-1 rounded-full border-0 w-12 mx-auto" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, i) => {
          const Icon = featureIcons[i % featureIcons.length];
          return (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: smoothEase }}
              whileHover={{
                y: -3,
                boxShadow: "0 16px 40px -24px rgba(212,175,55,0.35)",
              }}
              className="glass-panel group flex h-full flex-col items-start rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-[0_16px_48px_-24px_rgba(212,175,55,0.22)] focus-within:ring-2 focus-within:ring-secondary"
              tabIndex={0}
              role="region"
              aria-labelledby={`feature-${feature.id}-title`}
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-secondary">
                <Icon className="size-10" aria-hidden="true" />
              </div>
              <h3
                id={`feature-${feature.id}-title`}
                className="mb-3 text-lg font-semibold"
              >
                {feature.title}
              </h3>
              <p className="text-base leading-7 text-slate-600 dark:text-slate-300">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
