"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, Navigation } from "lucide-react";

interface LatLngPoint {
  lat: number;
  lng: number;
}

interface GoogleRouteMapProps {
  centerLat: number;
  centerLng: number;
  focusVersion?: number;
  startPoint: LatLngPoint | null;
  endPoint: LatLngPoint | null;
  routeCoords: [number, number][];
  selectionMode: "start" | "end";
  onMapPick: (lat: number, lng: number) => void;
}

declare global {
  interface Window {
    google?: {
      maps: {
        Map: new (
          el: HTMLElement,
          opts: Record<string, unknown>
        ) => {
          addListener: (
            event: string,
            cb: (e: { latLng?: { lat: () => number; lng: () => number } }) => void
          ) => { remove: () => void };
          setCenter: (pos: { lat: number; lng: number }) => void;
          setZoom: (zoom: number) => void;
          setTilt: (tilt: number) => void;
          setHeading: (heading: number) => void;
          moveCamera?: (opts: {
            center?: { lat: number; lng: number };
            zoom?: number;
            tilt?: number;
            heading?: number;
          }) => void;
          fitBounds: (bounds: unknown, padding?: number) => void;
          setOptions: (opts: Record<string, unknown>) => void;
        };
        RenderingType?: {
          VECTOR: string;
          RASTER: string;
        };
        Polyline: new (opts: Record<string, unknown>) => {
          setMap: (map: unknown) => void;
        };
        Marker: new (opts: Record<string, unknown>) => {
          setMap: (map: unknown) => void;
        };
        LatLngBounds: new () => {
          extend: (pos: { lat: number; lng: number }) => void;
        };
        SymbolPath: {
          CIRCLE: unknown;
        };
      };
    };
  }
}

const DARK_DUSK_MAP_STYLES = [
  { elementType: "geometry", stylers: [{ color: "#111827" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8fa0b8" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0a1220" }] },
  {
    featureType: "landscape",
    elementType: "geometry",
    stylers: [{ color: "#121a2b" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#142731" }],
  },
  {
    featureType: "poi.business",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "road.local",
    elementType: "geometry",
    stylers: [{ color: "#1f2a3f" }],
  },
  {
    featureType: "road.arterial",
    elementType: "geometry",
    stylers: [{ color: "#2d3b56" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#38466b" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#0a1220" }],
  },
];

export function GoogleRouteMap({
  centerLat,
  centerLng,
  focusVersion = 0,
  startPoint,
  endPoint,
  routeCoords,
  selectionMode,
  onMapPick,
}: GoogleRouteMapProps) {
  const [apiKey, setApiKey] = useState(
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""
  );
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<InstanceType<
    NonNullable<Window["google"]>["maps"]["Map"]
  > | null>(null);
  const overlaysRef = useRef<{ setMap: (m: unknown) => void }[]>([]);
  const [mapsReady, setMapsReady] = useState(false);
  const [mapTheme, setMapTheme] = useState<"default" | "dark_dusk">("default");
  const [is3DEnabled, setIs3DEnabled] = useState(true);

  // Resolve GOOGLE_MAPS_API_KEY from server config if NEXT_PUBLIC_ is not set
  useEffect(() => {
    if (apiKey) return;
    let active = true;
    fetch("/api/maps/route?mode=config")
      .then((r) => r.json())
      .then((d) => {
        if (active && d?.apiKey) {
          setApiKey(d.apiKey);
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [apiKey]);

  // Load Google Maps JS API
  useEffect(() => {
    if (!apiKey) return;
    if (window.google?.maps) {
      setMapsReady(true);
      return;
    }
    const existing = document.querySelector(
      'script[data-revival-gmaps="true"]'
    );
    if (existing) {
      existing.addEventListener("load", () => setMapsReady(true));
      return;
    }
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey
    )}&v=weekly`;
    script.async = true;
    script.defer = true;
    script.dataset.revivalGmaps = "true";
    script.onload = () => setMapsReady(true);
    document.head.appendChild(script);
  }, [apiKey]);

  // Initialize Google Map & bind click listener
  useEffect(() => {
    if (!apiKey || !mapsReady || !mapContainerRef.current || !window.google?.maps) {
      return;
    }
    const vectorMapId =
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID || "DEMO_MAP_ID";
    const targetColorScheme = mapTheme === "dark_dusk" ? "DARK" : "LIGHT";

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = new window.google.maps.Map(
        mapContainerRef.current,
        {
          center: { lat: centerLat, lng: centerLng },
          zoom: is3DEnabled ? 18 : 16.5,
          tilt: is3DEnabled ? 60 : 0,
          heading: is3DEnabled ? 25 : 0,
          mapId: vectorMapId,
          colorScheme: targetColorScheme,
          mapTypeId: "roadmap",
          renderingType: window.google.maps.RenderingType?.VECTOR ?? "VECTOR",
          disableDefaultUI: true,
          zoomControl: true,
          rotateControl: true,
        }
      );
    } else {
      const targetTilt = is3DEnabled ? 60 : 0;
      const targetHeading = is3DEnabled ? 25 : 0;
      mapInstanceRef.current.setOptions({
        colorScheme: targetColorScheme,
      });
      if (mapInstanceRef.current.moveCamera) {
        mapInstanceRef.current.moveCamera({
          tilt: targetTilt,
          heading: targetHeading,
          zoom: is3DEnabled ? 18 : 16.5,
        });
      } else {
        mapInstanceRef.current.setTilt(targetTilt);
        mapInstanceRef.current.setHeading(targetHeading);
      }
    }

    const listener = mapInstanceRef.current.addListener("click", (e) => {
      if (!e.latLng) return;
      onMapPick(
        Number(e.latLng.lat().toFixed(5)),
        Number(e.latLng.lng().toFixed(5))
      );
    });

    return () => {
      listener.remove();
    };
  }, [apiKey, mapsReady, centerLat, centerLng, mapTheme, is3DEnabled, onMapPick]);

  // Explicit pan & zoom when focusVersion increments (Current Location / Search)
  useEffect(() => {
    if (!mapsReady || !mapInstanceRef.current || focusVersion === 0) return;
    const targetZoom = is3DEnabled ? 17.8 : 16.5;
    const targetTilt = is3DEnabled ? 60 : 0;
    const targetHeading = is3DEnabled ? 25 : 0;
    if (mapInstanceRef.current.moveCamera) {
      mapInstanceRef.current.moveCamera({
        center: { lat: centerLat, lng: centerLng },
        zoom: targetZoom,
        tilt: targetTilt,
        heading: targetHeading,
      });
    } else {
      mapInstanceRef.current.setCenter({ lat: centerLat, lng: centerLng });
      mapInstanceRef.current.setZoom(targetZoom);
      mapInstanceRef.current.setTilt(targetTilt);
    }
  }, [mapsReady, focusVersion, centerLat, centerLng, is3DEnabled]);

  // Sync Start/End markers and walking route polyline onto live Google Map
  useEffect(() => {
    if (!mapsReady || !mapInstanceRef.current || !window.google?.maps) return;
    for (const ov of overlaysRef.current) {
      ov.setMap(null);
    }
    overlaysRef.current = [];

    const gmaps = window.google.maps;
    const bounds = new gmaps.LatLngBounds();
    let hasBounds = false;

    if (routeCoords.length >= 2) {
      const path = routeCoords.map(([lng, lat]) => {
        bounds.extend({ lat, lng });
        hasBounds = true;
        return { lat, lng };
      });
      const outerPoly = new gmaps.Polyline({
        path,
        geodesic: true,
        strokeColor: "#0048ff",
        strokeOpacity: 0.35,
        strokeWeight: 9,
        map: mapInstanceRef.current,
      });
      const poly = new gmaps.Polyline({
        path,
        geodesic: true,
        strokeColor: "#0048ff",
        strokeOpacity: 0.95,
        strokeWeight: 4.5,
        map: mapInstanceRef.current,
      });
      overlaysRef.current.push(outerPoly, poly);
    }

    if (startPoint) {
      bounds.extend(startPoint);
      hasBounds = true;
      overlaysRef.current.push(
        new gmaps.Marker({
          position: startPoint,
          map: mapInstanceRef.current,
          title: "Start Location",
          icon: {
            path: gmaps.SymbolPath.CIRCLE,
            scale: 7.5,
            fillColor: "#10b981",
            fillOpacity: 1,
            strokeColor: "#ffffff",
            strokeWeight: 2,
          },
        })
      );
    }

    if (endPoint) {
      bounds.extend(endPoint);
      hasBounds = true;
      overlaysRef.current.push(
        new gmaps.Marker({
          position: endPoint,
          map: mapInstanceRef.current,
          title: "End Location",
          icon: {
            path: gmaps.SymbolPath.CIRCLE,
            scale: 7.5,
            fillColor: "#0048ff",
            fillOpacity: 1,
            strokeColor: "#ffffff",
            strokeWeight: 2,
          },
        })
      );
    }

    if (hasBounds && startPoint && endPoint) {
      mapInstanceRef.current.fitBounds(bounds, 56);
      if (is3DEnabled) {
        setTimeout(() => {
          if (!mapInstanceRef.current) return;
          if (mapInstanceRef.current.moveCamera) {
            mapInstanceRef.current.moveCamera({ tilt: 60, heading: 25 });
          } else {
            mapInstanceRef.current.setTilt(60);
            mapInstanceRef.current.setHeading(25);
          }
        }, 120);
      }
    }
  }, [mapsReady, startPoint, endPoint, routeCoords, is3DEnabled]);

  // Fallback normalized SVG points when API key is missing
  const fallbackPts = useMemo(() => {
    const pts =
      routeCoords.length >= 2
        ? routeCoords
        : [
            startPoint ? [startPoint.lng, startPoint.lat] : [centerLng - 0.004, centerLat - 0.002],
            endPoint ? [endPoint.lng, endPoint.lat] : [centerLng + 0.004, centerLat + 0.002],
          ];
    const lngs = pts.map((p) => p[0]);
    const lats = pts.map((p) => p[1]);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const spanLng = Math.max(0.001, maxLng - minLng);
    const spanLat = Math.max(0.001, maxLat - minLat);
    return pts.map((p) => ({
      x: Number((48 + ((p[0] - minLng) / spanLng) * 304).toFixed(1)),
      y: Number((200 - ((p[1] - minLat) / spanLat) * 140).toFixed(1)),
    }));
  }, [routeCoords, startPoint, endPoint, centerLat, centerLng]);

  if (apiKey) {
    return (
      <div className="relative h-[460px] w-full overflow-hidden rounded-2xl bg-[#0c1929]">
        <div ref={mapContainerRef} className="h-full w-full" />
        <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">
          <MapPin
            className={`h-3.5 w-3.5 ${
              selectionMode === "start" ? "text-emerald-400" : "text-sky-400"
            }`}
          />
          Click map to set {selectionMode === "start" ? "Start" : "End"} point
        </div>

        {/* Native Default / Dark Dusk + 3D Tilt Toggle */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIs3DEnabled((prev) => !prev)}
            className={`rounded-full px-2.5 py-1.5 text-[10px] font-semibold backdrop-blur-md transition ${
              is3DEnabled
                ? "bg-white text-black"
                : "bg-black/75 text-zinc-300 hover:text-white"
            }`}
          >
            3D {is3DEnabled ? "60°" : "0°"}
          </button>

          <div className="inline-flex items-center gap-1 rounded-full bg-black/75 p-1 backdrop-blur-md">
            {(
              [
                { id: "default", label: "Default" },
                { id: "dark_dusk", label: "Dark Dusk" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMapTheme(opt.id)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition ${
                  mapTheme === opt.id
                    ? "bg-white text-black"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const rx = (e.clientX - rect.left) / rect.width - 0.5;
        const ry = 0.5 - (e.clientY - rect.top) / rect.height;
        onMapPick(
          Number((centerLat + ry * 0.014).toFixed(5)),
          Number((centerLng + rx * 0.014).toFixed(5))
        );
      }}
      title="Click on map to pick Start or End location"
      className="relative h-[460px] w-full cursor-crosshair overflow-hidden rounded-2xl bg-[#0c1929]"
    >
      <svg viewBox="0 0 400 240" className="h-full w-full">
        <rect width="400" height="240" fill="#0d1b2a" />
        <path
          d="M 180 0 C 195 55, 225 95, 255 135 C 285 170, 315 205, 330 240 L 400 240 L 400 0 Z"
          fill="#1b2838"
        />
        {[48, 96, 144, 192].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="400"
            y2={y}
            stroke="rgba(255,255,255,0.04)"
            strokeDasharray="4 5"
          />
        ))}
        {fallbackPts.length > 1 && (
          <polyline
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={fallbackPts.map((p) => `${p.x},${p.y}`).join(" ")}
          />
        )}
        {fallbackPts.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r={idx === 0 || idx === fallbackPts.length - 1 ? 6.5 : 4}
            fill={
              idx === 0
                ? "#10b981"
                : idx === fallbackPts.length - 1
                  ? "#0048ff"
                  : "#38bdf8"
            }
          />
        ))}
      </svg>

      <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">
        <Navigation
          className={`h-3.5 w-3.5 ${
            selectionMode === "start" ? "text-emerald-400" : "text-sky-400"
          }`}
        />
        Click map to set {selectionMode === "start" ? "Start" : "End"} point
      </div>
    </div>
  );
}
