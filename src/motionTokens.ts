// Shared motion tokens as defined in motionLanguage.globalTiming

export const easingStandard = [0.22, 1, 0.36, 1] as const;
export const easingEntrance = [0.16, 1, 0.3, 1] as const;

export const springTransition = {
  type: "spring",
  mass: 1,
  stiffness: 120,
  damping: 18
} as const;

export const durationShort = 0.35;  // maps 300-450ms
export const durationMedium = 0.75; // maps 600-900ms
export const durationLong = 1.5;    // maps 1200-1800ms
