import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [clickBursts, setClickBursts] = useState([]);

  useEffect(() => {
    const moveHandler = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    const hoverIn = (event) => {
      if (
        event.target.closest(
          "a, button, input, textarea, [role='button'], .interactive"
        )
      ) {
        setIsHovering(true);
      }
    };

    const hoverOut = (event) => {
      if (
        event.target.closest(
          "a, button, input, textarea, [role='button'], .interactive"
        )
      ) {
        setIsHovering(false);
      }
    };

    const clickHandler = (event) => {
      const burst = { id: Date.now(), x: event.clientX, y: event.clientY };
      setClickBursts((prev) => [...prev, burst]);
      window.setTimeout(() => {
        setClickBursts((prev) => prev.filter((item) => item.id !== burst.id));
      }, 420);
    };

    window.addEventListener("mousemove", moveHandler, { passive: true });
    window.addEventListener("mouseover", hoverIn);
    window.addEventListener("mouseout", hoverOut);
    window.addEventListener("mousedown", clickHandler);

    return () => {
      window.removeEventListener("mousemove", moveHandler);
      window.removeEventListener("mouseover", hoverIn);
      window.removeEventListener("mouseout", hoverOut);
      window.removeEventListener("mousedown", clickHandler);
    };
  }, []);

  return (
    <>
      <motion.div
        className="chakra-cursor hidden md:block"
        animate={{
          x: position.x - 6,
          y: position.y - 6,
          scale: isHovering ? 1.35 : 1,
          boxShadow: isHovering
            ? "0 0 20px rgba(56, 189, 248, 0.7), 0 0 28px rgba(249, 115, 22, 0.65)"
            : "0 0 14px rgba(249, 115, 22, 0.65), 0 0 18px rgba(56, 189, 248, 0.4)",
        }}
        transition={{ type: "tween", duration: 0.09, ease: "linear" }}
      />

      <AnimatePresence>
        {clickBursts.map((burst) => (
          <motion.div
            key={burst.id}
            className="rasengan-burst hidden md:block"
            initial={{
              opacity: 0.9,
              scale: 0.2,
              x: burst.x - 8,
              y: burst.y - 8,
            }}
            animate={{ opacity: 0, scale: 2.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </>
  );
}

export default CustomCursor;
