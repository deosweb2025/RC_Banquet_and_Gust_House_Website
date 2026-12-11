import { useState, type FormEvent } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ExternalLink,
  Handshake,
} from "lucide-react";
import { siteData } from "../data/siteData";
import { assets } from "../data/assets";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";

export default function Contact() {
  useDocumentTitle(
    siteData.seo.contact.title,
    siteData.seo.contact.description
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [occasion, setOccasion] = useState("Wedding / Reception");
  const [message, setMessage] = useState("");

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello R C BANQUET AND GUEST HOUSE,`,
      `Name: ${name || "Not specified"}`,
      `Phone: ${phone || "Not specified"}`,
      `Occasion: ${occasion}`,
      eventDate ? `Preferred Date: ${eventDate}` : "",
      message ? `Notes: ${message}` : "",
      `I would like to schedule a face-to-face visit to discuss package details.`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(
      lines
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHeader
        variant="glass-over-image"
        eyebrow="Visit & Connect"
        title="Let’s Plan Your Celebration"
        subtitle="Visit our Kalikapur venue or call us to discuss your date, arrangements and package in person."
        image={assets.images.pic59}
        breadcrumbLabel="Contact"
      />

      <section className="ambient-background py-16 lg:py-24 bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Direct Contact"
                heading="Reach R C BANQUET AND GUEST HOUSE"
                description={siteData.contact.consultationNote}
              />

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4 rounded-2xl border border-cyan-100 bg-cyan-ice/50 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-700 text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-800">
                      Phone Numbers · {siteData.company.proprietor}
                    </p>
                    <div className="mt-1 flex flex-col gap-1 text-base font-semibold text-slate-900">
                      <a
                        href={`tel:+91${siteData.contact.primaryPhone}`}
                        className="hover:text-cyan-700"
                      >
                        +91 {siteData.contact.primaryPhone}
                      </a>
                      <a
                        href={`tel:+91${siteData.contact.secondaryPhone}`}
                        className="hover:text-cyan-700"
                      >
                        +91 {siteData.contact.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-cyan-100 bg-cyan-ice/50 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-700 text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-800">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${siteData.contact.email}`}
                      className="mt-1 block break-all text-base font-semibold text-slate-900 hover:text-cyan-700"
                    >
                      {siteData.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-cyan-100 bg-cyan-ice/50 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-700 text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-800">
                      Venue Address
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-slate-800">
                      {siteData.location.shortAddress}
                    </p>
                    <a
                      href={siteData.location.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-cyan-100 bg-cyan-ice/50 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-700 text-white">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-800">
                      Social Media
                    </p>
                    <a
                      href={siteData.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-cyan-700"
                    >
                      <span>Visit Official Facebook Page</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Visit / Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-cyan-200 bg-white p-6 shadow-xl shadow-cyan-950/5 sm:p-10">
                <div className="flex items-center gap-3 text-cyan-700">
                  <Handshake className="h-6 w-6" />
                  <h2 className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
                    Request a Face-to-Face Meeting
                  </h2>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Share your event date and preferred contact details below to
                  send your inquiry directly on WhatsApp.
                </p>

                <form onSubmit={handleWhatsAppSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your 10-digit mobile number"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-occasion"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Occasion Type
                      </label>
                      <select
                        id="contact-occasion"
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      >
                        <option>Wedding / Reception</option>
                        <option>Engagement / Ring Ceremony</option>
                        <option>Anniversary / Birthday</option>
                        <option>Rice Ceremony / Family Gathering</option>
                        <option>Other Celebration</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="contact-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Preferred Event Date
                      </label>
                      <input
                        id="contact-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
                      Additional Notes
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Mention preferred visit time or any specific questions..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-cyan-700 px-8 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-cyan-800"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Send Inquiry via WhatsApp</span>
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="mt-16 overflow-hidden rounded-3xl border border-cyan-200 shadow-md">
            <iframe
              title="R C BANQUET AND GUEST HOUSE Location Map"
              src={siteData.location.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 sm:h-[420px]"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
