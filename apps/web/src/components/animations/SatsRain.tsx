"use client";

import { motion } from "framer-motion";

export const SatsRain = () => {
  const drops = new Array(25).fill(null);

  return (
    <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
      {drops.map((_, i) => (
        <motion.span
          key={i}
          initial={{ y: -100, opacity: 0 }}
          animate={{
            y: "100vh",
            opacity: [0, 1, 0],
          }}
          transition={{
            delay: i * 0.1,
            duration: 2,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className="absolute left-[50%] text-yellow-400 text-xl animate-ping"
          style={{ left: `${Math.random() * 100}%` }}
        >
          ⚡
        </motion.span>
      ))}
    </div>
  );
};
