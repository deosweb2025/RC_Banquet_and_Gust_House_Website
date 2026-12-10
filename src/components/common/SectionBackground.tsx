import { motion } from "framer-motion";

type BackgroundVariant =
  | "about-bokeh"
  | "contact-halo"
  | "footer-aurora"
  | "header-glow";

interface SectionBackgroundProps {
  variant: BackgroundVariant;
}

const bokehLights = [
  { size: "h-72 w-72", pos: "-left-16 top-12", color: "bg-cyan-300/20", dx: 32, dy: -22, dur: 16 },
  { size: "h-96 w-96", pos: "-right-20 bottom-10", color: "bg-cyan-500/12", dx: -28, dy: 24, dur: 20 },
  { size: "h-56 w-56", pos: "left-1/3 top-1/4", color: "bg-amber-300/15", dx: 20, dy: 18, dur: 14 },
  { size: "h-40 w-40", pos: "right-1/4 top-16", color: "bg-cyan-200/25", dx: -18, dy: -16, dur: 12 },
];

const footerSparkles = [
  { left: "10%", delay: 0, dur: 9, size: "h-1.5 w-1.5", color: "bg-cyan-300/60" },
  { left: "24%", delay: 2.2, dur: 11, size: "h-1 w-1", color: "bg-amber-300/60" },
  { left: "42%", delay: 1.1, dur: 10, size: "h-1.5 w-1.5", color: "bg-cyan-200/50" },
  { left: "58%", delay: 3.4, dur: 12, size: "h-1 w-1", color: "bg-amber-200/60" },
  { left: "74%", delay: 0.7, dur: 9.5, size: "h-1.5 w-1.5", color: "bg-cyan-300/55" },
  { left: "88%", delay: 2.8, dur: 11.5, size: "h-1 w-1", color: "bg-cyan-200/50" },
];

const chandelierGlints = [
  { top: "14%", left: "12%", delay: 0.2, dur: 4.8 },
  { top: "28%", left: "44%", delay: 1.6, dur: 5.4 },
  { top: "18%", right: "14%", delay: 0.9, dur: 4.5 },
  { bottom: "22%", left: "26%", delay: 2.3, dur: 5.8 },
  { bottom: "16%", right: "22%", delay: 1.1, dur: 5.0 },
];

export default function SectionBackground({ variant }: SectionBackgroundProps) {
  if (variant === "about-bokeh") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Soft Ivory-to-Ice-Cyan Luxury Wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 18% 20%, rgba(236, 254, 255, 0.9) 0%, rgba(255, 255, 255, 0.4) 55%, rgba(236, 254, 255, 0.7) 100%)",
          }}
        />

        {/* Flowing Sheer Banquet Drapery Silk Ribbons */}
        <motion.svg
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="none"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-x-0 top-0 h-full w-full opacity-55"
        >
          <defs>
            <linearGradient id="silkCyanGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
              <stop offset="35%" stopColor="#0891b2" stopOpacity="0.18" />
              <stop offset="68%" stopColor="#c59b27" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="silkGoldCyan" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#c59b27" stopOpacity="0" />
              <stop offset="45%" stopColor="#22d3ee" stopOpacity="0.16" />
              <stop offset="75%" stopColor="#c59b27" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>

          <motion.path
            d="M-80 140 C 260 40, 560 280, 920 150 C 1180 60, 1340 160, 1520 110"
            stroke="url(#silkCyanGold)"
            strokeWidth="2"
            animate={{
              d: [
                "M-80 140 C 260 40, 560 280, 920 150 C 1180 60, 1340 160, 1520 110",
                "M-80 170 C 280 90, 540 240, 900 185 C 1160 110, 1360 125, 1520 145",
                "M-80 140 C 260 40, 560 280, 920 150 C 1180 60, 1340 160, 1520 110",
              ],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M-60 360 C 300 440, 620 220, 980 350 C 1220 430, 1360 310, 1520 360"
            stroke="url(#silkGoldCyan)"
            strokeWidth="1.75"
            animate={{
              d: [
                "M-60 360 C 300 440, 620 220, 980 350 C 1220 430, 1360 310, 1520 360",
                "M-60 330 C 320 395, 600 265, 960 315 C 1200 375, 1380 345, 1520 325",
                "M-60 360 C 300 440, 620 220, 980 350 C 1220 430, 1360 310, 1520 360",
              ],
            }}
            transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.svg>

        {/* Warm Champagne & Cyan Chandelier Bokeh */}
        {bokehLights.map((orb, idx) => (
          <motion.div
            key={idx}
            animate={{
              x: [0, orb.dx, -orb.dx * 0.5, 0],
              y: [0, orb.dy, -orb.dy * 0.5, 0],
              scale: [1, 1.08, 0.96, 1],
            }}
            transition={{
              duration: orb.dur,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute rounded-full blur-3xl ${orb.size} ${orb.pos} ${orb.color}`}
          />
        ))}

        {/* Delicate 4-Point Chandelier Crystal Glints */}
        {chandelierGlints.map((glint, idx) => (
          <motion.span
            key={idx}
            style={{
              top: glint.top,
              left: glint.left,
              right: glint.right,
              bottom: glint.bottom,
            }}
            animate={{
              opacity: [0, 0.75, 0],
              scale: [0.5, 1.15, 0.5],
              rotate: [0, 45, 90],
            }}
            transition={{
              duration: glint.dur,
              delay: glint.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-3 w-3 text-amber-400/75"
          >
            <svg viewBox="0 0 24 24" className="h-full w-full fill-current">
              <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
            </svg>
          </motion.span>
        ))}
      </div>
    );
  }

  if (variant === "contact-halo") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          animate={{
            scale: [1, 1.14, 1],
            opacity: [0.18, 0.32, 0.18],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-400/25 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.08, 0.95, 1.08],
            opacity: [0.12, 0.24, 0.12],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-amber-300/15 blur-3xl"
        />
      </div>
    );
  }

  if (variant === "header-glow") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          animate={{
            opacity: [0.16, 0.28, 0.16],
            scale: [1, 1.08, 1],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-28 -top-28 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl"
        />
        <motion.div
          animate={{
            opacity: [0.1, 0.2, 0.1],
            x: [0, 24, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl"
        />
      </div>
    );
  }

  // "footer-aurora": Flowing cyan/gold aurora waves + rising celebration sparkles (NO dot texture)
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        animate={{
          x: [0, 55, -35, 0],
          y: [0, -20, 15, 0],
          opacity: [0.18, 0.3, 0.18],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -45, 25, 0],
          y: [0, 25, -15, 0],
          opacity: [0.14, 0.24, 0.14],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-cyan-500/20 blur-3xl"
      />
      <motion.div
        animate={{
          opacity: [0.08, 0.18, 0.08],
          scale: [0.95, 1.06, 0.95],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-300/10 blur-3xl"
      />

      {/* Gentle rising celebration sparkles */}
      {footerSparkles.map((s, idx) => (
        <motion.span
          key={idx}
          style={{ left: s.left, bottom: "-8px" }}
          animate={{
            y: [0, -280],
            opacity: [0, 0.85, 0],
            scale: [0.6, 1.15, 0.5],
          }}
          transition={{
            duration: s.dur,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className={`absolute rounded-full ${s.size} ${s.color}`}
        />
      ))}
    </div>
  );
}
