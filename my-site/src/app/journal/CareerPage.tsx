import "./journal-pages.css";
import { career } from "@/content/career";

export default function CareerPage() {
  return (
    <article className="career-page">
      <header className="career-header">
        <h1 className="career-title">{career.title}</h1>
        <a
          className="career-resume"
          href={career.resume.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {career.resume.label} <span aria-hidden="true">↗</span>
          <span className="career-link-context"> (opens in a new tab)</span>
        </a>
      </header>
      <div className="career-timeline">
        <ol className="career-chapters">
          {career.chapters.map((chapter) => (
            <li className="career-chapter" key={chapter.name}>
              <svg
                className="career-cord"
                viewBox="0 0 1000 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M170 0 V64 C170 80 220 76 500 76 S830 80 830 100" />
              </svg>
              <span className="career-knot" aria-hidden="true" />
              <section className="career-tag">
                <h2 className="career-company">{chapter.name}</h2>
                <p className="career-role">{chapter.role}</p>
                {chapter.details.map((detail) => (
                  <p className="career-detail" key={detail}>
                    {detail}
                  </p>
                ))}
              </section>
            </li>
          ))}
          <li className="career-chapter career-next">
            <svg
              className="career-cord"
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M170 0 V60 C170 75 175 80 200 82" />
            </svg>
            <span className="career-knot" aria-hidden="true" />
            <section className="career-tag">
              <h2 className="career-company">{career.next.name}</h2>
              <p className="career-detail">{career.next.detail}</p>
            </section>
          </li>
        </ol>
      </div>
    </article>
  );
}
