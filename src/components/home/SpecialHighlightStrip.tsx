import { ShieldCheck, Sparkles, Handshake, Building2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";

const pillarIcons = [Building2, Sparkles, Handshake, ShieldCheck];

export default function SpecialHighlightStrip() {
  const { specialSection } = siteData.home;
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative z-20 -mt-4 pb-12 sm:-mt-14 lg:pb-16" aria-label="Signature Highlights">
      <Container>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="ambient-background overflow-hidden rounded-3xl border border-cyan-200/80 bg-gradient-to-br from-white via-cyan-ice/70 to-white p-6 shadow-xl shadow-cyan-950/10 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Intro */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-cyan-700">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                {specialSection.eyebrow}
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-cyan-deep sm:text-3xl">
                {specialSection.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {specialSection.description}
              </p>
            </div>

            {/* Right 4 Architectural Pillars */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {specialSection.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx % pillarIcons.length];
                return (
                  <motion.div
                    key={pillar.label}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.5,
                      delay: reduceMotion ? 0 : idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={reduceMotion ? undefined : { y: -4 }}
                    className="group rounded-2xl border border-cyan-100 bg-white p-5 transition-all duration-300 hover:border-cyan-400 hover:shadow-md hover:shadow-cyan-900/5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-700">
                          {pillar.label}
                        </p>
                        <p className="mt-1 font-display text-2xl font-bold text-slate-900">
                          {pillar.value}
                        </p>
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 transition-colors group-hover:bg-cyan-600 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <p className="mt-2 text-xs text-slate-600 sm:text-sm">
                      {pillar.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
