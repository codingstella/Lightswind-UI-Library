"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { cn } from "@/components/lib/utils";

export interface MarqueeImage {
  src: string;
  alt: string;
  href?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
}

export interface ThreeDMarqueeProps {
  images: MarqueeImage[];
  className?: string;
  cols?: number;
  onImageClick?: (image: MarqueeImage, index: number) => void;
}

export const ThreeDMarquee: React.FC<ThreeDMarqueeProps> = ({
  images,
  className = "",
  cols = 4,
  onImageClick,
}) => {
  const safeCols = Math.max(2, Math.min(6, cols));

  const columns = useMemo(() => {
    const pool = images.length > 0 ? [...images, ...images] : [];
    const buckets: MarqueeImage[][] = Array.from({ length: safeCols }, () => []);
    pool.forEach((img, index) => {
      buckets[index % safeCols].push(img);
    });
    return buckets;
  }, [images, safeCols]);

  const handleSelect = (image: MarqueeImage, index: number) => {
    if (onImageClick) {
      onImageClick(image, index);
    } else if (image.href) {
      window.open(image.href, image.target || "_self", "noopener,noreferrer");
    }
  };

  return (
    <section
      className={cn(
        "relative mx-auto flex h-[540px] w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50 max-sm:h-[380px] dark:border-zinc-800 dark:bg-zinc-950",
        className
      )}
    >
      <div
        className="w-full max-w-6xl"
        style={{
          transform: "perspective(1200px) rotateX(48deg) rotateZ(-28deg) scale(1.08)",
        }}
      >
        <div
          className="grid gap-5"
          style={{ gridTemplateColumns: `repeat(${safeCols}, minmax(0, 1fr))` }}
        >
          {columns.map((group, colIdx) => {
            const goingUp = colIdx % 2 === 0;
            return (
              <motion.div
                key={colIdx}
                animate={{ y: goingUp ? [-40, 60, -40] : [60, -40, 60] }}
                transition={{
                  duration: 14 + colIdx * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex flex-col gap-5"
              >
                {group.map((item, idx) => {
                  const globalIdx = idx * safeCols + colIdx;
                  const interactive = Boolean(onImageClick || item.href);
                  return (
                    <motion.button
                      key={`${colIdx}-${idx}`}
                      type="button"
                      disabled={!interactive}
                      whileHover={{ y: -8, scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => interactive && handleSelect(item, globalIdx)}
                      className={cn(
                        "group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200/80 bg-white shadow-lg dark:border-zinc-800 dark:bg-zinc-900",
                        interactive ? "cursor-pointer" : "cursor-default"
                      )}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </motion.button>
                  );
                })}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ThreeDMarquee;
