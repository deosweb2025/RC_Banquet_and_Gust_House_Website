import { Link } from "react-router-dom";
import { Check, ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { siteData } from "../data/siteData";
import { assets } from "../data/assets";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";

export default function Services() {
  useDocumentTitle(
    siteData.seo.services.title,
    siteData.seo.services.description
  );

  return (
    <>
      <PageHeader
        variant="panoramic-curtain"
        eyebrow="All-Inclusive Budget Package"
        title="Complete Banquet Services & Venue Facilities"
        subtitle="One considered budget for every essential—from complete décor and dining to guest seating, sound, parking and power backup."
        image={assets.images.pic27}
        breadcrumbLabel="Services"
      />

      <section className="relative overflow-hidden py-16 lg:py-24 bg-white">
        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Included In Your Budget"
            heading="Every Essential Arranged With Care"
            description={siteData.contact.consultationNote}
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {siteData.services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                aria-label={`View ${service.shortTitle} details`}
                className="service-card-border block shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-600"
              >
                <div className="group flex h-full flex-col overflow-hidden rounded-[calc(1rem-1.5px)] bg-white">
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
                    <h2 className="font-display text-2xl font-semibold text-slate-900">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700 sm:text-sm">
                      {service.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-700 transition-colors group-hover:text-cyan-900">
                        <span>View Facility Details</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Face-to-Face Budget Consultation Banner */}
      <section className="ambient-background-dark bg-cyan-deep py-16 text-white">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
                Face-to-Face Consultation
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                Discuss Your Custom Budget in Person
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cyan-100/85 sm:text-base">
                We share all pricing, decor customizations, and booking details
                face-to-face with our clients at {siteData.location.shortAddress}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:+91${siteData.contact.primaryPhone}`}
                className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-bold text-cyan-deep hover:bg-cyan-300 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Call {siteData.contact.primaryPhone}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 px-6 py-3.5 text-sm font-semibold text-white hover:bg-cyan-900 transition-colors"
              >
                <span>Get Directions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
