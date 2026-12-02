/** Personal desktop edition: presentation only; API entitlements stay unchanged. */
export const BLACKGLASS_EDITION = (() => {
  try { return import.meta.env.VITE_BLACKGLASS_EDITION === 'true'; }
  catch { return false; }
})();
