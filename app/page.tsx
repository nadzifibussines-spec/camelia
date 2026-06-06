"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import LoadingScene from "@/components/LoadingScene";
import IdentityScene from "@/components/IdentityScene";
import RevealScene from "@/components/RevealScene";
import MemoryScene from "@/components/MemoryScene";
import VideoScene from "@/components/VideoScene";
import DarkRoomScene from "@/components/DarkRoomScene";
import LetterScene from "@/components/LetterScene";
import ProposalScene from "@/components/ProposalScene";
import EndingScene from "@/components/EndingScene";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  const [scene, setScene] = useState(0);

  const nextScene = () => {
    setScene((prev) => prev + 1);
  };

  const handleAccept = () => {
    setScene(8);
  };
  const [musicStarted, setMusicStarted] =
  useState(false);

  return (
    <main className="relative w-full h-[100dvh] overflow-hidden bg-[#0F0F0F] text-[#F8F4EA]">
      <MusicPlayer play={musicStarted} />
      <AnimatePresence mode="wait">
        {scene === 0 && (
          <LoadingScene
  key="loading"
  onContinue={() => {
    setMusicStarted(true);
    nextScene();
  }}
/>
        )}

        {scene === 1 && (
          <IdentityScene
            key="identity"
            onContinue={nextScene}
          />
        )}

        {scene === 2 && (
          <RevealScene
            key="reveal"
            onContinue={nextScene}
          />
        )}

        {scene === 3 && (
          <MemoryScene
            key="memory"
            onContinue={nextScene}
          />
        )}

        {scene === 4 && (
          <VideoScene
            key="video"
            onContinue={nextScene}
          />
        )}

        {scene === 5 && (
          <DarkRoomScene
            key="darkroom"
            onContinue={nextScene}
          />
        )}

        {scene === 6 && (
          <LetterScene
            key="letter"
            onContinue={nextScene}
          />
        )}

        {scene === 7 && (
          <ProposalScene
            key="proposal"
            onAccept={handleAccept}
          />
        )}

        {scene === 8 && (
          <EndingScene
            key="ending"
          />
        )}
      </AnimatePresence>

      {/* Luxury Footer */}

      <div
        className="
          fixed
          bottom-6
          left-6
          z-50
          text-[10px]
          uppercase
          tracking-[0.35em]
          text-[#B08D57]/70
        "
      >
        06 • 06 • 2026
      </div>

      <div
        className="
          fixed
          bottom-6
          right-6
          z-50
          text-[10px]
          uppercase
          tracking-[0.35em]
          text-[#B08D57]/70
        "
      >
        Private Access
      </div>
    </main>
  );
}