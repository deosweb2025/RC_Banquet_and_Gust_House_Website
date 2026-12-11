import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import SectionBackground from "../common/SectionBackground";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cyan-deep text-cyan-100 border-t border-cyan-900/60">
      <SectionBackground variant="footer-aurora" />
      <Container className="relative z-10 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="h-20 w-20 shrink-0 sm:h-24 sm:w-24">
                <img
                  src={siteData.company.logo}
                  alt={siteData.company.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {siteData.company.name}
                </h3>
                <p className="text-xs uppercase tracking-[0.18em] text-cyan-300">
                  Est. {siteData.company.established}
                </p>
              </div>
            </Link>

            <p className="mt-5 text-sm leading-relaxed text-cyan-100/80">
              {siteData.company.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteData.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow R C BANQUET AND GUEST HOUSE on Facebook"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-700/70 bg-cyan-900/50 px-4 py-2 text-xs font-semibold text-cyan-100 transition-colors hover:border-cyan-400 hover:bg-cyan-800 hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current text-cyan-300"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <span>Facebook Page</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-lg font-semibold text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteData.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-cyan-100/80 transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-lg font-semibold text-white">
              Included Facilities
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteData.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-cyan-100/80 transition-colors hover:text-cyan-300"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location Column */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-lg font-semibold text-white">
              Visit &amp; Contact
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm text-cyan-100/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <a
                  href={siteData.location.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300 transition-colors"
                >
                  {siteData.location.shortAddress}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-cyan-300">
                    {siteData.company.proprietor}
                  </span>
                  <a
                    href={`tel:+91${siteData.contact.primaryPhone}`}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    +91 {siteData.contact.primaryPhone}
                  </a>
                  <a
                    href={`tel:+91${siteData.contact.secondaryPhone}`}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    +91 {siteData.contact.secondaryPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <a
                  href={`mailto:${siteData.contact.email}`}
                  className="break-all hover:text-cyan-300 transition-colors"
                >
                  {siteData.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Attribution Bar — NO "All rights reserved" text */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cyan-800/70 pt-8 text-xs text-cyan-200/80 sm:flex-row">
          <p className="font-medium tracking-wide">
            {siteData.company.fullTitle} • Kalikapur, Kolkata
          </p>
          <p className="text-center sm:text-right">
            Designed &amp; Developed by
            <a
              href="https://www.teamdeoskolkata.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:text-red-700 transition-colors duration-300 ml-1"
            >
              Digital Exposure Online Service
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
