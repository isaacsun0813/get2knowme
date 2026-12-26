import type { Metadata } from "next";

// The bare domain redirects here, so this is the address search engines keep.
export const SITE_URL = "https://www.isaacsun.net";
export const JOB_TITLE = "Machine learning engineer";
export const EMPLOYER = "Foxglove";
export const LINKEDIN = "https://www.linkedin.com/in/isaacsun1/";
export const SUMMARY =
  "Isaac Sun is a machine learning engineer at Foxglove, a Northwestern computer science graduate and a licensed paraglider, interested in robotics and climate solutions.";

// Shown under the title when a link is shared. Isaac wants no job title there or
// on share.jpg; search results still get it from the description.
const PREVIEW_LINE =
  "Fly around a small world of career, projects and adventures.";

// Title, description, canonical address and link preview for one page.
export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const images = [
    {
      // Raise the number when the picture changes: apps cache it by address.
      url: "/share.jpg?v=2",
      width: 1200,
      height: 630,
      alt: "Isaac's World: a low-poly globe with a paraglider over California",
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: PREVIEW_LINE,
      url: path,
      siteName: "Isaac's World",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: PREVIEW_LINE,
      images,
    },
  };
}
