import { useEffect, useRef } from "react";

import { THEME_EVENT } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface Particle {
  x: number;
  y: number;
  z: number;
  /** 0 = violeta … 1 = cian; algunos magenta para acentos. */
  hue: number;
  magenta: boolean;
}

interface Pulse {
  from: number;
  to: number;
  t: number;
  speed: number;
}

type RGB = [number, number, number];

/** Lee un token "R G B" de index.css (--accent-rgb…) para seguir la paleta. */
function readRgb(name: string, fallback: RGB): RGB {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const parts = raw.split(/\s+/).map(Number);
  return parts.length === 3 && parts.every(Number.isFinite) ? (parts as RGB) : fallback;
}

/** Nube con forma de galaxia achatada: densa en el centro, abierta en los bordes. */
function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.pow(Math.random(), 0.7) * 1.15;
    return {
      x: Math.cos(angle) * radius,
      y: (Math.random() - 0.5) * 0.5,
      z: Math.sin(angle) * radius,
      hue: (Math.cos(angle) + 1) / 2,
      magenta: Math.random() < 0.07,
    };
  });
}

/**
 * Red de partículas 3D en canvas 2D (sin WebGL ni dependencias): puntos en
 * 3D proyectados con perspectiva, conexiones entre vecinos y pulsos de luz
 * que viajan por ellas como peticiones entre servicios. Gira despacio y se
 * inclina hacia el puntero.
 *
 * Rendimiento: DPR limitado a 2, menos puntos en pantallas pequeñas y el
 * bucle se detiene fuera de pantalla o con la pestaña oculta. Con
 * "reducir movimiento" se pinta un único fotograma estático.
 */
export function ParticleField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Colores del tema activo; se releen al cambiar de tema (THEME_EVENT)
    let FROM: RGB = [124, 92, 255];
    let TO: RGB = [34, 211, 238];
    let MAGENTA: RGB = [244, 114, 182];
    let CORE: RGB = [255, 255, 255];
    const readPalette = () => {
      FROM = readRgb("--accent-rgb", FROM);
      TO = readRgb("--accent2-rgb", TO);
      MAGENTA = readRgb("--magenta-rgb", MAGENTA);
      CORE = readRgb("--glow-core-rgb", CORE);
    };
    readPalette();
    const mix = (t: number) =>
      [0, 1, 2].map((i) => Math.round(FROM[i]! + (TO[i]! - FROM[i]!) * t)) as RGB;
    const small = window.matchMedia("(max-width: 640px)").matches;
    const particles = createParticles(small ? 70 : 130);
    const pulses: Pulse[] = [];
    const LINK = small ? 0.42 : 0.36;

    let width = 0;
    let height = 0;
    let rotation = 0;
    let tiltX = 0.38;
    let tiltY = 0;
    let targetTiltX = 0.38;
    let targetTiltY = 0;
    let frame = 0;
    let running = false;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Proyección: rotación Y (giro) + X (inclinación) y perspectiva.
    const project = (p: Particle) => {
      const cosY = Math.cos(rotation + tiltY);
      const sinY = Math.sin(rotation + tiltY);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;
      const depth = 2.6 / (2.6 + z2);
      const scale = Math.min(width, height * 1.6) * 0.42;
      return {
        sx: width * 0.62 + x1 * scale * depth,
        sy: height * 0.45 + y2 * scale * depth,
        depth,
        z: z2,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const pts = particles.map(project);

      // Conexiones entre vecinos (en el espacio 3D, no en pantalla)
      const links: Array<[number, number]> = [];
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]!;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]!;
          const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
          if (d > LINK) continue;
          links.push([i, j]);
          const pa = pts[i]!;
          const pb = pts[j]!;
          const alpha = (1 - d / LINK) * 0.32 * Math.min(pa.depth, pb.depth);
          const [r, g, bl] = mix((a.hue + b.hue) / 2);
          ctx.strokeStyle = `rgba(${r},${g},${bl},${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(pa.sx, pa.sy);
          ctx.lineTo(pb.sx, pb.sy);
          ctx.stroke();
        }
      }

      // Pulsos: "peticiones" que recorren una conexión
      if (!reduced && links.length > 0 && pulses.length < (small ? 4 : 9) && Math.random() < 0.06) {
        const [from, to] = links[Math.floor(Math.random() * links.length)]!;
        pulses.push({ from, to, t: 0, speed: 0.012 + Math.random() * 0.02 });
      }
      for (let k = pulses.length - 1; k >= 0; k--) {
        const pulse = pulses[k]!;
        pulse.t += pulse.speed;
        if (pulse.t >= 1) {
          pulses.splice(k, 1);
          continue;
        }
        const a = pts[pulse.from]!;
        const b = pts[pulse.to]!;
        const x = a.sx + (b.sx - a.sx) * pulse.t;
        const y = a.sy + (b.sy - a.sy) * pulse.t;
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 7);
        glow.addColorStop(0, `rgba(${CORE.join(",")},0.95)`);
        glow.addColorStop(0.4, `rgba(${TO.join(",")},0.55)`);
        glow.addColorStop(1, `rgba(${TO.join(",")},0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Puntos, de atrás hacia delante
      const order = pts.map((_, i) => i).sort((i, j) => pts[j]!.z - pts[i]!.z);
      for (const i of order) {
        const p = pts[i]!;
        const part = particles[i]!;
        const [r, g, b] = part.magenta ? MAGENTA : mix(part.hue);
        const size = (part.magenta ? 1.9 : 1.3) * p.depth;
        ctx.fillStyle = `rgba(${r},${g},${b},${0.35 + 0.6 * (p.depth - 0.6)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      rotation += 0.0012;
      tiltX += (targetTiltX - tiltX) * 0.04;
      tiltY += (targetTiltY - tiltY) * 0.04;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onPointer = (e: PointerEvent) => {
      targetTiltY = (e.clientX / window.innerWidth - 0.5) * 0.6;
      targetTiltX = 0.38 + (e.clientY / window.innerHeight - 0.5) * 0.3;
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const onTheme = () => {
      readPalette();
      if (!running) draw();
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!running) draw();
    });
    resizeObserver.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener(THEME_EVENT, onTheme);

    resize();
    draw();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener(THEME_EVENT, onTheme);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    />
  );
}
