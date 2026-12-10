import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Sparkles } from "lucide-react";
import { gsap } from "../../animations/gsapConfig";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";

export default function Hero() {
  const { hero } = siteData.home;
  const [activeSlide, setActiveSlide] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<Set<number>>(() => new Set());
  const heroRef = useRef<HTMLElement | null>(null);

  // Keep the current image visible until the next image has loaded.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => {
        for (let offset = 1; offset <= hero.slides.length; offset += 1) {
          const next = (current + offset) % hero.slides.length;
          if (loadedSlides.has(next)) return next;
        }
        return current;
      });
    }, 3000);
    return () => window.clearInterval(timer);
  }, [hero.slides.length, loadedSlides]);

  // GSAP entrance choreography
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(max-width: 767px)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-eyebrow", { y: 18, opacity: 0, duration: 0.6 })
        .fromTo(
          ".hero-heading",
          { y: 22, clipPath: "inset(100% 0 0)" },
          { y: 0, clipPath: "inset(0% 0 0)", duration: 0.85 },
          "-=0.35"
        )
        .from(".hero-desc", { y: 20, opacity: 0, duration: 0.65 }, "-=0.4")
        .from(".hero-cta", { y: 16, opacity: 0, duration: 0.55, stagger: 0.1 }, "-=0.35");
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[78svh] items-center overflow-hidden bg-cyan-deep pt-24 pb-8 sm:min-h-[82svh] sm:pb-12 lg:min-h-screen lg:pb-28"
    >
      {/* 3-Image Cinematic Crossfade Background (changes every 3 seconds) */}
      <div className="absolute inset-0 z-0">
        {hero.slides.map((slide, index) => (
          <motion.div
            key={slide.caption}
            initial={false}
            animate={{
              opacity: index === activeSlide && loadedSlides.has(index) ? 1 : 0,
              scale: index === activeSlide ? 1 : 1.07,
            }}
            transition={{
              opacity: { duration: 1.0, ease: "easeInOut" },
              scale: { duration: 4.5, ease: "easeOut" },
            }}
            aria-hidden={index !== activeSlide}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt={slide.caption}
              onLoad={() => {
                setLoadedSlides((current) => new Set(current).add(index));
              }}
              className="h-full w-full object-cover object-center contrast-[1.05] saturate-[1.1] brightness-[1.08] sm:brightness-[0.94]"
            />
          </motion.div>
        ))}

        {/* Luxury Cyan & Champagne-Gold Vignette + Soft Text-Contrast Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-deep/55 via-cyan-deep/50 to-cyan-deep/65 sm:bg-gradient-to-r sm:from-cyan-deep/75 sm:via-cyan-deep/45 sm:to-cyan-deep/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-deep/35 via-transparent to-cyan-deep/10 sm:from-cyan-deep/45 sm:to-cyan-deep/35" />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(circle at 82% 20%, rgba(34, 211, 238, 0.2), transparent 45%), radial-gradient(circle at 68% 78%, rgba(212, 175, 55, 0.14), transparent 45%)",
          }}
        />
        {/* Subtle Animated Light Sweep */}
        <motion.div
          animate={{ x: ["-40%", "120%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-200/10 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Hero Foreground Content */}
      <Container className="relative z-10">
        <div className="max-w-3xl">
          <div className="hero-eyebrow inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-cyan-300/50 bg-cyan-950/50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-cyan-100 backdrop-blur-md sm:px-4 sm:text-xs sm:tracking-[0.2em]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
            <span>{hero.eyebrow}</span>
          </div>

          <h1 className="hero-heading hero-heading-highlight mt-4 max-w-5xl font-display text-[1.9rem] font-medium leading-[1.02] tracking-tight drop-shadow-md sm:mt-6 sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            {hero.heading}
          </h1>

          <p className="hero-desc mt-4 max-w-2xl text-base font-medium leading-relaxed text-white drop-shadow-sm sm:mt-6 sm:text-lg sm:text-cyan-50/90">
            {hero.description}
          </p>

          <div className="mt-6 flex w-full flex-col items-stretch gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Link
              to={hero.primaryCta.path}
              className="hero-cta inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-cyan-400 px-5 py-3 text-sm font-bold tracking-wide text-cyan-deep shadow-lg shadow-cyan-950/40 transition-all duration-300 hover:bg-cyan-300 hover:-translate-y-0.5 sm:w-auto sm:px-7 sm:py-3.5"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to={hero.secondaryCta.path}
              className="hero-cta inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/60 bg-cyan-950/35 px-5 py-3 text-sm font-semibold tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:border-cyan-200 sm:w-auto sm:px-7 sm:py-3.5"
            >
              <CalendarCheck className="h-4 w-4 text-cyan-300" />
              <span>{hero.secondaryCta.label}</span>
            </Link>
          </div>
        </div>

        <div className="mt-5 flex justify-center sm:mt-10 sm:justify-end">
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {hero.slides.map((slide, index) => (
              <button
                key={slide.caption}
                type="button"
                role="tab"
                aria-selected={activeSlide === index}
                aria-label={`Show slide ${index + 1}: ${slide.caption}`}
                disabled={!loadedSlides.has(index)}
                onClick={() => setActiveSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-10 bg-cyan-400"
                    : "w-2.5 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
