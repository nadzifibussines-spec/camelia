"use client";

import { motion } from "framer-motion";

interface LetterSceneProps {
  onContinue: () => void;
}

export default function LetterScene({
  onContinue,
}: LetterSceneProps) {
  return (
    <motion.section
      className="scene overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="luxury-bg" />
      <div className="vignette" />

      <div
        className="
          absolute
          w-[450px]
          h-[450px]
          rounded-full
          bg-[#B08D57]/10
          blur-[180px]
        "
      />

      <div
        className="
          relative
          z-10
          max-w-sm
          px-8
          text-center
        "
      >
        <motion.p
          className="luxury-label mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          FOR YOU
        </motion.p>

        <motion.div
          className="
            space-y-8
            text-[#F8F4EA]/80
            leading-8
          "
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.2,
          }}
        >
          <p>
            Thank you for every conversation.
          </p>

          <p>
            Thank you for every laugh.
          </p>

          <p>
            Thank you for every moment
            that became part of my life.
          </p>

          <p className="pt-4 italic">
            Somewhere along the way...
          </p>

          <motion.p
            className="
              playfair
              text-3xl
              text-white
              leading-relaxed
              pt-4
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 2,
            }}
          >
            I fell in love
            <br />
            with you.
          </motion.p>
        </motion.div>

        <motion.button
          onClick={onContinue}
          className="luxury-btn mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 3,
          }}
        >
          Continue
        </motion.button>
      </div>
    </motion.section>
  );
}