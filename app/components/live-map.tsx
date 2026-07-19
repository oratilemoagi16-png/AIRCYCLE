"use client";

import { useEffect, useRef } from "react";
import type { Map as MapLibreMap, Marker as MapLibreMarker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Drone } from "@/app/lib/types";
import { baseLocation, geofence } from "@/app/lib/data";

interface LiveMapProps {
  drones: Drone[];
  selectedDrone?: Drone | null;
  onSelectDrone?: (drone: Drone) => void;
  className?: string;
}

function getDroneColor(drone: Drone) {
  if (drone.status === "airborne") return "#00c2ff";
  if (drone.status === "alert") return "#d71921";
  if (drone.status === "maintenance") return "#555555";
  return "#d4a843";
}

function createMarkerElement(drone: Drone, isSelected: boolean) {
  const color = getDroneColor(drone);
  const el = document.createElement("div");
  el.className =
    "flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-lg transition-transform hover:scale-110 cursor-pointer";
  el.style.backgroundColor = "#0a0a0a";
  el.style.borderColor = color;
  el.style.color = color;
  el.style.boxShadow = isSelected ? `0 0 0 4px ${color}33` : `0 0 8px ${color}66`;
  el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"/><path d="M13 2l9 10-9 10V2z"/></svg>`;
  return el;
}

function createPopupContent(drone: Drone) {
  const color = getDroneColor(drone);
  return `<div style="font-family:Space Grotesk,sans-serif;color:#e8e8e8;background:#111;padding:8px 12px;border-radius:8px;border:1px solid #2a2a2a;min-width:160px;">
    <p style="margin:0;font-weight:600;font-size:12px;">${drone.model}</p>
    <p style="margin:4px 0 0;font-family:Space Mono,monospace;font-size:11px;color:#888;">${drone.serial}</p>
    <p style="margin:4px 0 0;font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:${color};">${drone.status}</p>
  </div>`;
}

function renderMarkers(
  maplibre: typeof import("maplibre-gl"),
  map: MapLibreMap,
  currentDrones: Drone[],
  selection: Drone | null | undefined,
  onSelect: ((drone: Drone) => void) | undefined,
) {
  const markers = (map as unknown as { _opsDeckMarkers?: MapLibreMarker[] })._opsDeckMarkers || [];
  markers.forEach((m) => m.remove());

  const newMarkers: MapLibreMarker[] = [];

  currentDrones.forEach((drone) => {
    const isSelected = selection?.id === drone.id;
    const el = createMarkerElement(drone, isSelected);

    const popup = new maplibre.Popup({ closeButton: false, offset: 12 }).setHTML(
      createPopupContent(drone),
    );

    const marker = new maplibre.Marker({
      element: el,
      rotation: drone.telemetry.heading,
      anchor: "center",
    })
      .setLngLat([drone.location.lon, drone.location.lat])
      .setPopup(popup)
      .addTo(map);

    el.addEventListener("click", (e) => {
      e.stopPropagation();
      onSelect?.(drone);
    });

    newMarkers.push(marker);
  });

  (map as unknown as { _opsDeckMarkers: MapLibreMarker[] })._opsDeckMarkers = newMarkers;
}

export function LiveMap({
  drones,
  selectedDrone,
  onSelectDrone,
  className,
}: LiveMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const onSelectRef = useRef(onSelectDrone);

  useEffect(() => {
    onSelectRef.current = onSelectDrone;
  }, [onSelectDrone]);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    let mounted = true;

    import("maplibre-gl").then((maplibre) => {
      if (!mounted || !containerRef.current) return;

      const map = new maplibre.Map({
        container: containerRef.current,
        style: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
        center: [baseLocation.lon, baseLocation.lat],
        zoom: 12,
        attributionControl: { compact: true },
      });

      mapRef.current = map;

      map.addControl(new maplibre.NavigationControl({ showCompass: true }), "top-right");

      map.on("load", () => {
        map.addSource("geofence", {
          type: "geojson",
          data: geofence as unknown as GeoJSON.Feature,
        });

        map.addLayer({
          id: "geofence-fill",
          type: "fill",
          source: "geofence",
          paint: {
            "fill-color": "#d71921",
            "fill-opacity": 0.08,
          },
        });

        map.addLayer({
          id: "geofence-line",
          type: "line",
          source: "geofence",
          paint: {
            "line-color": "#d71921",
            "line-width": 2,
            "line-dasharray": [2, 2],
          },
        });

        renderMarkers(maplibre, map, drones, selectedDrone, onSelectRef.current);
      });
    });

    return () => {
      mounted = false;
      const markers = (mapRef.current as unknown as { _opsDeckMarkers?: MapLibreMarker[] })?._opsDeckMarkers;
      markers?.forEach((m) => m.remove());
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // We intentionally only initialize the map once; markers are updated separately.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    import("maplibre-gl").then((maplibre) => {
      renderMarkers(maplibre, map, drones, selectedDrone, onSelectRef.current);
    });
  }, [drones, selectedDrone]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden rounded-2xl border border-nd-border bg-nd-surface ${className ?? ""}`}
    >
      <div className="absolute left-4 top-4 z-10 rounded-lg border border-nd-border bg-nd-black/80 px-3 py-2 backdrop-blur-sm">
        <p className="font-mono text-caption text-nd-text-secondary">LIVE FLEET</p>
        <p className="font-display text-heading text-nd-text-display">
          {drones.filter((d) => d.status === "airborne" || d.status === "standby").length} visible
        </p>
      </div>
    </div>
  );
}
