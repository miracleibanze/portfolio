import { Footer } from "@/components/layout/footer";
import { PageShell } from "@/components/ui/page-shell";
import { HeroSection } from "@/components/sections/hero-section";
import SkillsSection from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { WhatIBringSection } from "@/components/sections/what-i-bring-section";
import { ContactSection } from "@/components/sections/contact";
import { getPortfolioData } from "@/lib/contact";

export const dynamic = "force-dynamic";

export default async function Home() {
  const portfolio = await getPortfolioData();
  const Hr: React.ReactNode = (
    <hr className="mt-24 bg-secondary/30 border-0 h-0.5 w-full max-w-screen-xl mx-auto " />
  );
  return (
    <PageShell>
      <div className="relative min-h-screen overflow-x-hidden">
        <main>
          <HeroSection
            profile={portfolio.profile}
            contacts={portfolio.contacts}
          />
          {Hr}
          <SkillsSection skills={portfolio.skills} />
          {Hr}
          <ProjectsSection projects={portfolio.projects} />
          {Hr}
          <WhatIBringSection features={portfolio.features} />
          {Hr}
          <ContactSection contacts={portfolio.contacts} />
          <Footer contacts={portfolio.contacts} profile={portfolio.profile} />
        </main>
      </div>
    </PageShell>
  );
}
