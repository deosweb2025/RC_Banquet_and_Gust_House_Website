import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowRight, MessageCircle } from "lucide-react";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import SectionBackground from "../common/SectionBackground";

export default function ContactPreview() {
  const { cta } = siteData.home;

  return (
    <section className="relative overflow-hidden py-16 lg:py-24 bg-white">
      <Container className="relative z-10">
        <div className="relative overflow-hidden rounded-3xl bg-cyan-deep px-6 py-12 text-white shadow-2xl shadow-cyan-950/20 sm:px-12 sm:py-16 lg:px-16">
          <SectionBackground variant="contact-halo" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={cta.eyebrow}
                heading={cta.heading}
                description={cta.description}
                light
              />

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-cyan-400 px-7 py-3.5 text-sm font-bold text-cyan-deep transition-all hover:bg-cyan-300"
                >
                  <span>Visit Contact &amp; Map</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`https://wa.me/${siteData.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/50 bg-cyan-900/50 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cyan-800"
                >
                  <MessageCircle className="h-4 w-4 text-cyan-300" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-cyan-700/60 bg-cyan-navy/80 p-6 backdrop-blur-sm lg:col-span-5">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Call Directly
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    <a href={`tel:+91${siteData.contact.primaryPhone}`} className="hover:text-cyan-300">
                      {siteData.contact.primaryPhone}
                    </a>{" "}
                    /{" "}
                    <a href={`tel:+91${siteData.contact.secondaryPhone}`} className="hover:text-cyan-300">
                      {siteData.contact.secondaryPhone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteData.contact.email}`}
                    className="mt-1 block break-all text-base font-medium text-white hover:text-cyan-300"
                  >
                    {siteData.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Venue Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-cyan-100/90">
                    {siteData.location.shortAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
