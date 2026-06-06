"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface MemorySceneProps {
  onContinue: () => void;
}

export default function MemoryScene({
  onContinue,
}: MemorySceneProps) {
  return (
    <motion.section
      className="scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Image
        src="/photos/memory.jpg"
        alt="Memory"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/55" />

      <div className="fade-top" />
      <div className="fade-bottom" />

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-8">
        <motion.h2
          className="
            playfair
            text-4xl
            md:text-6xl
            leading-tight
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
            duration: 1.2,
          }}
        >
          Some moments
          <br />
          become memories.
        </motion.h2>

        <motion.p
          className="
            mt-6
            text-lg
            text-[#F8F4EA]/80
          "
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
          Some memories become feelings.
        </motion.p>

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