/** Normalize wheel units without turning every tiny trackpad event into a notch. */
export function wheelZoomDelta(deltaY: number, deltaMode: number, pageHeight: number): number {
  if (!Number.isFinite(deltaY)) return 0;
  const unit = deltaMode === 1 ? 16 : deltaMode === 2 ? Math.max(1, pageHeight) : 1;
  return -deltaY * unit * (0.15 / 120);
}

/** rAF's frame timestamp can precede the input event's performance.now(). */
export function wheelZoomBlend(elapsedMs: number): number {
  return 1 - Math.exp(-Math.max(0, Math.min(50, elapsedMs)) / 45);
}
