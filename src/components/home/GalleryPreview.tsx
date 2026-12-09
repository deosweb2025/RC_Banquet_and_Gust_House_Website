import { Link } from "react-router-dom";
import { ArrowRight, Images, Film } from "lucide-react";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ImageReveal from "../common/ImageReveal";

export default function GalleryPreview() {
  const featuredPhotoIds = ["p4", "p41", "p44", "p46", "p49"];
  const featuredPhotos = siteData.gallery.photos.filter((photo) =>
    featuredPhotoIds.includes(photo.id)
  );
  const featuredVideo = siteData.gallery.videos[0];

  return (
    <section className="ambient-background bg-white py-18 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Visual Glimpse"
            heading="Inside R C BANQUET AND GUEST HOUSE"
            description="Step inside our decorated stages, chandelier-lit dining hall, rooftop mandap, and evening illuminations through real event photos and videos."
          />
          <Link
            to="/gallery"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cyan-700 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-cyan-800 shadow-sm"
          >
            <span>Open Full Gallery</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Asymmetric Editorial Photo + Video Bento */}
        <div className="mt-12 grid gap-4 md:grid-cols-12">
          {/* Large Feature Photo */}
          <div className="md:col-span-6 lg:col-span-5">
            <ImageReveal
              src={featuredPhotos[0].src}
              alt={featuredPhotos[0].alt}
              className="h-full min-h-[280px] rounded-2xl shadow-md"
            />
          </div>

          {/* 4 Photo Grid */}
          <div className="grid grid-cols-2 gap-4 md:col-span-6 lg:col-span-4">
            {featuredPhotos.slice(1, 5).map((photo) => (
              <ImageReveal
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                className="aspect-square rounded-2xl shadow-sm"
              />
            ))}
          </div>

          {/* Video Glimpse Card */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl bg-cyan-deep p-5 text-white shadow-lg md:col-span-12 lg:col-span-3">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-cyan-900/80 px-3 py-1 text-xs font-semibold text-cyan-200">
                <Film className="h-3.5 w-3.5 text-cyan-400" />
                <span>Venue Walkthrough</span>
              </div>
              <div className="mt-4 overflow-hidden rounded-xl border border-cyan-700/60 bg-black">
                <video
                  src={featuredVideo.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full object-cover"
                />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                {featuredVideo.title}
              </h3>
            </div>

            <Link
              to="/gallery"
              className="mt-5 inline-flex items-center justify-between rounded-xl border border-cyan-700/70 bg-cyan-900/50 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-cyan-200 transition-colors hover:bg-cyan-800 hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <Images className="h-4 w-4 text-cyan-400" />
                {siteData.gallery.photos.length} Photos &amp; {siteData.gallery.videos.length} Videos
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
