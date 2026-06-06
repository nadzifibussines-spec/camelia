"use client";

import { motion } from "framer-motion";

interface LoadingSceneProps {
  onContinue: () => void;
}

export default function LoadingScene({
  onContinue,
}: LoadingSceneProps) {
  return (
    <motion.section
      className="scene safe-area"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        filter: "blur(10px)",
      }}
      transition={{
        duration: 1,
      }}
    >
      <div className="luxury-bg" />
      <div
  className="
    absolute
    w-[450px]
    h-[450px]
    rounded-full
    bg-[#B08D57]/10
    blur-[150px]
  "
/>
      <div className="vignette" />

      <div className="relative z-10 flex flex-col items-center text-center px-8">
        <motion.div
          className="luxury-label mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.5,
          }}
        >
          PRIVATE EXPERIENCE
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
          transition={{
            duration: 1.5,
          }}
        >
          For Camelia Medina
        </motion.h1>

        <motion.p
          className="mt-6 text-sm text-[#F8F4EA]/60 max-w-xs"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1.2,
          }}
        >
          This experience was created only for you.
        </motion.p>

        <motion.button
  onClick={onContinue}
  className="luxury-btn mt-14"
  animate={{
    scale: [1, 1.02, 1],
  }}
  transition={{
    duration: 3,
    repeat: Infinity,
  }}
>
  ENTER
</motion.button>
<p className="mt-6 text-xs text-[#F8F4EA]/40 tracking-[0.2em] uppercase">
  Created By Ahmad Nadzifi
</p>
      </div>
    </motion.section>
  );
}