// The phone sheet rests at three heights: peek, half, full.
export const STOPS = ['peek', 'half', 'full'];

/**
 * Where the sheet comes to rest after a drag.
 * @param h heights in px, @param from the stop it started at
 * @param dy how far the finger went down in px (negative: up), @param ms how long it took
 * @returns a stop, or null to close it
 */
export function nextStop(h, from, dy, ms) {
  const speed = dy / Math.max(1, ms); // px per ms; a flick carries the sheet further
  const height = h[from] - dy - speed * 180;
  if (height < h.peek * 0.55) return null;
  return STOPS.reduce((a, b) => (Math.abs(h[b] - height) < Math.abs(h[a] - height) ? b : a));
}
