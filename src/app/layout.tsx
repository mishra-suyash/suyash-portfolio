import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { profile, experience } from "@/content/profile";
import { themeBootScript, themeCss, DEFAULT_GUI, DEFAULT_TERM } from "@/lib/themes";

const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });
const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"], display: "swap", weight: ["400", "500", "700"] });

const title = `${profile.name} - PhD scholar, Systems for AI`;
const description = `${profile.name}: PhD scholar in CSE at IIT Madras (GATE CSE 2026 AIR 227). Systems for AI, agentic workloads, inference performance and machine learning. Explore this portfolio as a terminal or a GUI.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  keywords: ["Suyash Mishra", "portfolio", "systems for AI", "agentic AI", "machine learning", "IIT Madras", "PhD", "GATE CSE"],
  alternates: { canonical: "/gui" },
  openGraph: { type: "website", title, description, url: profile.siteUrl, siteName: `${profile.name} Portfolio`, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0C0623",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.siteUrl,
  image: `${profile.siteUrl}${profile.photo}`,
  email: profile.email,
  jobTitle: "PhD Scholar, Computer Science",
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Madras" },
    { "@type": "CollegeOrUniversity", name: "Indian Institute of Information Technology Senapati, Manipur" },
  ],
  sameAs: [profile.social.github.href, profile.social.linkedin.href],
  worksFor: experience[0] ? { "@type": "Organization", name: experience[0].org } : undefined,
  knowsAbout: ["Systems for AI", "Agentic AI", "Operating Systems", "Machine Learning", "Natural Language Processing"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-term={DEFAULT_TERM}
      data-gui={DEFAULT_GUI}
      suppressHydrationWarning
      className={`${jetbrains.variable} ${grotesk.variable} antialiased`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
