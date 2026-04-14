import { useEffect, useRef } from "react";
import p5 from "p5";

interface ParticleNetworkProps {
  className?: string;
}

export function ParticleNetwork({ className = "" }: ParticleNetworkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sketchRef = useRef<p5 | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const sketch = (p: p5) => {
      const particles: {
        x: number;
        y: number;
        vx: number;
        vy: number;
        size: number;
        brightness: number;
        pulse: number;
        pulseSpeed: number;
      }[] = [];
      let w = 0;
      let h = 0;
      const CONNECTION_DIST = 150;
      const PARTICLE_COUNT = 60;

      p.setup = () => {
        w = containerRef.current!.offsetWidth;
        h = containerRef.current!.offsetHeight;
        const canvas = p.createCanvas(w, h);
        canvas.style("display", "block");
        canvas.style("position", "absolute");
        canvas.style("top", "0");
        canvas.style("left", "0");

        for (let i = 0; i < PARTICLE_COUNT; i++) {
          particles.push({
            x: p.random(w),
            y: p.random(h),
            vx: p.random(-0.3, 0.3),
            vy: p.random(-0.3, 0.3),
            size: p.random(1.5, 3.5),
            brightness: p.random(100, 255),
            pulse: p.random(p.TWO_PI),
            pulseSpeed: p.random(0.01, 0.03),
          });
        }
      };

      p.draw = () => {
        p.clear();

        const mx = p.mouseX;
        const my = p.mouseY;
        const mouseInCanvas = mx > 0 && mx < w && my > 0 && my < h;

        for (const particle of particles) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.pulse += particle.pulseSpeed;

          if (particle.x < 0) particle.x = w;
          if (particle.x > w) particle.x = 0;
          if (particle.y < 0) particle.y = h;
          if (particle.y > h) particle.y = 0;

          if (mouseInCanvas) {
            const dx = mx - particle.x;
            const dy = my - particle.y;
            const dist = p.sqrt(dx * dx + dy * dy);
            if (dist < 200) {
              const force = (200 - dist) / 200 * 0.015;
              particle.vx += dx * force * 0.1;
              particle.vy += dy * force * 0.1;
            }
          }

          particle.vx *= 0.99;
          particle.vy *= 0.99;

          const speed = p.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
          if (speed > 1.2) {
            particle.vx *= 1.2 / speed;
            particle.vy *= 1.2 / speed;
          }
        }

        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = p.sqrt(dx * dx + dy * dy);

            if (dist < CONNECTION_DIST) {
              const alpha = p.map(dist, 0, CONNECTION_DIST, 40, 0);
              const cyanR = 34, cyanG = 211, cyanB = 238;
              const violetR = 139, violetG = 92, violetB = 246;
              const t = p.map(particles[i].y, 0, h, 0, 1);
              const r = p.lerp(cyanR, violetR, t);
              const g = p.lerp(cyanG, violetG, t);
              const b = p.lerp(cyanB, violetB, t);

              p.stroke(r, g, b, alpha);
              p.strokeWeight(0.6);
              p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
            }
          }
        }

        for (const particle of particles) {
          const pulseSize = particle.size + p.sin(particle.pulse) * 0.8;
          const cyanR = 34, cyanG = 211, cyanB = 238;
          const violetR = 139, violetG = 92, violetB = 246;
          const t = p.map(particle.y, 0, h, 0, 1);
          const r = p.lerp(cyanR, violetR, t);
          const g = p.lerp(cyanG, violetG, t);
          const b = p.lerp(cyanB, violetB, t);

          p.noStroke();
          p.fill(r, g, b, 15);
          p.circle(particle.x, particle.y, pulseSize * 6);
          p.fill(r, g, b, particle.brightness * 0.6);
          p.circle(particle.x, particle.y, pulseSize);
        }

        if (mouseInCanvas) {
          for (const particle of particles) {
            const dx = mx - particle.x;
            const dy = my - particle.y;
            const dist = p.sqrt(dx * dx + dy * dy);
            if (dist < 180) {
              const alpha = p.map(dist, 0, 180, 30, 0);
              p.stroke(34, 211, 238, alpha);
              p.strokeWeight(0.4);
              p.line(mx, my, particle.x, particle.y);
            }
          }
          p.noStroke();
          p.fill(34, 211, 238, 20);
          p.circle(mx, my, 8);
          p.fill(34, 211, 238, 60);
          p.circle(mx, my, 3);
        }
      };

      p.windowResized = () => {
        if (!containerRef.current) return;
        w = containerRef.current.offsetWidth;
        h = containerRef.current.offsetHeight;
        p.resizeCanvas(w, h);
      };
    };

    sketchRef.current = new p5(sketch, containerRef.current);

    return () => {
      sketchRef.current?.remove();
      sketchRef.current = null;
    };
  }, []);

  return <div ref={containerRef} className={`absolute inset-0 ${className}`} />;
}
