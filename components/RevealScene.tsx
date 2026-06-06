"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface RevealSceneProps {
  onContinue: () => void;
}

export default function RevealScene({
  onContinue,
}: RevealSceneProps) {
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
      <motion.div
  className="absolute inset-0"
  initial={{
    scale: 1.15,
  }}
  animate={{
    scale: 1,
  }}
  transition={{
    duration: 10,
    ease: "easeOut",
  }}
>
        <Image
          src="/photos/cover.jpg"
          alt="Camelia"
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-black/55" />

      <div className="fade-top" />
      <div className="fade-bottom" />

      <div className="relative z-10 flex flex-col items-center justify-center px-8 text-center">
        <motion.h1
          className="
            playfair
            text-4xl
            md:text-6xl
            font-light
            leading-tight
            max-w-3xl
          "
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.5,
          }}
        >
          Out of all the people Ive met,
          <br />
          you became my favorite.
        </motion.h1>

        <motion.button
          onClick={onContinue}
          className="luxury-btn mt-12"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 2,
          }}
        >
          Continue
        </motion.button>
      </div>
    </motion.section>
  );
}