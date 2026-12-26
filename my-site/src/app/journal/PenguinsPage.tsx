"use client";

import { useCallback, useEffect, useRef } from "react";
import { penguins } from "@/content/penguins";
import { useReducedMotionPreference } from "../useReducedMotionPreference";
import { drawPenguins, STAGE, WAVE_SECONDS } from "./penguin-sprites";
import "./penguins.css";

// Shown instead of the moving wave when the visitor prefers less motion.
const STILL_FRAME = 1.9;

export default function PenguinsPage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);
  const reducedMotion = useReducedMotionPreference();
  const play = useCallback(() => {
    const pen = canvas.current?.getContext("2d");
    if (!pen) return;
    cancelAnimationFrame(frame.current);
    if (reducedMotion) {
      drawPenguins(pen, STILL_FRAME);
      return;
    }
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const time = (now - start) / 1000;
      drawPenguins(pen, time < WAVE_SECONDS ? time : 0);
      if (time < WAVE_SECONDS) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [reducedMotion]);
  useEffect(() => {
    play();
    return () => cancelAnimationFrame(frame.current);
  }, [play]);
  return (
    <article className="penguins-page">
      <h1>{penguins.title}</h1>
      <p>{penguins.why}</p>
      <canvas
        ref={canvas}
        width={STAGE.width}
        height={STAGE.height}
        role="img"
        aria-label="Two pixel penguins on the ice blow a big wave toward a chick, who rides over it"
        onClick={play}
      />
      <button onClick={play}>{penguins.button}</button>
      <p>{penguins.fact}</p>
    </article>
  );
}
