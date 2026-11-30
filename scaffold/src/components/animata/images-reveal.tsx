// Ported from Animata (MIT, Copyright (c) Animata) — https://github.com/codse/animata (images-reveal)
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

export interface ImagesRevealItem {
  src: string;
  alt?: string;
  /** Resting tilt, e.g. "8deg". */
  angle?: string;
}

export interface ImagesRevealProps {
  images?: ImagesRevealItem[];
  className?: string;
  imageClassName?: string;
}

const DEFAULT_IMAGES: ImagesRevealItem[] = [
  {
    src: "https://images.unsplash.com/photo-1727717768632-f4241a128f50?q=80&w=320&auto=format&fit=crop",
    angle: "8deg",
  },
  {
    src: "https://images.unsplash.com/photo-1727400068319-565c56633dc3?q=80&w=320&auto=format&fit=crop",
    angle: "-15deg",
  },
  {
    src: "https://images.unsplash.com/photo-1726551195764-f98a8e8a57c3?q=80&w=320&auto=format&fit=crop",
    angle: "-5deg",
  },
  {
    src: "https://images.unsplash.com/photo-1727775805114-a87c6bcaf9db?q=80&w=320&auto=format&fit=crop",
    angle: "10deg",
  },
  {
    src: "https://images.unsplash.com/photo-1614680108604-c23b65f7e7dc?q=80&w=320&auto=format&fit=crop",
    angle: "-5deg",
  },
];

const FALLBACK_ANGLES = ["8deg", "-15deg", "-5deg", "10deg", "-5deg"];

interface CustomProps {
  index: number;
  angle: string;
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.2 },
  visible: (custom: CustomProps) => ({
    opacity: 1,
    scale: 1,
    rotate: custom.angle,
    transition: {
      delay: custom.index * 0.1,
      duration: 0.3,
      type: "spring" as const,
      stiffness: 150,
      damping: 20,
      mass: 0.5,
    },
  }),
};

/** A fanned stack of tilted photos that pop in one by one and straighten on hover. */
export function ImagesReveal({
  images = DEFAULT_IMAGES,
  className,
  imageClassName,
}: ImagesRevealProps) {
  return (
    <div className={cn("relative my-10 ml-10 flex flex-row justify-center md:ml-20", className)}>
      {images.map((card, i) => (
        <motion.img
          key={`${card.src}-${i}`}
          className={cn(
            "relative -ml-10 size-24 rounded-xl border-[6px] border-white object-cover shadow-lg md:-ml-20 md:size-36",
            imageClassName,
          )}
          src={card.src}
          alt={card.alt ?? ""}
          custom={{ index: i, angle: card.angle ?? FALLBACK_ANGLES[i % FALLBACK_ANGLES.length] }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
          whileHover={{
            scale: 1,
            rotate: "0deg",
            zIndex: 10,
            transition: { duration: 0.3, type: "spring", stiffness: 150, damping: 20 },
          }}
        />
      ))}
    </div>
  );
}
