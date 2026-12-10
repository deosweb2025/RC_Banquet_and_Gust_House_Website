import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, MapPin, Images, Film } from "lucide-react";
import { siteData } from "../../data/siteData";
import Container from "./Container";
import Breadcrumbs from "./Breadcrumbs";
import SectionBackground from "./SectionBackground";

type HeaderVariant =
  | "editorial-split"
  | "panoramic-curtain"
  | "asymmetric-collage"
  | "glass-over-image";

interface PageHeaderProps {
  variant: HeaderVariant;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  secondaryImage?: string;
  breadcrumbLabel: string;
}

function PageHeaderTitle({
  title,
  className,
}: {
  title: string;
  className: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.h1
      initial={reduceMotion ? false : { clipPath: "inset(100% 0 0)", y: 18 }}
      animate={{ clipPath: "inset(0% 0 0)", y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.85,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`page-header-title hero-heading-highlight ${className}`}
    >
      {title}
    </motion.h1>
  );
}

export default function PageHeader({
  variant,
  eyebrow,
  title,
  subtitle,
  image,
  secondaryImage,
  breadcrumbLabel,
}: PageHeaderProps) {
  if (variant === "editorial-split") {
    return (
      <section className="relative overflow-hidden bg-cyan-deep pt-28 pb-14 lg:pt-32 lg:pb-20">
        <SectionBackground variant="header-glow" />
        <Container className="relative z-10">
          <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <Breadcrumbs items={[{ label: breadcrumbLabel }]} />
              <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                <span className="h-px w-8 bg-cyan-400" />
                {eyebrow}
              </span>
              <PageHeaderTitle
                title={title}
                className="mt-4 max-w-2xl font-display text-[2.4rem] font-semibold leading-[1.08] sm:text-5xl lg:text-[3.45rem] xl:text-6xl"
              />
              <p className="mt-5 max-w-lg text-base leading-relaxed text-cyan-100/85 sm:text-lg">
                {subtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-2xl lg:col-span-6"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-cyan-300/35 shadow-2xl shadow-black/25 sm:rounded-[2rem]">
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-cyan-950/85 px-4 py-2.5 text-white shadow-lg backdrop-blur-md sm:bottom-5 sm:left-5 sm:px-5">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-cyan-100 sm:text-sm">
                  Est. {siteData.company.established}
                </span>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    );
  }

  if (variant === "panoramic-curtain") {
    return (
      <section className="relative flex min-h-[430px] items-center overflow-hidden bg-cyan-deep py-24 sm:min-h-[460px] lg:min-h-[490px] lg:py-28">
        <div className="absolute inset-0 z-0">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-deep/75 via-cyan-deep/55 to-cyan-deep/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-deep/25 via-transparent to-cyan-deep/70" />
        </div>

        <Container className="relative z-10 text-center">
          <motion.div
            initial={{ y: 22 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65 }}
            className="mx-auto max-w-3xl"
          >
            <div className="flex justify-center">
              <Breadcrumbs items={[{ label: breadcrumbLabel }]} />
            </div>
            <div className="mx-auto flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300 sm:text-xs">
              <span className="h-px w-6 bg-cyan-400 sm:w-8" />
              <span>{eyebrow}</span>
              <span className="h-px w-6 bg-cyan-400 sm:w-8" />
            </div>
            <PageHeaderTitle
              title={title}
              className="mt-4 font-display text-3xl font-semibold leading-[1.12] sm:text-5xl lg:text-[3.5rem]"
            />
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-cyan-50/95 sm:mt-5 sm:text-lg">
              {subtitle}
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-cyan-200/45 bg-cyan-950/35 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-cyan-200 hover:bg-cyan-800/60"
            >
              Plan an in-person visit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </Container>
      </section>
    );
  }

  if (variant === "asymmetric-collage") {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-deep via-cyan-navy to-cyan-deep pt-28 pb-14 lg:pt-32 lg:pb-20">
        <SectionBackground variant="header-glow" />
        <Container className="relative z-10">
          <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ x: -20 }}
              animate={{ x: 0 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6"
            >
              <Breadcrumbs items={[{ label: breadcrumbLabel }]} />
              <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                <span className="h-px w-8 bg-cyan-400" />
                {eyebrow}
              </span>
              <PageHeaderTitle
                title={title}
                className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[3.35rem] xl:text-6xl"
              />
              <p className="mt-4 max-w-lg text-base leading-relaxed text-cyan-100/85 sm:text-lg">
                {subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-cyan-100">
                <span className="inline-flex items-center gap-2">
                  <Images className="h-4 w-4 text-cyan-300" />
                  <strong className="font-semibold text-white">{siteData.gallery.photos.length}</strong>
                  photos
                </span>
                <span className="hidden h-5 w-px bg-cyan-100/25 sm:block" />
                <span className="inline-flex items-center gap-2">
                  <Film className="h-4 w-4 text-cyan-300" />
                  <strong className="font-semibold text-white">{siteData.gallery.videos.length}</strong>
                  videos
                </span>
              </div>
            </motion.div>

            {/* Layered Asymmetric Collage */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
              className="relative mx-auto w-full max-w-2xl lg:col-span-6"
            >
              <div className="aspect-[4/3] w-[92%] overflow-hidden rounded-[1.6rem] border border-cyan-300/40 shadow-2xl shadow-black/25 sm:w-[88%] sm:rounded-[2rem]">
                <img
                  src={image}
                  alt="Decorated stage at R C BANQUET AND GUEST HOUSE"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative z-10 -mt-12 ml-auto w-[55%] overflow-hidden rounded-[1.25rem] border-2 border-cyan-50/90 shadow-2xl shadow-black/30 sm:-mt-16 sm:w-[48%] sm:rounded-[1.6rem]">
                <img
                  src={secondaryImage || image}
                  alt="Rooftop mandap at R C BANQUET AND GUEST HOUSE"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    );
  }

  // "glass-over-image" (Contact Page Header)
  return (
    <section className="relative flex min-h-[440px] items-center overflow-hidden bg-cyan-deep py-24 sm:min-h-[460px] lg:min-h-[500px] lg:py-28">
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover object-[center_45%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-deep/90 via-cyan-deep/65 to-cyan-deep/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-deep/35 via-transparent to-cyan-deep/15" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl text-white"
        >
          <Breadcrumbs items={[{ label: breadcrumbLabel }]} />
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            <span className="h-px w-8 bg-cyan-400" />
            {eyebrow}
          </span>
          <PageHeaderTitle
            title={title}
            className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl"
          />
          <p className="mt-4 max-w-xl text-base leading-relaxed text-cyan-100/90 sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-cyan-100/25 pt-5 text-sm">
            <span className="inline-flex max-w-full items-start gap-2 text-cyan-100">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
              {siteData.location.shortAddress}
            </span>
            <a
              href={`tel:+91${siteData.contact.primaryPhone}`}
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-1.5 text-xs font-bold text-cyan-deep hover:bg-cyan-300 transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              {siteData.contact.primaryPhone}
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
