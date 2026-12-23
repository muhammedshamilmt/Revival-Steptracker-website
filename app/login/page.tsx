"use client";

import React, { useState } from "react";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [email, setEmail] = useState("daniel@revivalsteps.com");
  const [password, setPassword] = useState("••••••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const CELL_STEP = 16;
    const GAP = 3;
    const PIXEL_SIZE = CELL_STEP - GAP; // 13px square with 3px gap
    const PALETTE = [
      [238, 242, 255], // #eef2ff
      [199, 210, 254], // #c7d2fe
      [165, 180, 252], // #a5b4fc
      [147, 168, 255], // #93a8ff
      [99, 102, 241],  // #6366f1
      [0, 21, 255],    // #0015ff
    ];

    let cols = 0;
    let rows = 0;
    let cellSeeds: Float32Array = new Float32Array(0);
    let rafId = 0;

    const buildGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / CELL_STEP);
      rows = Math.ceil(height / CELL_STEP);
      cellSeeds = new Float32Array(cols * rows);
      for (let i = 0; i < cellSeeds.length; i++) {
        cellSeeds[i] = Math.random();
      }
    };

    const drawFrame = (timeMs: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      const t = prefersReducedMotion ? 1.2 : timeMs * 0.0011;

      for (let r = 0; r < rows; r++) {
        const y = r * CELL_STEP;
        const normY = r / Math.max(1, rows - 1); // 0 top -> 1 bottom

        for (let c = 0; c < cols; c++) {
          const x = c * CELL_STEP;
          const seed = cellSeeds[r * cols + c];

          // Animated pixel wave silhouette rising from the bottom with organic steps
          const wave =
            0.22 +
            0.14 * Math.sin(c * 0.14 + t * 0.9) +
            0.09 * Math.cos(c * 0.27 - t * 1.25) +
            0.06 * Math.sin(c * 0.55 + t * 1.7 + seed * 2.0);

          const threshold = 1.0 - wave;
          const distFromEdge = normY - threshold;

          if (distFromEdge > 0) {
            // Active pixel block with clear 3px gap
            const shimmer =
              0.55 + 0.45 * Math.sin(t * 2.1 + seed * 6.283 + c * 0.2);
            const colorIdx = Math.min(
              PALETTE.length - 1,
              Math.floor(seed * 3.5 + (1 - shimmer) * 2.5)
            );
            const [cr, cg, cb] = PALETTE[colorIdx];
            const alpha = Math.min(0.88, 0.28 + distFromEdge * 1.35 * shimmer);

            ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;

            // Leading-edge cells occasionally render as circles like the dot-to-pixel transition
            if (distFromEdge < 0.045 && seed > 0.55) {
              const radius = PIXEL_SIZE * 0.46;
              ctx.beginPath();
              ctx.arc(
                x + PIXEL_SIZE / 2,
                y + PIXEL_SIZE / 2,
                radius,
                0,
                Math.PI * 2
              );
              ctx.fill();
            } else {
              ctx.fillRect(x, y, PIXEL_SIZE, PIXEL_SIZE);
            }
          } else {
            // Subtle background dot-matrix grid in inactive area
            const dotAlpha =
              0.08 +
              0.04 * Math.sin(t * 1.2 + seed * 6.283);
            ctx.fillStyle = `rgba(255, 255, 255, ${dotAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(
              x + PIXEL_SIZE / 2,
              y + PIXEL_SIZE / 2,
              1.6,
              0,
              Math.PI * 2
            );
            ctx.fill();
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    buildGrid();
    rafId = window.requestAnimationFrame(drawFrame);

    window.addEventListener("resize", buildGrid);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildGrid);
    };
  }, []);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setError("Please enter a valid coordinator email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setError(null);
    setIsSubmitting(true);
    showToast("Signed in · Opening RevivalStep Admin");
    setTimeout(() => {
      router.push("/admin");
    }, 550);
  };

  const handleProviderSignIn = (provider: "Google" | "GitHub") => {
    setError(null);
    setIsSubmitting(true);
    showToast(`Continuing with ${provider} · Opening Admin`);
    setTimeout(() => {
      router.push("/admin");
    }, 550);
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-black px-4 py-8 text-white sm:px-6 lg:px-8">
      {/* Top Floating Toast */}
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


      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />


      {/* Subtle Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-1/2 h-[640px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, rgba(0,21,255,0.45) 0%, rgba(0,4,255,0.18) 45%, transparent 75%)",
          }}
        />
      </div>

      {/* Main Split Auth Card */}
      <main className="relative z-10 grid w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-[24px] bg-[#08080b] p-3 shadow-2xl md:grid-cols-[1.04fr_1fr]">
        {/* Left Atmospheric Brand Panel (No Steps) */}
        <section
          aria-label="RevivalStep Brand"
          className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[18px] p-7 sm:p-10 md:min-h-[560px]"
          style={{
            background:
              "radial-gradient(92% 70% at 50% -4%, rgba(165, 180, 252, 0.92) 0%, rgba(38, 59, 255, 0.78) 32%, rgba(0, 21, 255, 0.42) 56%, rgba(8, 8, 11, 0.96) 88%), #08080b",
          }}
        >
          {/* Top Back Link */}
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md transition hover:bg-black/50 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to site
            </Link>
          </div>


          <div className="my-auto flex flex-col items-center pt-8 text-center md:pt-20">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-md">
                <Image
                  src="/images/logo/logo.png"
                  alt="RevivalStep"
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="text-base font-semibold tracking-tight text-white">
                RevivalStep
              </span>
            </div>

            <h1 className="mt-5 max-w-[300px] text-2xl font-semibold tracking-tight text-white sm:text-[28px] sm:leading-tight">
              Walk Every Street in Prayer
            </h1>

            <p className="mt-3 max-w-[310px] text-[13px] leading-relaxed text-zinc-300/90">
              Sign in to coordinate city prayer walks, pilot church groups, and
              live attendance across your network.
            </p>
          </div>


          <div className="pt-6 text-center text-[11px] font-medium text-zinc-400/80">
            Global Prayer Walk Companion · Pilot 1
          </div>
        </section>

        {/* Right Login Form Panel */}
        <section
          aria-label="Sign in form"
          className="flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-12"
        >
          <div className="mx-auto w-full max-w-[360px]">
            <div className="text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                Sign In Account
              </h2>
              <p className="mt-1.5 text-[13px] text-zinc-400">
                Enter your coordinator credentials to access your workspace.
              </p>
            </div>

            {/* OAuth / SSO Buttons */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleProviderSignIn("Google")}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#121217] px-4 py-2.5 text-[13px] font-medium text-zinc-200 transition hover:bg-[#1a1a22] hover:text-white disabled:opacity-50"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="#EA4335"
                    d="M12 10.2v3.9h5.4c-.2 1.2-1.4 3.6-5.4 3.6-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.1 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12s4.4 9.8 9.8 9.8c5.7 0 9.4-4 9.4-9.6 0-.6-.1-1.1-.2-1.6H12z"
                  />
                </svg>
                Google
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleProviderSignIn("GitHub")}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#121217] px-4 py-2.5 text-[13px] font-medium text-zinc-200 transition hover:bg-[#1a1a22] hover:text-white disabled:opacity-50"
              >
                <svg
                  className="h-4 w-4 shrink-0 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
                </svg>
                GitHub
              </button>
            </div>

            {/* Or Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/[0.06]" />
              <span className="text-[11px] font-medium text-zinc-500">Or</span>
              <div className="h-px flex-1 bg-white/[0.06]" />
            </div>

            {/* Credentials Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="eg. daniel@revivalsteps.com"
                  className="mt-1.5 w-full rounded-xl bg-[#121217] px-3.5 py-2.5 text-[13px] text-white placeholder:text-zinc-500 focus:bg-[#16161d] focus:outline-none focus:ring-2 focus:ring-white/15"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        "Password reset link sent to coordinator email."
                      )
                    }
                    className="text-[11px] font-medium text-zinc-400 transition hover:text-white"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative mt-1.5">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl bg-[#121217] py-2.5 pl-3.5 pr-10 text-[13px] text-white placeholder:text-zinc-500 focus:bg-[#16161d] focus:outline-none focus:ring-2 focus:ring-white/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 transition hover:text-zinc-200"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <p className="mt-1.5 text-[11px] text-zinc-500">
                  Must be at least 8 characters.
                </p>
              </div>

              {error && (
                <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-[13px] font-semibold text-black transition hover:bg-zinc-200 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    Signing In...
                  </>
                ) : (
                  "Log In"
                )}
              </button>
            </form>

            {/* Footer Note */}
            <p className="mt-6 text-center text-xs text-zinc-500">
              Need coordinator access?{" "}
              <Link
                href="/admin/contact"
                className="font-medium text-zinc-200 transition hover:text-white"
              >
                Contact Admin
              </Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
