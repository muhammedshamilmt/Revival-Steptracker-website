"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";

type NewsletterVariant = "hero" | "cta" | "footer";
type ToastTone = "success" | "info" | "error";

const VARIANT_CONFIG: Record<
  NewsletterVariant,
  {
    inputId: string;
    placeholder: string;
    buttonLabel: string;
    loadingLabel: string;
    successLabel: string;
    formClassName: string;
    inputClassName: string;
    buttonClassName: string;
  }
> = {
  hero: {
    inputId: "waitlist-email",
    placeholder: "Enter your email",
    buttonLabel: "Join waitlist",
    loadingLabel: "Joining...",
    successLabel: "Joined",
    formClassName:
      "animate-hero-rise mx-auto mt-9 flex w-full max-w-md flex-col items-center justify-center gap-2 sm:flex-row",
    inputClassName:
      "w-full flex-1 rounded-full border border-white/10 bg-[#0d0d10] px-5 py-2.5 text-sm text-white placeholder:text-zinc-400 transition-colors focus:border-[#0015ff] focus:outline-none sm:w-auto",
    buttonClassName:
      "inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0015ff] px-6 py-2.5 text-sm font-medium text-white transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto",
  },
  cta: {
    inputId: "cta-waitlist-email",
    placeholder: "Enter your email",
    buttonLabel: "Join waitlist",
    loadingLabel: "Joining...",
    successLabel: "Joined",
    formClassName:
      "mt-8 flex w-full max-w-md flex-col items-center gap-2.5 sm:flex-row",
    inputClassName:
      "w-full flex-1 rounded-full border border-white/10 bg-[#08080b] px-5 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#0015ff] focus:outline-none sm:w-auto",
    buttonClassName:
      "inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0015ff] px-6 py-3 text-sm font-medium text-white shadow-[0_0_32px_-2px_rgba(0,21,255,0.75)] transition-all hover:bg-[#0004ff] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto",
  },
  footer: {
    inputId: "footer-email",
    placeholder: "Enter email address",
    buttonLabel: "Subscribe",
    loadingLabel: "Saving...",
    successLabel: "Subscribed",
    formClassName:
      "mt-3 flex items-center rounded-full bg-[#07070a] p-1 pl-3.5 focus-within:border-[#0015ff]",
    inputClassName:
      "min-w-0 flex-1 bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none",
    buttonClassName:
      "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0015ff] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0004ff] disabled:cursor-not-allowed disabled:opacity-60",
  },
};

const TOAST_BADGE_STYLES: Record<ToastTone, string> = {
  success: "bg-emerald-500 text-white",
  info: "bg-[#0015ff] text-white",
  error: "bg-red-500 text-white",
};

function CheckIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 8.2 6.5 11.2 12.5 5" />
    </svg>
  );
}

function ToastIcon({ tone }: { tone: ToastTone }) {
  if (tone === "error") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="h-3 w-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      >
        <path d="M5 5l6 6M11 5l-6 6" />
      </svg>
    );
  }

  if (tone === "info") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="h-3 w-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      >
        <path d="M8 7.5v4" />
        <circle cx="8" cy="4.75" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return <CheckIcon className="h-3 w-3" />;
}

export function NewsletterForm({ variant }: { variant: NewsletterVariant }) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    tone: ToastTone;
  } | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  const config = VARIANT_CONFIG[variant];

  useEffect(() => {
    if (!toast) {
      setToastVisible(false);
      return;
    }

    const enterFrame = window.requestAnimationFrame(() => {
      setToastVisible(true);
    });
    const hideTimer = window.setTimeout(() => {
      setToastVisible(false);
    }, 3700);
    const removeTimer = window.setTimeout(() => {
      setToast(null);
    }, 4000);

    return () => {
      window.cancelAnimationFrame(enterFrame);
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, [toast]);

  function dismissToast() {
    setToastVisible(false);
    window.setTimeout(() => setToast(null), 300);
  }

  useEffect(() => {
    if (!isSuccess) return;
    const timer = window.setTimeout(() => setIsSuccess(false), 4000);
    return () => window.clearTimeout(timer);
  }, [isSuccess]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: variant }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
        alreadySubscribed?: boolean;
      };

      if (!response.ok) {
        setToast({
          message: data.error ?? "Something went wrong",
          tone: "error",
        });
        return;
      }

      if (data.alreadySubscribed) {
        setToast({
          message: "Already submitted",
          tone: "info",
        });
        return;
      }

      setIsSuccess(true);
      setToast({
        message: "Subscribed",
        tone: "success",
      });
      setEmail("");
    } catch {
      setToast({
        message: "Network error",
        tone: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className={config.formClassName}>
        <label htmlFor={config.inputId} className="sr-only">
          Email address
        </label>
        <input
          id={config.inputId}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (isSuccess) setIsSuccess(false);
          }}
          disabled={isSubmitting}
          placeholder={config.placeholder}
          className={config.inputClassName}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className={`${config.buttonClassName} ${
            isSuccess ? "!bg-emerald-600 hover:!bg-emerald-500" : ""
          }`}
        >
          {isSubmitting ? (
            config.loadingLabel
          ) : isSuccess ? (
            <>
              <CheckIcon className="h-3.5 w-3.5" />
              <span>{config.successLabel}</span>
            </>
          ) : (
            config.buttonLabel
          )}
        </button>
      </form>

      {toast &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            className={`fixed top-6 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3 rounded-full bg-[#121216]/95 py-2 pr-4 pl-2.5 text-sm font-medium whitespace-nowrap text-white shadow-[0_14px_36px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-300 ease-out ${
              toastVisible
                ? "translate-y-0 scale-100 opacity-100"
                : "-translate-y-3 scale-95 opacity-0"
            }`}
          >
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${TOAST_BADGE_STYLES[toast.tone]}`}
            >
              <ToastIcon tone={toast.tone} />
            </span>
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={dismissToast}
              className="ml-1 cursor-pointer text-sm font-medium text-[#7b8bff] transition-colors hover:text-[#a3aeff]"
            >
              Dismiss
            </button>
          </div>,
          document.body,
        )}
    </div>
  );
}
