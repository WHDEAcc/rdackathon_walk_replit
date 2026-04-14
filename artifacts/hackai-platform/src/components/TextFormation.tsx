import { useEffect, useRef } from "react";
import p5 from "p5";

interface TextFormationProps {
  className?: string;
  onComplete?: () => void;
}

function sampleTextPixels(text1: string, text2: string, cw: number, ch: number, density: number) {
  if (cw <= 0 || ch <= 0) return [];
  const c = document.createElement("canvas");
  c.width = cw;
  c.height = ch;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, cw, ch);
  const fontSize = Math.min(cw * 0.11, 130);
  ctx.font = `bold ${fontSize}px Arial, Helvetica, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff";
  ctx.fillText(text1, cw / 2, ch / 2 - fontSize * 0.6);
  ctx.fillText(text2, cw / 2, ch / 2 + fontSize * 0.6);
  const img = ctx.getImageData(0, 0, cw, ch);
  const pts: { x: number; y: number }[] = [];
  for (let y = 0; y < ch; y += density) {
    for (let x = 0; x < cw; x += density) {
      if (img.data[(y * cw + x) * 4] > 128) pts.push({ x, y });
    }
  }
  return pts;
}

export function TextFormation({ className = "", onComplete }: TextFormationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sketchRef = useRef<p5 | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current) return;
    if (sketchRef.current) {
      sketchRef.current.remove();
      sketchRef.current = null;
    }

    const sketch = (p: p5) => {
      let particles: { x: number; y: number; tx: number; ty: number; sx: number; sy: number; sz: number; delay: number; reached: boolean; wo: number; ws: number }[] = [];
      let w = 0, h = 0, t0 = 0;
      const DUR = 10000;
      let formed = false;
      let sparkles: { x: number; y: number; life: number; ml: number; vx: number; vy: number }[] = [];

      p.setup = () => {
        const el = containerRef.current;
        w = (el ? el.offsetWidth || el.clientWidth : 0) || window.innerWidth;
        h = (el ? el.offsetHeight || el.clientHeight : 0) || window.innerHeight;
        p.pixelDensity(1);
        const c = p.createCanvas(w, h);
        c.style("display", "block");
        c.style("position", "absolute");
        c.style("top", "0");
        c.style("left", "0");
        t0 = p.millis();
        build();
      };

      function build() {
        particles = [];
        formed = false;
        completedRef.current = false;
        const targets = sampleTextPixels("AI", "Hackathon", w, h, 6);
        const maxR = Math.max(w, h);
        for (const tgt of targets) {
          const a = p.random(p.TWO_PI);
          const d = p.random(maxR * 0.4, maxR * 0.8);
          const dfc = p.dist(tgt.x, tgt.y, w / 2, h / 2);
          const md = p.dist(0, 0, w / 2, h / 2);
          const sx = w / 2 + Math.cos(a) * d;
          const sy = h / 2 + Math.sin(a) * d;
          particles.push({
            x: sx, y: sy, tx: tgt.x, ty: tgt.y, sx, sy,
            sz: p.random(3, 6),
            delay: (dfc / md) * 0.2 + p.random(0, 0.12),
            reached: false,
            wo: p.random(p.TWO_PI),
            ws: p.random(0.015, 0.04),
          });
        }
      }

      function ease(t: number) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      p.draw = () => {
        p.background(0);
        if (particles.length === 0) return;

        const elapsed = p.millis() - t0;
        const prog = Math.min(elapsed / DUR, 1);
        const mx = p.mouseX, my = p.mouseY;
        const mIn = mx > 0 && mx < w && my > 0 && my < h;
        let rc = 0;

        for (const pt of particles) {
          const pp = Math.max(0, Math.min((prog - pt.delay) / (1 - pt.delay), 1));
          const e = ease(pp);

          if (pp < 1) {
            const sa = (1 - e) * p.TWO_PI * 1.5 + pt.wo;
            const sr = (1 - e) * 20;
            pt.x = p.lerp(pt.sx, pt.tx, e) + Math.cos(sa) * sr;
            pt.y = p.lerp(pt.sy, pt.ty, e) + Math.sin(sa) * sr;
          } else {
            pt.reached = true;
            rc++;
            let fx = pt.tx + Math.sin(p.frameCount * pt.ws + pt.wo) * 0.8;
            let fy = pt.ty + Math.cos(p.frameCount * pt.ws * 0.7 + pt.wo) * 0.8;
            if (mIn) {
              const dx = mx - pt.x, dy = my - pt.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 100 && dist > 0.1) {
                const f = (1 - dist / 100) * 35;
                fx -= (dx / dist) * f;
                fy -= (dy / dist) * f;
              }
            }
            pt.x = p.lerp(pt.x, fx, 0.1);
            pt.y = p.lerp(pt.y, fy, 0.1);
          }

          p.noStroke();

          if (pt.reached) {
            p.fill(22, 200, 230, 25);
            p.circle(pt.x, pt.y, pt.sz * 5);
            p.fill(100, 230, 255);
            p.circle(pt.x, pt.y, pt.sz);
            p.fill(255);
            p.circle(pt.x, pt.y, pt.sz * 0.4);
          } else {
            p.fill(200, 220, 255, 120 + 135 * e);
            p.circle(pt.x, pt.y, pt.sz * (0.5 + e * 0.5));
            if (e > 0.5) {
              p.fill(255, 255, 255, 100 * (e - 0.5) * 2);
              p.circle(pt.x, pt.y, pt.sz * 0.3);
            }
          }
        }

        if (rc > particles.length * 0.85 && !formed) {
          formed = true;
          for (let i = 0; i < 150; i++) {
            const idx = Math.floor(p.random(particles.length));
            const q = particles[idx];
            sparkles.push({ x: q.tx, y: q.ty, life: 50, ml: 50, vx: p.random(-4, 4), vy: p.random(-4, 4) });
          }
          if (!completedRef.current && onComplete) {
            completedRef.current = true;
            setTimeout(onComplete, 400);
          }
        }

        for (let i = sparkles.length - 1; i >= 0; i--) {
          const s = sparkles[i];
          s.x += s.vx; s.y += s.vy;
          s.vx *= 0.95; s.vy *= 0.95;
          s.life--;
          p.noStroke();
          p.fill(100, 230, 255, (s.life / s.ml) * 220);
          p.circle(s.x, s.y, 3);
          if (s.life <= 0) sparkles.splice(i, 1);
        }

        if (formed && p.frameCount % 3 === 0) {
          const idx = Math.floor(p.random(particles.length));
          const q = particles[idx];
          if (q.reached) sparkles.push({ x: q.x, y: q.y, life: 20, ml: 20, vx: p.random(-1, 1), vy: p.random(-1.5, -0.2) });
        }
      };

      p.windowResized = () => {
        const el = containerRef.current;
        w = (el ? el.offsetWidth || el.clientWidth : 0) || window.innerWidth;
        h = (el ? el.offsetHeight || el.clientHeight : 0) || window.innerHeight;
        if (w <= 0 || h <= 0) return;
        p.resizeCanvas(w, h);
        t0 = p.millis();
        build();
      };
    };

    sketchRef.current = new p5(sketch, containerRef.current);
    return () => { sketchRef.current?.remove(); sketchRef.current = null; };
  }, [onComplete]);

  return <div ref={containerRef} className={`absolute inset-0 ${className}`} />;
}
