"use client";

import { useState } from "react";
import Image from "next/image";
import "./projects.css";
import { GridScene, ProjectArt } from "./ProjectArt";
import { projects, projectsPage } from "@/content/projects";

function Words({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="project-words">
      <h2>{project.title}</h2>
      <p className="project-tagline">{project.tagline}</p>
      <p>{project.description}</p>
      <p className="project-foot">
        <span>{project.status}</span>
        {project.link && (
          <a href={project.link.href} target="_blank" rel="noopener noreferrer">
            {project.link.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </p>
    </div>
  );
}

export default function ProjectsPage() {
  const [clean, setClean] = useState(false);
  const [featured, ...others] = projects;
  return (
    <article className="projects-page">
      <h1 className="projects-title">{projectsPage.title}</h1>
      <section className="project project-featured">
        <button
          className="grid-toy"
          data-clean={clean}
          onClick={() => setClean((current) => !current)}
        >
          <GridScene />
          <span className="grid-prompt">
            {clean
              ? "Send it back to the coal"
              : "Move the GPU to cleaner power"}
          </span>
        </button>
        <Words project={featured} />
      </section>
      {others.map((project) => (
        <section key={project.id} className={`project project-${project.id}`}>
          <div className="project-art" aria-hidden={!project.image}>
            <ProjectArt id={project.id} />
            {project.image && (
              <Image
                src={project.image}
                alt={`${project.title} home page: "New month, new drop." beside a blue and white sneaker`}
                width={900}
                height={468}
                sizes="(max-width: 700px) 80vw, 300px"
              />
            )}
          </div>
          <Words project={project} />
        </section>
      ))}
      <p className="projects-more">
        <a
          href={projectsPage.github.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {projectsPage.github.label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </article>
  );
}
