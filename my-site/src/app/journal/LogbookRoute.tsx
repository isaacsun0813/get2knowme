"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { GliderDrawing } from "../InkDrawings";
import { useReducedMotionPreference } from "../useReducedMotionPreference";

// Fixed sideways offsets so the inked line looks hand-drawn but never changes.
const WOBBLE = [6, -5, 4, -6, 5, -4, 6, -5, 3, -6];
const GLIDER_WIDTH = 60;
const MAX_TILT = 25;
// How far down the view the line has been drawn to, as a share of its height.
const DRAW_LINE = 0.75;

function scrollParent(element: Element) {
  let parent = element.parentElement;
  // The page scrolls inside its sheet, not the window.
  while (parent && !/(auto|scroll)/.test(getComputedStyle(parent).overflowY))
    parent = parent.parentElement;
  return parent;
}

// Layout offsets, not bounding boxes: the sheet is rotated while it opens.
function offsetWithin(element: HTMLElement, ancestor: Element) {
  let x = 0;
  let y = 0;
  for (
    let node: HTMLElement | null = element;
    node && node !== ancestor;
    node = node.offsetParent as HTMLElement | null
  ) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
}

function routeThrough(points: { x: number; y: number }[]) {
  return points
    .map((point, index) => {
      if (index === 0) return `M${point.x} ${point.y}`;
      const from = points[index - 1];
      const handle = (point.y - from.y) / 2;
      const wobble = WOBBLE[index % WOBBLE.length];
      return `C${from.x + wobble} ${from.y + handle} ${point.x - wobble} ${point.y - handle} ${point.x} ${point.y}`;
    })
    .join(" ");
}

export default function LogbookRoute({
  listRef,
}: {
  listRef: RefObject<HTMLOListElement | null>;
}) {
  const reducedMotion = useReducedMotionPreference();
  const [route, setRoute] = useState({ d: "", width: 0, height: 0 });
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const glider = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const points = [
        ...list.querySelectorAll<HTMLElement>(".logbook-pin"),
      ].map((pin) => {
        const at = offsetWithin(pin, list);
        return {
          x: at.x + pin.offsetWidth / 2,
          y: at.y + pin.offsetHeight / 2,
        };
      });
      setRoute({
        d: routeThrough(points),
        width: list.offsetWidth,
        height: list.offsetHeight,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [listRef]);

  useEffect(() => {
    const list = listRef.current;
    const line = path.current;
    const marker = glider.current;
    if (!list || !line || !marker || !route.d) return;
    const length = line.getTotalLength();
    const scroller = scrollParent(list);
    let frame = 0;
    const place = (progress: number) => {
      line.style.strokeDasharray = `${length}`;
      line.style.strokeDashoffset = `${length * (1 - progress)}`;
      svg.current?.setAttribute("data-progress", progress.toFixed(3));
      const at = length * progress;
      const here = line.getPointAtLength(at);
      const ahead = line.getPointAtLength(Math.min(length, at + 2));
      const tilt = Math.max(
        -MAX_TILT,
        Math.min(
          MAX_TILT,
          (Math.atan2(ahead.y - here.y, ahead.x - here.x) * 180) / Math.PI - 90,
        ),
      );
      marker.style.transform = `translate(${here.x - GLIDER_WIDTH / 2}px, ${here.y - GLIDER_WIDTH / 2}px) rotate(${tilt}deg)`;
    };
    if (reducedMotion || !scroller) {
      place(0);
      line.style.strokeDashoffset = "0";
      return;
    }
    const update = () => {
      frame = 0;
      const top = offsetWithin(list, scroller).y;
      const drawn = (scrolled: number) =>
        (scrolled + DRAW_LINE * scroller.clientHeight - top) /
        list.offsetHeight;
      const reachable = scroller.scrollHeight - scroller.clientHeight;
      const progress = drawn(scroller.scrollTop) / drawn(reachable);
      place(Math.max(0, Math.min(1, progress)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    scroller.addEventListener("scroll", schedule, { passive: true });
    return () => {
      scroller.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [listRef, route.d, reducedMotion]);

  return (
    <div className="logbook-route" aria-hidden="true">
      <svg
        ref={svg}
        width={route.width}
        height={route.height}
        viewBox={`0 0 ${route.width} ${route.height}`}
        fill="none"
      >
        <path
          ref={path}
          d={route.d}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="logbook-glider" ref={glider}>
        <GliderDrawing />
      </span>
    </div>
  );
}
