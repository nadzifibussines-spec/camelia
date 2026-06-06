"use client";

import { useState } from "react";

interface VideoSceneProps {
  onContinue: () => void;
}

export default function VideoScene({
  onContinue,
}: VideoSceneProps) {
  const [ended, setEnded] = useState(false);

  return (
    <section className="scene bg-black">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        playsInline
        controls={false}
        onEnded={() => setEnded(true)}
      >
        <source
          src="/video/memory.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-black/20" />

      {ended && (
        <div className="relative z-10">
          <button
            onClick={onContinue}
            className="luxury-btn"
          >
            Continue
          </button>
        </div>
      )}
    </section>
  );
}