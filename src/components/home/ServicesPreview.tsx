import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

export default function ServicesPreview() {
  return (
    <section className="relative overflow-hidden bg-cyan-ice/55 py-18 lg:py-24 border-y border-cyan-100">
      <Container className="relative z-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="All-Inclusive Budget Package"
            heading="Everything Arranged Under One Budget"
            description="Every booking includes complete venue decorations, covered seating & tables, sound system, car parking, security, lift man, and generator backup."
          />
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-cyan-700 px-6 py-3 text-sm font-semibold text-cyan-900 transition-colors hover:bg-cyan-700 hover:text-white"
          >
            <span>Explore All Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteData.services.map((service) => (
            <div
              key={service.slug}
              className="service-card-border shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/10"
            >
              <Link
                to={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[calc(1rem-1.5px)] bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-cyan-deep">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cyan-deep/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-200 backdrop-blur-sm">
                    {service.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold text-slate-900 group-hover:text-cyan-800 transition-colors">
                      {service.shortTitle}
                    </h3>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-cyan-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
