import {
  ChevronRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";
import {
  Github as GithubIcon,
  Instagram as InstagramIcon,
  Twitter as TwitterIcon,
  Whatsapp,
} from "../ui/Icons";
import type { PortfolioContact, PortfolioProfile } from "@/lib/contact";
import { Reveal } from "@/components/ui/reveal";

export function Footer({
  contacts,
  profile,
}: {
  contacts: PortfolioContact[];
  profile: PortfolioProfile;
}) {
  const links = [
    { label: "Home", href: "#home" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "What I Bring", href: "#what-i-bring" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="border-0 border-t-2 border-t-secondary">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-10 md:flex-row md:gap-0 md:px-12 lg:px-20">
        <Reveal className="max-w-sm">
          <h3 className="text-3xl font-bold mb-4">
            {profile.name}<span className="text-secondary">.</span>
          </h3>
          <p className="text-darkPrimary/70">
            {profile.footerBlurb}
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <nav className="text-sm font-medium text-[#6B7280] dark:text-[#bfc9d1]">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <ul>
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 capitalize transition-colors hover:text-secondary"
                  >
                    <ChevronRight className="text-secondary transition-transform duration-200 group-hover:translate-x-1" />{" "}
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        <Reveal delay={0.12}>
          <nav className="text-sm font-medium text-[#6B7280] dark:text-[#bfc9d1]">
            <h3 className="text-lg font-bold">Let&apos;s Connect</h3>
            <ul>
              {contacts.map((contact) => (
                <li key={contact.id}>
                  <a
                    href={contact.href}
                    target={
                      contact.href.startsWith("https://")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      contact.href.startsWith("https://")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-2 transition-colors hover:text-secondary"
                  >
                    <span className="h-6 w-6 text-secondary" aria-hidden="true">
                      {contact.icon === "email" && <Mail className="size-5" />}
                      {contact.icon === "phone" && <Phone className="size-5" />}
                      {contact.icon === "location" && (
                        <MapPin className="size-5" />
                      )}
                      {contact.icon === "whatsapp" && (
                        <Whatsapp className="size-5" />
                      )}
                      {contact.icon === "github" && (
                        <GithubIcon className="size-5" />
                      )}
                      {contact.icon === "instagram" && (
                        <InstagramIcon className="size-5" />
                      )}
                      {contact.icon === "twitter" && (
                        <TwitterIcon className="size-5" />
                      )}
                    </span>
                    {contact.value}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </div>
      <div className="border-t border-surface py-4 text-center text-xs text-[#6B7280] dark:text-[#bfc9d1]">
        &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
      </div>
    </footer>
  );
}
