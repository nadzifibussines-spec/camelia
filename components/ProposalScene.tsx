"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface ProposalSceneProps {
  onAccept: () => void;
}

export default function ProposalScene({
  onAccept,
}: ProposalSceneProps) {
  return (
    <section className="scene overflow-hidden">
      <Image
        src="/photos/proposal.jpg"
        alt="Proposal"
        fill
        priority
        className="
          object-cover
          scale-110
          blur-xl
        "
      />

      <div className="absolute inset-0 bg-black/75" />

      <div className="vignette" />

      <div className="relative z-10 text-center px-8">
        <motion.p
          className="luxury-label mb-6"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
        >
          06 • 06 • 2026
        </motion.p>

        <motion.h2
          className="
            playfair
            text-xl
            tracking-[0.4em]
            uppercase
            mb-10
          "
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.5,
          }}
        >
          Camelia Medina
        </motion.h2>

        <motion.p
          className="
            text-sm
            uppercase
            tracking-[0.3em]
            text-[#B08D57]
            mb-6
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
          There is only one question left
        </motion.p>

        <motion.h1
          className="
            playfair
            text-5xl
            md:text-7xl
            leading-tight
          "
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.5,
          }}
        >
          Will You Be
          <br />
          My Girlfriend?
        </motion.h1>

        <motion.div
          className="mt-14"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 2.5,
          }}
        >
          <button
            onClick={onAccept}
            className="
              luxury-btn
              gold-glow
            "
          >
            Yes ❤️
          </button>
        </motion.div>
      </div>
    </section>
  );
}