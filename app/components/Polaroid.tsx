"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Lightbox from "./Lightbox";
import type { PolaroidData } from "../data/scrapbook";

interface PolaroidProps {
  data: PolaroidData;
}

export default function Polaroid({ data }: PolaroidProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div
        className="absolute cursor-pointer"
        style={{
          left: data.x,
          top: data.y,
          width: data.width,
          height: data.height,
          rotate: data.rotate,
        }}
        whileHover={{ scale: 1.03, rotate: data.rotate + 1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        onClick={() => setIsOpen(true)}
      >
        <Image
          src={data.frameSrc}
          alt="Polaroid frame"
          width={data.width}
          height={data.height}
          className="absolute top-0 left-0 pointer-events-none"
          draggable={false}
        />
        <div
          className="absolute overflow-hidden"
          style={{
            left: data.photoX,
            top: data.photoY,
            width: data.photoWidth,
            height: data.photoHeight,
          }}
        >
          <Image
            src={data.photoSrc}
            alt="Polaroid photo"
            width={data.photoWidth}
            height={data.photoHeight}
            className="pointer-events-none"
            draggable={false}
          />
        </div>
        {data.label && (
          <div className="absolute bottom-2 left-0 right-0 text-center text-[10px] font-caveat text-black/80">
            {data.label}
          </div>
        )}
      </motion.div>

      <Lightbox isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div
          className="relative bg-white p-4 pb-12 shadow-2xl"
          style={{
            width: Math.min(data.width * 3.5, 500),
          }}
        >
          <div className="overflow-hidden">
            <Image
              src={data.photoSrc}
              alt="Polaroid photo enlarged"
              width={Math.min(data.photoWidth * 3.5, 460)}
              height={Math.min(data.photoHeight * 3.5, 460)}
              className="pointer-events-none"
              draggable={false}
            />
          </div>
          {data.label && (
            <div className="absolute bottom-3 left-0 right-0 text-center text-lg font-caveat text-black/80">
              {data.label}
            </div>
          )}
        </div>
      </Lightbox>
    </>
  );
}
