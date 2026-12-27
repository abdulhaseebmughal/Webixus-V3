/**
 * Whether this browser can draw 3D (WebGL). It cannot when hardware acceleration is off in the browser settings, when
 * the graphics card is blocked, or in some locked down work computers. 3D parts check this first and show a flat
 * drawing instead, so the page never breaks. The answer is the same for the whole visit, so it is checked once.
 */

let cached: boolean | undefined;

export function canWebGL() {
  if (cached !== undefined) return cached;
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") ?? canvas.getContext("webgl")) as WebGLRenderingContext | null;
    cached = !!gl;
    // Give the test context back right away: browsers allow only a few at once
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}
