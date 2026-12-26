import { PenguinDrawing } from "./PenguinArt";
import { penguins } from "@/content/penguins";
import "./penguins.css";

export default function PenguinsPage() {
  return (
    <article className="penguins-page">
      <h1>{penguins.title}</h1>
      <p>{penguins.intro}</p>
      <h2>{penguins.factsTitle}</h2>
      <ul>
        {penguins.facts.map((fact) => (
          <li key={fact.drawing}>
            <PenguinDrawing name={fact.drawing} />
            <p>{fact.text}</p>
          </li>
        ))}
      </ul>
      <p>{penguins.closing}</p>
    </article>
  );
}
