// Minimal Portfolio — Next.js + Tailwind (no external UI libs)
// Drop into app/page.tsx. Requires Tailwind only.
"use client";

import { useMemo, useRef } from "react";




// Simple inline SVGs so we don't need lucide-react
function IconMail(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z"/>
    </svg>
  );
}
function IconGithub(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.17-3.37-1.17-.46-1.16-1.12-1.47-1.12-1.47-.92-.63.07-.62.07-.62 1.02.07 1.56 1.05 1.56 1.05.9 1.54 2.36 1.1 2.93.84.09-.66.35-1.1.63-1.35-2.22-.26-4.55-1.11-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.3.1-2.7 0 0 .85-.27 2.78 1.02A9.7 9.7 0 0 1 12 6.8c.86 0 1.73.12 2.54.36 1.93-1.29 2.78-1.02 2.78-1.02.56 1.4.21 2.44.1 2.7.65.7 1.03 1.6 1.03 2.68 0 3.85-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"/>
    </svg>
  );
}
function IconLinkedIn(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5A2.5 2.5 0 0 1 2.5 1 2.5 2.5 0 0 1 5 3.5ZM0 8.98h5V24H0V8.98ZM8.98 8.98H14v2.05h.08c.7-1.33 2.42-2.73 4.98-2.73 5.33 0 6.32 3.51 6.32 8.07V24h-5v-6.8c0-1.62-.03-3.7-2.26-3.7-2.27 0-2.62 1.77-2.62 3.59V24h-5V8.98Z"/>
    </svg>
  );
}
function IconArrow(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3Z"/>
    </svg>
  );
}
function SwipeRail({
  items,
}: {
  items: { title: string; blurb: string; href: string; image: string }[];
}) {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (amt: number) => {
    const el = railRef.current;
    if (!el) return;
    // scroll one card at a time
    const card = el.querySelector<HTMLElement>("[data-card]");
    const width = card ? card.offsetWidth + 16 /* gap */ : 320;
    el.scrollBy({ left: amt * width, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* Left / Right buttons */}
      <button
        aria-label="Previous"
        onClick={() => scrollByAmount(-1)}
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white/90 backdrop-blur hover:bg-white shadow"
      >
        ‹
      </button>
      <button
        aria-label="Next"
        onClick={() => scrollByAmount(1)}
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white/90 backdrop-blur hover:bg-white shadow"
      >
        ›
      </button>

      {/* Edge fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />

      {/* Scrollable rail */}
      <div
        ref={railRef}
        className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 -mx-4 px-4 md:mx-0 md:px-0"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {items.map((c) => (
          <a
            key={c.title}
            href={c.href}
            data-card
            className="snap-center shrink-0 w-[86%] sm:w-[420px] md:w-[460px] rounded-2xl overflow-hidden bg-white border border-neutral-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="aspect-[16/9] overflow-hidden bg-neutral-100">
              <img
                src={c.image}
                alt={c.title}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
                {c.blurb}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function MinimalPortfolio() {
  const accent = "#2563EB"; // Tailwind blue-600
  const sectionTitle = useMemo(
    () =>
      "text-xs tracking-widest text-neutral-500 uppercase font-medium mb-3",
    []
  );

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight">
            Shashank Katari
          </a>
          <nav className="flex items-center gap-5 text-sm">
            <a href="#about" className="hover:opacity-80">About</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="transition-opacity duration-500">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Projects, Journeys, Reflections.
          </h1>
          <p className="mt-4 max-w-2xl text-neutral-600 text-base md:text-lg">
            “My journey of making data and stories not just cleaner, but more meaningful and usable.”
          </p>
          <div className="mt-8 flex items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium shadow-sm border border-neutral-200 bg-white hover:bg-neutral-100"
            >
              View Projects <span className="ml-2 inline-block align-middle"><IconArrow className="h-4 w-4" /></span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium shadow-sm text-white"
              style={{ backgroundColor: accent }}
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16">
  <h2 className="text-xs tracking-widest text-neutral-500 uppercase font-medium mb-3">
    Explore
  </h2>

  <SwipeRail
    items={[
      {
        title: "Projects",
        href: "/projects",
        image:
          "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1600&auto=format&fit=crop",
        blurb:
          "Selected work across data, product, and creative builds—case studies inside.",
      },
      {
        title: "Reflections",
        href: "/reflections",
        image:
          "https://images.unsplash.com/photo-1517602302552-471fe67acf66?q=80&w=1600&auto=format&fit=crop",
        blurb:
          "Short notes on films, Spanish, and ideas that shaped how I work and learn.",
      },
      {
        title: "Journeys",
        href: "/journeys",
        image:
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop",
        blurb:
          "Travel mini-essays—place, feeling, lesson—with photos and quick tips.",
      },
    ]}
  />
</section>


      

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <h2 className={sectionTitle}>About</h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-10 items-start">
          <img
            src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=1200&auto=format&fit=crop"
            alt="Profile placeholder"
            className="rounded-2xl object-cover w-full h-56 md:h-72 border border-neutral-200"
            loading="lazy"
          />
          <div className="md:col-span-2">
            <p className="text-neutral-700 leading-relaxed">
              I work across data engineering and product — making complex data usable. I enjoy
              clean schemas, thoughtful UI, and shipping small improvements daily.
            </p>
            <p className="mt-3 text-neutral-700 leading-relaxed">
              Tooling: SQL, Python, Pandas, Airflow, Transformers, React, Tailwind.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-4 pb-24">
        <h2 className={sectionTitle}>Contact</h2>
        <div className="flex items-center gap-4">
          <a
            href="mailto:you@example.com"
            className="inline-flex items-center gap-2 text-sm hover:opacity-80"
          >
            <IconMail className="h-4 w-4" /> Email
          </a>
          <a
            href="https://github.com/yourhandle"
            className="inline-flex items-center gap-2 text-sm hover:opacity-80"
          >
            <IconGithub className="h-4 w-4" /> GitHub
          </a>
          <a
            href="https://linkedin.com/in/yourhandle"
            className="inline-flex items-center gap-2 text-sm hover:opacity-80"
          >
            <IconLinkedIn className="h-4 w-4" /> LinkedIn
          </a>
        </div>
        <p className="mt-6 text-xs text-neutral-500">© {new Date().getFullYear()} Shash</p>
      </section>
    </main>
  );
}
