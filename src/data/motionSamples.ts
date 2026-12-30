export interface MotionSample {
  id: string;
  index: string;
  title: string;
  category: string;
  aspect: "16:9" | "9:16" | "4:3";
  /** Vimeo video ID (e.g. "1258597332") or full embed URL */
  vimeoId?: string;
  embedUrl?: string;
  /** Local `.mp4` / `.webm` file in `public/motion/` or hosted video URL */
  videoSrc?: string;
  posterSrc?: string;
  /** Optional custom backdrop colors (defaults to portfolio scene palette) */
  bgDark?: string;
  bgLight?: string;
}

export const motionSamples: MotionSample[] = [
  {
    id: "logo-animation",
    index: "01",
    title: "Logo Animation",
    category: "Brand Motion",
    aspect: "16:9",
    vimeoId: "1258597332",
    embedUrl:
      "https://player.vimeo.com/video/1258597332?title=0&byline=0&portrait=0&dnt=1",
  },
];
