function isLimitedHardware({
  hardwareConcurrency = 0,
  deviceMemory = 0,
}: {
  hardwareConcurrency?: number;
  deviceMemory?: number;
}) {
  return (
    (hardwareConcurrency > 0 && hardwareConcurrency <= 4) ||
    (deviceMemory > 0 && deviceMemory <= 4)
  );
}

// How sharp the globe and its shadows are, and how often shadows are redrawn a
// second. "low" is for weak hardware, and for anything that can't keep up in flight.
export const QUALITY = {
  high: { pixelRatio: 1.6, shadowSize: 2048, shadowRate: 12 },
  phone: { pixelRatio: 1.4, shadowSize: 1024, shadowRate: 6 },
  low: { pixelRatio: 1, shadowSize: 1024, shadowRate: 4 },
};
export type Quality = keyof typeof QUALITY;

export function startingQuality(): Quality {
  if (isLimitedHardware(navigator)) return "low";
  // Most phones report plenty of cores, and iPhones don't report memory at all.
  return window.matchMedia("(pointer: coarse)").matches ? "phone" : "high";
}
