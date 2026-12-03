import "./loose-notes.css";
import { PaperPlaneDrawing } from "../InkDrawings";
import { vibes } from "@/content/vibes";

export default function VibesPage() {
  return (
    <article className="vibes-page">
      <header className="vibes-header">
        <h1 className="vibes-title">{vibes.title}</h1>
      </header>
      <div className="vibes-letter-scene">
        <div className="vibes-letter">
          <p className="vibes-paragraph vibes-memory">{vibes.memory}</p>
          <PaperPlaneDrawing className="vibes-plane" />
          <p className="vibes-paragraph vibes-earth-story">
            {vibes.earthStory.before}
            <span className="vibes-earth-words">
              {vibes.earthStory.highlight}
            </span>
            {vibes.earthStory.after}
          </p>
          <p className="vibes-paragraph vibes-future">{vibes.closing}</p>
          <p className="vibes-signature">{vibes.signature}</p>
        </div>
      </div>
    </article>
  );
}
