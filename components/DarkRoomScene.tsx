"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface DarkRoomSceneProps {
  onContinue: () => void;
}

const messages = [
  "I wanted to tell you this before.",
  "But I wasn't ready.",
  "Maybe I was afraid.",
  "Afraid of changing what we already had.",
  "Because you became someone I never wanted to lose.",
  "But tonight...",
  "I don't want to hide this anymore.",
];

export default function DarkRoomScene({
  onContinue,
}: DarkRoomSceneProps) {
  const [step, setStep] = useState(0);

  const handleClick = () => {
    if (step < messages.length - 1) {
      setStep(step + 1);
    } else {
      onContinue();
    }
  };

  return (
    <section
      onClick={handleClick}
      className="
        scene
        bg-black
        cursor-pointer
        px-8
      "
    >
      <AnimatePresence mode="wait">
        <motion.h1
          key={step}
          className="
            playfair
            text-4xl
            text-center
            max-w-sm
          "
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
          }}
        >
          {messages[step]}
        </motion.h1>
      </AnimatePresence>

      <div className="absolute bottom-12 text-xs tracking-[0.3em] uppercase text-[#B08D57]">
        Tap anywhere
      </div>
    </section>
  );
}