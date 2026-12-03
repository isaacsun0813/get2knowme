"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Modal, { type DialogOrigin } from "../Modal";
import LogbookRoute from "./LogbookRoute";
import { travelPhotos } from "./photo-assets";
import "./physical-pages.css";
import { logbook, stops } from "@/content/logbook";

const photos = stops.flatMap((stop) => stop.photos);
const firstPhotoOfStop = stops.map((_, index) =>
  stops.slice(0, index).reduce((total, stop) => total + stop.photos.length, 0),
);

function formatCoords({ lat, lon }: { lat: number; lon: number }) {
  return `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? "N" : "S"}, ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? "E" : "W"}`;
}

export default function LogbookPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState<DialogOrigin | null>(null);
  const [turn, setTurn] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  function openPhoto(index: number, source: DialogOrigin | null) {
    setOrigin(source);
    setTurn(0);
    setSelected(index);
    setOpen(true);
  }
  function closePhoto() {
    setOpen(false);
  }
  function changePhoto(direction: number, animate: boolean) {
    setTurn(animate ? direction : 0);
    setSelected(
      (index) => (index! + direction + photos.length) % photos.length,
    );
  }

  return (
    <section className="logbook-page" aria-labelledby="logbook-title">
      <h1 id="logbook-title" className="logbook-title">
        {logbook.title}
      </h1>
      <div className="logbook-trail">
        <LogbookRoute listRef={list} />
        <ol className="logbook-stops" ref={list}>
          {stops.map((stop, stopIndex) => (
            <li key={stop.place}>
              <section
                className="logbook-stop"
                data-count={stop.photos.length}
                aria-labelledby={`logbook-stop-${stopIndex}`}
              >
                <header className="logbook-stop-head">
                  <span className="logbook-pin" aria-hidden="true" />
                  <h2 id={`logbook-stop-${stopIndex}`}>{stop.place}</h2>
                  <p className="logbook-coords">{formatCoords(stop.at)}</p>
                </header>
                {stop.photos.map((photo, photoIndex) => {
                  const image = travelPhotos[photo.number - 1];
                  return (
                    <button
                      key={photo.number}
                      type="button"
                      className="logbook-photo"
                      data-orientation={
                        image.height > image.width ? "portrait" : "landscape"
                      }
                      aria-label={`View ${photo.caption} photograph`}
                      onClick={(event) =>
                        openPhoto(
                          firstPhotoOfStop[stopIndex] + photoIndex,
                          event.detail === 0
                            ? null
                            : { element: event.currentTarget },
                        )
                      }
                    >
                      <span className="logbook-photo-mount">
                        <Image
                          src={image}
                          placeholder="blur"
                          alt={photo.caption}
                          sizes="(max-width: 700px) 90vw, 45vw"
                        />
                      </span>
                      {photo.caption !== stop.place && (
                        <span className="logbook-caption">{photo.caption}</span>
                      )}
                    </button>
                  );
                })}
              </section>
            </li>
          ))}
        </ol>
      </div>
      <Modal
        open={open}
        origin={origin}
        onClose={closePhoto}
        className="logbook-photo-dialog"
        label="Travel photograph"
      >
        {selected !== null && (
          <div className="logbook-photo-detail">
            <button
              className="logbook-detail-close"
              type="button"
              onClick={closePhoto}
            >
              Back to the logbook <span aria-hidden="true">×</span>
            </button>
            <div
              className="logbook-large-photo"
              key={selected}
              data-turn={turn}
            >
              <Image
                src={travelPhotos[photos[selected].number - 1]}
                placeholder="blur"
                loading="eager"
                fetchPriority="high"
                alt={photos[selected].caption}
                fill
                sizes="(max-width: 700px) 85vw, 750px"
              />
            </div>
            <div className="logbook-photo-navigation">
              <button
                type="button"
                onClick={(event) => changePhoto(-1, event.detail !== 0)}
                aria-label="Previous photo"
              >
                ←
              </button>
              <h2 key={selected} data-turn={turn}>
                {photos[selected].caption}
              </h2>
              <button
                type="button"
                onClick={(event) => changePhoto(1, event.detail !== 0)}
                aria-label="Next photo"
              >
                →
              </button>
            </div>
            <p className="logbook-photo-count">
              {selected + 1} / {photos.length}
            </p>
          </div>
        )}
      </Modal>
    </section>
  );
}
