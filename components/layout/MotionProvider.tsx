"use client";

import { MotionConfig } from "framer-motion";

/** Faz todas as animações respeitarem a preferência de movimento reduzido. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
