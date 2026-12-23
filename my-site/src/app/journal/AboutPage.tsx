import Image from "next/image";
import "./loose-notes.css";
import { about } from "@/content/about";

export default function AboutPage() {
  return (
    <article className="about-page">
      <div className="about-copy">
        <h1 className="about-name">{about.name}</h1>
        <svg className="about-rule" viewBox="0 0 300 18" aria-hidden="true">
          <path d="M3 12 Q143 2 294 5 M10 16 Q150 6 285 10" />
        </svg>
        <p className="about-lead">
          {about.lead.before}
          <span className="about-highlight">{about.lead.highlight}</span>
          {about.lead.after}
        </p>
        <div className="about-bio">
          {about.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <a
          className="about-writing"
          href={about.writing.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {about.writing.label}{" "}
          <span className="about-substack">{about.writing.note}</span>{" "}
          <span aria-hidden="true">↗</span>
          <span className="about-link-context"> (opens in a new tab)</span>
        </a>
      </div>
      <div className="about-photos">
        <figure className="about-sunset">
          <Image
            className="about-sunset-source"
            src="/photos/about-sunset-reference.png"
            alt={about.photos.sunset}
            width={1070}
            height={1028}
            sizes="(max-width: 700px) 200vw, 120vw"
            priority
          />
        </figure>
        <figure className="about-portrait">
          <Image
            src="/photos/profilePic.jpeg"
            alt={about.photos.portrait}
            fill
            sizes="(max-width: 700px) 140px, 190px"
          />
        </figure>
      </div>
    </article>
  );
}
