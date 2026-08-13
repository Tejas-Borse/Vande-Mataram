import React, { useEffect, useRef } from 'react';

export default function AudioPlayer({ isPlaying }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(err => {
            console.log("Audio playback error:", err);
          });
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  return (
    <audio
      ref={audioRef}
      src="/dkfilms-vande-matram-violin-background-music-268744.mp3"
      loop={true}
      preload="auto"
    />
  );
}
