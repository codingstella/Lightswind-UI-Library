"use client";

import { useEffect, useRef, useState } from "react";
import { Color, Mesh, Program, Renderer, Triangle } from "ogl";
import { useTheme } from "next-themes";

export interface AuroraProps {
  colorStops?: string[];
  amplitude?: number;
  blend?: number;
  speed?: number;
  theme?: "light" | "dark" | "system";
}

const AURORA_VERTEX = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const AURORA_FRAGMENT = `#version 300 es
precision highp float;

uniform float uClock;
uniform float uWaveAmp;
uniform vec3 uPalette0;
uniform vec3 uPalette1;
uniform vec3 uPalette2;
uniform vec2 uViewport;
uniform float uSoftness;
uniform vec2 uPointer;
uniform float uLightSurface;

out vec4 fragColor;

float lwHash21(vec2 p) {
  p = fract(p * vec2(127.31, 311.73));
  p += dot(p, p + 41.27);
  return fract(p.x * p.y);
}

float lwSmoothNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 frac = fract(p);
  vec2 cubic = frac * frac * (3.0 - 2.0 * frac);

  float v00 = lwHash21(cell);
  float v10 = lwHash21(cell + vec2(1.0, 0.0));
  float v01 = lwHash21(cell + vec2(0.0, 1.0));
  float v11 = lwHash21(cell + vec2(1.0, 1.0));

  return mix(mix(v00, v10, cubic.x), mix(v01, v11, cubic.x), cubic.y) * 2.0 - 1.0;
}

float lwFbmBand(vec2 p) {
  float sum = 0.0;
  float weight = 0.55;
  for (int i = 0; i < 3; i++) {
    sum += weight * lwSmoothNoise(p);
    p = p * 2.07 + vec2(13.4, -7.1);
    weight *= 0.48;
  }
  return sum;
}

vec3 sampleTriPalette(float t) {
  float clamped = clamp(t, 0.0, 1.0);
  if (clamped < 0.5) {
    return mix(uPalette0, uPalette1, smoothstep(0.0, 0.5, clamped));
  }
  return mix(uPalette1, uPalette2, smoothstep(0.5, 1.0, clamped));
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(uViewport, vec2(1.0));
  vec2 normPointer = uPointer / max(uViewport, vec2(1.0));

  float drift = uClock * 0.24 + normPointer.x * 0.45;
  float waveA = lwFbmBand(vec2(uv.x * 2.6, drift));
  float waveB = sin(uv.x * 4.5 + uClock * 0.35) * 0.18;
  float elevation = uv.y - (waveA * 0.16 + waveB * 0.12) * uWaveAmp;

  float horizonFade = smoothstep(0.0, 0.38, uv.y);
  elevation = mix(uv.y, elevation, horizonFade);

  float ribbon = smoothstep(0.48 - uSoftness, 0.48 + uSoftness, elevation);
  vec3 tint = sampleTriPalette(uv.x + waveA * 0.12);

  if (uLightSurface > 0.5) {
    vec3 col = mix(vec3(1.0), tint, ribbon * 0.82);
    float alpha = smoothstep(0.02, 0.85, ribbon);
    fragColor = vec4(col * alpha, alpha);
  } else {
    vec3 col = tint * ribbon;
    fragColor = vec4(col, ribbon);
  }
}`;

export default function AuroraShader({
  colorStops = ["#5227FF", "#7cff67", "#5227FF"],
  amplitude = 1.0,
  blend = 0.5,
  speed = 1.0,
  theme: customTheme,
}: AuroraProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const { resolvedTheme, theme: nextTheme } = useTheme();

  const [isLightMode, setIsLightMode] = useState<boolean>(() => {
    if (customTheme === "light") return true;
    if (customTheme === "dark") return false;
    if (typeof document !== "undefined") {
      if (document.documentElement.classList.contains("dark")) return false;
      if (document.documentElement.classList.contains("light")) return true;
    }
    return false;
  });

  useEffect(() => {
    const resolveLight = () => {
      if (customTheme === "light") return true;
      if (customTheme === "dark") return false;
      if (typeof document !== "undefined") {
        if (document.documentElement.classList.contains("dark")) return false;
        if (document.documentElement.classList.contains("light")) return true;
      }
      if (resolvedTheme) return resolvedTheme === "light";
      if (nextTheme) return nextTheme === "light";
      if (typeof window !== "undefined" && window.matchMedia) {
        return !window.matchMedia("(prefers-color-scheme: dark)").matches;
      }
      return false;
    };

    setIsLightMode(resolveLight());
    if (typeof document === "undefined") return;

    const observer = new MutationObserver(() => setIsLightMode(resolveLight()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, [resolvedTheme, nextTheme, customTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const geometry = new Triangle(gl);
    if (geometry.attributes.uv) delete geometry.attributes.uv;

    const c0 = new Color(colorStops[0] || "#5227FF");
    const c1 = new Color(colorStops[1] || colorStops[0] || "#7cff67");
    const c2 = new Color(colorStops[2] || colorStops[0] || "#5227FF");

    const program = new Program(gl, {
      vertex: AURORA_VERTEX,
      fragment: AURORA_FRAGMENT,
      uniforms: {
        uClock: { value: 0 },
        uWaveAmp: { value: amplitude },
        uSoftness: { value: blend },
        uViewport: { value: [container.offsetWidth || 1, container.offsetHeight || 1] },
        uPalette0: { value: [c0.r, c0.g, c0.b] },
        uPalette1: { value: [c1.r, c1.g, c1.b] },
        uPalette2: { value: [c2.r, c2.g, c2.b] },
        uPointer: { value: [0, 0] },
        uLightSurface: { value: isLightMode ? 1.0 : 0.0 },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });
    container.appendChild(gl.canvas);

    const handleResize = () => {
      const w = container.offsetWidth || 1;
      const h = container.offsetHeight || 1;
      renderer.setSize(w, h);
      program.uniforms.uViewport.value = [w, h];
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    const handlePointer = (e: MouseEvent) => {
      pointerRef.current.x += (e.clientX - pointerRef.current.x) * 0.06;
      pointerRef.current.y += (e.clientY - pointerRef.current.y) * 0.06;
    };
    window.addEventListener("mousemove", handlePointer);

    let rafId = 0;
    const renderLoop = (t: number) => {
      rafId = requestAnimationFrame(renderLoop);
      program.uniforms.uClock.value = t * 0.001 * speed;
      program.uniforms.uWaveAmp.value = amplitude;
      program.uniforms.uSoftness.value = blend;
      program.uniforms.uPointer.value = [pointerRef.current.x, pointerRef.current.y];
      program.uniforms.uLightSurface.value = isLightMode ? 1.0 : 0.0;
      renderer.render({ scene: mesh });
    };
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handlePointer);
      if (gl.canvas.parentNode === container) container.removeChild(gl.canvas);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [amplitude, blend, colorStops, speed, isLightMode]);

  return <div ref={containerRef} className="absolute bottom-0 h-full w-full" />;
}
