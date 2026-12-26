"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Crosshair,
  Globe,
  MapPin,
  Navigation,
  Search,
  Send,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlueIphoneMockup } from "@/components/BlueIphoneMockup";
import { GoogleRouteMap } from "@/components/admin/events/GoogleRouteMap";
import { CustomDatePicker } from "@/components/admin/shared/CustomDatePicker";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";

type FormStep = 1 | 2;

interface LatLngPoint {
  lat: number;
  lng: number;
}

const COVER_PRESETS = [
  { label: "Coverage Map", src: "/images/features/map.png" },
  { label: "Shared Stride", src: "/images/features/share.png" },
  { label: "Leaderboard", src: "/images/features/leaderboard.png" },
  { label: "Daily Verse", src: "/images/features/qoute.png" },
  { label: "Dawn Streak", src: "/images/pill-streak-1.jpg" },
];

const CHURCH_OPTIONS = [
  { value: "Grace City Church", label: "Grace City Church" },
  { value: "New Hope Fellowship", label: "New Hope Fellowship" },
  { value: "Hill Country Chapel", label: "Hill Country Chapel" },
  { value: "Mitte Prayer Network", label: "Mitte Prayer Network" },
];

const ATTENDEE_AVATARS = ["HG", "OG", "AP", "SV"];
const MOMENT_IMAGES = [
  "/images/features/map.png",
  "/images/features/share.png",
  "/images/pill-streak-1.jpg",
  "/images/pill-streak-2.jpg",
];

export default function NewAdminEventPage() {
  const router = useRouter();
  const [step, setStep] = useState<FormStep>(1);
  const [toast, setToast] = useState<string | null>(null);

  // Step 1: Event Data
  const [title, setTitle] = useState("Revival City Coverage Walk");
  const [subtitle, setSubtitle] = useState(
    "Map every block together on a 5.2 km community prayer stride"
  );
  const [church, setChurch] = useState("Grace City Church");
  const [city, setCity] = useState("London, UK");
  const [day, setDay] = useState("27");
  const [monthShort, setMonthShort] = useState("Dec");
  const [dateFull, setDateFull] = useState("Saturday, December 2026");
  const [timeRange, setTimeRange] = useState("06:30 AM - 08:00 AM");
  const [duration, setDuration] = useState("1.5h");
  const [spotsLeft, setSpotsLeft] = useState("24");
  const [attendingCount, setAttendingCount] = useState("20+");
  const [hostHandle, setHostHandle] = useState("revival.lead");
  const [buttonText, setButtonText] = useState("Join the Event");
  const [imageSrc, setImageSrc] = useState("/images/features/map.png");
  const [aboutHeader1, setAboutHeader1] = useState("Community Coverage Stride");
  const [aboutBody1, setAboutBody1] = useState(
    "Step away from screens and cover every neighborhood street together! Track live GPS paths with fellow walkers and expand your shared community coverage map."
  );
  const [aboutHeader2, setAboutHeader2] = useState("Shared Notes & Milestones");
  const [aboutBody2, setAboutBody2] = useState(
    "Keep your walk public to contribute directly to the neighborhood coverage map, or switch to Private anytime for personal quiet reflection."
  );

  // Step 2: Google Maps Search + Current Location + Start -> End Route (Kerala fallback)
  const [startQuery, setStartQuery] = useState("Ernakulam South, Kochi");
  const [endQuery, setEndQuery] = useState("Marine Drive, Kochi");
  const [startPoint, setStartPoint] = useState<LatLngPoint>({
    lat: 9.9312,
    lng: 76.2673,
  });
  const [endPoint, setEndPoint] = useState<LatLngPoint>({
    lat: 9.9816,
    lng: 76.2753,
  });
  const [selectionMode, setSelectionMode] = useState<"start" | "end">("end");
  const [routeCoords, setRouteCoords] = useState<[number, number][]>([
    [76.2673, 9.9312],
    [76.2712, 9.9564],
    [76.2753, 9.9816],
  ]);
  const [routeDistanceKm, setRouteDistanceKm] = useState<number>(6.4);
  const [routeMinutes, setRouteMinutes] = useState<number>(74);
  const [isRouting, setIsRouting] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [mapFocusVersion, setMapFocusVersion] = useState(0);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const computeWalkingRoute = useCallback(
    async (origin: LatLngPoint, destination: LatLngPoint) => {
      setIsRouting(true);
      try {
        const res = await fetch("/api/maps/route", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ origin, destination }),
        });
        const data = await res.json();
        if (Array.isArray(data.coordinates) && data.coordinates.length >= 2) {
          setRouteCoords(data.coordinates);
          if (typeof data.distanceKm === "number") {
            setRouteDistanceKm(data.distanceKm);
          }
          if (typeof data.estimatedMinutes === "number") {
            setRouteMinutes(data.estimatedMinutes);
          }
        }
      } catch {
        // Keep existing fallback polyline silently if offline
      } finally {
        setIsRouting(false);
      }
    },
    []
  );

  // Auto-compute walking route whenever Start or End coordinates update
  useEffect(() => {
    if (step === 2) {
      computeWalkingRoute(startPoint, endPoint);
    }
  }, [step, startPoint, endPoint, computeWalkingRoute]);

  const handleSearchLocation = async (target: "start" | "end") => {
    const q = target === "start" ? startQuery.trim() : endQuery.trim();
    if (!q) return;
    try {
      const res = await fetch(
        `/api/maps/route?q=${encodeURIComponent(q)}`
      );
      const data = await res.json();
      if (!res.ok || data.fallback) {
        showToast(data.message || data.error || "Location not found");
        return;
      }
      const nextPt = { lat: data.lat, lng: data.lng };
      if (target === "start") {
        setStartPoint(nextPt);
        setStartQuery(data.formattedAddress || q);
        setMapFocusVersion((v) => v + 1);
        showToast(`Start set to ${data.shortLocation || q}`);
      } else {
        setEndPoint(nextPt);
        setEndQuery(data.formattedAddress || q);
        setMapFocusVersion((v) => v + 1);
        showToast(`Destination set to ${data.shortLocation || q}`);
      }
    } catch {
      showToast("Failed to search location");
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      showToast("Geolocation is not supported by your browser");
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextPt = {
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
        };
        setStartPoint(nextPt);
        setStartQuery(`Current Location (${nextPt.lat}, ${nextPt.lng})`);

        // If destination is far away (> ~15km), place a nearby destination so the map zooms into your neighborhood
        const distDeg =
          Math.abs(endPoint.lat - nextPt.lat) +
          Math.abs(endPoint.lng - nextPt.lng);
        if (distDeg > 0.15) {
          const nearbyEnd = {
            lat: Number((nextPt.lat + 0.0045).toFixed(5)),
            lng: Number((nextPt.lng + 0.0045).toFixed(5)),
          };
          setEndPoint(nearbyEnd);
          setEndQuery(`Nearby Walk End (${nearbyEnd.lat}, ${nearbyEnd.lng})`);
        }

        setMapFocusVersion((v) => v + 1);
        setIsLocating(false);
        showToast("Zoomed to your current location");
      },
      () => {
        setIsLocating(false);
        showToast("Unable to access location — check browser permissions");
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleMapPick = useCallback(
    async (lat: number, lng: number) => {
      let resolvedLabel = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
      try {
        const res = await fetch(`/api/maps/route?lat=${lat}&lng=${lng}`);
        const data = await res.json();
        if (data?.shortLocation) {
          resolvedLabel = data.shortLocation;
        }
      } catch {
        // Fallback to coordinate label
      }

      if (selectionMode === "start") {
        setStartPoint({ lat, lng });
        setStartQuery(resolvedLabel);
        showToast(`Start set to ${resolvedLabel}`);
      } else {
        setEndPoint({ lat, lng });
        setEndQuery(resolvedLabel);
        showToast(`Destination set to ${resolvedLabel}`);
      }
    },
    [selectionMode]
  );

  const normalizedRoutePoints = useMemo(() => {
    if (routeCoords.length === 0) return [];
    const lngs = routeCoords.map((p) => p[0]);
    const lats = routeCoords.map((p) => p[1]);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const spanLng = Math.max(0.0005, maxLng - minLng);
    const spanLat = Math.max(0.0005, maxLat - minLat);

    return routeCoords.map((p) => ({
      x: Number((22 + ((p[0] - minLng) / spanLng) * 196).toFixed(1)),
      y: Number((92 - ((p[1] - minLat) / spanLat) * 68).toFixed(1)),
    }));
  }, [routeCoords]);

  const handlePublishEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setStep(1);
      showToast("Please enter an event title");
      return;
    }
    showToast(`Published "${title.trim()}" (${routeDistanceKm} km route)`);
    setTimeout(() => {
      router.push("/admin/events");
    }, 800);
  };

  return (
    <AdminShell
      title="Create Walk Event"
      subtitle="Full-screen event builder with live iPhone preview"
      titleActions={
        <Link
          href="/admin/events"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#121217] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Events
        </Link>
      }
    >
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-[#16161c] px-4 py-2.5 text-[13px] font-medium text-white shadow-2xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Full-Size Split Builder: Left Form (Steps) + Right Live iPhone Mockup */}
      <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-[1.25fr_0.9fr]">
        {/* LEFT COLUMN: 2-Step Event & Google Maps Route Form */}
        <form
          onSubmit={handlePublishEvent}
          className="rounded-[24px] bg-[#08080b] p-5 sm:p-7"
        >
          {/* Top Step Indicator */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0e0e13] p-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className={`flex flex-1 items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
                step === 1
                  ? "bg-[#1e1e26] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  step > 1
                    ? "bg-emerald-500/20 text-emerald-400"
                    : step === 1
                      ? "bg-white text-black"
                      : "bg-[#181822] text-zinc-400"
                }`}
              >
                {step > 1 ? <Check className="h-3.5 w-3.5" /> : "1"}
              </span>
              <div>
                <p className="text-xs font-semibold">Event Data</p>
                <p className="text-[11px] text-zinc-500">
                  Title, schedule, host &amp; about
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setStep(2)}
              className={`flex flex-1 items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
                step === 2
                  ? "bg-[#1e1e26] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  step === 2
                    ? "bg-white text-black"
                    : "bg-[#181822] text-zinc-400"
                }`}
              >
                2
              </span>
              <div>
                <p className="text-xs font-semibold">Geolocation &amp; Route</p>
                <p className="text-[11px] text-zinc-500">
                  Search places, current location &amp; walk route
                </p>
              </div>
            </button>
          </div>

          {/* STEP 1: EVENT DATA */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    Event Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Revival City Coverage Walk"
                    className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    CTA Button Text
                  </label>
                  <input
                    type="text"
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                    placeholder="Join the Event"
                    className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Subtitle / Summary
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <span className="block text-xs font-medium text-zinc-300">
                    Church Group
                  </span>
                  <CustomSelect
                    ariaLabel="Church group"
                    value={church}
                    onChange={setChurch}
                    className="mt-1.5"
                    options={CHURCH_OPTIONS}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    Host Handle
                  </label>
                  <input
                    type="text"
                    value={hostHandle}
                    onChange={(e) => setHostHandle(e.target.value)}
                    className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    Day Number
                  </label>
                  <input
                    type="text"
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    Month Badge
                  </label>
                  <input
                    type="text"
                    value={monthShort}
                    onChange={(e) => setMonthShort(e.target.value)}
                    className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    Spots Left
                  </label>
                  <input
                    type="text"
                    value={spotsLeft}
                    onChange={(e) => setSpotsLeft(e.target.value)}
                    className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    Attending
                  </label>
                  <input
                    type="text"
                    value={attendingCount}
                    onChange={(e) => setAttendingCount(e.target.value)}
                    className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    Date Display
                  </label>
                  <CustomDatePicker
                    ariaLabel="Event date"
                    format="display"
                    value={dateFull}
                    onChange={setDateFull}
                    className="mt-1.5"
                    buttonClassName="bg-[#121217]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    Time Range
                  </label>
                  <input
                    type="text"
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-zinc-300">
                  Cover Thumbnail Artwork
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {COVER_PRESETS.map((preset) => {
                    const active = imageSrc === preset.src;
                    return (
                      <button
                        key={preset.src}
                        type="button"
                        onClick={() => setImageSrc(preset.src)}
                        className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-medium transition ${
                          active
                            ? "bg-[#1e1e26] text-white"
                            : "bg-[#121217] text-zinc-400 hover:bg-[#181820] hover:text-zinc-200"
                        }`}
                      >
                        <Image
                          src={preset.src}
                          alt={preset.label}
                          width={20}
                          height={20}
                          className="h-5 w-5 rounded-md object-cover"
                        />
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2 rounded-2xl bg-[#0e0e13] p-4">
                  <label className="block text-[11px] font-medium text-zinc-400">
                    About Section 1 Title
                  </label>
                  <input
                    type="text"
                    value={aboutHeader1}
                    onChange={(e) => setAboutHeader1(e.target.value)}
                    className="w-full rounded-xl bg-[#14141b] px-3 py-2 text-xs text-white focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    value={aboutBody1}
                    onChange={(e) => setAboutBody1(e.target.value)}
                    className="w-full resize-none rounded-xl bg-[#14141b] px-3 py-2 text-xs text-zinc-300 focus:outline-none"
                  />
                </div>

                <div className="space-y-2 rounded-2xl bg-[#0e0e13] p-4">
                  <label className="block text-[11px] font-medium text-zinc-400">
                    About Section 2 Title
                  </label>
                  <input
                    type="text"
                    value={aboutHeader2}
                    onChange={(e) => setAboutHeader2(e.target.value)}
                    className="w-full rounded-xl bg-[#14141b] px-3 py-2 text-xs text-white focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    value={aboutBody2}
                    onChange={(e) => setAboutBody2(e.target.value)}
                    className="w-full resize-none rounded-xl bg-[#14141b] px-3 py-2 text-xs text-zinc-300 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1e1e26] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
                >
                  Next: Geolocation &amp; Route
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: CLEAN GOOGLE MAPS START/END PICKER & ROUTE */}
          {step === 2 && (
            <div className="space-y-4">
              {/* Start & End Location Search Inputs */}
              <div className="grid grid-cols-1 gap-3">
                {/* Start Location */}
                <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-[#0e0e13] p-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="relative min-w-[180px] flex-1">
                    <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="text"
                      value={startQuery}
                      onChange={(e) => setStartQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleSearchLocation("start");
                        }
                      }}
                      placeholder="Search start location..."
                      className="w-full rounded-xl bg-[#14141b] py-2 pl-8 pr-3 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSearchLocation("start")}
                    className="rounded-xl bg-[#16161d] px-3 py-2 text-[11px] font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    disabled={isLocating}
                    onClick={handleUseCurrentLocation}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#16161d] px-3 py-2 text-[11px] font-medium text-emerald-400 transition hover:bg-[#1e1e26]"
                  >
                    <Crosshair className="h-3.5 w-3.5" />
                    {isLocating ? "Locating..." : "Current Location"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectionMode("start")}
                    className={`rounded-xl px-3 py-2 text-[11px] font-semibold transition ${
                      selectionMode === "start"
                        ? "bg-[#1e1e26] text-white"
                        : "bg-[#14141b] text-zinc-400 hover:text-white"
                    }`}
                  >
                    Pick on Map
                  </button>
                </div>

                {/* End Location */}
                <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-[#0e0e13] p-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                    <Navigation className="h-4 w-4" />
                  </span>
                  <div className="relative min-w-[180px] flex-1">
                    <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="text"
                      value={endQuery}
                      onChange={(e) => setEndQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleSearchLocation("end");
                        }
                      }}
                      placeholder="Search destination..."
                      className="w-full rounded-xl bg-[#14141b] py-2 pl-8 pr-3 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSearchLocation("end")}
                    className="rounded-xl bg-[#16161d] px-3 py-2 text-[11px] font-medium text-zinc-200 transition hover:bg-[#1e1e26] hover:text-white"
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectionMode("end")}
                    className={`rounded-xl px-3 py-2 text-[11px] font-semibold transition ${
                      selectionMode === "end"
                        ? "bg-[#1e1e26] text-white"
                        : "bg-[#14141b] text-zinc-400 hover:text-white"
                    }`}
                  >
                    Pick on Map
                  </button>
                </div>
              </div>

              {/* Tall Interactive Google Map */}
              <GoogleRouteMap
                centerLat={startPoint.lat}
                centerLng={startPoint.lng}
                focusVersion={mapFocusVersion}
                startPoint={startPoint}
                endPoint={endPoint}
                routeCoords={routeCoords}
                selectionMode={selectionMode}
                onMapPick={handleMapPick}
              />

              {/* Compact Route Summary Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#0e0e13] px-4 py-3 text-xs">
                <div className="flex items-center gap-2 text-zinc-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="max-w-[160px] truncate font-medium text-white">
                    {startQuery}
                  </span>
                  <span className="text-zinc-500">&rarr;</span>
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  <span className="max-w-[160px] truncate font-medium text-white">
                    {endQuery}
                  </span>
                </div>
                <span className="font-semibold text-sky-400 tabular-nums">
                  {isRouting
                    ? "Computing walking route..."
                    : `${routeDistanceKm.toFixed(2)} km · ~${routeMinutes} min walk`}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#121217] px-4 py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-[#1e1e26] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to Event Data
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e1e26] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2a2a36]"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Publish Event
                </button>
              </div>
            </div>
          )}
        </form>

        {/* RIGHT COLUMN: Live iPhone Mockup with RevivalStep Blue Gradient */}
        <div className="flex flex-col items-center">
          <div className="mb-3 flex items-center gap-2 text-xs text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Live iOS App Preview</span>
          </div>

          <BlueIphoneMockup className="w-full max-w-[340px]">
            <div
              className="relative flex h-full w-full flex-col overflow-hidden text-white"
              style={{
                background:
                  "linear-gradient(180deg, #0015ff 0%, #050d5c 38%, #070812 72%, #000000 100%)",
              }}
            >
              {/* Floating Top Bar */}
              <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 pt-9 pb-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 backdrop-blur-md">
                  <ArrowLeft className="h-3.5 w-3.5 text-white" />
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 backdrop-blur-md">
                  <Send className="h-3.5 w-3.5 text-white" />
                </span>
              </div>

              {/* Scrollable EventDetailScreen Body */}
              <div className="flex-1 space-y-3.5 overflow-y-auto px-4 pt-20 pb-20">
                {/* Hero Header */}
                <div className="flex items-center gap-3.5">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[18px] bg-[#1e1f28] shadow-lg">
                    <Image
                      src={imageSrc}
                      alt={title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h2 className="line-clamp-3 text-[17px] leading-snug font-bold tracking-tight text-white">
                    {title || "Event Title"}
                  </h2>
                </div>

                {/* Quick Stats 3-Col Frosted Card */}
                <div className="grid grid-cols-3 rounded-2xl bg-black/40 px-2 py-3 text-center backdrop-blur-md">
                  <div>
                    <p className="text-sm font-extrabold text-white tabular-nums">
                      {spotsLeft}
                    </p>
                    <p className="text-[10px] text-zinc-300">Spots left</p>
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-white tabular-nums">
                      {attendingCount}
                    </p>
                    <p className="text-[10px] text-zinc-300">Attending</p>
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-white tabular-nums">
                      {duration}
                    </p>
                    <p className="text-[10px] text-zinc-300">Duration</p>
                  </div>
                </div>

                {/* Date & Time Row */}
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-black/40 backdrop-blur-md">
                    <span className="text-[9px] font-medium text-zinc-300">
                      {monthShort}
                    </span>
                    <span className="text-base leading-tight font-extrabold text-white">
                      {day}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">
                      {dateFull}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[10px] text-zinc-300">
                      <Clock className="h-3 w-3 shrink-0" />
                      <span className="truncate">{timeRange}</span>
                    </p>
                  </div>
                </div>

                {/* Location Card with Mini Route Map */}
                <div className="flex items-center gap-2.5 rounded-2xl bg-black/40 p-2.5 backdrop-blur-md">
                  <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[#0c1929]">
                    <svg viewBox="0 0 240 110" className="h-full w-full">
                      {normalizedRoutePoints.length > 1 && (
                        <polyline
                          fill="none"
                          stroke="#38bdf8"
                          strokeWidth="4"
                          strokeLinecap="round"
                          points={normalizedRoutePoints
                            .map((p) => `${p.x},${p.y}`)
                            .join(" ")}
                        />
                      )}
                    </svg>
                    <span className="absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[10px] leading-snug font-medium text-zinc-100">
                      {startQuery} &rarr; {endQuery}
                    </p>
                    <span className="mt-1.5 inline-flex items-center gap-1 rounded-lg bg-white/15 px-2 py-0.5 text-[9px] font-semibold text-white">
                      <Navigation className="h-2.5 w-2.5" />
                      Get Direction · {routeDistanceKm.toFixed(1)} km
                    </span>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Globe className="h-3.5 w-3.5 text-white" />
                  </span>
                </div>

                {/* Hosted By & People Going Card */}
                <div className="space-y-2.5 rounded-2xl bg-black/40 p-3 backdrop-blur-md">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-300">Hosted By</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white">
                      <span className="h-3.5 w-3.5 rounded-full bg-indigo-500" />
                      {hostHandle}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-300">People Going</span>
                    <div className="flex -space-x-1.5">
                      {ATTENDEE_AVATARS.map((ini) => (
                        <span
                          key={ini}
                          className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2c2d35] text-[8px] font-bold text-white"
                        >
                          {ini}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* About The Event */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-white">
                    About The Event
                  </p>
                  <div>
                    <p className="text-[11px] font-semibold text-white">
                      🗺️ {aboutHeader1}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-zinc-300">
                      {aboutBody1}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-white">
                      🕯️ {aboutHeader2}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-zinc-300">
                      {aboutBody2}
                    </p>
                  </div>
                </div>

                {/* Event Moments Strip */}
                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-white">Event Moments</span>
                    <span className="text-[10px] text-zinc-400">See all</span>
                  </div>
                  <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
                    {MOMENT_IMAGES.map((src, i) => (
                      <div
                        key={i}
                        className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-[#181820]"
                      >
                        <Image
                          src={src}
                          alt="Moment"
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Bottom Join Button */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center pb-5 pt-3">
                <span className="rounded-[18px] bg-[#2563EB] px-6 py-2.5 text-xs font-bold text-white shadow-lg">
                  {buttonText || "Join the Event"}
                </span>
              </div>
            </div>
          </BlueIphoneMockup>
        </div>
      </div>
    </AdminShell>
  );
}
