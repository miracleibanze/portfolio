"use client";

import {
  Mail,
  Phone,
  MapPin,
  MailOpen,
  User,
  MessageSquareText,
  Send,
} from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import type { PortfolioContact } from "@/lib/contact";
import { Reveal } from "@/components/ui/reveal";
import {
  Github as GithubIcon,
  Instagram as InstagramIcon,
  Twitter as TwitterIcon,
  Whatsapp,
} from "../ui/Icons";

type ContactSectionProps = {
  contacts: PortfolioContact[];
};

function ContactIcon({ icon }: { icon: PortfolioContact["icon"] }) {
  switch (icon) {
    case "phone":
      return <Phone className="size-5" />;
    case "location":
      return <MapPin className="size-5" />;
    case "github":
      return <GithubIcon className="size-5" />;
    case "instagram":
      return <InstagramIcon className="size-5" />;
    case "twitter":
      return <TwitterIcon className="size-5" />;
    case "whatsapp":
      return <Whatsapp className="size-5" />;
    case "email":
      return <MailOpen className="size-5" />;
  }
}

export function ContactSection({ contacts }: ContactSectionProps) {
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFeedback("");
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          message: formData.get("message"),
        }),
      });
      const result = (await response.json()) as {
        message?: string;
        error?: string;
      };
      if (!response.ok) throw new Error(result.error ?? "Unable to send message.");
      form.reset();
      setFeedback(result.message ?? "Your message has been received.");
    } catch (error) {
      setFeedback(
        error instanceof Error ? error.message : "Unable to send message.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-7xl px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <h2 id="contact-title" className="text-4xl font-bold">
            Let&apos;s Work Together
          </h2>

          <hr className="mt-1 bg-secondary h-1 rounded-full border-0 w-24 mx-auto" />
          <p className="text-darkPrimary/70 mt-4">
            Have a project idea or opportunity? Send me a message.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12">
          <Reveal className="glass-panel glass-panel-strong rounded-2xl p-6">
            <form className="space-y-6" onSubmit={submitMessage}>
              <div className="w-full text-darkPrimary flex items-center gap-3">
                <Send className="size-10 text-secondary p-2 rounded-lg bg-transparent border border-secondary/40" />
                <div className="">
                  <h3 className="font-bold leading-tight">Send Me a Message</h3>
                  <span className="text-sm text-darkPrimary/70">
                    Fill out the form below and I'll get back to you soon.
                  </span>
                </div>
              </div>

              <div
                className="w-full bg-transparent border border-secondary/40
                        rounded-lg pl-3 py-0 outline-none text-darkPrimary flex items-center gap-3"
              >
                <User className="size-4 text-secondary" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  aria-label="Full name"
                  autoComplete="name"
                  required
                  className="min-h-11 h-full w-full bg-transparent outline-none border-l border-l-secondary py-2 pl-4 focus:border-secondary focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div
                className="w-full bg-transparent border border-secondary/40
                        rounded-lg pl-3 py-0 outline-none text-darkPrimary flex items-center gap-3"
              >
                <Mail className="size-4 text-secondary" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  aria-label="Email address"
                  autoComplete="email"
                  required
                  className="min-h-11 h-full w-full bg-transparent outline-none border-l border-l-secondary py-2 pl-4 focus:border-secondary focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div
                className="w-full bg-transparent border border-secondary/40
                        rounded-lg pl-3 py-0 outline-none text-darkPrimary flex items-center gap-3"
              >
                <Phone className="size-4 text-secondary" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  aria-label="Phone number (optional)"
                  autoComplete="tel"
                  className="min-h-11 h-full w-full bg-transparent outline-none border-l border-l-secondary py-2 pl-4 focus:border-secondary focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div
                className="w-full bg-transparent border border-secondary/40
                        focus:border-secondary focus:ring-1 focus:ring-secondary
                        rounded-lg pl-3 py-0 outline-none text-darkPrimary flex items-start gap-3"
              >
                <MessageSquareText className="size-4 text-secondary mt-3" />
                <textarea
                  name="message"
                  placeholder="Your Message..."
                  aria-label="Your message"
                  required
                  minLength={5}
                  maxLength={5000}
                  rows={5}
                  className="h-full w-full bg-transparent outline-none border-l border-l-secondary py-2 pl-4 resize-vertical focus:border-secondary focus:ring-1 focus:ring-secondary"
                />
              </div>
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={submitting ? undefined : { y: -2, scale: 1.01 }}
                whileTap={submitting ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
                className="w-max px-6 bg-secondary text-black font-semibold
                py-3 rounded-lg
                hover:bg-yellow-300
                transition duration-300
                shadow-lg hover:shadow-yellow-500/40 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Sending..." : "Send Message"}
              </motion.button>
              {feedback && (
                <p aria-live="polite" className="text-sm text-darkPrimary">
                  {feedback}
                </p>
              )}
            </form>
          </Reveal>

          <div className="space-y-6">
            <h2 className="text-xl font-bold">
              Let's Work Together
              <hr className="bg-secondary h-1 rounded-full border-0 w-12 mt-2" />
            </h2>

            {contacts.map((item, index) => (
              <Reveal key={item.id} delay={(index % 3) * 0.05} distance={12}>
                <Link
                  href={item.href}
                  target={
                    item.href.startsWith("https://") ? "_blank" : undefined
                  }
                  rel={
                    item.href.startsWith("https://")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="glass-panel flex min-h-16 items-center gap-5 rounded-xl p-3 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-secondary hover:shadow-md"
                >
                  <div className="w-10 h-10 text-secondary border border-secondary/50 rounded-md p-1.5">
                    <ContactIcon icon={item.icon} />
                  </div>
                  <div>
                    <p className="text-darkPrimary/70 text-sm">{item.title}</p>
                    <p className="text-darkPrimary font-medium">{item.value}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
