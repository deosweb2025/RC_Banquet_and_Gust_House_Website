import { Link } from "react-router-dom";
import { ArrowRight, Calendar, MapPin, Handshake } from "lucide-react";
import { siteData } from "../data/siteData";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import ImageReveal from "../components/common/ImageReveal";
import SectionBackground from "../components/common/SectionBackground";

export default function About() {
  useDocumentTitle(siteData.seo.about.title, siteData.seo.about.description);
  const { about } = siteData;

  return (
    <>
      <PageHeader
        variant="editorial-split"
        eyebrow={about.eyebrow}
        title={about.heading}
        subtitle="A dedicated banquet hall and guest house in Kalikapur, Kolkata, offering complete budget-friendly arrangements and warm personal hospitality."
        image={about.images.main}
        breadcrumbLabel="About"
      />

      {/* Story Section */}
      <section className="relative overflow-hidden py-16 lg:py-24 bg-white">
        <SectionBackground variant="about-bokeh" />
        <Container className="relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="Our Story"
                heading="Built on Honest Hospitality & Transparent Value"
              />
              {about.story.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-slate-600 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}

              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-cyan-100 bg-cyan-ice/60 p-5">
                  <Calendar className="h-5 w-5 text-cyan-700" />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-cyan-800">
                    Established On
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-slate-900">
                    {siteData.company.established}
                  </p>
                </div>
                <div className="rounded-2xl border border-cyan-100 bg-cyan-ice/60 p-5">
                  <MapPin className="h-5 w-5 text-cyan-700" />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-cyan-800">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {siteData.location.shortAddress}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <ImageReveal
                src={about.images.secondary}
                alt="Banquet hall dining setup"
                className="aspect-[3/4] rounded-2xl shadow-md"
              />
              <ImageReveal
                src={about.images.terrace}
                alt="Dining area with covered tables"
                className="aspect-[3/4] rounded-2xl shadow-md"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Core Pillars */}
      <section className="relative overflow-hidden bg-cyan-ice/50 py-16 lg:py-24 border-t border-cyan-100">
        <SectionBackground variant="about-bokeh" />
        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Why Families Choose Us"
            heading="Designed Around Guest Comfort & Peace of Mind"
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {about.values.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-cyan-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg hover:shadow-cyan-950/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <Handshake className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-cyan-700 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-cyan-800 shadow-md"
            >
              <span>Schedule a Face-to-Face Visit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
