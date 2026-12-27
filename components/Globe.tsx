"use client";
import { useEffect, useRef } from "react";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const vertex = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

// One sphere, drawn per pixel: city lights from the night map, a lit rim, and the glow of the air above it.
const fragment = `
precision highp float;
uniform vec2 size, middle; uniform float radius, turn, ready; uniform sampler2D map;
const vec3 mint = vec3(.36,.95,.62);
void main(){
  vec2 p = (gl_FragCoord.xy - middle) / radius;
  float d = length(p), top = smoothstep(.35, 1., p.y / max(d, .001)), above = max(d - 1., 0.);
  float soft = 1.5 / radius;
  float glow = (.62 * exp(-above * 34.) + .3 * exp(-above * 8.)) * top;
  vec4 air = vec4(mix(mint, vec3(.9,1.,.94), exp(-above * 60.)) * glow, glow);
  if (d > 1. + soft) { gl_FragColor = air; return; }
  float z = sqrt(max(0., 1. - d * d));
  vec3 n = vec3(p, z);
  float c = cos(.24), s = sin(.24);
  n = vec3(n.x, n.y * c + n.z * -s, n.y * s + n.z * c);
  vec2 at = vec2(fract(atan(n.x, n.z) / 6.2831853 + .5 + turn), .5 - asin(clamp(n.y, -1., 1.)) / 3.1415927);
  float light = texture2D(map, at).r * ready;
  float rim = pow(1. - z, 3.2) * top;
  vec3 col = vec3(.045,.085,.066) + vec3(.03,.075,.055) * light;
  col += mix(mint, vec3(1.,.97,.82), smoothstep(.3, .8, light)) * smoothstep(.12, .8, light) * 1.7 * smoothstep(.0, .5, z);
  col += mix(mint, vec3(.92,1.,.96), rim) * rim * 1.05;
  // The lower part sinks back into the section behind it.
  float fade = smoothstep(0., .34 * size.y, gl_FragCoord.y);
  gl_FragColor = mix(air, vec4(col * fade, fade), 1. - smoothstep(1. - soft, 1. + soft, d));
}`;

/** The night side of the earth, turning slowly. It stops off screen, and stays still for people who ask for less motion. */
export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { premultipliedAlpha: true });
    if (!canvas || !gl) return; // The horizon drawn in CSS stays.
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const [size, middle, radius, turn, ready] = ["size", "middle", "radius", "turn", "ready"].map(at);

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, before = 0, angle = 0.03, visible = false;
    const draw = () => { gl.uniform1f(turn, angle % 1); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const tick = (now: number) => {
      // One full turn takes about four minutes.
      angle += Math.min(Math.max(now - before, 0), 50) / 240000;
      before = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !still.matches) { before = performance.now(); frame = requestAnimationFrame(tick); } else draw();
    };
    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      const w = (canvas.width = Math.round(canvas.clientWidth * ratio));
      const h = (canvas.height = Math.round(canvas.clientHeight * ratio));
      const r = Math.max(w * 0.46, 330 * ratio);
      gl.viewport(0, 0, w, h);
      gl.uniform2f(size, w, h);
      gl.uniform1f(radius, r);
      gl.uniform2f(middle, w / 2, h * 0.56 - r);
      draw();
    };

    const map = new Image();
    map.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, map);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.uniform1f(ready, 1);
      draw();
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !map.src) map.src = `${base}/images/earth-night.webp`;
      update();
    }, { rootMargin: "200px" });
    const sized = new ResizeObserver(resize);
    sized.observe(canvas);
    seen.observe(canvas);
    still.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      seen.disconnect();
      still.removeEventListener("change", update);
      map.onload = null;
    };
  }, []);

  return <canvas ref={ref} className="globe" aria-hidden="true" />;
}
