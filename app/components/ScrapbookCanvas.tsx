"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrapbookCanvasProps {
  children: ReactNode;
}

export default function ScrapbookCanvas({ children }: ScrapbookCanvasProps) {
  return (
    <div className="min-w-[1280px] min-h-screen bg-[#283B0A] flex items-center justify-center py-8">
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto"
        style={{ width: 1280, height: 1080 }}
      >
        {children}
      </motion.main>
    </div>
  );
}
