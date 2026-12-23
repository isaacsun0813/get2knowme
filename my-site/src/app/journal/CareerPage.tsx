"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./career.css";
import { career } from "@/content/career";
import { Glider } from "./SketchArt";
import { MapTall, MapWide, StopDrawing } from "./CareerArt";

// Where each stop stands, as percentages of the wide and the phone map.
const spots = [
  { x: 11, y: 58, mx: 26, my: 14 },
  { x: 26, y: 70, mx: 70, my: 26 },
  { x: 42, y: 42, mx: 29, my: 40 },
  { x: 56, y: 74, mx: 70, my: 57 },
  { x: 72, y: 50, mx: 28, my: 73 },
  { x: 87, y: 62, mx: 68, my: 90 },
];
const now = career.stops.findIndex((stop) => stop.id === "foxglove");

export default function CareerPage() {
  const [at, setAt] = useState(now);
  const list = useRef<HTMLOListElement>(null);
  const glider = useRef<HTMLSpanElement>(null);
  const landedAt = useRef(at);
  const stop = career.stops[at];
  const place = (index: number) => {
    const { x, y, mx, my } = spots[index];
    return {
      "--x": `${x}%`,
      "--y": `${y}%`,
      "--mx": `${mx}%`,
      "--my": `${my}%`,
    } as CSSProperties;
  };
  useEffect(() => {
    if (landedAt.current === at) return;
    const back = at < landedAt.current;
    landedAt.current = at;
    const hop = glider.current?.firstElementChild?.animate(
      [
        { transform: "none" },
        {
          transform: `translateY(-46px) rotate(${back ? -14 : 14}deg)`,
          offset: 0.45,
        },
        { transform: "none" },
      ],
      {
        duration: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 0
          : 460,
        easing: "ease-in-out",
      },
    );
    return () => hop?.cancel();
  }, [at]);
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
          {career.resume.label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </header>
      <div className="career-map">
        <MapWide />
        <MapTall />
        <ol
          ref={list}
          onKeyDown={(event) => {
            const step = {
              ArrowRight: 1,
              ArrowDown: 1,
              ArrowLeft: -1,
              ArrowUp: -1,
            }[event.key];
            if (!step) return;
            event.preventDefault();
            const next = Math.max(
              0,
              Math.min(career.stops.length - 1, at + step),
            );
            setAt(next);
            list.current?.querySelectorAll("button")[next].focus();
          }}
        >
          {career.stops.map((item, index) => (
            <li key={item.id} className="career-stop" style={place(index)}>
              <button
                aria-expanded={index === at}
                aria-controls="career-note"
                onClick={() => setAt(index)}
              >
                <StopDrawing id={item.id} />
                <span className="career-name">{item.name}</span>
              </button>
            </li>
          ))}
        </ol>
        <span
          ref={glider}
          className="career-glider"
          style={place(at)}
          data-stop={stop.id}
          aria-hidden="true"
        >
          <Glider />
        </span>
      </div>
      <section id="career-note" className="career-note" aria-live="polite">
        <h2>{stop.name}</h2>
        <p className="career-role">{stop.role}</p>
        <p className="career-detail">{stop.detail}</p>
      </section>
    </article>
  );
}
