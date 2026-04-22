"use client";

import { useRef, useEffect } from "react";

interface VideoPlayerProps {
  src: string;
}

export default function VideoPlayer({ src }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // Autoplay blocked, user can press play
      });
    }
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      controls
      autoPlay
      className="max-h-[80vh] max-w-[90vw] rounded-sm shadow-2xl"
      playsInline
    />
  );
}
