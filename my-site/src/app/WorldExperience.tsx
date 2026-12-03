"use client";

import dynamic from "next/dynamic";
import SceneErrorBoundary from "./SceneErrorBoundary";
import { supportsWebGL } from "./supportsWebGL";
import { useRouter } from "next/navigation";
import {
  GliderDrawing,
  GlobeDrawing,
  WanderingArrowDrawing,
} from "./InkDrawings";
import { useFlightWind } from "./world/useFlightWind";
import { useReducedMotionPreference } from "./useReducedMotionPreference";
import { usePageVisibility } from "./usePageVisibility";
import "./world-presentation.css";
import "./sheet-motion.css";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Maximize2,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  emptyInput,
  places,
  type FlightCommand,
  type FlightStatus,
  type PageId,
  type WorldMode,
} from "./world/data";

const WorldCanvas = dynamic(() => import("./world/WorldCanvas"), {
  ssr: false,
});
const AboutPage = dynamic(() => import("./journal/AboutPage"));
const LogbookPage = dynamic(() => import("./journal/LogbookPage"));
const ProjectsPage = dynamic(() => import("./journal/ProjectsPage"));
const CareerPage = dynamic(() => import("./journal/CareerPage"));
const VibesPage = dynamic(() => import("./journal/VibesPage"));
const pages = {
  about: AboutPage,
  logbook: LogbookPage,
  projects: ProjectsPage,
  career: CareerPage,
  vibes: VibesPage,
};

type SheetMotion = "entering" | "open" | "closing";

export default function WorldExperience() {
  const router = useRouter();
  const [page, setPage] = useState<PageId | null>(null);
  const [mode, setMode] = useState<WorldMode>("overview");
  const [inspected, setInspected] = useState<PageId>("about");
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sceneKey, setSceneKey] = useState(0);
  const [command, setCommand] = useState<FlightCommand>({
    action: "takeoff",
    sequence: 0,
  });
  const [status, setStatus] = useState<FlightStatus>({
    position: [-11, 19, 22],
    speed: 0,
    nearest: "about",
    landed: false,
  });
  const [entered, setEntered] = useState(false);
  const worldMain = useRef<HTMLElement>(null);
  const input = useRef(emptyInput());
  const journal = useRef<HTMLDivElement>(null);
  const journalBackButton = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const visible = usePageVisibility();
  const activePlace = places.find(
    (place) => place.id === (mode === "inspect" ? inspected : status.nearest),
  )!;
  const [shownPage, setShownPage] = useState<PageId | null>(null);
  const [sheetMotion, setSheetMotion] = useState<SheetMotion>("open");
  const [previousPage, setPreviousPage] = useState<PageId | null>(null);
  if (page !== previousPage) {
    setPreviousPage(page);
    if (page) {
      setShownPage(page);
      setSheetMotion("entering");
    } else if (shownPage) {
      setSheetMotion("closing");
    }
  }
  const Page = shownPage ? pages[shownPage] : null;
  const wind = useFlightWind(
    mode === "flying" && ready && entered && !status.landed && !page,
    status.speed,
  );
  const activateWind = wind.activate;
  const reportStatus = useCallback((next: FlightStatus) => {
    setStatus((current) =>
      current.speed === next.speed &&
      current.nearest === next.nearest &&
      current.landed === next.landed &&
      current.position.every((value, index) => value === next.position[index])
        ? current
        : next,
    );
  }, []);

  const navigate = useCallback(
    (next: PageId | null) => {
      if (next) {
        lastFocus.current =
          document.activeElement instanceof HTMLElement &&
          document.activeElement !== document.body
            ? document.activeElement
            : worldMain.current;
      } else if (!lastFocus.current) {
        lastFocus.current = worldMain.current;
      }
      router.push(
        next ? `#${next}` : window.location.pathname + window.location.search,
        { scroll: false },
      );
      setPage(next);
    },
    [router],
  );
  useEffect(() => {
    const restore = () => {
      let id = window.location.hash.slice(1);
      if (id === "adventure") {
        id = "logbook";
        window.history.replaceState(null, "", "#logbook");
      }
      const next = places.find((place) => place.id === id)?.id || null;
      setPage(next);
    };
    restore();
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, []);
  useEffect(() => {
    input.current = emptyInput();
    if (page) {
      journal.current?.scrollTo(0, 0);
      journalBackButton.current?.focus({ preventScroll: true });
    } else {
      lastFocus.current?.focus({ preventScroll: true });
    }
  }, [page]);
  useEffect(() => {
    if (sheetMotion !== "closing") return;
    // Animations can be throttled in a hidden tab, so don't rely on animationend.
    const timer = window.setTimeout(() => setShownPage(null), 700);
    return () => window.clearTimeout(timer);
  }, [sheetMotion]);
  const endSheetAnimation = (event: React.AnimationEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (
      sheetMotion === "entering" &&
      ["sheet-arrive", "fade-in"].includes(event.animationName)
    )
      setSheetMotion("open");
    if (
      sheetMotion === "closing" &&
      ["sheet-leave", "fade-out"].includes(event.animationName)
    )
      setShownPage(null);
  };
  const inspect = useCallback((id: PageId) => {
    input.current = emptyInput();
    setInspected(id);
    setMode("inspect");
  }, []);
  const sceneReady = useCallback(() => {
    setReady(true);
    setFailed(false);
  }, []);
  const sceneError = useCallback(() => {
    setFailed(true);
    setReady(false);
  }, []);
  useEffect(() => {
    if (!supportsWebGL()) setFailed(true);
  }, []);
  useEffect(() => {
    if (!ready && !failed) return;
    const timer = window.setTimeout(
      () => setEntered(true),
      reducedMotion ? 0 : 850,
    );
    return () => window.clearTimeout(timer);
  }, [ready, failed, reducedMotion]);
  useEffect(() => {
    const keys: Record<string, keyof ReturnType<typeof emptyInput>> = {
      KeyW: "forward",
      ArrowUp: "forward",
      KeyA: "left",
      ArrowLeft: "left",
      KeyD: "right",
      ArrowRight: "right",
      KeyS: "brake",
      ArrowDown: "brake",
    };
    const down = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLElement &&
        (event.target.matches("input,textarea,select") ||
          event.target.isContentEditable)
      )
        return;
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        document.querySelector("dialog[open]")
      )
        return;
      if (event.key === "Escape") {
        if (page) navigate(null);
        else if (mode !== "overview") {
          setMode("overview");
          input.current = emptyInput();
        }
        return;
      }
      if (page || !entered) return;
      if (keys[event.code] && !failed) {
        event.preventDefault();
        // A link or button left focused from an earlier click would otherwise
        // take the next Enter instead of the place being flown over.
        if (
          document.activeElement instanceof HTMLElement &&
          document.activeElement.closest("button,a")
        )
          worldMain.current?.focus({ preventScroll: true });
        if (!event.repeat) activateWind();
        input.current[keys[event.code]] = true;
        if (mode !== "flying") {
          setMode("flying");
        }
      }
      if (
        event.code === "Enter" &&
        !event.repeat &&
        mode === "flying" &&
        !failed &&
        !(
          event.target instanceof Element &&
          event.target.closest("button,a,summary,[role='button']")
        )
      ) {
        event.preventDefault();
        navigate(status.nearest);
        return;
      }
      if (event.code === "KeyE" && !event.repeat && !failed)
        inspect(status.nearest);
    };
    const up = (event: KeyboardEvent) => {
      if (keys[event.code]) input.current[keys[event.code]] = false;
    };
    const reset = () => {
      input.current = emptyInput();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, [
    page,
    mode,
    failed,
    inspect,
    navigate,
    status.nearest,
    entered,
    activateWind,
  ]);
  const fly = () => {
    wind.activate();
    setMode("flying");
    input.current = emptyInput();
  };
  const sendCommand = (action: FlightCommand["action"]) => {
    wind.activate();
    setCommand((current) => ({ action, sequence: current.sequence + 1 }));
    setMode("flying");
  };
  const flightControlHandlers = (key: keyof ReturnType<typeof emptyInput>) => ({
    onPointerDown: (event: React.PointerEvent<HTMLButtonElement>) => {
      wind.activate();
      event.currentTarget.setPointerCapture(event.pointerId);
      input.current[key] = true;
    },
    onPointerUp: () => {
      input.current[key] = false;
    },
    onPointerCancel: () => {
      input.current[key] = false;
    },
    onLostPointerCapture: () => {
      input.current[key] = false;
    },
  });

  return (
    <div
      className={`world-app ${page ? "has-journal" : ""} ${entered || failed ? "world-entered" : "world-opening"}`}
    >
      <header className="site-header">
        <button
          className="wordmark"
          onClick={() => navigate(null)}
          aria-label="Isaac's World, home"
        >
          <GlobeDrawing />
          <span>
            isaac&apos;s world<span className="wordmark-period">.</span>
          </span>
        </button>
      </header>

      <main
        ref={worldMain}
        tabIndex={-1}
        className="world-main"
        aria-label="Isaac's World"
        inert={!!page}
      >
        <h1 className="sr-only">Isaac&apos;s World</h1>
        {!page && !failed && (
          <div className="atlas-opening" aria-hidden={entered} role="status">
            <GlobeDrawing className="atlas-opening-earth" />
            <p>
              a personal atlas,
              <br />
              <span>by isaac sun</span>
            </p>
            <GliderDrawing className="atlas-opening-glider" />
          </div>
        )}
        <div className="world-stage" aria-busy={!ready && !failed}>
          {!failed && (
            <SceneErrorBoundary key={sceneKey} onError={sceneError}>
              <WorldCanvas
                mode={mode}
                inspected={inspected}
                paused={!!page || !visible}
                reducedMotion={!!reducedMotion}
                input={input}
                command={command}
                onReady={sceneReady}
                onStatus={reportStatus}
                onInspect={inspect}
                onError={sceneError}
              />
            </SceneErrorBoundary>
          )}
          {failed && (
            <div className="world-fallback">
              <GlobeDrawing />
              <h2>
                A little less 3D.
                <br />
                The same little world.
              </h2>
              <p>
                Your browser couldn&apos;t open the globe.
                <br />
                Every page is still here to explore.
              </p>
              <nav className="fallback-pages" aria-label="Pages">
                {places.map((place) => (
                  <button
                    key={place.id}
                    className="text-button"
                    onClick={() => navigate(place.id)}
                  >
                    {place.title} <ArrowUpRight size={15} />
                  </button>
                ))}
              </nav>
              <button
                className="text-button"
                onClick={async () => {
                  const { resetWorldAssets } = await import(
                    "./world/WorldCanvas"
                  );
                  resetWorldAssets();
                  setFailed(false);
                  setReady(false);
                  setEntered(false);
                  setSceneKey((current) => current + 1);
                }}
              >
                Try the globe again <RotateCcw size={15} />
              </button>
            </div>
          )}
        </div>
        {mode === "overview" && ready && !failed && (
          <div className="world-actions">
            <button className="text-button" onClick={fly} disabled={!entered}>
              Take flight <WanderingArrowDrawing className="flight-arrow" />
            </button>
            <div className="globe-visits">
              <span className="globe-visits-label">or visit</span>
              <div className="globe-visits-links">
                {places.map((place) => (
                  <button
                    key={place.id}
                    onClick={() => inspect(place.id)}
                    disabled={!entered}
                  >
                    {place.city}
                    <span className="globe-visit-dot"> · </span>
                    <span className="globe-visit-page">
                      {place.title.toLowerCase()}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {mode !== "overview" && !failed && (
          <>
            <div className="flight-topline">
              <button
                className="text-button"
                onClick={() => {
                  setMode("overview");
                  input.current = emptyInput();
                }}
              >
                <ArrowLeft size={15} /> Back to the world
              </button>
            </div>
            <div className="place-actions" aria-label="Current place">
              <h2>{activePlace.city}</h2>
              <button
                className="text-button"
                aria-keyshortcuts={mode === "flying" ? "Enter" : undefined}
                onClick={() => navigate(activePlace.id)}
              >
                Open {activePlace.title} <ArrowUpRight size={17} />
                {mode === "flying" && (
                  <kbd className="page-shortcut">Enter</kbd>
                )}
              </button>
              {mode === "inspect" && activePlace.id === "logbook" && (
                <button
                  className="landing-button"
                  onClick={() =>
                    sendCommand(status.landed ? "takeoff" : "land")
                  }
                >
                  {status.landed ? "Take off again" : "Land in the meadow"}
                </button>
              )}
              {mode !== "inspect" && !status.landed && (
                <button
                  className="inspect-button"
                  onClick={() => inspect(status.nearest)}
                >
                  <Maximize2 size={14} /> Look closer <kbd>E</kbd>
                </button>
              )}
              {mode === "inspect" && (
                <button className="inspect-button" onClick={fly}>
                  <Compass size={15} /> Keep flying
                </button>
              )}
              {status.landed && mode === "flying" && (
                <button
                  className="landing-button"
                  onClick={() => sendCommand("takeoff")}
                >
                  Take off again <ArrowUpRight size={15} />
                </button>
              )}
            </div>
            {mode === "flying" && (
              <div className="flight-tools">
                <div className="desktop-controls">
                  <span>
                    <kbd>W</kbd> move
                  </span>
                  <span>
                    <kbd>A</kbd>
                    <kbd>D</kbd> steer
                  </span>
                  <span>
                    <kbd>S</kbd> slow
                  </span>
                </div>
                <div className="touch-controls" aria-label="Flight controls">
                  <button
                    {...flightControlHandlers("left")}
                    aria-label="Steer left"
                  >
                    ←
                  </button>
                  <button
                    {...flightControlHandlers("forward")}
                    aria-label="Glide forward"
                  >
                    ↑
                  </button>
                  <button
                    {...flightControlHandlers("right")}
                    aria-label="Steer right"
                  >
                    →
                  </button>
                  <button
                    {...flightControlHandlers("brake")}
                    aria-label="Slow down"
                  >
                    ↓
                  </button>
                </div>
              </div>
            )}
          </>
        )}
        {!failed && (
          <button
            className="icon-button sound-toggle"
            onClick={wind.toggle}
            aria-label={wind.enabled ? "Mute wind" : "Enable wind"}
            aria-pressed={wind.enabled}
          >
            {wind.enabled ? <Volume2 size={19} /> : <VolumeX size={19} />}
          </button>
        )}
        <output
          className="sr-only"
          aria-label="Flight status"
          data-testid="flight-status"
          data-position={status.position
            .map((value) => value.toFixed(3))
            .join(",")}
          data-speed={status.speed.toFixed(3)}
          data-landed={status.landed}
        >
          {status.landed ? "Landed in Zurich" : `${status.nearest}, ${mode}`}
        </output>
      </main>

      {shownPage && Page && (
        <div
          key={shownPage}
          ref={journal}
          className={`journal-view journal-${shownPage}`}
          data-motion={sheetMotion}
          inert={sheetMotion === "closing"}
          onAnimationEnd={endSheetAnimation}
        >
          <span className="journal-roll" aria-hidden="true" />
          <div className="journal-toolbar">
            <button
              ref={journalBackButton}
              className="text-button journal-back"
              onClick={() => navigate(null)}
            >
              <ArrowLeft size={16} /> Back to the world
            </button>
          </div>
          <main className="journal-content">
            <Page />
          </main>
        </div>
      )}

      {wind.unavailable && (
        <span className="audio-message" role="status">
          Wind audio couldn&apos;t start. You can keep exploring.
        </span>
      )}
    </div>
  );
}
