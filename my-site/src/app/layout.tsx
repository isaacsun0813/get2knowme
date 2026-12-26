import type { Metadata } from "next";
import localFont from "next/font/local";
import { about } from "@/content/about";
import { projectsPage } from "@/content/projects";
import {
  EMPLOYER,
  JOB_TITLE,
  LINKEDIN,
  pageMetadata,
  SITE_URL,
  SUMMARY,
} from "./site";
import "./globals.css";

const handwriting = localFont({
  src: "../../public/fonts/PatrickHand-Regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-hand",
  display: "swap",
});
const display = localFont({
  src: "../../public/fonts/GochiHand-Regular.ttf",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata(
    "/",
    "Isaac Sun, machine learning engineer | Isaac's World",
    `${SUMMARY} Fly around a small world of career, projects and adventures.`,
  ),
  // Proves to Google Search Console who owns the site. Removing it ends access.
  verification: { google: "nLspFR1YRKprkx1pYyMUQNTKWrVIyg2-1pbqVqTpTc8" },
};

// Tells search engines that the site, GitHub, LinkedIn and Substack are all the
// same person.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Isaac's World",
      alternateName: about.name,
      about: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: about.name,
      url: SITE_URL,
      image: `${SITE_URL}/photos/profilePic.jpeg`,
      description: SUMMARY,
      jobTitle: JOB_TITLE,
      worksFor: {
        "@type": "Organization",
        name: EMPLOYER,
        url: "https://foxglove.dev",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Northwestern University",
      },
      knowsAbout: [
        "Machine learning",
        "Semantic search",
        "Robotics",
        "Climate solutions",
        "Paragliding",
      ],
      sameAs: [projectsPage.github.href, LINKEDIN, about.writing.href],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${handwriting.variable} ${display.variable}`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
