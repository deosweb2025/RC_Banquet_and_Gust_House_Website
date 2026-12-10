import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ImageReveal from "../common/ImageReveal";
import SectionBackground from "../common/SectionBackground";

export default function AboutPreview() {
  const { aboutPreview } = siteData.home;
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-16 lg:py-24 bg-white">
      <SectionBackground variant="about-bokeh" />
      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Overlapping Visuals */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8">
                <ImageReveal
                  src={aboutPreview.images[0]}
                  alt="R C BANQUET AND GUEST HOUSE chandelier ceiling and dining hall"
                  className="aspect-[4/5] rounded-2xl shadow-lg"
                />
              </div>
              <div className="col-span-4 -ml-8 mb-6 z-10 sm:-ml-12">
                <ImageReveal
                  src={aboutPreview.images[1]}
                  alt="Rooftop mandap setup at R C BANQUET AND GUEST HOUSE"
                  className="aspect-[3/4] rounded-2xl border-4 border-white shadow-xl"
                />
              </div>
            </div>

            {/* Cyan Est. Floating Tag */}
            <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-cyan-200 bg-cyan-ice px-5 py-3 shadow-sm sm:absolute sm:bottom-4 sm:left-6 sm:mt-0">
              <span className="font-display text-2xl font-bold text-cyan-800">
                {siteData.company.established}
              </span>
              <span className="h-6 w-px bg-cyan-300" />
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-900">
                Serving Kolkata
              </span>
            </div>
          </div>

          {/* Story Content */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <SectionHeading
              eyebrow={aboutPreview.eyebrow}
              heading={aboutPreview.heading}
              description={aboutPreview.description}
            />

            <ul className="mt-7 space-y-3 text-sm text-slate-700 sm:text-base">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" />
                <span>
                  Air-conditioned banquet hall &amp; rooftop mandap space at Kalikapur Road
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" />
                <span>
                  One transparent budget covering decor, furniture, sound, parking, security, lift man &amp; generator
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" />
                <span>
                  Direct face-to-face consultation for personalized event planning
                </span>
              </li>
            </ul>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 rounded-full bg-cyan-deep px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-cyan-800 hover:-translate-y-0.5 shadow-md shadow-cyan-950/15"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="h-4 w-4 text-cyan-300" />
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
