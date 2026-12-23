"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import { photos } from "@/content/logbook";
import { useReducedMotionPreference } from "../useReducedMotionPreference";
import { travelPhotos } from "./photo-assets";

const VISIBLE = 4;
const TILTS = [-3, 4, -6, 2, 5, -2, 3];
const FLING_DISTANCE = 90;
const FLING_SPEED = 0.45; // pixels per millisecond

type Thrown = { id: number; photo: number; x: number; y: number; side: number };

function Print({ index }: { index: number }) {
  const photo = photos[index];
  return (
    <Image
      src={travelPhotos[photo.number - 1]}
      placeholder="blur"
      alt={photo.caption}
      sizes="(max-width: 700px) 85vw, 620px"
      draggable={false}
    />
  );
}

// A pile of prints. Throw the top one aside to see the next; it goes to the
// bottom, so the pile never runs out.
export default function PhotoPile() {
  const [top, setTop] = useState(0);
  const [thrown, setThrown] = useState<Thrown[]>([]);
  const [returned, setReturned] = useState(false);
  const throwCount = useRef(0);
  const reducedMotion = useReducedMotionPreference();
  const drag = useRef<{
    pointer: number;
    startX: number;
    startY: number;
    x: number;
    y: number;
    time: number;
    speed: number;
  } | null>(null);

  function next(side: number, x = 0, y = 0) {
    if (!reducedMotion) {
      const id = throwCount.current++;
      setThrown((current) => [...current, { id, photo: top, x, y, side }]);
    }
    setReturned(false);
    setTop((top + 1) % photos.length);
  }
  function previous() {
    setReturned(true);
    setTop((top - 1 + photos.length) % photos.length);
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    const held = drag.current;
    if (!held || held.pointer !== event.pointerId) return;
    const x = event.clientX - held.startX;
    const elapsed = Math.max(1, event.timeStamp - held.time);
    held.speed = (x - held.x) / elapsed;
    held.x = x;
    held.y = event.clientY - held.startY;
    held.time = event.timeStamp;
    event.currentTarget.style.translate = `${x}px ${held.y * 0.4}px`;
    event.currentTarget.style.rotate = `${x * 0.05}deg`;
  }
  function release(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const held = drag.current;
    if (!held || held.pointer !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.held;
    event.currentTarget.style.translate = "";
    event.currentTarget.style.rotate = "";
    if (
      !cancelled &&
      (Math.abs(held.x) > FLING_DISTANCE || Math.abs(held.speed) > FLING_SPEED)
    )
      next(Math.sign(held.x) || 1, held.x, held.y * 0.4);
  }

  return (
    <div
      className="photo-pile"
      role="group"
      aria-labelledby="photo-pile-title"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") next(1);
        else if (event.key === "ArrowLeft") previous();
      }}
    >
      <div className="pile-stage">
        {Array.from({ length: VISIBLE }, (_, depth) => {
          const index = (top + depth) % photos.length;
          return (
            <div
              key={photos[index].number}
              className="pile-print"
              data-depth={depth}
              data-returned={(depth === 0 && returned) || undefined}
              aria-hidden={depth > 0}
              style={
                {
                  "--tilt": `${TILTS[index % TILTS.length]}deg`,
                  zIndex: VISIBLE - depth,
                } as CSSProperties
              }
              onPointerDown={
                depth === 0
                  ? (event) => {
                      if (event.button !== 0) return;
                      event.currentTarget.setPointerCapture(event.pointerId);
                      event.currentTarget.dataset.held = "true";
                      drag.current = {
                        pointer: event.pointerId,
                        startX: event.clientX,
                        startY: event.clientY,
                        x: 0,
                        y: 0,
                        time: event.timeStamp,
                        speed: 0,
                      };
                    }
                  : undefined
              }
              onPointerMove={move}
              onPointerUp={release}
              onPointerCancel={(event) => release(event, true)}
            >
              <Print index={index} />
            </div>
          );
        })}
        {thrown.map((print) => (
          <div
            key={print.id}
            className="pile-print pile-thrown"
            aria-hidden="true"
            style={
              {
                "--tilt": `${TILTS[print.photo % TILTS.length]}deg`,
                "--from-x": `${print.x}px`,
                "--from-y": `${print.y}px`,
                "--from-turn": `${print.x * 0.05}deg`,
                "--side": print.side,
              } as CSSProperties
            }
            onAnimationEnd={() =>
              setThrown((current) =>
                current.filter((item) => item.id !== print.id),
              )
            }
          >
            <Print index={print.photo} />
          </div>
        ))}
      </div>
      <div className="pile-controls">
        <button onClick={previous} aria-label="Previous photo">
          <svg viewBox="0 0 60 40" aria-hidden="true">
            <path d="M55 22C38 16 22 17 6 21M20 6 5 21 22 35" />
          </svg>
        </button>
        <p aria-live="polite">
          <span className="pile-caption">{photos[top].caption}</span>
          <span className="pile-count">
            {top + 1} of {photos.length}
          </span>
        </p>
        <button onClick={() => next(1)} aria-label="Next photo">
          <svg viewBox="0 0 60 40" aria-hidden="true">
            <path d="M5 22C22 16 38 17 54 21M40 6 55 21 38 35" />
          </svg>
        </button>
      </div>
    </div>
  );
}
