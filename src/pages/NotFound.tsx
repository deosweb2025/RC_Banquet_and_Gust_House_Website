import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Container from "../components/common/Container";

export default function NotFound() {
  useDocumentTitle("Page Not Found | R C BANQUET AND GUEST HOUSE");

  return (
    <section className="ambient-background flex min-h-[75vh] items-center bg-cyan-ice/40 pt-28 pb-20">
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-lg"
        >
          <p className="font-display text-7xl font-bold text-cyan-700 sm:text-8xl">
            404
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-base text-slate-600">
            The page you are looking for might have been moved or does not exist.
            Let’s take you back to R C BANQUET AND GUEST HOUSE.
          </p>
          <div className="mt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-700 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cyan-800"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Home</span>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
