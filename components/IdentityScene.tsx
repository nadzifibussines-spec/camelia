"use client";

import { motion } from "framer-motion";

interface IdentitySceneProps {
  onContinue: () => void;
}

export default function IdentityScene({
  onContinue,
}: IdentitySceneProps) {
  return (
    <motion.section
      className="scene"
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
    >
      <div className="luxury-bg" />
      <div className="vignette" />

      <div className="relative z-10 flex flex-col items-center text-center px-8">
        <motion.div
          className="luxury-label mb-6"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
        >
          PRIVATE ACCESS
        </motion.div>

        <motion.h1
          className="hero-title playfair"
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
        >
          Are you Camelia?
        </motion.h1>

        <motion.button
          onClick={onContinue}
          className="luxury-btn mt-14 gold-glow"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1,
          }}
        >
          Yes, its me
        </motion.button>
      </div>
    </motion.section>
  );
}