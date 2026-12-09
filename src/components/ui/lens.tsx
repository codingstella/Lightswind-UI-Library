"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, Easing, motion } from "framer-motion";
import { cn } from "@/components/lib/utils";

export interface LensProps {
  children: React.ReactNode;
  zoomFactor?: number;
  lensSize?: number;
  position?: { x: number; y: number };
  isStatic?: boolean;
  isFocusing?: () => void;
  hovering?: boolean;
  setHovering?: (hovering: boolean) => void;
  className?: string;
  borderRadius?: string;
  borderWidth?: number;
  borderColor?: string;
  shadowIntensity?: "none" | "light" | "medium" | "heavy";
  animationDuration?: number;
  animationEasing?: Easing | Easing[];
  maskShape?: "circle" | "square";
  opacity?: number;
  blurEdge?: boolean;
  smoothFollow?: boolean;
  disabled?: boolean;
}

const SHADOW_MAP: Record<NonNullable<LensProps["shadowIntensity"]>, string> = {
  none: "",
  light: "shadow-sm",
  medium: "shadow-md",
  heavy: "shadow-2xl",
};

export const Lens: React.FC<LensProps> = ({
  children,
  zoomFactor = 1.5,
  lensSize = 170,
  isStatic = false,
  position = { x: 200, y: 150 },
  hovering,
  setHovering,
  className,
  borderRadius = "lg",
  borderWidth = 0,
  borderColor = "border-zinc-300",
  shadowIntensity = "medium",
  animationDuration = 0.25,
  animationEasing = "easeOut",
  maskShape = "circle",
  opacity = 1,
  blurEdge = false,
  smoothFollow = true,
  disabled = false,
}) => {
  const [internalHover, setInternalHover] = useState(false);
  const [coords, setCoords] = useState({ x: position.x, y: position.y });

  const activeHover = hovering !== undefined ? hovering : internalHover;
  const updateHover = setHovering || setInternalHover;

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (disabled || isStatic) return;
      const bounds = e.currentTarget.getBoundingClientRect();
      const rawX = e.clientX - bounds.left;
      const rawY = e.clientY - bounds.top;

      if (smoothFollow) {
        setCoords({ x: rawX, y: rawY });
      } else {
        const step = 16;
        setCoords({
          x: Math.round(rawX / step) * step,
          y: Math.round(rawY / step) * step,
        });
      }
    },
    [disabled, isStatic, smoothFollow]
  );

  const focal = isStatic ? position : coords;
  const half = lensSize / 2;
  const maskValue =
    maskShape === "circle"
      ? `radial-gradient(circle ${half}px at ${focal.x}px ${focal.y}px, black ${blurEdge ? "55%" : "99%"}, transparent 100%)`
      : undefined;

  const clipValue =
    maskShape === "square"
      ? `inset(${Math.max(0, focal.y - half)}px calc(100% - ${focal.x + half}px) calc(100% - ${focal.y + half}px) ${Math.max(0, focal.x - half)}px round 12px)`
      : undefined;

  const overlay = (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: animationDuration, ease: animationEasing }}
      style={{
        maskImage: maskValue,
        WebkitMaskImage: maskValue,
        clipPath: clipValue,
        borderWidth: borderWidth > 0 ? borderWidth : undefined,
      }}
      className={cn(
        "pointer-events-none absolute inset-0 z-30 overflow-hidden",
        borderWidth > 0 && borderColor,
        SHADOW_MAP[shadowIntensity]
      )}
    >
      <div
        className={cn("h-full w-full", className)}
        style={{
          transform: `scale(${zoomFactor})`,
          transformOrigin: `${focal.x}px ${focal.y}px`,
        }}
      >
        {children}
      </div>
    </motion.div>
  );

  return (
    <div
      onPointerEnter={() => !disabled && updateHover(true)}
      onPointerLeave={() => !disabled && updateHover(false)}
      onPointerMove={onPointerMove}
      className={cn(
        "relative z-10 h-full w-full overflow-hidden",
        `rounded-${borderRadius}`,
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      {children}
      {isStatic ? overlay : <AnimatePresence>{activeHover && !disabled && overlay}</AnimatePresence>}
    </div>
  );
};

export default Lens;
