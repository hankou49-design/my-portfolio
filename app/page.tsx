"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import ScrapbookCanvas from "./components/ScrapbookCanvas";
import DraggableCard from "./components/DraggableCard";
import Lightbox from "./components/Lightbox";
import VideoPlayer from "./components/VideoPlayer";

export default function Home() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  return (
    <ScrapbookCanvas>
      {/* ====== Layer 0: Background + Title ====== */}
      <Image
        src="./images/layer0-desktop.png"
        alt="Background"
        width={1280}
        height={1080}
        className="absolute top-0 left-0"
        style={{ zIndex: 0 }}
        priority
        draggable={false}
      />

      {/* ====== Layer 1: Spine ====== */}
      <Image
        src="./images/spine.png"
        alt="Spine"
        width={47}
        height={638}
        className="absolute"
        style={{ left: 615, top: 221, zIndex: 10 }}
        draggable={false}
      />

      {/* ====== Layer 2: Folders (WITH / WITHOUT) + paperunderthepurplepaper ====== */}
      <Image
        src="./images/layer2.png"
        alt="Folders"
        width={1280}
        height={1080}
        className="absolute top-0 left-0"
        style={{ zIndex: 20 }}
        draggable={false}
      />

      {/* ====== Layer 3: Purple paper + Handwritten card ====== */}
      <Image
        src="./images/purplepaper.png"
        alt="Purple paper"
        width={348}
        height={536}
        className="absolute"
        style={{ left: 685, top: 267, zIndex: 30 }}
        draggable={false}
      />
      {/* text-script — full height, no clipping */}
      <Image
        src="./images/text-script.png"
        alt="Script text"
        width={193}
        height={489}
        className="absolute"
        style={{ left: 715, top: 293, zIndex: 31 }}
        draggable={false}
      />
      <DraggableCard
        data={{
          id: "handwriting-card",
          src: "./images/handwrittencard.png",
          initialX: 381,
          initialY: 222,
          initialRotate: -12,
          width: 268,
          height: 232,
          dragConstraints: { left: -38, top: -83, right: 37, bottom: 24 },
        }}
        zIndex={35}
        tooltip="between our intentions and the final creations, there has always existed an indescribable void, a black hole of meaning. With the rise of generative ai, we seem eager to ignore the abyss, pretending ai is the ultimate empowerment, a flawless translator to our intention. Yet the truth might be quite the opposite: we are the ones reshaped by the very outputs ai generated."
      />

      {/* ====== Layer 4: Left transparent paper, Kimi note, green note, real-time translation app, table image ====== */}
      <Image
        src="./images/transparentpaper1.png"
        alt="Transparent paper"
        width={376}
        height={491}
        className="absolute"
        style={{ left: 188, top: 294, zIndex: 40 }}
        draggable={false}
      />
      <Image
        src="./images/i%20create%20materials%20with%20ais.png"
        alt="i create materials with ais"
        width={176}
        height={22}
        className="absolute"
        style={{ left: 348, top: 336, zIndex: 41 }}
        draggable={false}
      />
      <Image
        src="./images/i%20also%20pet%20an%20open%20claw_%20modest%20mouse.png"
        alt="i also pet an open claw"
        width={161}
        height={40}
        className="absolute"
        style={{ left: 221, top: 501, zIndex: 42 }}
        draggable={false}
      />
      <Image
        src="./images/text-note1.png"
        alt="Note 1"
        width={293}
        height={41}
        className="absolute"
        style={{ left: 190, top: 573, zIndex: 43 }}
        draggable={false}
      />
      <Image
        src="./images/i%20also%20do%20vibe%20coding.png"
        alt="i also do vibe coding"
        width={170}
        height={30}
        className="absolute"
        style={{ left: 224, top: 610, zIndex: 44 }}
        draggable={false}
      />
      <Image
        src="./images/theimagewithkimilogoon.png"
        alt="Kimi note"
        width={260}
        height={576}
        className="absolute"
        style={{ left: 893, top: -13, zIndex: 41 }}
        draggable={false}
      />
      <div className="absolute group z-[42] hover:z-[200]" style={{ left: 907, top: 358, width: 159, height: 54 }}>
        <Image
          src="./images/note2-green.png"
          alt="Green note"
          width={159}
          height={54}
          draggable={false}
        />
        <Image
          src="./images/text-note2.png"
          alt="Note 2 text"
          width={151}
          height={46}
          className="absolute"
          style={{ left: 9, top: 1 }}
          draggable={false}
        />
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-white/95 text-gray-800 text-xs rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 max-w-[280px] leading-snug">
          i can write scripts & captions that are relatable to actual human being.
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white/95 rotate-45" />
        </div>
      </div>
      {/* Real-time translation app — clickable video */}
      <motion.div
        className="absolute cursor-pointer"
        style={{ left: 987, top: 664, zIndex: 43 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setVideoSrc("./videos/video2.mp4")}
      >
        <Image
          src="./images/image-realtimetranslation.png"
          alt="Real-time translation app"
          width={106}
          height={107}
          draggable={false}
        />
      </motion.div>
      {/* Table image — clickable for lightbox */}
      <motion.div
        className="absolute cursor-pointer"
        style={{ left: 949, top: 718, zIndex: 44 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setLightboxImage("./images/image-table.png")}
      >
        <Image
          src="./images/image-table.png"
          alt="Table"
          width={110}
          height={110}
          draggable={false}
        />
      </motion.div>

      {/* ====== Layer 5: Thomas Bernhard video, purple sticker, lobster ====== */}
      {/* Thomas Bernhard video thumbnail */}
      <motion.div
        className="absolute cursor-pointer"
        style={{ left: 206, top: 654, zIndex: 50 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setVideoSrc("./videos/video1.mp4")}
      >
        <Image
          src="./images/thomasbernhardvideopreview.png"
          alt="Thomas Bernhard video"
          width={293}
          height={166}
          draggable={false}
        />
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-10 h-10 bg-white/80 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-4 h-4 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </motion.div>
      <div className="absolute group z-[51] hover:z-[200]" style={{ left: 182, top: 562, width: 308, height: 44 }}>
        <Image
          src="./images/sticker-purple.png"
          alt="Purple sticker"
          width={308}
          height={44}
          draggable={false}
        />
        <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-white/95 text-gray-800 text-xs rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 max-w-[420px] leading-snug text-justify hyphens-auto">
          The beauty of tools lies in their imperfection and even roughness. It is not because such flaws create heterogeneous outcomes, but because the only thing that has ever mattered is the friction itself.
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white/95 rotate-45" />
        </div>
      </div>
      {/* Lobster — clickable image for lightbox */}
      <motion.div
        className="absolute cursor-pointer"
        style={{ left: 410, top: 446, zIndex: 52 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setLightboxImage("./images/lobster-blue.png")}
      >
        <Image
          src="./images/lobster-blue.png"
          alt="Lobster"
          width={114}
          height={107}
          draggable={false}
        />
      </motion.div>

      {/* ====== Layer 6: Halloween polaroid frame, arrows, sticker, tapes ====== */}
      <Image
        src="./images/polaroid2-forhaloween-green.png"
        alt="Halloween polaroid frame"
        width={163}
        height={204}
        className="absolute"
        style={{ left: 177, top: 196, zIndex: 180 }}
        draggable={false}
      />
      <Image
        src="./images/Vector%202.svg"
        alt="Arrow"
        width={80}
        height={53}
        className="absolute"
        style={{ left: 313, top: 390, zIndex: 61 }}
        draggable={false}
      />
      <Image
        src="./images/sticker.png"
        alt="Sticker"
        width={30}
        height={32}
        className="absolute"
        style={{ left: 1014, top: 220, zIndex: 62 }}
        draggable={false}
      />


      {/* ====== Layer 7: Halloween photo + text + click handler ====== */}
      <motion.div
        className="absolute cursor-pointer"
        style={{ left: 177, top: 196, width: 163, height: 204, zIndex: 181 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setLightboxImage("./images/image2-haloween.png")}
      >
        <Image
          src="./images/image2-haloween.png"
          alt="Halloween photo"
          width={142}
          height={142}
          className="absolute"
          style={{ left: 9, top: 17 }}
          draggable={false}
        />
        <div
          className="absolute text-center text-sm"
          style={{ left: 27, top: 165, width: 127, fontFamily: "'Caveat', cursive", color: "#2d2d2d" }}
        >
          made with chat gpt
        </div>
      </motion.div>

      {/* ====== Layer 8: Star Trek polaroid frame ====== */}
      <Image
        src="./images/polaroid1-for-startrek-purple.png"
        alt="Star Trek polaroid frame"
        width={137}
        height={185}
        className="absolute"
        style={{ left: 110, top: 288, zIndex: 190 }}
        draggable={false}
      />

      {/* ====== Layer 9: Star Trek photo + text + click handler ====== */}
      <motion.div
        className="absolute cursor-pointer"
        style={{ left: 110, top: 288, width: 137, height: 185, zIndex: 191 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setLightboxImage("./images/image1-startrek.png")}
      >
        <Image
          src="./images/image1-startrek.png"
          alt="Star Trek photo"
          width={125}
          height={125}
          className="absolute"
          style={{ left: 5, top: 10 }}
          draggable={false}
        />
        <div
          className="absolute text-center text-sm"
          style={{ left: 9, top: 145, width: 120, fontFamily: "'Caveat', cursive", color: "#ffffff" }}
        >
          made with ChatGPT
        </div>
      </motion.div>

      {/* ====== Layer 10: Top overlays ====== */}
      <Image
        src="./images/overlays.png"
        alt="Overlays"
        width={1280}
        height={1080}
        className="absolute top-0 left-0 pointer-events-none"
        style={{ zIndex: 100 }}
        draggable={false}
      />

      {/* ====== Lightbox for image preview ====== */}
      <Lightbox isOpen={!!lightboxImage} onClose={() => setLightboxImage(null)}>
        {lightboxImage && (
          <Image
            src={lightboxImage}
            alt="Preview"
            width={1600}
            height={1200}
            className="max-w-[80vw] max-h-[80vh] object-contain"
            draggable={false}
          />
        )}
      </Lightbox>

      {/* ====== Lightbox for video playback ====== */}
      <Lightbox isOpen={!!videoSrc} onClose={() => setVideoSrc(null)}>
        {videoSrc && <VideoPlayer src={videoSrc} />}
      </Lightbox>
    </ScrapbookCanvas>
  );
}
