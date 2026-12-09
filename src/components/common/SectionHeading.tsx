interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl ${alignment}`}>
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] ${
          light ? "text-cyan-300" : "text-cyan-700"
        }`}
      >
        <span
          className={`h-px w-6 ${light ? "bg-cyan-400" : "bg-cyan-600"}`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? "text-white" : "text-slate-900"
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? "text-cyan-100/80" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
