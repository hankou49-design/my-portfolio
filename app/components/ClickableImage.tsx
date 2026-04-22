"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Lightbox from "./Lightbox";

interface ClickableImageProps {
  thumbnailSrc: string;
  fullSrc: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotate?: number;
  alt?: string;
}

export default function ClickableImage({
  thumbnailSrc,
  fullSrc,
  x,
  y,
  width,
  height,
  rotate = 0,
  alt = "",
}: ClickableImageProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div
        className="absolute cursor-pointer"
        style={{
          left: x,
          top: y,
          width,
          height,
          rotate,
        }}
        whileHover={{ scale: 1.04, rotate: rotate + 1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        onClick={() => setIsOpen(true)}
      >
        <Image
          src={thumbnailSrc}
          alt={alt}
          width={width}
          height={height}
          className="pointer-events-none"
          draggable={false}
        />
      </motion.div>

      <Lightbox isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white p-3 shadow-2xl"
        >
          <Image
            src={fullSrc}
            alt={alt}
            width={Math.min(width * 4, 600)}
            height={Math.min(height * 4, 600)}
            className="pointer-events-none"
            draggable={false}
          />
        </motion.div>
      </Lightbox>
    </>
  );
}
