"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap } from "leaflet";
import {
  buildGoogleMapsHref,
  resolvePlaceCoordinates,
  splitLocationLabel,
} from "@/lib/place-coordinates";

const sans = "font-[family-name:var(--font-dm-sans)]";

const pinIcon = (index: number) => `<span style="display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:9999px;background:#f59e0b;color:#233128;font:600 11px/1 system-ui,sans-serif;border:2px solid #fff;box-shadow:0 1px 4px rgba(35,49,40,0.35)">${
  index + 1
}</span>`;

export function TourMap({ locationLabel }: { locationLabel: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const places = useMemo(
    () => resolvePlaceCoordinates(locationLabel),
    [locationLabel],
  );
  const placeNames = splitLocationLabel(locationLabel);
  const openHref = buildGoogleMapsHref(locationLabel);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || shouldLoad) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(container);

    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad || places.length === 0) return;
    const container = containerRef.current;
    if (!container) return;

    let map: LeafletMap | undefined;
    let cancelled = false;

    const buildMap = async () => {
      const leaflet = await import("leaflet");
      if (cancelled || !containerRef.current) return;

      map = leaflet.map(containerRef.current, {
        scrollWheelZoom: false,
        zoomControl: true,
        attributionControl: true,
      });

      leaflet
        .tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        })
        .addTo(map);

      places.forEach((place, index) => {
        leaflet
          .marker([place.lat, place.lng], {
            icon: leaflet.divIcon({
              className: "tour-map-pin",
              html: pinIcon(index),
              iconSize: [24, 24],
              iconAnchor: [12, 12],
            }),
          })
          .addTo(map!)
          .bindTooltip(`${index + 1}. ${place.name}`, {
            permanent: true,
            direction: "top",
            offset: [0, -12],
            className: "tour-map-label",
          });
      });

      if (places.length === 1) {
        map.setView([places[0].lat, places[0].lng], 12);
      } else {
        map.fitBounds(
          leaflet.latLngBounds(
            places.map((place) => [place.lat, place.lng] as [number, number]),
          ),
          { padding: [28, 28], maxZoom: 13 },
        );
      }
    };

    void buildMap();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [places, shouldLoad]);

  return (
    <div
      role="region"
      aria-label={`Map of ${placeNames.join(", ") || locationLabel}`}
      className="relative isolate mt-4 h-[240px] overflow-hidden rounded-2xl border border-border bg-white sm:h-[280px]"
    >
      <a
        href={openHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`absolute top-3 right-3 z-[1000] inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 ${sans} text-xs font-medium text-[#1a73e8] shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
      >
        Open in Maps
        <span aria-hidden="true">↗</span>
      </a>

      <div ref={containerRef} className="h-full w-full" />

      {places.length > 0 && !shouldLoad ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-[#F2EFE8]"
        >
          <span
            className={`${sans} text-[11px] font-medium tracking-wide text-forest/45`}
          >
            Loading map…
          </span>
        </div>
      ) : null}

      {places.length === 0 ? (
        <div className="absolute inset-0 grid place-items-center px-6 text-center">
          <p className={`${sans} text-xs leading-5 text-forest/60`}>
            Map preview unavailable for this route.{" "}
            <span className="block">Open it in Google Maps to see every stop.</span>
          </p>
        </div>
      ) : null}
    </div>
  );
}
