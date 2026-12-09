import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Film, Images } from "lucide-react";
import { siteData, type GalleryPhoto } from "../data/siteData";
import { assets } from "../data/assets";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";

const categories = [
  "All",
  "Stage & Decor",
  "Banquet Hall",
  "Dining & Buffet",
  "Exterior & Mandap",
] as const;

type CategoryFilter = (typeof categories)[number];
const INITIAL_VISIBLE_PHOTOS = 16;

export default function Gallery() {
  useDocumentTitle(
    siteData.seo.gallery.title,
    siteData.seo.gallery.description
  );

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [visiblePhotoCount, setVisiblePhotoCount] = useState(
    INITIAL_VISIBLE_PHOTOS
  );

  const filteredPhotos: GalleryPhoto[] =
    selectedCategory === "All"
      ? siteData.gallery.photos
      : siteData.gallery.photos.filter((p) => p.category === selectedCategory);
  const visiblePhotos = filteredPhotos.slice(0, visiblePhotoCount);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  return (
    <>
      <PageHeader
        variant="asymmetric-collage"
        eyebrow="Photo & Video Showcase"
        title="Moments & Spaces"
        subtitle="A closer look at our venue, décor, dining spaces and celebrations."
        image={assets.images.pic24}
        secondaryImage={assets.images.pic55}
        breadcrumbLabel="Gallery"
      />

      {/* Photo Gallery Section */}
      <section className="ambient-background py-16 lg:py-24 bg-white">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Photo Collection"
              heading="Venue Photography"
              description="Click any photograph to view it in full screen."
            />

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery photos">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                    setVisiblePhotoCount(INITIAL_VISIBLE_PHOTOS);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                    selectedCategory === cat
                      ? "bg-cyan-700 text-white shadow-sm"
                      : "border border-cyan-200 bg-cyan-ice/60 text-cyan-900 hover:bg-cyan-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {visiblePhotos.map((photo, index) => (
              <motion.button
                key={photo.id}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightboxIndex(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-cyan-100 bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-deep/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-white">
                    <Images className="h-3.5 w-3.5 text-cyan-300 shrink-0" />
                    <span className="line-clamp-1">{photo.category}</span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {visiblePhotoCount < filteredPhotos.length && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setVisiblePhotoCount(filteredPhotos.length)}
                className="rounded-full bg-cyan-700 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-cyan-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
              >
                Load More Photos
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* Video Showcase Section */}
      <section className="ambient-background border-t border-cyan-100 bg-cyan-ice/50 py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Video Walkthroughs"
            heading="Experience the Venue in Motion"
            description="Watch our real venue walkthrough videos showcasing lighting, stage setups, and dining arrangements."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteData.gallery.videos.map((video) => (
              <div
                key={video.id}
                className="overflow-hidden rounded-2xl border border-cyan-200/80 bg-white p-3 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="overflow-hidden rounded-xl bg-black">
                  <video
                    src={video.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-2.5 px-2 pt-3 pb-1">
                  <Film className="h-4 w-4 shrink-0 text-cyan-700" />
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {video.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-cyan-deep/95 p-4 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredPhotos.length) %
                    filteredPhotos.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 rounded-full bg-white/15 p-3 text-white hover:bg-white/25 transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div
              className="max-h-[85vh] max-w-5xl overflow-hidden rounded-2xl border border-cyan-400/30 bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredPhotos[lightboxIndex].src}
                alt={filteredPhotos[lightboxIndex].alt}
                className="max-h-[75vh] w-auto object-contain mx-auto"
              />
              <div className="bg-cyan-deep px-5 py-3 text-center text-sm text-cyan-100">
                {filteredPhotos[lightboxIndex].alt}
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 rounded-full bg-white/15 p-3 text-white hover:bg-white/25 transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
