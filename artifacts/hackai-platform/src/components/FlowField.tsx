import { useEffect, useRef } from "react";
import p5 from "p5";

export function FlowField({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sketchRef = useRef<p5 | null>(null);

  useEffect(() => {
    if (!containerRef.current || sketchRef.current) return;

    const sketch = (p: p5) => {
      const particles: { x: number; y: number; prevX: number; prevY: number; speed: number; life: number }[] = [];
      let w = 0, h = 0;
      const SCALE = 30;
      let cols = 0, rows = 0;
      let zOff = 0;
      const PARTICLE_COUNT = 300;

      p.setup = () => {
        w = containerRef.current!.offsetWidth;
        h = containerRef.current!.offsetHeight;
        const canvas = p.createCanvas(w, h);
        canvas.style("display", "block");
        canvas.style("position", "absolute");
        canvas.style("top", "0");
        canvas.style("left", "0");
        cols = Math.floor(w / SCALE) + 1;
        rows = Math.floor(h / SCALE) + 1;

        for (let i = 0; i < PARTICLE_COUNT; i++) {
          particles.push({
            x: p.random(w), y: p.random(h),
            prevX: p.random(w), prevY: p.random(h),
            speed: p.random(0.5, 2),
            life: p.random(200, 400),
          });
        }
        p.background(0, 0);
      };

      p.draw = () => {
        p.background(8, 8, 18, 8);

        const mx = p.mouseX;
        const my = p.mouseY;
        const mouseActive = mx > 0 && mx < w && my > 0 && my < h;

        for (const particle of particles) {
          const col = Math.floor(particle.x / SCALE);
          const row = Math.floor(particle.y / SCALE);

          let angle = p.noise(col * 0.06, row * 0.06, zOff) * p.TWO_PI * 2;

          if (mouseActive) {
            const dx = mx - particle.x;
            const dy = my - particle.y;
            const dist = p.sqrt(dx * dx + dy * dy);
            if (dist < 250) {
              const mouseAngle = p.atan2(dy, dx);
              const influence = p.map(dist, 0, 250, 0.8, 0);
              angle = p.lerp(angle, mouseAngle, influence);
            }
          }

          particle.prevX = particle.x;
          particle.prevY = particle.y;
          particle.x += p.cos(angle) * particle.speed;
          particle.y += p.sin(angle) * particle.speed;
          particle.life--;

          const t = p.map(particle.y, 0, h, 0, 1);
          const r = p.lerp(20, 80, t);
          const g = p.lerp(200, 120, t);
          const b = p.lerp(220, 240, t);
          const alpha = p.map(particle.life, 0, 400, 0, 50);

          p.stroke(r, g, b, alpha);
          p.strokeWeight(0.8);
          p.line(particle.prevX, particle.prevY, particle.x, particle.y);

          if (particle.x < 0 || particle.x > w || particle.y < 0 || particle.y > h || particle.life <= 0) {
            particle.x = p.random(w);
            particle.y = p.random(h);
            particle.prevX = particle.x;
            particle.prevY = particle.y;
            particle.life = p.random(200, 400);
          }
        }
        zOff += 0.001;
      };

      p.windowResized = () => {
        if (!containerRef.current) return;
        w = containerRef.current.offsetWidth;
        h = containerRef.current.offsetHeight;
        cols = Math.floor(w / SCALE) + 1;
        rows = Math.floor(h / SCALE) + 1;
        p.resizeCanvas(w, h);
      };
    };

    sketchRef.current = new p5(sketch, containerRef.current);
    return () => { sketchRef.current?.remove(); sketchRef.current = null; };
  }, []);

  return <div ref={containerRef} className={`absolute inset-0 ${className}`} />;
}
