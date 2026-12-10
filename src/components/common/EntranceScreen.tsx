import { motion } from "framer-motion";
import { siteData } from "../../data/siteData";

interface EntranceScreenProps {
  onSkip: () => void;
}

const floatingMotes = [
  { left: "18%", delay: 0.1, dur: 4.5, size: "h-1.5 w-1.5", color: "bg-cyan-300/70" },
  { left: "32%", delay: 0.5, dur: 5.2, size: "h-1 w-1", color: "bg-amber-300/80" },
  { left: "48%", delay: 0.2, dur: 4.8, size: "h-1.5 w-1.5", color: "bg-cyan-200/60" },
  { left: "66%", delay: 0.7, dur: 5.0, size: "h-1 w-1", color: "bg-amber-200/80" },
  { left: "82%", delay: 0.3, dur: 4.4, size: "h-1.5 w-1.5", color: "bg-cyan-300/70" },
];

export default function EntranceScreen({ onSkip }: EntranceScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[1000] flex items-center justify-center overflow-hidden bg-[#041d26] text-white"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: "blur(6px)",
      }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="entrance-title"
    >
      {/* Multi-layered Cyan & Champagne-Gold Atmospheric Backdrop */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9 }}
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(8, 145, 178, 0.34) 0%, rgba(6, 40, 51, 0.75) 45%, rgba(4, 24, 32, 1) 100%)",
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.22, 0.38, 0.22] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute h-[28rem] w-[28rem] rounded-full bg-amber-300/10 blur-3xl"
      />

      {/* Architectural Luxury Corner Frames */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-4 rounded-3xl border border-cyan-300/15 sm:inset-8"
      >
        <span className="absolute -left-px -top-px h-8 w-8 rounded-tl-3xl border-l-2 border-t-2 border-cyan-300/65" />
        <span className="absolute -right-px -top-px h-8 w-8 rounded-tr-3xl border-r-2 border-t-2 border-amber-300/65" />
        <span className="absolute -bottom-px -left-px h-8 w-8 rounded-bl-3xl border-b-2 border-l-2 border-amber-300/65" />
        <span className="absolute -bottom-px -right-px h-8 w-8 rounded-br-3xl border-b-2 border-r-2 border-cyan-300/65" />
      </motion.div>

      {/* Subtle Rising Celebration Motes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {floatingMotes.map((mote, i) => (
          <motion.span
            key={i}
            style={{ left: mote.left, bottom: "8%" }}
            animate={{ y: [0, -260], opacity: [0, 0.9, 0] }}
            transition={{
              duration: mote.dur,
              delay: mote.delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className={`absolute rounded-full ${mote.size} ${mote.color}`}
          />
        ))}
      </div>

      {/* Skip Intro Button */}
      <motion.button
        type="button"
        onClick={onSkip}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.4 }}
        className="absolute right-7 top-7 z-20 rounded-full border border-cyan-300/30 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100 backdrop-blur-md transition-all hover:border-cyan-200 hover:bg-white/15 sm:right-12 sm:top-12"
      >
        Skip Intro
      </motion.button>

      {/* Center Luxury Crest & Editorial Reveal */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.55 }}
          className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-200/90"
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-300" />
          <span>Est. {siteData.company.established}</span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-amber-300" />
        </motion.div>

        {/* Crest Emblem with Rotating Dual Bezel */}
        <motion.div
          className="relative grid h-36 w-36 place-items-center sm:h-40 sm:w-40"
          initial={{ opacity: 0, scale: 0.68 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 135, damping: 16 }}
        >
          {/* Outer Rotating Conic Halo */}
          <motion.span
            className="absolute -inset-4 rounded-full opacity-80"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(34,211,238,0.85) 80deg, rgba(252,211,77,0.75) 140deg, transparent 220deg)",
              WebkitMask:
                "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
            aria-hidden="true"
          />

          {/* Subtle Inner Glass Ring */}
          <span
            className="absolute -inset-1.5 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-sm"
            aria-hidden="true"
          />

          <img
            src={siteData.company.logo}
            alt={siteData.company.name}
            className="relative z-10 h-full w-full rounded-full object-contain p-1.5 drop-shadow-[0_12px_32px_rgba(34,211,238,0.35)]"
          />
        </motion.div>

        {/* Masked Serif Title Reveal */}
        <div className="mt-8 overflow-hidden">
          <motion.h1
            id="entrance-title"
            className="max-w-2xl font-display text-3xl font-semibold tracking-wide text-white sm:text-4xl md:text-[2.75rem]"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {siteData.company.name}
          </motion.h1>
        </div>

        <motion.p
          className="mt-2.5 text-xs font-medium uppercase tracking-[0.28em] text-cyan-200/90 sm:text-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Kalikapur · Kolkata
        </motion.p>

        <motion.p
          className="mt-2 font-display text-base italic text-amber-200/85 sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.55 }}
        >
          Where Every Celebration Becomes a Cherished Memory
        </motion.p>

        {/* Sleek Shimmer Progress Line */}
        <div className="mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-white/15">
          <motion.div
            className="h-full origin-left rounded-full bg-gradient-to-r from-cyan-400 via-cyan-200 to-amber-300 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.25, duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </motion.div>
  );
}
