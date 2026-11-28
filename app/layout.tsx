import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import Image from "next/image";
import background from "@/public/ttten.svg";
import Navbar from "@/components/layout/navbar";
import { getPortfolioData } from "@/lib/contact";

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
  title: {
    default: "Miracle Ibanze | Web Developer",
    template: "%s | Miracle Ibanze",
  },
  description:
    "Premium portfolio for Miracle Ibanze, a Web developer building elegant, scalable digital products with precision and performance.",
  keywords: [
    "Miracle Ibanze",
    "Web Developer",
    "Web app Developer",
    "Next.js Portfolio",
    "TypeScript",
    "Frontend Developer",
  ],
  openGraph: {
    title: "Miracle Ibanze | Web Developer",
    description:
      "Elegant, high-performance portfolio showcasing clean engineering, refined UI, and modern product execution.",
    siteName: "Miracle Portfolio",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const portfolio = await getPortfolioData();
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
              className="w-full h-full object-cover brightness-50"
            />
          </div>
          <Navbar brandName={portfolio.profile.name} />
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
