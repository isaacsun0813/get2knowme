import PhotoPile from "./PhotoPile";
import { Doodle, Glider } from "./SketchArt";
import { logbook } from "@/content/logbook";
import "./logbook.css";

// A pen arrow from a drawing in toward the photos.
function PointIn() {
  return (
    <svg
      className="point-in"
      viewBox="0 0 80 50"
      fill="none"
      aria-hidden="true"
    >
      <path d="M5 12C24 40 46 42 72 28M52 16 74 27 60 46" />
    </svg>
  );
}

export default function LogbookPage() {
  return (
    <article className="logbook-page">
      <header className="logbook-header">
        <h1>{logbook.title}</h1>
        <Glider />
      </header>
      <div className="logbook-collage">
        <section className="logbook-photos">
          <h2 id="photo-pile-title">{logbook.photosTitle}</h2>
          <PhotoPile />
        </section>
        <ul>
          {logbook.sports.map((sport) => (
            <li key={sport.drawing} className={`sport-${sport.drawing}`}>
              <Doodle name={sport.drawing} />
              {sport.name}
              <PointIn />
            </li>
          ))}
        </ul>
      </div>
      <section className="logbook-loves">
        <h2>{logbook.loves.title}</h2>
        <ul>
          {logbook.loves.drawn.map((love) => (
            <li key={love.drawing}>
              <Doodle name={love.drawing} />
              {love.name}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
