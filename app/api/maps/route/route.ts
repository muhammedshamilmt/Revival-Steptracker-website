import { NextResponse } from "next/server";

function decodePolyline(encoded: string): [number, number][] {
  const coords: [number, number][] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;

  while (index < encoded.length) {
    let shift = 0;
    let result = 0;
    let byte = 0;
    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    const dLat = result & 1 ? ~(result >> 1) : result >> 1;
    lat += dLat;

    shift = 0;
    result = 0;
    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    const dLng = result & 1 ? ~(result >> 1) : result >> 1;
    lng += dLng;

    coords.push([lng / 1e5, lat / 1e5]);
  }
  return coords;
}

function getMapsApiKey(): string {
  return (
    process.env.GOOGLE_MAPS_API_KEY ||
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
    ""
  );
}

function getRoutesApiKey(): string {
  return process.env.GOOGLE_MAPS_ROUTES_API_KEY || getMapsApiKey();
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("mode");
  const query = searchParams.get("q")?.trim();
  const latParam = searchParams.get("lat");
  const lngParam = searchParams.get("lng");

  const mapKey = getMapsApiKey();
  const routesKey = getRoutesApiKey();

  if (mode === "config") {
    return NextResponse.json({
      apiKey: mapKey,
      fallbackLat: 9.9312,
      fallbackLng: 76.2673,
    });
  }

  // Method A: Reverse Geocode tapped map coordinates (lat, lng -> place/street name)
  if (latParam !== null && lngParam !== null) {
    const lat = Number.parseFloat(latParam);
    const lng = Number.parseFloat(lngParam);
    if (Number.isNaN(lat) || Number.isNaN(lng)) {
      return NextResponse.json(
        { error: "Invalid lat/lng coordinates" },
        { status: 400 }
      );
    }

    if (!routesKey) {
      return NextResponse.json({
        fallback: true,
        shortLocation: `Pin (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
        formattedAddress: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
        lat,
        lng,
      });
    }

    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${encodeURIComponent(
          routesKey
        )}`
      );
      const data = await res.json();
      const first = data?.results?.[0];
      if (!first) {
        return NextResponse.json({
          fallback: true,
          shortLocation: `Pin (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
          formattedAddress: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
          lat,
          lng,
        });
      }
      return NextResponse.json({
        fallback: false,
        shortLocation:
          first.address_components?.[1]?.long_name ||
          first.address_components?.[0]?.long_name ||
          first.formatted_address,
        formattedAddress: first.formatted_address,
        lat,
        lng,
      });
    } catch {
      return NextResponse.json({
        fallback: true,
        shortLocation: `Pin (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
        formattedAddress: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
        lat,
        lng,
      });
    }
  }

  // Method B: Destination Search (Places API New -> Geocoding API fallback)
  if (!query) {
    return NextResponse.json({ error: "Missing query" }, { status: 400 });
  }

  if (!routesKey) {
    return NextResponse.json({
      fallback: true,
      message: "Set GOOGLE_MAPS_API_KEY in .env.local for live place search.",
    });
  }

  try {
    // 1. Try Google Places API (New) searchText
    const placesRes = await fetch(
      "https://places.googleapis.com/v1/places:searchText",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": routesKey,
          "X-Goog-FieldMask":
            "places.displayName,places.formattedAddress,places.location",
        },
        body: JSON.stringify({ textQuery: query, maxResultCount: 1 }),
      }
    );

    if (placesRes.ok) {
      const placesData = await placesRes.json();
      const place = placesData?.places?.[0];
      if (place?.location) {
        return NextResponse.json({
          fallback: false,
          shortLocation: place.displayName?.text || query,
          formattedAddress:
            place.formattedAddress || place.displayName?.text || query,
          lat: place.location.latitude,
          lng: place.location.longitude,
        });
      }
    }

    // 2. Fallback to Google Geocoding API
    const geoRes = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
        query
      )}&key=${encodeURIComponent(routesKey)}`
    );
    const geoData = await geoRes.json();
    const first = geoData?.results?.[0];
    if (!first) {
      return NextResponse.json({ error: "Place not found" }, { status: 404 });
    }
    return NextResponse.json({
      fallback: false,
      formattedAddress: first.formatted_address,
      shortLocation:
        first.address_components?.[0]?.long_name || first.formatted_address,
      lat: first.geometry.location.lat,
      lng: first.geometry.location.lng,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to search location" },
      { status: 500 }
    );
  }
}

function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return Number((2 * R * Math.asin(Math.sqrt(h))).toFixed(2));
}

export async function POST(req: Request) {
  const routesKey = getRoutesApiKey();
  const referer = req.headers.get("referer") || "";

  try {
    const body = await req.json();
    const origin = body?.origin as { lat: number; lng: number } | undefined;
    const destination = body?.destination as
      | { lat: number; lng: number }
      | undefined;

    if (!origin || !destination) {
      return NextResponse.json(
        { error: "Origin and destination are required" },
        { status: 400 }
      );
    }

    const fallbackDistKm = Math.max(0.1, haversineKm(origin, destination));
    const fallbackCoords: [number, number][] = [
      [origin.lng, origin.lat],
      [(origin.lng + destination.lng) / 2, (origin.lat + destination.lat) / 2],
      [destination.lng, destination.lat],
    ];

    if (routesKey) {
      // 1. Try Google Routes API v2
      try {
        const res = await fetch(
          "https://routes.googleapis.com/directions/v2:computeRoutes",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Goog-Api-Key": routesKey,
              "X-Goog-FieldMask":
                "routes.duration,routes.distanceMeters,routes.polyline.encodedPolyline",
              ...(referer ? { Referer: referer } : {}),
            },
            body: JSON.stringify({
              origin: {
                location: {
                  latLng: { latitude: origin.lat, longitude: origin.lng },
                },
              },
              destination: {
                location: {
                  latLng: {
                    latitude: destination.lat,
                    longitude: destination.lng,
                  },
                },
              },
              travelMode: "WALK",
            }),
          }
        );

        const data = await res.json();
        const route = data?.routes?.[0];
        if (route?.polyline?.encodedPolyline) {
          const coordinates = decodePolyline(route.polyline.encodedPolyline);
          const distanceKm = Number(
            ((route.distanceMeters || 0) / 1000).toFixed(2)
          );
          const seconds = Number.parseInt(
            String(route.duration || "0s").replace("s", ""),
            10
          );

          return NextResponse.json({
            fallback: false,
            provider: "google_routes_v2",
            distanceKm,
            estimatedMinutes: Math.max(1, Math.round(seconds / 60)),
            coordinates,
          });
        }
      } catch {
        // Fall through to Google Directions API
      }

      // 2. Fallback to Google Directions API (walking)
      try {
        const dirRes = await fetch(
          `https://maps.googleapis.com/maps/api/directions/json?origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}&mode=walking&key=${encodeURIComponent(
            routesKey
          )}`,
          {
            headers: referer ? { Referer: referer } : undefined,
          }
        );
        const dirData = await dirRes.json();
        const leg = dirData?.routes?.[0]?.legs?.[0];
        const poly = dirData?.routes?.[0]?.overview_polyline?.points;
        if (poly) {
          const coordinates = decodePolyline(poly);
          const distanceKm = Number(
            ((leg?.distance?.value || fallbackDistKm * 1000) / 1000).toFixed(2)
          );
          const estimatedMinutes = Math.max(
            1,
            Math.round((leg?.duration?.value || fallbackDistKm * 720) / 60)
          );
          return NextResponse.json({
            fallback: false,
            provider: "google_directions",
            distanceKm,
            estimatedMinutes,
            coordinates,
          });
        }
      } catch {
        // Fall through to OSRM road-following fallback
      }
    }

    // 3. Road-following fallback via OSRM Foot Router (real roads & footpaths)
    try {
      const osrmRes = await fetch(
        `https://router.project-osrm.org/route/v1/foot/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson`
      );
      const osrmData = await osrmRes.json();
      const osrmRoute = osrmData?.routes?.[0];
      const coords = osrmRoute?.geometry?.coordinates as
        | [number, number][]
        | undefined;
      if (Array.isArray(coords) && coords.length >= 2) {
        const distanceKm = Number(
          ((osrmRoute.distance || fallbackDistKm * 1000) / 1000).toFixed(2)
        );
        const estimatedMinutes = Math.max(
          1,
          Math.round((osrmRoute.duration || fallbackDistKm * 720) / 60)
        );
        return NextResponse.json({
          fallback: false,
          provider: "osrm_foot",
          distanceKm,
          estimatedMinutes,
          coordinates: coords,
        });
      }
    } catch {
      // Fall through to geometric fallback
    }

    // 4. Last-resort geometric fallback
    return NextResponse.json({
      fallback: true,
      distanceKm: fallbackDistKm,
      estimatedMinutes: Math.max(2, Math.round(fallbackDistKm * 12)),
      coordinates: fallbackCoords,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to compute walking route" },
      { status: 500 }
    );
  }
}
