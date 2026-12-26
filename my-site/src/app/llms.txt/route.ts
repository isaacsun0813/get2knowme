import { about } from "@/content/about";
import { career } from "@/content/career";
import { logbook } from "@/content/logbook";
import { projects, projectsPage } from "@/content/projects";
import { penguins } from "@/content/penguins";
import { vibes } from "@/content/vibes";
import { LINKEDIN, SITE_URL, SUMMARY } from "../site";

export const dynamic = "force-static";

// The whole site as Markdown for AI agents (https://llmstxt.org). It reads the
// same content files as the pages, so it never needs editing by hand.
export function GET() {
  const text = [
    `# ${about.name}`,
    `> ${SUMMARY}`,
    about.bio,
    about.interests,
    "## Links",
    [
      `- [Everything on one page](${SITE_URL}/simple)`,
      `- [Interactive globe](${SITE_URL}): needs JavaScript and WebGL`,
      `- [Resume](${career.resume.href})`,
      `- [GitHub](${projectsPage.github.href})`,
      `- [LinkedIn](${LINKEDIN})`,
      `- [Substack](${about.writing.href})`,
    ].join("\n"),
    "## Career, oldest first",
    career.stops
      .map((stop) => `- **${stop.name}** (${stop.role}): ${stop.detail}`)
      .join("\n"),
    "## Projects",
    projects
      .map(({ title, link, status, tagline, description }) => {
        const name = link ? `[${title}](${link.href})` : title;
        return `- **${name}** (${status}): ${tagline}. ${description}`;
      })
      .join("\n"),
    "## Interests",
    [...logbook.sports, ...logbook.loves.drawn]
      .map(({ name }) => `- ${name}`)
      .join("\n"),
    `## ${vibes.title}`,
    [vibes.memory, vibes.today, vibes.closing],
    `## ${penguins.title}`,
    penguins.intro,
    penguins.facts.map((fact) => `- ${fact.text}`).join("\n"),
    penguins.closing,
  ]
    .flat()
    .join("\n\n");
  return new Response(`${text}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
