export interface DraggableCardData {
  id: string;
  src: string;
  initialX: number;
  initialY: number;
  initialRotate: number;
  width: number;
  height: number;
  dragConstraints: {
    left: number;
    top: number;
    right: number;
    bottom: number;
  };
}

export interface PolaroidData {
  id: string;
  frameSrc: string;
  photoSrc: string;
  x: number;
  y: number;
  width: number;
  height: number;
  photoWidth: number;
  photoHeight: number;
  photoX: number;
  photoY: number;
  rotate: number;
  label?: string;
}

export interface VideoData {
  id: string;
  thumbnailSrc: string;
  videoSrc: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotate?: number;
}

export interface ClickableImageData {
  id: string;
  thumbnailSrc: string;
  fullSrc: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotate?: number;
  alt?: string;
}

export const draggableCards: DraggableCardData[] = [
  {
    id: "handwriting-card-01",
    src: "/images/handwrittencard.png",
    initialX: 350,
    initialY: 256,
    initialRotate: -12,
    width: 277,
    height: 240,
    dragConstraints: {
      left: -20,
      top: -20,
      right: 200,
      bottom: 160,
    },
  },
];

export const polaroids: PolaroidData[] = [
  {
    id: "polaroid-startrek",
    frameSrc: "/images/polaroid1-for-startrek-purple.png",
    photoSrc: "/images/image1-startrek.png",
    x: 88,
    y: 265,
    width: 145,
    height: 193,
    photoWidth: 125,
    photoHeight: 125,
    photoX: 10,
    photoY: 10,
    rotate: 0,
    label: "made with ChatGPT",
  },
  {
    id: "polaroid-halloween",
    frameSrc: "/images/polaroid2-forhaloween-green.png",
    photoSrc: "/images/image2-haloween.png",
    x: 170,
    y: 198,
    width: 171,
    height: 212,
    photoWidth: 142,
    photoHeight: 142,
    photoX: 14,
    photoY: 14,
    rotate: 0,
    label: "ChatGPT",
  },
];

export const videos: VideoData[] = [
  {
    id: "video-thomas-bernhard",
    thumbnailSrc: "/images/thomasbernhardvideopreview.png",
    videoSrc: "/videos/video1.mov",
    x: 175,
    y: 654,
    width: 330,
    height: 187,
  },
  {
    id: "video-realtimetranslation",
    thumbnailSrc: "/images/image-realtimetranslation.png",
    videoSrc: "/videos/video2.mp4",
    x: 988,
    y: 664,
    width: 114,
    height: 115,
    rotate: -15,
  },
];

export const clickableImages: ClickableImageData[] = [
  {
    id: "image-table",
    thumbnailSrc: "/images/image-table.png",
    fullSrc: "/images/image-table.png",
    x: 941,
    y: 721,
    width: 118,
    height: 118,
    rotate: 12,
    alt: "Table scene preview",
  },
];
