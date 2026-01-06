"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type Slide = {
  title: string;
  subtitle: string;
  points?: string[];
  badge: string;
  accent: string;
  gradientFrom: string;
  gradientTo: string;
  emoji: string;
  ctaLabel?: string;
  ctaHref?: string;
};

const slides: Slide[] = [
  {
    title: "Welcome to VRChat",
    subtitle: "A universe of user-created worlds, avatars, and moments.",
    points: ["Social VR at its core", "Limitless places to explore", "Bring your identity to life"],
    badge: "Intro",
    accent: "text-emerald-300",
    gradientFrom: "from-slate-900",
    gradientTo: "to-emerald-800",
    emoji: "🌌",
    ctaLabel: "Start Experience",
    ctaHref: "#start",
  },
  {
    title: "Express with Avatars",
    subtitle: "Customize or import avatars that move, emote, and feel like you.",
    points: ["Full-body support", "Gestures & expressions", "Community-made styles"],
    badge: "Avatars",
    accent: "text-indigo-200",
    gradientFrom: "from-indigo-900",
    gradientTo: "to-fuchsia-700",
    emoji: "🦋",
  },
  {
    title: "Worlds without Limits",
    subtitle: "Jump into clubs, art galleries, sci-fi hubs, or cozy cafés—made by the community.",
    points: ["Thousands of public worlds", "Events every day", "Build with Unity & Udon"],
    badge: "Worlds",
    accent: "text-amber-200",
    gradientFrom: "from-amber-900",
    gradientTo: "to-orange-700",
    emoji: "🏙️",
  },
  {
    title: "Play & Connect",
    subtitle: "Group hangouts, games, performances, workshops, and more—together in real time.",
    points: ["Voice + spatial audio", "Private or public instances", "Safety & trust tools built-in"],
    badge: "Social",
    accent: "text-teal-200",
    gradientFrom: "from-cyan-900",
    gradientTo: "to-teal-700",
    emoji: "🎉",
  },
  {
    title: "Ready to Jump In?",
    subtitle: "Available on PC, PCVR, and Quest standalone. Your journey starts in minutes.",
    points: ["Download the client", "Pick an avatar", "Meet friends or make new ones"],
    badge: "Get Started",
    accent: "text-lime-200",
    gradientFrom: "from-emerald-900",
    gradientTo: "to-lime-700",
    emoji: "🚀",
    ctaLabel: "Explore VRChat",
    ctaHref: "https://hello.vrchat.com/",
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const activeSlide = useMemo(() => slides[currentSlide], [currentSlide]);

  const handleNext = useCallback(() => {
    if (currentSlide >= slides.length - 1) return;
    setDirection("next");
    setCurrentSlide((prev) => prev + 1);
  }, [currentSlide]);

  const handlePrev = useCallback(() => {
    if (currentSlide <= 0) return;
    setDirection("prev");
    setCurrentSlide((prev) => prev - 1);
  }, [currentSlide]);

  const handleDotClick = useCallback(
    (index: number) => {
      if (index === currentSlide) return;
      setDirection(index > currentSlide ? "next" : "prev");
      setCurrentSlide(index);
    },
    [currentSlide]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        handleNext();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <main
      className="relative min-h-screen overflow-hidden text-white transition-colors duration-700"
      style={{
        backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08), transparent 30%), radial-gradient(circle at 80% 10%, rgba(255,255,255,0.08), transparent 28%)`,
      }}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${activeSlide.gradientFrom} ${activeSlide.gradientTo} transition-all duration-700`}
        aria-hidden
      />

      <div className="relative z-10 flex min-h-screen flex-col items-center px-6 py-10">
        <header className="flex w-full max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold uppercase tracking-widest">
              VRChat
            </span>
            <span className="text-sm text-white/70">Slide {currentSlide + 1} of {slides.length}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-white/70">
            <span className="rounded-full bg-white/10 px-3 py-1">Use ← → or space</span>
          </div>
        </header>

        <section
          className="relative mt-10 flex w-full max-w-6xl flex-1 items-center justify-center"
          aria-live="polite"
        >
          <div className="absolute left-6 top-1/2 -translate-y-1/2">
            <button
              onClick={handlePrev}
              aria-label="Previous slide"
              tabIndex={0}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white/80 ring-2 ring-white/10 transition hover:-translate-x-0.5 hover:bg-white/20 focus-visible:ring-4 focus-visible:ring-white/60 disabled:opacity-40"
              disabled={currentSlide === 0}
            >
              ←
            </button>
          </div>
          <div className="absolute right-6 top-1/2 -translate-y-1/2">
            <button
              onClick={handleNext}
              aria-label="Next slide"
              tabIndex={0}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white/80 ring-2 ring-white/10 transition hover:translate-x-0.5 hover:bg-white/20 focus-visible:ring-4 focus-visible:ring-white/60 disabled:opacity-40"
              disabled={currentSlide === slides.length - 1}
            >
              →
            </button>
          </div>

          <article
            key={activeSlide.title}
            className={`w-full max-w-4xl transform rounded-3xl border border-white/10 bg-white/10 p-10 shadow-2xl backdrop-blur-lg transition-all duration-700 ${
              direction === "next" ? "translate-y-0 opacity-100" : "translate-y-0 opacity-100"
            }`}
            role="group"
            aria-roledescription="slide"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/90">
                  {activeSlide.badge}
                </span>
                <span className={`text-3xl ${activeSlide.accent}`} aria-hidden>
                  {activeSlide.emoji}
                </span>
              </div>
              <span className="text-sm text-white/60">Flow mode · PPT-like</span>
            </div>

            <div className="mt-6 space-y-4">
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                {activeSlide.title}
              </h1>
              <p className="max-w-2xl text-lg text-white/80 sm:text-xl">{activeSlide.subtitle}</p>
              {activeSlide.points && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {activeSlide.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3 text-white/90 ring-1 ring-white/10"
                    >
                      <span className={`mt-1 text-lg ${activeSlide.accent}`} aria-hidden>
                        •
                      </span>
                      <span className="text-base leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={handleNext}
                aria-label="Go to next slide"
                tabIndex={0}
                className="rounded-full bg-white text-slate-900 px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-4 focus-visible:ring-white/70 disabled:opacity-50"
                disabled={currentSlide === slides.length - 1}
              >
                Next slide
              </button>
              {activeSlide.ctaHref && activeSlide.ctaLabel && (
                <a
                  href={activeSlide.ctaHref}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white/90 transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10 focus-visible:ring-4 focus-visible:ring-white/70"
                  aria-label={activeSlide.ctaLabel}
                >
                  {activeSlide.ctaLabel}
                </a>
              )}
            </div>
          </article>
        </section>

        <footer className="mt-6 flex w-full max-w-6xl flex-col items-center gap-4 pb-4">
          <div className="flex items-center gap-3">
            {slides.map((_, index) => (
              <button
                key={_.title}
                onClick={() => handleDotClick(index)}
                aria-label={`Go to slide ${index + 1}`}
                tabIndex={0}
                className={`h-2.5 rounded-full transition-all duration-300 focus-visible:ring-4 focus-visible:ring-white/60 ${
                  currentSlide === index ? "w-10 bg-white" : "w-3 bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-white/60">Tip: arrow keys or space to navigate</p>
        </footer>
      </div>
    </main>
  );
}
