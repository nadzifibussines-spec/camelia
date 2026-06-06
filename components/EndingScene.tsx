"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function EndingScene() {
  return (
    <section className="scene overflow-hidden">
      {/* Background Photo */}
      <Image
        src="/photos/proposal.jpg"
        alt="Ending"
        fill
        priority
        className="
          object-cover
          scale-110
        "
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Vignette */}
      <div className="vignette" />

      {/* Soft Gold Glow */}
      <div
        className="
          absolute
          w-[500px]
          h-[500px]
          rounded-full
          bg-[#B08D57]/10
          blur-[180px]
        "
      />

      <div className="relative z-10 text-center px-8">
        <motion.p
          className="
            luxury-label
            mb-8
          "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          06 • 06 • 2026
        </motion.p>

        <motion.h1
          className="
            playfair
            text-5xl
            md:text-7xl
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
          The Beginning
          <br />
          Of Us
        </motion.h1>

        <motion.div
          className="
            mt-16
            playfair
            text-3xl
            leading-relaxed
          "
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
          Ahmad Nadzifi
          <br />
          <span className="text-[#D4AF37]">♡</span>
          <br />
          Camelia Medina
        </motion.div>

        <motion.div
          className="
            w-24
            h-px
            bg-[#B08D57]
            mx-auto
            my-10
          "
          initial={{
            width: 0,
          }}
          animate={{
            width: 96,
          }}
          transition={{
            delay: 3,
            duration: 1,
          }}
        />

        <motion.p
          className="
            text-sm
            md:text-base
            text-[#F8F4EA]/70
            italic
            leading-8
          "
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 4,
          }}
        >
          And if tonight becomes a memory,
          <br />
          I hope itss our favorite one.
        </motion.p>

        <motion.p
          className="
            mt-12
            text-xs
            uppercase
            tracking-[0.3em]
            text-[#B08D57]/70
          "
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 5,
          }}
        >
          Forever Starts Here
        </motion.p>
      </div>
    </section>
  );
}