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

/**
 * Lets the browser build this context's shader programs in the background. Call it right after making the context,
 * before any program is built: Chrome only answers "is it built yet" straight away for programs built after this was
 * switched on, and for any other it waits until the build is done (a freeze of a tenth of a second or more).
 */
export function buildInBackground(gl: WebGLRenderingContext | WebGL2RenderingContext) {
  return gl.getExtension("KHR_parallel_shader_compile");
}

/**
 * Calls done once the graphics card has finished building a shader program (call buildInBackground first).
 * Asking whether a program built straight after building it makes the page wait for the whole build, which froze
 * scrolling for half a second when a 3D panel came into view. Most browsers can build in the background and say when
 * they are done, so this checks a few times a second instead and the page keeps moving meanwhile. Returns a function
 * that stops waiting.
 */
export function whenLinked(gl: WebGLRenderingContext | WebGL2RenderingContext, program: WebGLProgram, done: () => void) {
  const ext = gl.getExtension("KHR_parallel_shader_compile");
  if (!ext) {
    done();
    return () => {};
  }
  const check = () => {
    if (gl.isContextLost() || gl.getProgramParameter(program, ext.COMPLETION_STATUS_KHR)) done();
    else timer = window.setTimeout(check, 50);
  };
  let timer = window.setTimeout(check, 30);
  return () => clearTimeout(timer);
}
