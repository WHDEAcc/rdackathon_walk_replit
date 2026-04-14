import { useEffect, useRef } from "react";
import p5 from "p5";

export function WaveMesh({ className = "", color = "cyan" }: { className?: string; color?: "cyan" | "violet" }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sketchRef = useRef<p5 | null>(null);

  useEffect(() => {
    if (!containerRef.current || sketchRef.current) return;

    const sketch = (p: p5) => {
      let w = 0, h = 0;
      let time = 0;

      p.setup = () => {
        w = containerRef.current!.offsetWidth;
        h = containerRef.current!.offsetHeight;
        const canvas = p.createCanvas(w, h);
        canvas.style("display", "block");
        canvas.style("position", "absolute");
        canvas.style("top", "0");
        canvas.style("left", "0");
      };

      p.draw = () => {
        p.clear();
        const LINES = 5;
        const POINTS = 80;

        for (let l = 0; l < LINES; l++) {
          const baseY = h * 0.3 + (l / LINES) * h * 0.4;
          const alpha = p.map(l, 0, LINES - 1, 40, 10);
          const weight = p.map(l, 0, LINES - 1, 2, 0.5);

          if (color === "cyan") {
            p.stroke(34, 211, 238, alpha);
          } else {
            p.stroke(139, 92, 246, alpha);
          }
          p.strokeWeight(weight);
          p.noFill();

          p.beginShape();
          for (let i = 0; i <= POINTS; i++) {
            const x = (i / POINTS) * w;
            const noiseVal = p.noise(i * 0.03 + l * 0.5, time + l * 0.3);
            const mouseInfluence = p.mouseX > 0 && p.mouseX < w
              ? p.sin((x - p.mouseX) * 0.01) * 20 * p.exp(-p.abs(x - p.mouseX) * 0.003)
              : 0;
            const y = baseY + (noiseVal - 0.5) * 60 + p.sin(x * 0.01 + time * 2 + l) * 15 + mouseInfluence;
            p.vertex(x, y);
          }
          p.endShape();
        }
        time += 0.005;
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
  }, [color]);

  return <div ref={containerRef} className={`absolute inset-0 ${className}`} />;
}
