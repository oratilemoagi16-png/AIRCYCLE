"use client";

import Map, { NavigationControl } from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";

export function MapView() {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  if (!token) {
    return (
      <div className="flex h-full min-h-[28rem] items-center justify-center rounded-lg border border-border bg-surface text-center text-sm text-muted-foreground">
        <div>
          <p className="font-medium text-foreground">Map preview unavailable</p>
          <p className="mt-1">Set NEXT_PUBLIC_MAPBOX_TOKEN to enable the live map.</p>
        </div>
      </div>
    );
  }
  return (
    <div className="h-full min-h-[28rem] overflow-hidden rounded-lg border border-border">
      <Map
        mapboxAccessToken={token}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        initialViewState={{ longitude: -98.5795, latitude: 39.8283, zoom: 3.5 }}
        reuseMaps
      >
        <NavigationControl position="bottom-right" />
      </Map>
    </div>
  );
}
