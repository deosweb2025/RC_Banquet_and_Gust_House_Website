import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { siteData } from "../../data/siteData";

export default function FloatingActionButtons() {
  const whatsappText = encodeURIComponent(
    "Hello R C BANQUET AND GUEST HOUSE, I would like to inquire about booking and a face-to-face consultation."
  );

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Floating WhatsApp Button */}
      <motion.a
        href={`https://wa.me/${siteData.contact.whatsapp}?text=${whatsappText}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="group flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 p-0 text-white shadow-lg shadow-emerald-900/25 transition-colors hover:bg-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current shrink-0"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.047-.344-1.781-.656-3.125-1.359-5.172-4.516-5.328-4.719-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.531-.156.156-.313.328-.141.625.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
        </svg>
      </motion.a>

      {/* Floating Call Now Button */}
      <motion.a
        href={`tel:+91${siteData.contact.primaryPhone}`}
        aria-label="Call us"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-600 p-0 text-white shadow-lg shadow-cyan-950/30 transition-colors hover:bg-cyan-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        <Phone className="h-5 w-5 shrink-0" />
      </motion.a>
    </div>
  );
}
