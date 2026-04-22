"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import Image from "next/image";
import type { DraggableCardData } from "../data/scrapbook";

interface DraggableCardProps {
  data: DraggableCardData;
  zIndex?: number;
  tooltip?: string;
}

export default function DraggableCard({ data, zIndex = 35, tooltip }: DraggableCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateZ = useTransform(x, [-100, 100], [-5, 5]);

  return (
    <motion.div
      drag
      dragConstraints={data.dragConstraints}
      dragElastic={0.08}
      dragMomentum={false}
      className="absolute cursor-grab active:cursor-grabbing group"
      style={{
        left: data.initialX,
        top: data.initialY,
        width: data.width,
        height: data.height,
        rotate: data.initialRotate,
        x,
        y,
        zIndex,
      }}
      whileHover={{
        zIndex: 200,
      }}
      whileDrag={{
        scale: 1.05,
        boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
        zIndex: Math.min(zIndex + 4, 39),
      }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <motion.div
        style={{ rotate: rotateZ }}
        className="relative w-full h-full"
      >
        <Image
          src={data.src}
          alt="Handwritten card"
          width={data.width}
          height={data.height}
          className="pointer-events-none absolute top-0 left-0"
          draggable={false}
        />
      </motion.div>
      {tooltip && (
        <div className="absolute top-full left-1/2 mt-2 px-3 py-2 bg-white/95 text-gray-800 text-xs rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 max-w-[420px] leading-snug text-justify hyphens-auto" style={{ transform: `translateX(-50%) rotate(${-data.initialRotate}deg)` }}>
          {tooltip}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white/95 rotate-45" />
        </div>
      )}
    </motion.div>
  );
}
