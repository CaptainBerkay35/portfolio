import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

const HOVER_TARGETS = "button, a, [role='button'], .cursor-pointer";

// Özel imleç yalnızca gerçek fare olan cihazlarda gösterilir (index.css'teki
// "cursor: none" kuralı da aynı medya sorgusunu kullanıyor).
const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

const CustomCursor = () => {
  const [isEnabled] = useState(hasFinePointer);
  const [isHovered, setIsHovered] = useState(false);
  const isHoveredRef = useRef(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // HIZLI AKIŞ: Stiffness artırıldı, damping düşürüldü
  const springConfig = { damping: 20, stiffness: 400, mass: 0.3 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (!isEnabled) return;

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    // Sadece hover durumu gerçekten değiştiğinde React'i yeniden çizdir
    const handleHoverStart = (e) => {
      const hovering = Boolean(e.target.closest?.(HOVER_TARGETS));
      if (hovering !== isHoveredRef.current) {
        isHoveredRef.current = hovering;
        setIsHovered(hovering);
      }
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mouseover", handleHoverStart, { passive: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleHoverStart);
    };
  }, [isEnabled, cursorX, cursorY]);

  if (!isEnabled) return null;

  return (
    <motion.div
      // Konum ve boyut yalnızca transform ile değişir: sayfa yeniden düzenlenmez.
      // mix-blend-difference kaldırıldı (her karede tüm sayfayı yeniden karıştırıyordu);
      // renkler zaten temaya göre ayarlı.
      className="fixed top-0 left-0 w-5 h-5 rounded-full border border-zinc-900 dark:border-white pointer-events-none z-[9999] flex items-center justify-center will-change-transform"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        scale: isHovered ? 2.5 : 1,
        backgroundColor: isHovered ? "rgba(128, 128, 128, 0.2)" : "rgba(128, 128, 128, 0)",
      }}
      transition={{ type: "spring", stiffness: 500, damping: 25 }}
    >
      <div className="w-1 h-1 bg-zinc-900 dark:bg-white rounded-full transition-colors duration-300" />
    </motion.div>
  );
};

export default CustomCursor;
