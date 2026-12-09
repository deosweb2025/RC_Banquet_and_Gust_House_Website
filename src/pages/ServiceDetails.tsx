import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Phone, CalendarCheck } from "lucide-react";
import { siteData } from "../data/siteData";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Container from "../components/common/Container";
import Breadcrumbs from "../components/common/Breadcrumbs";

export default function ServiceDetails() {
  const { slug } = useParams<{ slug: string }>();
  const service = siteData.services.find((s) => s.slug === slug);

  useDocumentTitle(
    service
      ? `${service.shortTitle} | ${siteData.company.name}`
      : siteData.seo.services.title,
    service?.summary || siteData.seo.services.description
  );

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const related = siteData.services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      {/* Header */}
      <section className="ambient-background-dark bg-cyan-deep pt-28 pb-16 text-white lg:pt-36">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Services", path: "/services" },
              { label: service.shortTitle },
            ]}
          />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
            {service.category}
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {service.title}
          </h1>
        </Container>
      </section>

      {/* Main Content */}
      <section className="ambient-background py-16 lg:py-24 bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="overflow-hidden rounded-3xl border border-cyan-100 shadow-lg lg:col-span-6">
              <img
                src={service.image}
                alt={service.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold text-slate-900">
                What Is Included
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {service.description}
              </p>

              <ul className="mt-6 space-y-3">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-800">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-cyan-200 bg-cyan-ice/70 p-6">
                <p className="text-sm font-medium text-cyan-950">
                  {siteData.contact.consultationNote}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={`tel:+91${siteData.contact.primaryPhone}`}
                    className="inline-flex items-center gap-2 rounded-full bg-cyan-700 px-6 py-3 text-sm font-semibold text-white hover:bg-cyan-800 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {siteData.contact.primaryPhone}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-700 px-6 py-3 text-sm font-semibold text-cyan-900 hover:bg-cyan-50 transition-colors"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>Book Venue Visit</span>
                  </Link>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 hover:text-cyan-900"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to All Services</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Facilities */}
          <div className="mt-20 border-t border-slate-100 pt-14">
            <h3 className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
              Other Included Facilities
            </h3>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-cyan-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-cyan-400"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="font-display text-xl font-semibold text-slate-900 group-hover:text-cyan-800">
                      {item.shortTitle}
                    </h4>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
