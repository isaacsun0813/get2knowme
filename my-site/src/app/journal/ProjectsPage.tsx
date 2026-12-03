"use client";

import { useState } from "react";
import Image from "next/image";
import Modal, { type DialogOrigin } from "../Modal";
import "./projects-sketchbook.css";
import { ProjectDrawing } from "../InkDrawings";
import { projects, projectsPage } from "@/content/projects";

export default function ProjectsPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState<DialogOrigin | null>(null);
  function closeNotes() {
    setOpen(false);
  }
  const project = selected === null ? null : projects[selected];
  return (
    <section className="projects-page" aria-labelledby="projects-title">
      <header className="projects-heading">
        <h1 id="projects-title">{projectsPage.title}</h1>
      </header>
      <div className="project-sketchbook" aria-label="Project sketchbook">
        {projects.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`project-sketch-entry project-sketch-${item.id}`}
            onClick={(event) => {
              setOrigin(
                event.detail === 0 ? null : { element: event.currentTarget },
              );
              setSelected(index);
              setOpen(true);
            }}
            aria-label={`Open ${item.title}, ${item.status.toLowerCase()}`}
          >
            <span className="project-sketch-object">
              <ProjectDrawing kind={item.id} />
            </span>
            <span className="project-sketch-notes">
              <span className="project-sketch-name">{item.cover}</span>
              <span className="project-sketch-subtitle">{item.subtitle}</span>
              <span className="project-sketch-status">{item.status}</span>
            </span>
          </button>
        ))}
      </div>
      <footer className="projects-footnote">
        <a
          href={projectsPage.github.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {projectsPage.github.label}
        </a>
      </footer>
      <Modal
        open={open}
        origin={origin}
        onClose={closeNotes}
        className="projects-detail-dialog"
        label="Project details"
      >
        {project && (
          <article className={`projects-open-book projects-open-${project.id}`}>
            <button
              type="button"
              className="projects-back"
              onClick={closeNotes}
            >
              ← Back to the sketchbook
            </button>
            <span className="projects-status">{project.status}</span>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            {project.image && (
              <div className="projects-detail-image">
                <Image
                  src={project.image}
                  alt={`${project.title} website`}
                  width={900}
                  height={600}
                  sizes="(max-width: 700px) 85vw, 600px"
                />
              </div>
            )}
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                View {project.title}
              </a>
            )}
          </article>
        )}
      </Modal>
    </section>
  );
}
