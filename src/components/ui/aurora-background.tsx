"use client";

import React, { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/components/lib/utils";

export interface AuroraBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}

export const AuroraBackground: React.FC<AuroraBackgroundProps> = ({
  className,
  children,
  showRadialGradient = true,
  ...rest
}) => {
  return (
    <div
      className={cn(
        "relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-zinc-50 text-zinc-950 transition-colors dark:bg-zinc-950 dark:text-white",
        className
      )}
      {...rest}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 overflow-hidden",
          showRadialGradient &&
            "[mask-image:radial-gradient(ellipse_85%_70%_at_70%_10%,#000_25%,transparent_80%)]"
        )}
      >
        <motion.div
          animate={{
            x: ["-6%", "6%", "-6%"],
            y: ["-4%", "5%", "-4%"],
            rotate: [0, 6, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-1/4 -top-1/3 h-[140%] w-[150%] opacity-45 blur-3xl dark:opacity-35"
          style={{
            background:
              "radial-gradient(circle at 28% 32%, rgba(56, 189, 248, 0.55), transparent 46%), radial-gradient(circle at 72% 26%, rgba(99, 102, 241, 0.45), transparent 48%), radial-gradient(circle at 52% 68%, rgba(16, 185, 129, 0.35), transparent 52%)",
          }}
        />
      </div>

      <div className="relative z-10 flex w-full flex-col items-center justify-center">
        {children}
      </div>
    </div>
  );
};

export default AuroraBackground;
