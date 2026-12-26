"use client";

import dynamic from "next/dynamic";
import { flushSync } from "react-dom";
import SceneErrorBoundary from "./SceneErrorBoundary";
import { supportsWebGL } from "./supportsWebGL";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GliderDrawing, GlobeDrawing, TakeFlightDrawing } from "./InkDrawings";
import { useFlightWind } from "./world/useFlightWind";
import { useReducedMotionPreference } from "./useReducedMotionPreference";
import { usePageVisibility } from "./usePageVisibility";
import "./world-presentation.css";
import "./sheet-motion.css";
import PlacesMap from "./PlacesMap";
import { FlightKeys, MapCorner } from "./HomeControls";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  emptyInput,
  listedPlaces,
  places,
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
const PenguinsPage = dynamic(() => import("./journal/PenguinsPage"));
const pages = {
  about: AboutPage,
  logbook: LogbookPage,
  projects: ProjectsPage,
  career: CareerPage,
  vibes: VibesPage,
  penguins: PenguinsPage,
};

type SheetMotion = "entering" | "open" | "closing";

export default function WorldExperience() {
  const router = useRouter();
  const [page, setPage] = useState<PageId | null>(null);
  const [mode, setMode] = useState<WorldMode>("overview");
  const [destination, setDestination] = useState<PageId>("about");
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sceneKey, setSceneKey] = useState(0);
  const [takeoffs, setTakeoffs] = useState(0);
  const [mapOpen, setMapOpen] = useState(false);
  // Where to go back to when a page opened by the autopilot closes.
  const returnMode = useRef<WorldMode>("overview");
  const [status, setStatus] = useState<FlightStatus>({
    position: [-11, 19, 22],
    speed: 0,
    nearest: "about",
    landed: false,
    canLand: false,
  });
  const [entered, setEntered] = useState(false);
  const worldMain = useRef<HTMLElement>(null);
  const input = useRef(emptyInput());
  // Mirrors the keyboard for the drawn keys; the scene reads the ref.
  const [held, setHeld] = useState(emptyInput);
  const journal = useRef<HTMLDivElement>(null);
  const journalBackButton = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const visible = usePageVisibility();
  const activePlace = places.find(
    (place) => place.id === (mode === "gliding" ? destination : status.nearest),
  )!;
  const [shownPage, setShownPage] = useState<PageId | null>(null);
  const [sheetMotion, setSheetMotion] = useState<SheetMotion>("open");
  const [previousPage, setPreviousPage] = useState<PageId | null>(null);
  if (page !== previousPage) {
    setPreviousPage(page);
    if (page) {
      setShownPage(page);
      setSheetMotion("entering");
      setMapOpen(false);
    } else if (shownPage) {
      setSheetMotion("closing");
    }
  }
  const Page = shownPage ? pages[shownPage] : null;
  const wind = useFlightWind(
    mode !== "overview" && ready && entered && !status.landed && !page,
    status.speed,
  );
  const activateWind = wind.activate;
  const reportStatus = useCallback((next: FlightStatus) => {
    setStatus((current) =>
      current.speed === next.speed &&
      current.nearest === next.nearest &&
      current.landed === next.landed &&
      current.canLand === next.canLand &&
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
      // Someone arriving straight at a page has not left anything to return to,
      // so moving focus would only draw a ring around the back button.
      if (navigator.userActivation?.hasBeenActive !== false)
        journalBackButton.current?.focus({ preventScroll: true });
    } else {
      setMode((current) =>
        current === "gliding" ? returnMode.current : current,
      );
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
  const visit = useCallback(
    (id: PageId) => {
      input.current = emptyInput();
      setMapOpen(false);
      setDestination(id);
      activateWind();
      setMode((current) => {
        if (current !== "gliding") returnMode.current = current;
        return "gliding";
      });
    },
    [activateWind],
  );
  const arrive = useCallback(
    () => navigate(destination),
    [navigate, destination],
  );
  const closeMap = useCallback(() => {
    // The map button is hidden while the map is open, so it has to be back on
    // the page before it can take focus.
    flushSync(() => setMapOpen(false));
    worldMain.current
      ?.querySelector<HTMLElement>("[data-map-toggle]")
      ?.focus({ preventScroll: true });
  }, []);
  const dismissMap = useCallback(() => setMapOpen(false), []);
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
        if (mapOpen) closeMap();
        else if (page) navigate(null);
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
        if (!event.repeat) setHeld({ ...input.current });
        if (mode !== "flying") setMode("flying");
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
      if (event.code === "KeyM" && !event.repeat && !failed) {
        if (mapOpen) closeMap();
        else setMapOpen(true);
      }
    };
    const up = (event: KeyboardEvent) => {
      if (!keys[event.code]) return;
      input.current[keys[event.code]] = false;
      setHeld({ ...input.current });
    };
    const reset = () => {
      input.current = emptyInput();
      setHeld(emptyInput());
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
    mapOpen,
    closeMap,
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
  const takeOff = () => {
    wind.activate();
    setTakeoffs((current) => current + 1);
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
                destination={destination}
                paused={!!page || !visible}
                reducedMotion={!!reducedMotion}
                input={input}
                takeoffs={takeoffs}
                onReady={sceneReady}
                onStatus={reportStatus}
                onVisit={visit}
                onArrive={arrive}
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
                {listedPlaces.map((place) => (
                  <button
                    key={place.id}
                    className="text-button"
                    onClick={() => navigate(place.id)}
                  >
                    {place.title} <ArrowUpRight size={15} />
                  </button>
                ))}
              </nav>
              <Link className="text-button" href="/simple">
                Or read it all on one page
              </Link>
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
        {ready && !failed && (
          <div className="world-actions" data-mode={mode}>
            {mode !== "gliding" && <FlightKeys held={held} />}
            {mode === "overview" && (
              <button className="take-flight" onClick={fly} disabled={!entered}>
                <span className="sr-only">Take flight</span>
                <TakeFlightDrawing />
              </button>
            )}
          </div>
        )}
        {ready && !failed && (
          <MapCorner
            open={mapOpen}
            quiet={mode !== "overview" || !!page}
            disabled={!entered}
            onToggle={() => setMapOpen((current) => !current)}
          />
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
              <h2>
                {mode === "gliding" && "Gliding to "}
                {activePlace.city}
              </h2>
              <button
                className="text-button"
                aria-keyshortcuts={mode === "flying" ? "Enter" : undefined}
                onClick={() => navigate(activePlace.id)}
              >
                {mode === "gliding" ? "Open now" : `Open ${activePlace.title}`}{" "}
                <ArrowUpRight size={17} />
                {mode === "flying" && (
                  <kbd className="page-shortcut">Enter</kbd>
                )}
              </button>
              {status.canLand && mode === "flying" && (
                <p className="landing-hint">slow down to land here</p>
              )}
              {status.landed && mode === "flying" && (
                <button className="landing-button" onClick={takeOff}>
                  Take off again <ArrowUpRight size={15} />
                </button>
              )}
            </div>
            {mode === "flying" && (
              <div className="flight-tools">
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
        {mapOpen && !failed && !page && (
          <PlacesMap onVisit={visit} onClose={dismissMap} />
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
