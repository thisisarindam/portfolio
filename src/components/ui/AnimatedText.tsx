"use client";

import { motion, type Variants } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

const charVariants: Variants = {
  hidden: {
    y: "110%",
    rotate: 6,
    opacity: 0,
    filter: "blur(8px)",
  },
  visible: (i: number) => ({
    y: "0%",
    rotate: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      delay: i * 0.022,
    },
  }),
};

export default function AnimatedText({
  text,
  className,
  delay = 0,
  stagger = 0.022,
}: AnimatedTextProps) {
  const chars = Array.from(text);

  return (
    <span className={className} aria-label={text} aria-hidden>
      {chars.map((char, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block origin-bottom-left will-change-transform"
            custom={i}
            variants={charVariants}
            initial="hidden"
            animate="visible"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function AnimatedWords({
  text,
  className,
  delay = 0,
}: AnimatedTextProps) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 -mb-1">
          <motion.span
            className="inline-block origin-bottom-left will-change-transform"
            initial={{ y: "115%", rotate: 4, opacity: 0 }}
            whileInView={{ y: "0%", rotate: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration: 1.1,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * 0.06,
            }}
          >
            {word}
            {"\u00A0"}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
