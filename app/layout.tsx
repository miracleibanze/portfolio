import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import Image from "next/image";
import background from "@/public/ttten.svg";
import Navbar from "@/components/layout/navbar";
import { getPortfolioSummary } from "@/lib/contact";
import { Footer } from "@/components/layout/footer";

export const dynamic = "force-dynamic";
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ibanze-miracle.vercel.app"),

  title: {
    default: "IBANZE Miracle | Full-Stack Web Developer",
    template: "%s | IBANZE Miracle",
  },

  description:
    "Explore the portfolio of IBANZE Miracle, a Full-Stack Web Developer building modern, responsive and engaging digital experiences using React, Next.js, JavaScript and other web technologies.",

  applicationName: "IBANZE Miracle Portfolio",
  authors: [{ name: "IBANZE Miracle" }],
  creator: "IBANZE Miracle",
  publisher: "IBANZE Miracle",

  keywords: [
    "IBANZE Miracle",
    "Web Developer Rwanda",
    "Full-Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "React",
    "Next.js",
    "JavaScript",
    "Tailwind CSS",
    "Web Development Portfolio",
  ],

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    url: "https://ibanze-miracle.vercel.app/",
    siteName: "IBANZE Miracle Portfolio",
    title: "IBANZE Miracle | Full-Stack Web Developer",
    description:
      "Explore the portfolio of IBANZE Miracle, a Full-Stack Web Developer building modern, responsive and engaging digital experiences.",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "IBANZE Miracle - Full-Stack Web Developer Portfolio",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "IBANZE Miracle | Full-Stack Web Developer",
    description:
      "Explore the portfolio of IBANZE Miracle, a Full-Stack Web Developer building modern, responsive and engaging digital experiences.",
    images: [
      {
        url: "/og-image.png",
        alt: "IBANZE Miracle - Full-Stack Web Developer Portfolio",
      },
    ],
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  manifest: "/site.webmanifest",

  category: "technology",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const portfolio = await getPortfolioSummary();

  const nameParts = portfolio.profile.name.trim().split(/\s+/);
  const highlightedName = nameParts.pop() ?? "";

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground relative ">
        <MotionConfig reducedMotion="user">
          <div className="background">
            <Image
              src={background}
              alt="bg"
              width={1000}
              height={800}
              className="w-full h-full object-cover brightness-50 -z-10 relative"
            />
          </div>
          <Navbar brandName={highlightedName} />
          {children}
          <Footer contacts={portfolio.contacts} profile={portfolio.profile} />
        </MotionConfig>
      </body>
    </html>
  );
}
