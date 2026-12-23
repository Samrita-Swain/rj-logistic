
"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  type?: "left" | "right" | "up" | "zoom" | "blur" | "rotate" | "fade";
  delay?: number;
}

const animations = {
  left: {
    hidden: { opacity: 0, x: -70 },
    visible: { opacity: 1, x: 0 },
  },

  right: {
    hidden: { opacity: 0, x: 70 },
    visible: { opacity: 1, x: 0 },
  },

  up: {
    hidden: { opacity: 0, y: 70 },
    visible: { opacity: 1, y: 0 },
  },

  zoom: {
    hidden: { opacity: 0, scale: 0.88 },
    visible: { opacity: 1, scale: 1 },
  },

  blur: {
    hidden: { opacity: 0, y: 35, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },

  rotate: {
    hidden: { opacity: 0, rotate: -4, y: 35 },
    visible: { opacity: 1, rotate: 0, y: 0 },
  },

  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
};

export default function ScrollReveal({
  children,
  type = "up",
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();

  const isInView = useInView(ref, {
    once: false,
    amount: 0.12,
  });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={animations[type]}
      transition={{
        duration: 1.2,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        width: "100%",
        willChange: "transform, opacity",
      }}
    >
      {children}
    </motion.div>
  );
}
