import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StopDrawing } from "../journal/CareerArt";
import { Doodle } from "../journal/SketchArt";
import { travelPhotos } from "../journal/photo-assets";
import { PenguinDrawing } from "../journal/PenguinArt";
import { ProjectArt } from "../journal/ProjectArt";
import { about } from "@/content/about";
import { career } from "@/content/career";
import { logbook, photos } from "@/content/logbook";
import { projects, projectsPage } from "@/content/projects";
import { penguins } from "@/content/penguins";
import { vibes } from "@/content/vibes";
import { LINKEDIN, pageMetadata, SITE_URL, SUMMARY } from "../site";
import "./simple.css";

export const metadata: Metadata = pageMetadata(
  "/simple",
  "Isaac Sun: career, projects and adventures",
  `${SUMMARY} Career, projects and photos on one page.`,
);

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/simple`,
  mainEntity: { "@id": `${SITE_URL}/#person` },
};

// Everything on the site as one plain page: no globe and no client code of its
// own. It reads the same content files as the pages in the globe.
export default function SimplePage() {
  return (
    <main className="simple-page">
      <p className="simple-back">
        <Link href="/">Fly around the globe instead</Link>
      </p>
      <header className="simple-intro">
        <div>
          <h1>{about.name}</h1>
          <p className="simple-bio">{about.bio}</p>
          <p>{about.interests}</p>
          <p className="simple-links">
            <a href={career.resume.href}>{career.resume.label}</a>
            <a href={projectsPage.github.href}>GitHub</a>
            <a href={LINKEDIN}>LinkedIn</a>
            <a href={about.writing.href}>Substack</a>
          </p>
        </div>
        <Image
          src="/photos/profilePic.jpeg"
          alt={about.photos.portrait}
          width={300}
          height={400}
          sizes="300px"
          priority
        />
      </header>
      <section>
        <h2>{career.title}</h2>
        <ol className="simple-career">
          {career.stops.map((stop) => (
            <li key={stop.id}>
              <StopDrawing id={stop.id} />
              <div>
                <h3>{stop.name}</h3>
                <p className="simple-aside">{stop.role}</p>
                <p>{stop.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2>{projectsPage.title}</h2>
        <ul className="simple-projects">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectArt id={project.id} />
              <h3>
                {project.link ? (
                  <a href={project.link.href}>{project.title}</a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="simple-aside">{project.status}</p>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{logbook.title}</h2>
        <ul className="simple-doodles">
          {logbook.sports.map((sport) => (
            <li key={sport.drawing}>
              <Doodle name={sport.drawing} />
              {sport.name}
            </li>
          ))}
        </ul>
        <h3>{logbook.photosTitle}</h3>
        <ul className="simple-photos">
          {photos.map((photo) => (
            <li key={photo.number}>
              <Image
                src={travelPhotos[photo.number - 1]}
                alt=""
                sizes="(max-width: 700px) 45vw, 240px"
              />
              {photo.caption}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{penguins.title}</h2>
        <ul className="simple-projects">
          {penguins.facts.map((fact) => (
            <li key={fact.drawing}>
              <PenguinDrawing name={fact.drawing} />
              <p>{fact.text}</p>
            </li>
          ))}
        </ul>
        <p className="simple-after">{penguins.closing}</p>
      </section>
      <section className="simple-letter">
        <h2>{vibes.title}</h2>
        <p>{vibes.memory}</p>
        <p>{vibes.today}</p>
        <p>{vibes.closing}</p>
        <p>{vibes.signature}</p>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
      />
    </main>
  );
}
