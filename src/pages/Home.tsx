import { siteData } from "../data/siteData";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Hero from "../components/home/Hero";
import SpecialHighlightStrip from "../components/home/SpecialHighlightStrip";
import AboutPreview from "../components/home/AboutPreview";
import ServicesPreview from "../components/home/ServicesPreview";
import GalleryPreview from "../components/home/GalleryPreview";
import ContactPreview from "../components/home/ContactPreview";

export default function Home() {
  useDocumentTitle(siteData.seo.home.title, siteData.seo.home.description);

  return (
    <>
      <Hero />
      <SpecialHighlightStrip />
      <AboutPreview />
      <ServicesPreview />
      <GalleryPreview />
      <ContactPreview />
    </>
  );
}
