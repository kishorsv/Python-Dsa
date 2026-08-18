"use client";

import { useEffect, useRef } from "react";

const GLYPHS = ["def", "for", "if", "return", "while", "()", "{}", "[]", "->", "≈", "λ", "O(n)", "O(log n)", "O(1)", "O(n²)", "x", "+", "=", "#", "sum", "max", "len"];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  glyph: string;
  hue: number;
  alpha: number;
}

interface Node {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  connected: number[];
  kind: "tree" | "graph" | "array";
  value: number;
  target: number;
}

interface Beam {
  x: number;
  y: number;
  target: { x: number; y: number };
  t: number;
}

export function HeroCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let nodes: Node[] = [];
    let beams: Beam[] = [];
    let searchLo = 0;
    let searchHi = 11;
    let searchMid = 5;
    let searchPhase = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };

    const init = () => {
      particles = Array.from({ length: 26 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: 9 + Math.random() * 7,
        glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        hue: Math.random() > 0.5 ? 229 : 258,
        alpha: 0.18 + Math.random() * 0.35
      }));
      // Array block (left-bottom)
      nodes = [];
      const arrStart = { x: w * 0.12, y: h * 0.68 };
      const arrGap = Math.min(26, (w * 0.34) / 11);
      for (let i = 0; i < 11; i++) {
        nodes.push({ x: arrStart.x + i * arrGap, y: arrStart.y, r: 9, vx: 0, vy: 0, connected: [], kind: "array", value: Math.floor(Math.random() * 40) + 5, target: 24 });
      }
      // Tree (right)
      const treeRoot = { x: w * 0.78, y: h * 0.3 };
      const treeDefs = [
        { dx: 0, dy: 0, l: -1, r: 1 },
        { dx: -34, dy: 44, l: -1, r: -1 },
        { dx: 34, dy: 44, l: 2, r: 3 },
        { dx: -20, dy: 44, l: -1, r: -1 },
        { dx: 20, dy: 44, l: -1, r: -1 }
      ];
      const treeNodes: Node[] = [];
      treeDefs.forEach((d, i) => {
        treeNodes.push({ x: treeRoot.x + d.dx, y: treeRoot.y + d.dy, r: 10, vx: 0, vy: 0, connected: [d.l, d.r].filter((x) => x >= 0), kind: "tree", value: Math.floor(Math.random() * 30), target: 0 });
      });
      nodes.push(...treeNodes);
      // Graph (top-right)
      const graphPos = [
        { x: w * 0.6, y: h * 0.16 },
        { x: w * 0.72, y: h * 0.12 },
        { x: w * 0.68, y: h * 0.3 },
        { x: w * 0.56, y: h * 0.26 },
        { x: w * 0.8, y: h * 0.22 }
      ];
      graphPos.forEach((p, i) => {
        nodes.push({ ...p, r: 7, vx: 0, vy: 0, connected: [], kind: "graph", value: i, target: 0 });
      });
      // graph edges
      nodes.filter((n) => n.kind === "graph").forEach((n, i, arr) => {
        n.connected = [0, 1, 2, 3, 4].filter((j) => j !== i && Math.random() > 0.35).slice(0, 2).map((j) => arr[j] && nodes.indexOf(arr[j])).filter((x) => x >= 0);
      });
      beams = [];
      searchLo = 0;
      searchHi = nodes.filter((n) => n.kind === "array").length - 1;
      searchMid = Math.floor((searchLo + searchHi) / 2);
    };

    const drawBeam = (x1: number, y1: number, x2: number, y2: number) => {
      const grad = ctx.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0, "rgba(91,124,249,0.5)");
      grad.addColorStop(1, "rgba(151,105,250,0.5)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      t++;

      if (!reduced) {
        // particles drift
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -30) p.x = w + 30;
          if (p.x > w + 30) p.x = -30;
          if (p.y < -30) p.y = h + 30;
          if (p.y > h + 30) p.y = -30;
          ctx.font = `${p.size}px ui-monospace, monospace`;
          ctx.fillStyle = `hsla(${p.hue}, 85%, 72%, ${p.alpha})`;
          ctx.fillText(p.glyph, p.x, p.y);
        }

        // graph edges
        const graphNodes = nodes.filter((n) => n.kind === "graph");
        for (const n of graphNodes) {
          for (const idx of n.connected) {
            const other = nodes[idx];
            if (other) drawBeam(n.x, n.y, other.x, other.y);
          }
        }

        // tree edges
        const treeNodes = nodes.filter((n) => n.kind === "tree");
        const treeStart = nodes.indexOf(treeNodes[0]);
        treeNodes.forEach((n, i) => {
          for (const idx of n.connected) {
            const other = nodes[treeStart + idx];
            if (other) drawBeam(n.x, n.y, other.x, other.y);
          }
        });

        // AI orb beams (top-left)
        const orbX = w * 0.12;
        const orbY = h * 0.18;
        for (const b of beams) {
          b.t += 0.02;
          const px = orbX + (b.target.x - orbX) * b.t;
          const py = orbY + (b.target.y - orbY) * b.t;
          ctx.strokeStyle = `rgba(139,92,246,${0.35 * (1 - b.t)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(orbX, orbY);
          ctx.lineTo(px, py);
          ctx.stroke();
          if (b.t >= 1) b.t = 0;
        }
      }

      // nodes
      const arrayNodes = nodes.filter((n) => n.kind === "array");
      for (const n of nodes) {
        const isSearch = n.kind === "array";
        const active = isSearch && arrayNodes.indexOf(n) >= searchLo && arrayNodes.indexOf(n) <= searchHi;
        const mid = isSearch && arrayNodes.indexOf(n) === searchMid;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        if (mid) {
          ctx.fillStyle = "rgba(34,197,94,0.95)";
          ctx.shadowColor = "rgba(34,197,94,0.8)";
          ctx.shadowBlur = 14;
        } else if (active) {
          ctx.fillStyle = "rgba(91,124,249,0.55)";
          ctx.shadowColor = "rgba(91,124,249,0.6)";
          ctx.shadowBlur = 10;
        } else {
          ctx.fillStyle = n.kind === "tree" ? "rgba(151,105,250,0.28)" : "rgba(91,124,249,0.2)";
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = active || mid ? "rgba(255,255,255,0.95)" : "rgba(160,165,178,0.8)";
        ctx.font = "600 8px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(n.value), n.x, n.y);
      }

      // binary search shrink labels
      if (!reduced && t % 70 === 0) {
        searchPhase = (searchPhase + 1) % 4;
        const arr = arrayNodes;
        if (searchPhase === 0) {
          searchLo = 0;
          searchHi = arr.length - 1;
        } else if (searchPhase === 1) {
          searchHi = searchMid - 1;
        } else if (searchPhase === 2) {
          searchLo = searchMid + 1;
        } else {
          searchLo = 0;
          searchHi = arr.length - 1;
        }
        searchMid = Math.floor((searchLo + searchHi) / 2);
        if (searchLo > searchHi) {
          searchLo = 0;
          searchHi = arr.length - 1;
          searchMid = Math.floor(arr.length / 2);
        }
        if (beams.length < 3) {
          beams.push({ x: 0, y: 0, target: { x: arr[Math.floor(Math.random() * arr.length)].x, y: h * 0.45 }, t: 0 });
        }
      }

      // AI orb
      const orbX = w * 0.12;
      const orbY = h * 0.18;
      const pulse = 1 + Math.sin(t / 28) * 0.06;
      const grad = ctx.createRadialGradient(orbX, orbY, 2, orbX, orbY, 26 * pulse);
      grad.addColorStop(0, "rgba(167,139,250,0.95)");
      grad.addColorStop(0.6, "rgba(124,58,237,0.7)");
      grad.addColorStop(1, "rgba(124,58,237,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(orbX, orbY, 26 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.font = "700 9px ui-monospace, monospace";
      ctx.fillText("AI", orbX, orbY);

      // floating complexity labels
      if (!reduced) {
        const labels = ["O(n log n)", "O(1)", "O(n²)", "O(log n)"];
        ctx.font = "600 10px ui-monospace, monospace";
        labels.forEach((label, i) => {
          const lx = w * 0.42 + ((t * 0.12 + i * 90) % (w * 0.5));
          const ly = h * (0.08 + ((i * 137) % 60) / 100) + Math.sin(t / 40 + i * 2) * 6;
          ctx.fillStyle = `hsla(${258 + i * 14}, 80%, 75%, 0.25)`;
          ctx.fillText(label, lx, ly);
        });
      }

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    if (reduced) {
      // draw one static frame
      draw();
    } else {
      raf = requestAnimationFrame(draw);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
