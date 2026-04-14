import { useEffect, useRef } from "react";
import p5 from "p5";

export function OrbitalRings({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sketchRef = useRef<p5 | null>(null);

  useEffect(() => {
    if (!containerRef.current || sketchRef.current) return;

    const sketch = (p: p5) => {
      let w = 0, h = 0;
      let time = 0;
      const orbs: { angle: number; radius: number; speed: number; ringIdx: number; size: number }[] = [];

      p.setup = () => {
        w = containerRef.current!.offsetWidth;
        h = containerRef.current!.offsetHeight;
        const canvas = p.createCanvas(w, h);
        canvas.style("display", "block");
        canvas.style("position", "absolute");
        canvas.style("top", "0");
        canvas.style("left", "0");

        const minDim = Math.min(w, h);
        for (let ring = 0; ring < 4; ring++) {
          const count = 3 + ring * 2;
          const radius = minDim * (0.12 + ring * 0.08);
          for (let i = 0; i < count; i++) {
            orbs.push({
              angle: (p.TWO_PI / count) * i,
              radius,
              speed: (0.003 + ring * 0.001) * (ring % 2 === 0 ? 1 : -1),
              ringIdx: ring,
              size: p.map(ring, 0, 3, 5, 2.5),
            });
          }
        }
      };

      p.draw = () => {
        p.clear();
        const cx = w / 2;
        const cy = h / 2;

        const mx = p.mouseX;
        const my = p.mouseY;
        const mouseActive = mx > 0 && mx < w && my > 0 && my < h;

        const offsetX = mouseActive ? (mx - cx) * 0.02 : 0;
        const offsetY = mouseActive ? (my - cy) * 0.02 : 0;

        const minDim = Math.min(w, h);
        for (let ring = 0; ring < 4; ring++) {
          const radius = minDim * (0.12 + ring * 0.08);
          const alpha = p.map(ring, 0, 3, 20, 8);
          p.noFill();
          p.stroke(148, 163, 184, alpha);
          p.strokeWeight(0.5);
          p.ellipse(cx + offsetX * (ring + 1) * 0.3, cy + offsetY * (ring + 1) * 0.3, radius * 2, radius * 2 * 0.35);
        }

        for (const orb of orbs) {
          orb.angle += orb.speed;
          const orbCx = cx + offsetX * (orb.ringIdx + 1) * 0.3;
          const orbCy = cy + offsetY * (orb.ringIdx + 1) * 0.3;
          const x = orbCx + p.cos(orb.angle) * orb.radius;
          const y = orbCy + p.sin(orb.angle) * orb.radius * 0.35;

          const distToMouse = mouseActive ? p.dist(mx, my, x, y) : 999;
          const glow = distToMouse < 100;

          p.noStroke();
          if (glow) {
            p.fill(34, 211, 238, 20);
            p.circle(x, y, orb.size * 8);
            p.fill(34, 211, 238, 200);
          } else {
            p.fill(148, 163, 184, 60 + p.sin(time + orb.angle) * 30);
          }
          p.circle(x, y, orb.size);
        }

        p.noStroke();
        p.fill(34, 211, 238, 8 + p.sin(time * 0.5) * 4);
        p.circle(cx + offsetX * 0.1, cy + offsetY * 0.1, minDim * 0.06);
        p.fill(34, 211, 238, 30 + p.sin(time * 0.5) * 10);
        p.circle(cx + offsetX * 0.1, cy + offsetY * 0.1, minDim * 0.02);

        time += 0.02;
      };

      p.windowResized = () => {
        if (!containerRef.current) return;
        w = containerRef.current.offsetWidth;
        h = containerRef.current.offsetHeight;
        p.resizeCanvas(w, h);
      };
    };

    sketchRef.current = new p5(sketch, containerRef.current);
    return () => { sketchRef.current?.remove(); sketchRef.current = null; };
  }, []);

  return <div ref={containerRef} className={`absolute inset-0 ${className}`} />;
}
