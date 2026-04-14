import { useEffect, useRef } from "react";
import p5 from "p5";

export function InteractiveConstellations({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sketchRef = useRef<p5 | null>(null);

  useEffect(() => {
    if (!containerRef.current || sketchRef.current) return;

    const sketch = (p: p5) => {
      const nodes: { x: number; y: number; baseX: number; baseY: number; size: number; hovered: boolean }[] = [];
      let w = 0, h = 0;
      const GRID_COLS = 12;
      const GRID_ROWS = 6;

      p.setup = () => {
        w = containerRef.current!.offsetWidth;
        h = containerRef.current!.offsetHeight;
        const canvas = p.createCanvas(w, h);
        canvas.style("display", "block");
        canvas.style("position", "absolute");
        canvas.style("top", "0");
        canvas.style("left", "0");
        buildGrid();
      };

      function buildGrid() {
        nodes.length = 0;
        const spacingX = w / (GRID_COLS + 1);
        const spacingY = h / (GRID_ROWS + 1);
        for (let r = 1; r <= GRID_ROWS; r++) {
          for (let c = 1; c <= GRID_COLS; c++) {
            const x = c * spacingX + p.random(-spacingX * 0.3, spacingX * 0.3);
            const y = r * spacingY + p.random(-spacingY * 0.3, spacingY * 0.3);
            nodes.push({ x, y, baseX: x, baseY: y, size: p.random(2, 4), hovered: false });
          }
        }
      }

      p.draw = () => {
        p.clear();
        const mx = p.mouseX;
        const my = p.mouseY;
        const mouseActive = mx > 0 && mx < w && my > 0 && my < h;

        for (const node of nodes) {
          if (mouseActive) {
            const dx = mx - node.baseX;
            const dy = my - node.baseY;
            const dist = p.sqrt(dx * dx + dy * dy);
            if (dist < 200) {
              const push = p.map(dist, 0, 200, 30, 0);
              const angle = p.atan2(dy, dx);
              node.x = p.lerp(node.x, node.baseX - p.cos(angle) * push, 0.1);
              node.y = p.lerp(node.y, node.baseY - p.sin(angle) * push, 0.1);
              node.hovered = dist < 80;
            } else {
              node.x = p.lerp(node.x, node.baseX, 0.05);
              node.y = p.lerp(node.y, node.baseY, 0.05);
              node.hovered = false;
            }
          } else {
            node.x = p.lerp(node.x, node.baseX, 0.05);
            node.y = p.lerp(node.y, node.baseY, 0.05);
            node.hovered = false;
          }
        }

        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const dist = p.sqrt(dx * dx + dy * dy);
            const maxDist = 120;
            if (dist < maxDist) {
              const alpha = p.map(dist, 0, maxDist, 30, 0);
              const bothHovered = nodes[i].hovered || nodes[j].hovered;
              if (bothHovered) {
                p.stroke(34, 211, 238, alpha * 3);
              } else {
                p.stroke(100, 116, 139, alpha);
              }
              p.strokeWeight(0.5);
              p.line(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
            }
          }
        }

        for (const node of nodes) {
          if (node.hovered) {
            p.noStroke();
            p.fill(34, 211, 238, 15);
            p.circle(node.x, node.y, node.size * 12);
            p.fill(34, 211, 238, 180);
            p.circle(node.x, node.y, node.size * 1.5);
          } else {
            p.noStroke();
            p.fill(148, 163, 184, 30);
            p.circle(node.x, node.y, node.size);
          }
        }

        if (mouseActive) {
          for (const node of nodes) {
            const dx = mx - node.x;
            const dy = my - node.y;
            const dist = p.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
              const alpha = p.map(dist, 0, 150, 20, 0);
              p.stroke(34, 211, 238, alpha);
              p.strokeWeight(0.3);
              p.line(mx, my, node.x, node.y);
            }
          }
        }
      };

      p.windowResized = () => {
        if (!containerRef.current) return;
        w = containerRef.current.offsetWidth;
        h = containerRef.current.offsetHeight;
        p.resizeCanvas(w, h);
        buildGrid();
      };
    };

    sketchRef.current = new p5(sketch, containerRef.current);
    return () => { sketchRef.current?.remove(); sketchRef.current = null; };
  }, []);

  return <div ref={containerRef} className={`absolute inset-0 ${className}`} />;
}
