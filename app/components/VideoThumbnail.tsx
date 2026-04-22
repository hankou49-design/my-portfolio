"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Lightbox from "./Lightbox";
import VideoPlayer from "./VideoPlayer";
import type { VideoData } from "../data/scrapbook";

interface VideoThumbnailProps {
  data: VideoData;
}

export default function VideoThumbnail({ data }: VideoThumbnailProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rotate = data.rotate ?? 0;

  return (
    <>
      <motion.div
        className="absolute cursor-pointer"
        style={{
          left: data.x,
          top: data.y,
          width: data.width,
          height: data.height,
          rotate,
        }}
        whileHover={{ scale: 1.03, rotate: rotate + 1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        onClick={() => setIsOpen(true)}
      >
        <Image
          src={data.thumbnailSrc}
          alt="Video thumbnail"
          width={data.width}
          height={data.height}
          className="pointer-events-none"
          draggable={false}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center shadow-lg">
            <svg className="w-5 h-5 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </motion.div>

      <Lightbox isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <VideoPlayer src={data.videoSrc} />
      </Lightbox>
    </>
  );
}
