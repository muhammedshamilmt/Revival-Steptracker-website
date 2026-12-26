"use client";

import { useState } from "react";
import { CustomSelect } from "@/components/admin/shared/CustomSelect";
import { TextReveal } from "@/components/TextReveal";

export function ContactSection() {
  const [topic, setTopic] = useState("Church Pilot");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero Header */}
      <section className="hero-atmosphere relative flex w-full flex-col overflow-hidden rounded-b-[36px] border-b border-white/10 pt-32 pb-16 sm:rounded-b-[48px] sm:pt-40 sm:pb-20">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-5 text-center sm:px-8">
          <TextReveal delay={0}>
            <div className="mb-7 flex items-center justify-center gap-3">
              <div className="flex items-center">
                <span className="eyebrow-line-left h-px w-10 sm:w-20" />
                <span className="h-1.5 w-1.5 rotate-45 bg-white/85 shadow-[0_0_10px_rgba(59,130,246,0.95)]" />
              </div>

              <span className="glass-pill rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-slate-200">
                Get in Touch
              </span>

              <div className="flex items-center">
                <span className="h-1.5 w-1.5 rotate-45 bg-white/85 shadow-[0_0_10px_rgba(59,130,246,0.95)]" />
                <span className="eyebrow-line-right h-px w-10 sm:w-20" />
              </div>
            </div>
          </TextReveal>

          <TextReveal delay={100}>
            <h1 className="heading-spotlight font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl md:text-[3.5rem] md:leading-[1.12]">
              Connect with our team
            </h1>
          </TextReveal>

          <TextReveal delay={180}>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Have a question about local church pilots, prayer-walk events, or
              early access? Send us a quick note below.
            </p>
          </TextReveal>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="mx-auto w-full max-w-5xl bg-black px-5 pt-20 pb-8 sm:px-8 sm:pt-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.35fr]">
          {/* Left Info Cards */}
          <div className="flex flex-col gap-5">
            <article className="rounded-[24px] bg-[#101013] p-7">
              <div className="relative mb-5 h-11 w-11">
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 inset-x-0.5 h-11 rounded-[14px] bg-[#0004ff]/45"
                />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-[14px] bg-gradient-to-b from-[#0015ff] to-[#0004ff] text-white shadow-sm">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      d="M10 2.5 16 6v8l-6 3.5L4 14V6l6-3.5Z"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
              <h2 className="font-display text-lg font-medium text-white">
                Church pilots &amp; partnerships
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Interested in piloting RevivalStep with your local church,
                youth group, or regional prayer network?
              </p>
              <p className="mt-4 text-xs font-medium text-blue-400">
                pilots@revivalstep.app
              </p>
            </article>

            <article className="rounded-[24px] bg-[#101013] p-7">
              <div className="relative mb-5 h-11 w-11">
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 inset-x-0.5 h-11 rounded-[14px] bg-[#0004ff]/45"
                />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-[14px] bg-gradient-to-b from-[#0015ff] to-[#0004ff] text-white shadow-sm">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="4.5" width="14" height="11" rx="2" />
                    <path d="m4 6 6 4.5L16 6" strokeLinecap="round" />
                  </svg>
                </span>
              </div>
              <h2 className="font-display text-lg font-medium text-white">
                General support &amp; privacy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Questions about route privacy, moderated prayer requests, or
                upcoming regions across the UK, Europe, America &amp; India.
              </p>
              <p className="mt-4 text-xs font-medium text-blue-400">
                hello@revivalstep.app
              </p>
            </article>
          </div>

          {/* Right Contact Form */}
          <div className="rounded-[28px] bg-[#101013] p-7 sm:p-9">
            {submitted ? (
              <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0015ff]/20 text-blue-400">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="m4.5 10.5 3.5 3.5 7.5-8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h2 className="mt-4 font-display text-xl font-medium text-white">
                  Message received
                </h2>
                <p className="mt-2 max-w-sm text-sm text-zinc-400">
                  Thank you for reaching out. Our team will get back to you
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 cursor-pointer rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/5"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Samuel Thomas"
                      className="mt-2 w-full rounded-xl  bg-[#07070a] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#0015ff] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@church.org"
                      className="mt-2 w-full rounded-xl  bg-[#07070a] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#0015ff] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Topic
                  </label>
                  <CustomSelect
                    id="contact-topic"
                    ariaLabel="Topic"
                    size="lg"
                    value={topic}
                    onChange={setTopic}
                    buttonClassName="mt-2 bg-[#07070a]"
                    options={[
                      { value: "Church Pilot", label: "Church Pilot" },
                      { value: "General Question", label: "General Question" },
                      { value: "Prayer Network", label: "Prayer Network" },
                      { value: "Feedback", label: "Feedback" },
                    ]}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell us about your church, city, or question..."
                    className="mt-2 w-full resize-none rounded-xl  bg-[#07070a] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#0015ff] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#0015ff] px-6 py-3 text-sm font-medium text-white  transition-colors hover:bg-[#0004ff]"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
