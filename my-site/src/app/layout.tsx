import type { Metadata } from "next";
import localFont from "next/font/local";
import { about } from "@/content/about";
import { projectsPage } from "@/content/projects";
import { SITE_URL } from "./site";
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

const title = "Isaac Sun, machine learning engineer | Isaac's World";
const description =
  "Isaac Sun is a machine learning engineer interested in robotics and climate solutions. Fly a paraglider around a small world of career, projects and adventures.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, siteName: "Isaac's World", type: "website" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: about.name,
  url: SITE_URL,
  jobTitle: "Machine learning engineer",
  worksFor: { "@type": "Organization", name: "Foxglove" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Northwestern University" },
  sameAs: [projectsPage.github.href, about.writing.href],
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  );
}
