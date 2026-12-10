import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingActionButtons from "./FloatingActionButtons";
import ScrollProgressBar from "../common/ScrollProgressBar";
import CustomCursor from "../common/CustomCursor";
import EntranceScreen from "../common/EntranceScreen";

export default function MainLayout() {
  const { pathname } = useLocation();
  const [showEntrance, setShowEntrance] = useState(
    () =>
      window.location.pathname === "/" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    if (!showEntrance) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => setShowEntrance(false), 2700);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [showEntrance]);

  return (
    <>
      <div
        aria-hidden={showEntrance}
        inert={showEntrance}
        className="relative flex min-h-screen flex-col bg-white text-slate-900"
      >
        <ScrollProgressBar />
        {!showEntrance && <CustomCursor />}
        <Navbar />
        <main className="flex-1">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>
        <FloatingActionButtons />
        <Footer />
      </div>
      <AnimatePresence>
        {showEntrance && <EntranceScreen onSkip={() => setShowEntrance(false)} />}
      </AnimatePresence>
    </>
  );
}
