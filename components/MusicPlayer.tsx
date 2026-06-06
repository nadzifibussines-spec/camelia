"use client";

import { useEffect, useRef } from "react";

interface MusicPlayerProps {
  play: boolean;
}

export default function MusicPlayer({
  play,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (play && audioRef.current) {
      audioRef.current.volume = 0.4;

      audioRef.current
        .play()
        .catch(() => {});
    }
  }, [play]);

  return (
    <audio
      ref={audioRef}
      loop
      preload="auto"
    >
      <source
        src="/audio/love.mp3"
        type="audio/mpeg"
      />
    </audio>
  );
}