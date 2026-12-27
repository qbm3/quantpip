/** A repeatable wandering line for the sample charts. The same seed always gives the same shape. */
export function walk(seed: number, count: number, drift = 0.3): number[] {
  let s = seed;
  const random = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const out = [50];
  for (let i = 1; i < count; i++) out.push(out[i - 1] + (random() - 0.5) * 9 + drift);
  const low = Math.min(...out);
  const span = Math.max(...out) - low || 1;
  return out.map((v) => (v - low) / span);
}

/** Turns values from 0 to 1 into an SVG line, with a little space above and below. */
export function linePath(values: number[], width: number, height: number, pad = 6): string {
  const step = width / (values.length - 1);
  return values.map((v, i) => `${i ? "L" : "M"}${(i * step).toFixed(1)} ${(height - pad - v * (height - pad * 2)).toFixed(1)}`).join("");
}
