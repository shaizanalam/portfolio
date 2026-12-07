/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const DARK_BG_LOGOS = ["/logos/turing-tribe.png"];

export function LogoBadge({
  src,
  alt,
  icon,
  className,
}: {
  src?: string;
  alt: string;
  icon?: ReactNode;
  className?: string;
}) {
  const [imageError, setImageError] = useState(false);
  const isDarkSurface = src ? DARK_BG_LOGOS.includes(src) : false;

  if (!src || imageError) {
    return (
      <div
        className={cn(
          "size-10 md:size-11 rounded-xl border border-border bg-card shadow-[0_1px_3px_rgba(0,0,0,0.08)] flex items-center justify-center shrink-0 text-muted-foreground",
          className
        )}
      >
        {icon}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "size-10 md:size-11 rounded-xl border border-black/10 dark:border-white/15 shadow-[0_1px_3px_rgba(0,0,0,0.08)] flex items-center justify-center overflow-hidden shrink-0 p-1.5 transition-transform duration-200 group-hover:scale-[1.03]",
        isDarkSurface ? "bg-black" : "bg-white",
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        className="size-full object-contain"
        onError={() => setImageError(true)}
      />
    </div>
  );
}
