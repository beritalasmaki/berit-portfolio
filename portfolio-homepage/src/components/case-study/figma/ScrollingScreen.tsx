import Image from "next/image";

/**
 * A device mock-up whose screen is a hole in the frame image, with a tall
 * screenshot behind it that scrolls slowly down and back (`hero-scroll` in
 * globals.css). Reads as someone scrolling through the page; stands still for
 * people who prefer reduced motion.
 */
export default function ScrollingScreen({
  frameSrc,
  frameWidth,
  frameHeight,
  screen,
  screenSrc,
  screenWidth,
  screenHeight,
  alt,
  className = "",
  sizes,
  priority,
}: {
  frameSrc: string;
  frameWidth: number;
  frameHeight: number;
  /** Where the screen sits in the frame, as percentages of the frame. */
  screen: { left: number; top: number; width: number; height: number };
  screenSrc: string;
  screenWidth: number;
  screenHeight: number;
  alt: string;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: `${frameWidth} / ${frameHeight}` }}>
      <div
        className="absolute overflow-hidden bg-white"
        style={{ left: `${screen.left}%`, top: `${screen.top}%`, width: `${screen.width}%`, height: `${screen.height}%` }}
      >
        <Image
          src={screenSrc}
          alt=""
          width={screenWidth}
          height={screenHeight}
          quality={90}
          sizes={sizes}
          priority={priority}
          aria-hidden="true"
          className="hero-scroll block h-auto w-full max-w-none will-change-transform"
        />
      </div>
      <Image
        src={frameSrc}
        alt={alt}
        width={frameWidth}
        height={frameHeight}
        quality={90}
        sizes={sizes}
        priority={priority}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
