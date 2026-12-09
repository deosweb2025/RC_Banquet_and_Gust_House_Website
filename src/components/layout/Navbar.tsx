import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidHeader = scrolled || !isHome;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidHeader
          ? "border-b border-cyan-100/80 bg-white/95 py-3 shadow-sm backdrop-blur-md"
          : "bg-gradient-to-b from-cyan-deep/85 via-cyan-deep/45 to-transparent py-4"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="group flex min-w-0 items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg sm:gap-3"
          >
            <div className="h-16 w-16 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-105 sm:h-[4.5rem] sm:w-[4.5rem]">
              <img
                src={siteData.company.logo}
                alt={siteData.company.name}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <span
                className={`block whitespace-nowrap font-display text-[13px] font-bold tracking-wide sm:text-lg lg:text-xl ${
                  solidHeader ? "text-cyan-deep" : "text-white"
                }`}
              >
                {siteData.company.name}
              </span>
              <span
                className={`block text-[9px] font-medium uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.18em] ${
                  solidHeader ? "text-cyan-700" : "text-cyan-200"
                }`}
              >
                Est. {siteData.company.established} • Kolkata
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
            {siteData.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 rounded-full ${
                    isActive
                      ? solidHeader
                        ? "bg-cyan-50 text-cyan-800 font-semibold"
                        : "bg-white/15 text-cyan-200 font-semibold"
                      : solidHeader
                        ? "text-slate-700 hover:text-cyan-700 hover:bg-cyan-50/60"
                        : "text-white/90 hover:text-cyan-200 hover:bg-white/10"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:+91${siteData.contact.primaryPhone}`}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                solidHeader
                  ? "bg-cyan-700 text-white hover:bg-cyan-800 shadow-sm shadow-cyan-700/20"
                  : "bg-cyan-400 text-cyan-deep hover:bg-cyan-300 shadow-lg shadow-cyan-950/20"
              }`}
            >
              <Phone className="h-4 w-4" />
              <span>{siteData.contact.primaryPhone}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${
              solidHeader
                ? "bg-cyan-50 text-cyan-900 hover:bg-cyan-100"
                : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-cyan-100 bg-white shadow-xl lg:hidden"
          >
            <Container className="py-5">
              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                {siteData.navigation.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-cyan-50 text-cyan-800 font-semibold"
                          : "text-slate-700 hover:bg-slate-50 hover:text-cyan-700"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-4 border-t border-slate-100 pt-4 flex flex-col gap-2">
                <a
                  href={`tel:+91${siteData.contact.primaryPhone}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-700 px-5 py-3 text-sm font-semibold text-white hover:bg-cyan-800"
                >
                  <Phone className="h-4 w-4" />
                  Call {siteData.contact.primaryPhone}
                </a>
                <a
                  href={`tel:+91${siteData.contact.secondaryPhone}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-200 bg-cyan-50/70 px-5 py-2.5 text-sm font-semibold text-cyan-900"
                >
                  <Phone className="h-4 w-4" />
                  Alternate: {siteData.contact.secondaryPhone}
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
