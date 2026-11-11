"use client";

import { MotionConfig } from "framer-motion";

// Honors the visitor's "reduce motion" system setting for every animation on the site.
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
