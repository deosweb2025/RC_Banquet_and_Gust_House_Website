import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const interactiveSelector = 'a, button, [role="button"], [data-cursor="interactive"]';
const nativeCursorSelector =
  'input, textarea, select, video, iframe, [contenteditable="true"], [role="textbox"]';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, { stiffness: 620, damping: 38, mass: 0.12 });
  const smoothY = useSpring(mouseY, { stiffness: 620, damping: 38, mass: 0.12 });

  useEffect(() => {
    const cursor = cursorRef.current;
    const supportsCustomCursor = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 768px)"
    ).matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!cursor || !supportsCustomCursor || prefersReducedMotion) return;

    document.body.classList.add("custom-cursor-active");

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      mouseX.set(event.clientX - 19);
      mouseY.set(event.clientY - 19);
      cursor.classList.add("is-visible");

      const target = event.target instanceof Element ? event.target : null;
      const usesNativeCursor = Boolean(target?.closest(nativeCursorSelector));
      cursor.classList.toggle("is-hidden", usesNativeCursor);
      cursor.classList.toggle(
        "is-interactive",
        Boolean(target?.closest(interactiveSelector)) && !usesNativeCursor
      );
      document.body.classList.toggle("custom-cursor-native", usesNativeCursor);
    };

    const handlePointerDown = () => cursor.classList.add("is-pressed");
    const handlePointerUp = () => cursor.classList.remove("is-pressed");
    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) {
        cursor.classList.remove("is-visible");
        document.body.classList.remove("custom-cursor-native");
      }
    };
    const handleWindowBlur = () => cursor.classList.remove("is-visible");

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("pointerout", handlePointerOut);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("blur", handleWindowBlur);
      document.body.classList.remove("custom-cursor-active", "custom-cursor-native");
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={cursorRef}
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="custom-cursor"
    >
      <span className="custom-cursor__shell">
        <span className="custom-cursor__inner-ring" />
        <span className="custom-cursor__center" />
      </span>
    </motion.div>
  );
}
