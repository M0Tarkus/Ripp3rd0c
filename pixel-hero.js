/**
 * Interactive Pixel Field + 5-Band Pixel-Art Wordmark + Ambient Healthcare/IT Pixel Rain
 * + Click-Triggered Wordmark Animation Engine (Cyberpunk, Cosmic, Hacker, EMP Shatter, Synthwave).
 */

const GLYPHS = {
  M: [
    ".##..##.",
    "########",
    "########",
    "##.##.##",
    "##.##.##",
    "##....##",
    "##....##",
    "##....##",
    "##....##",
    ".#....#.",
  ],
  O: [
    ".#####.",
    "#######",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "#######",
    ".#####.",
  ],
  H: [
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "#######",
    "#######",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
  ],
  A: [
    "..###..",
    ".#####.",
    "##...##",
    "##...##",
    "##...##",
    "#######",
    "#######",
    "##...##",
    "##...##",
    "##...##",
  ],
  E: [
    "######",
    "######",
    "##....",
    "##....",
    "#####.",
    "#####.",
    "##....",
    "##....",
    "######",
    "######",
  ],
  D: [
    "#####..",
    "######.",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "######.",
    "#####..",
  ],
  T: [
    "#######",
    "#######",
    "..###..",
    "..###..",
    "..###..",
    "..###..",
    "..###..",
    "..###..",
    "..###..",
    "..###..",
  ],
  R: [
    "######.",
    "#######",
    "##...##",
    "##...##",
    "#######",
    "######.",
    "##..##.",
    "##...##",
    "##...##",
    "##...##",
  ],
  K: [
    "##...##",
    "##..##.",
    "##.##..",
    "####...",
    "#####..",
    "##..##.",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
  ],
  L: [
    "##....",
    "##....",
    "##....",
    "##....",
    "##....",
    "##....",
    "##....",
    "##....",
    "######",
    "######",
  ],
  "-": [
    ".....",
    ".....",
    ".....",
    ".....",
    "#####",
    "#####",
    ".....",
    ".....",
    ".....",
    ".....",
  ],
  N: [
    "##...##",
    "###..##",
    "####.##",
    "#######",
    "##.####",
    "##..###",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
  ],
  W: [
    "##....##",
    "##....##",
    "##....##",
    "##....##",
    "##....##",
    "##.##.##",
    "##.##.##",
    "########",
    "########",
    ".##..##.",
  ],
  Y: [
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    ".#####.",
    "..###..",
    "..###..",
    "..###..",
    "..###..",
    "..###..",
  ],
  " ": [
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
  ],
};

/* Pixel-art palette codes for ambient falling healthcare & AI/IT sprites */
const SPRITE_COLORS = {
  "1": "#133b66",
  "2": "#1c6ea4",
  "3": "#38bdf8",
  "4": "#8cd8fc",
  "5": "#e0f4ff",
  "6": "#d97757",
  "7": "#f2b097",
  "8": "#818cf8",
};

/* Hand-crafted Healthcare IT & AI Pixel-Art Sprites */
const RAIN_SPRITES = [
  {
    name: "pill-strip",
    rows: [
      ".22222222.",
      "2111111112",
      "2145114512",
      "2134113412",
      "2111111112",
      "2145114512",
      "2134113412",
      "2111111112",
      "2145114512",
      "2134113412",
      "2111111112",
      "2222222222",
      ".11111111.",
    ],
  },
  {
    name: "injection",
    rows: [
      "...44444...",
      ".....4.....",
      ".....4.....",
      "..3333333..",
      "...41114...",
      "...43334...",
      "...43434...",
      "...43334...",
      "...43434...",
      "....434....",
      ".....4.....",
      ".....5.....",
      ".....5.....",
    ],
  },
  {
    name: "gemini",
    rows: [
      ".....5.....",
      ".....4.....",
      "....454....",
      "...84548...",
      "..8345438..",
      "54335553345",
      "..8345438..",
      "...84548...",
      "....454....",
      ".....4.....",
      ".....5.....",
    ],
  },
  {
    name: "claude",
    rows: [
      ".....6.....",
      "..6..6..6..",
      "...6.6.6...",
      "....676....",
      ".666777666.",
      "....676....",
      "...6.6.6...",
      "..6..6..6..",
      ".....6.....",
    ],
  },
  {
    name: "ai-chip",
    rows: [
      "..2...2...2..",
      ".22222222222.",
      "2111111111112",
      "21.44..444.12",
      "214..4..4..12",
      "214444..4..12",
      "214..4.444.12",
      "2111111111112",
      ".22222222222.",
      "..2...2...2..",
    ],
  },
  {
    name: "capsule",
    rows: [
      "....455..",
      "...45555.",
      "..445555.",
      "..44455..",
      ".33344...",
      ".3333....",
      "..33.....",
    ],
  },
  {
    name: "med-cross",
    rows: [
      "...333...",
      "...353...",
      "...343...",
      "333454333",
      "354555453",
      "333454333",
      "...343...",
      "...353...",
      "...333...",
    ],
  },
  {
    name: "code-tag",
    rows: [
      "......3......",
      "..4...3..4...",
      ".4...3....4..",
      "4....3.....4.",
      ".4..3.....4..",
      "..4.3....4...",
      "....3........",
    ],
  },
];

/* 5 Interactive Click Animation Presets */
const FX_MODES = [
  {
    id: "cyberpunk",
    labelEn: "⚡ Cyberpunk Overdrive",
    labelAr: "⚡ وضع سايبربانك",
    duration: 2.8,
    burstColors: ["#ff2a85", "#00f5ff", "#fcee0a", "#ffffff"],
  },
  {
    id: "cosmic",
    labelEn: "✦ Cosmic Supernova",
    labelAr: "✦ انفجار كوني",
    duration: 3.1,
    burstColors: ["#fff7ff", "#c084fc", "#38bdf8", "#f472b6", "#818cf8"],
  },
  {
    id: "hacker",
    labelEn: ">_ Hacker Matrix Decrypt",
    labelAr: ">_ فك تشفير ماتريكس",
    duration: 3.0,
    burstColors: ["#ecfdf5", "#86efac", "#22c55e", "#15803d"],
  },
  {
    id: "emp",
    labelEn: "◈ Ripperdoc EMP Shatter",
    labelAr: "◈ نبضة EMP الكهرومغناطيسية",
    duration: 2.9,
    burstColors: ["#e0f4ff", "#38bdf8", "#818cf8", "#00f5ff"],
  },
  {
    id: "synthwave",
    labelEn: "▲ Synthwave Plasma",
    labelAr: "▲ موجة بلازما ريترو",
    duration: 2.9,
    burstColors: ["#fff0f6", "#ff6ec7", "#a855f7", "#38bdf8"],
  },
];

const COSMIC_BANDS = ["#fff7ff", "#e879f9", "#a855f7", "#6366f1", "#312e81"];
const HACKER_BANDS = ["#ecfdf5", "#86efac", "#22c55e", "#16a34a", "#14532d"];
const SYNTH_BANDS = ["#fff0f6", "#ff6ec7", "#c084fc", "#38bdf8", "#1d4ed8"];

function getThemePalette() {
  const styles = getComputedStyle(document.documentElement);
  const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
  return {
    bg: read("--t-field-bg", "#07101f"),
    bands: [
      read("--t-field-crest", "#e0f4ff"),
      read("--t-field-hover", "#8cd8fc"),
      read("--t-field-lit", "#38bdf8"),
      read("--t-field-mid", "#1c6ea4"),
      read("--t-field-dim", "#133b66"),
    ],
  };
}

function measureLineCols(text, letterGap = 2) {
  let cols = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const glyph = GLYPHS[ch];
    if (!glyph) continue;
    cols += glyph[0].length;
    if (i < text.length - 1 && ch !== " " && text[i + 1] !== " ") {
      cols += letterGap;
    }
  }
  return cols;
}

function buildWordmarkGrid(lines, letterGap = 2, lineGap = 4) {
  const rowHeight = 10;
  const lineWidths = lines.map((line) => measureLineCols(line, letterGap));
  const totalCols = Math.max(...lineWidths);
  const totalRows = lines.length * rowHeight + (lines.length - 1) * lineGap;
  const cells = [];

  lines.forEach((line, lineIdx) => {
    const lineCols = lineWidths[lineIdx];
    const offsetX = Math.floor((totalCols - lineCols) / 2);
    const offsetY = lineIdx * (rowHeight + lineGap);
    let cursorX = offsetX;

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      const glyph = GLYPHS[ch];
      if (!glyph) continue;
      const gWidth = glyph[0].length;

      for (let r = 0; r < rowHeight; r++) {
        const bandIdx = Math.min(4, Math.floor(r / 2));
        for (let c = 0; c < gWidth; c++) {
          if (glyph[r][c] === "#") {
            const hash = Math.abs(Math.sin((cursorX + c) * 12.9898 + (offsetY + r) * 78.233) * 43758.5453) % 1;
            cells.push({
              x: cursorX + c,
              y: offsetY + r,
              band: bandIdx,
              phase: (cursorX + c) * 0.14 + r * 0.25 + lineIdx * 1.1,
              seed: hash,
              angle: hash * Math.PI * 2,
            });
          }
        }
      }

      cursorX += gWidth;
      if (i < line.length - 1 && ch !== " " && line[i + 1] !== " ") {
        cursorX += letterGap;
      }
    }
  });

  return { cells, totalCols, totalRows };
}

export function initHeroPixelSystem() {
  const heroEl = document.getElementById("home");
  const bgCanvas = document.getElementById("hero-field-canvas");
  const wmCanvas = document.getElementById("hero-wordmark-canvas");
  if (!heroEl || !bgCanvas || !wmCanvas) return { refreshTheme() {} };

  const bgCtx = bgCanvas.getContext("2d");
  const wmCtx = wmCanvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let palette = getThemePalette();
  let bgCells = [];
  let bgCols = 0;
  let bgRows = 0;
  let bgStep = 14;
  let bgPixel = 8;

  let wmGrid = null;
  let wmCellSize = 8;
  let wmMouse = { x: -9999, y: -9999, active: false };
  let bgMouse = { x: -9999, y: -9999, active: false };

  /* ---------- Gentle Pixel Rain State (2–3 items at a time) ---------- */
  const MAX_DROPS = 3;
  let spriteBag = [];
  let rainDrops = [];
  let heroW = 1280;
  let heroH = 800;

  /* ---------- Click-Triggered Wordmark FX + Background Particle Bursts ---------- */
  let fxBag = [];
  let activeFx = null;
  let fxParticles = [];
  let fxRings = [];

  /* ---------- Syringe Injection Pixels & Impact Clear Shockwave ---------- */
  const injectedMap = new Map(); // key "col,row" -> pixel state
  let clearWave = null; // { x, y, radius, maxRadius, speed, accentColor }
  let isInjecting = false;
  let injectPos = { x: 0, y: 0 };
  let injectAccum = 0;

  function injectPixelsAt(heroX, heroY, targetCount = 28) {
    const now = performance.now() * 0.001;
    const centerCol = Math.floor(heroX / bgStep);
    const centerRow = Math.floor(heroY / bgStep);
    let added = 0;

    // Expanding radial search so holding or clicking repeatedly fills outward cleanly
    for (let ring = 0; ring <= 18 && added < targetCount; ring++) {
      const candidates = [];
      for (let dr = -ring; dr <= ring; dr++) {
        for (let dc = -ring; dc <= ring; dc++) {
          const dist = Math.hypot(dc, dr);
          if (dist < ring - 0.5 || dist > ring + 0.5) continue;
          const c = centerCol + dc;
          const r = centerRow + dr;
          if (c < 0 || c >= bgCols || r < 0 || r >= bgRows) continue;
          const key = `${c},${r}`;
          if (injectedMap.has(key)) continue;
          if (ring <= 2 || Math.random() < 0.72) {
            candidates.push({ c, r, dist });
          }
        }
      }
      for (let i = candidates.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
      }
      for (const cand of candidates) {
        if (added >= targetCount) break;
        const key = `${cand.c},${cand.r}`;
        const tx = cand.c * bgStep + Math.floor((bgStep - bgPixel) / 2);
        const ty = cand.r * bgStep + Math.floor((bgStep - bgPixel) / 2);
        const level =
          cand.dist <= 1.5
            ? 0
            : cand.dist <= 3.2
            ? 1
            : cand.dist <= 5.5
            ? 2
            : 3;

        injectedMap.set(key, {
          key,
          x: heroX,
          y: heroY,
          startX: heroX,
          startY: heroY,
          targetX: tx,
          targetY: ty,
          level,
          bornAt: now,
          settleDur: 0.14 + Math.min(0.26, cand.dist * 0.03) + Math.random() * 0.06,
          phase: Math.random() * Math.PI * 2,
          state: "settling",
          vx: 0,
          vy: 0,
          alpha: 1,
          flashColor: null,
        });
        added++;
      }
    }

    // Crisp micro-splash right at needle tip
    const splashColors = ["#e0f4ff", "#8cd8fc", "#38bdf8"];
    const sparkCount = targetCount >= 20 ? 7 : 3;
    for (let i = 0; i < sparkCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 115;
      fxParticles.push({
        kind: "spark",
        x: heroX,
        y: heroY,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: 3,
        color: splashColors[i % splashColors.length],
        life: 0,
        maxLife: 0.3 + Math.random() * 0.22,
        twinkle: 0,
      });
    }
  }

  function triggerClearShockwave(originX, originY, accentColor) {
    if (injectedMap.size === 0) return;
    const maxRadius = Math.hypot(
      Math.max(originX, heroW - originX),
      Math.max(originY, heroH - originY)
    ) + 80;

    clearWave = {
      x: originX,
      y: originY,
      radius: 0,
      maxRadius,
      speed: 1050,
      accentColor: accentColor || "#e0f4ff",
    };

    // Visible impact ring sweeping out over the injected background
    fxRings.push({
      x: originX,
      y: originY,
      radius: 12,
      maxRadius,
      speed: 1050,
      color: accentColor || "#38bdf8",
      alpha: 0.85,
    });
  }

  function drawInjectedPixels(dt, timeSec) {
    if (clearWave) {
      clearWave.radius += clearWave.speed * dt;
      if (clearWave.radius > clearWave.maxRadius) {
        clearWave = null;
      }
    }

    if (injectedMap.size === 0) return;

    const toDelete = [];
    for (const [key, cell] of injectedMap) {
      // Check if name explosion shockwave just impacted this injected pixel
      if (clearWave && cell.state !== "blasted") {
        const dx = cell.x - clearWave.x;
        const dy = cell.y - clearWave.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= clearWave.radius) {
          cell.state = "blasted";
          const nx = dist > 0.1 ? dx / dist : Math.cos(cell.phase);
          const ny = dist > 0.1 ? dy / dist : Math.sin(cell.phase);
          const impulse = 360 + Math.random() * 340;
          cell.vx = nx * impulse + (Math.random() - 0.5) * 90;
          cell.vy = ny * impulse + (Math.random() - 0.5) * 90;
          cell.flashColor = clearWave.accentColor;
        }
      }

      if (cell.state === "settling") {
        const p = Math.min(1, (timeSec - cell.bornAt) / cell.settleDur);
        const ease = 1 - Math.pow(1 - p, 3);
        cell.x = cell.startX + (cell.targetX - cell.startX) * ease;
        cell.y = cell.startY + (cell.targetY - cell.startY) * ease;
        if (p >= 1) {
          cell.x = cell.targetX;
          cell.y = cell.targetY;
          cell.state = "filled";
        }
      } else if (cell.state === "blasted") {
        cell.x += cell.vx * dt;
        cell.y += cell.vy * dt;
        cell.vx *= 0.96;
        cell.vy *= 0.96;
        cell.alpha -= dt * 1.95;
        if (cell.alpha <= 0.02 || cell.x < -30 || cell.x > heroW + 30 || cell.y < -30 || cell.y > heroH + 30) {
          toDelete.push(key);
          continue;
        }
      }

      // Draw pixel
      let color = palette.bands[cell.level];
      if (cell.state === "filled" && !prefersReducedMotion) {
        const shimmer = Math.sin(timeSec * 2.4 + cell.phase);
        if (shimmer > 0.85 && cell.level > 0) {
          color = palette.bands[cell.level - 1];
        }
      } else if (cell.state === "blasted") {
        color = cell.alpha > 0.65 ? cell.flashColor || "#e0f4ff" : palette.bands[cell.level];
      }

      bgCtx.save();
      bgCtx.globalAlpha = Math.max(0, cell.alpha * 0.92);
      bgCtx.fillStyle = color;
      bgCtx.fillRect(Math.round(cell.x), Math.round(cell.y), bgPixel, bgPixel);
      bgCtx.restore();
    }

    for (let i = 0; i < toDelete.length; i++) {
      injectedMap.delete(toDelete[i]);
    }
  }

  function nextFxMode() {
    if (fxBag.length === 0) {
      fxBag = [...FX_MODES];
      for (let i = fxBag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [fxBag[i], fxBag[j]] = [fxBag[j], fxBag[i]];
      }
      // Avoid immediate repeat across bag boundary
      if (activeFx && fxBag[fxBag.length - 1].id === activeFx.mode.id && fxBag.length > 1) {
        [fxBag[0], fxBag[fxBag.length - 1]] = [fxBag[fxBag.length - 1], fxBag[0]];
      }
    }
    return fxBag.pop();
  }

  function spawnFxBurst(mode, heroClickX, heroClickY) {
    const colors = mode.burstColors;
    const count = mode.id === "hacker" ? 42 : 34;

    if (mode.id === "cosmic" || mode.id === "emp") {
      fxRings.push({
        x: heroClickX,
        y: heroClickY,
        radius: 10,
        maxRadius: Math.max(heroW, heroH) * 0.45,
        speed: mode.id === "emp" ? 560 : 380,
        color: mode.id === "emp" ? "#38bdf8" : "#c084fc",
        alpha: 0.75,
      });
    }

    for (let i = 0; i < count; i++) {
      const color = colors[i % colors.length];
      if (mode.id === "hacker") {
        // Matrix falling pixel streaks spawning across wordmark width
        const wmRect = wmCanvas.getBoundingClientRect();
        const heroRect = heroEl.getBoundingClientRect();
        const relLeft = wmRect.left - heroRect.left;
        const relTop = wmRect.top - heroRect.top;
        fxParticles.push({
          kind: "matrix",
          x: relLeft + Math.random() * wmRect.width,
          y: relTop + Math.random() * wmRect.height * 0.6,
          vx: 0,
          vy: 140 + Math.random() * 210,
          size: 4 + (i % 2) * 2,
          color,
          life: 0,
          maxLife: 1.1 + Math.random() * 1.2,
          twinkle: Math.random() * Math.PI * 2,
        });
      } else if (mode.id === "cosmic") {
        // Orbital twinkling stars expanding from click
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
        const speed = 70 + Math.random() * 210;
        fxParticles.push({
          kind: "star",
          x: heroClickX,
          y: heroClickY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: i % 3 === 0 ? 6 : 4,
          color,
          life: 0,
          maxLife: 1.4 + Math.random() * 1.2,
          twinkle: Math.random() * Math.PI * 2,
        });
      } else if (mode.id === "cyberpunk") {
        // Horizontal glitch shards & neon sparks
        const dir = i % 2 === 0 ? 1 : -1;
        fxParticles.push({
          kind: "glitch",
          x: heroClickX + (Math.random() - 0.5) * 380,
          y: heroClickY + (Math.random() - 0.5) * 140,
          vx: dir * (160 + Math.random() * 260),
          vy: (Math.random() - 0.5) * 45,
          size: 5,
          widthMult: 2 + Math.floor(Math.random() * 4),
          color,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.75,
          twinkle: 0,
        });
      } else {
        // Radial crisp pixel sparks (EMP & Synthwave)
        const angle = Math.random() * Math.PI * 2;
        const speed = 110 + Math.random() * 280;
        fxParticles.push({
          kind: "spark",
          x: heroClickX,
          y: heroClickY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 4 + (i % 2) * 2,
          color,
          life: 0,
          maxLife: 0.9 + Math.random() * 0.9,
          twinkle: 0,
        });
      }
    }
  }

  function drawFxParticles(dt, timeSec) {
    // Draw expanding pixel-crisp rings
    for (let i = fxRings.length - 1; i >= 0; i--) {
      const ring = fxRings[i];
      ring.radius += ring.speed * dt;
      ring.alpha = Math.max(0, 0.75 * (1 - ring.radius / ring.maxRadius));
      if (ring.alpha <= 0.01) {
        fxRings.splice(i, 1);
        continue;
      }
      bgCtx.save();
      bgCtx.strokeStyle = ring.color;
      bgCtx.globalAlpha = ring.alpha;
      bgCtx.lineWidth = 3;
      bgCtx.beginPath();
      bgCtx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
      bgCtx.stroke();
      bgCtx.restore();
    }

    // Draw particles
    for (let i = fxParticles.length - 1; i >= 0; i--) {
      const p = fxParticles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        fxParticles.splice(i, 1);
        continue;
      }
      const prog = p.life / p.maxLife;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.kind === "star" || p.kind === "spark") {
        p.vx *= 0.96;
        p.vy *= 0.96;
      }

      let alpha = (1 - prog) * 0.85;
      if (p.kind === "star") {
        alpha *= 0.55 + 0.45 * Math.sin(timeSec * 14 + p.twinkle);
      }

      bgCtx.save();
      bgCtx.globalAlpha = Math.max(0, alpha);
      bgCtx.fillStyle = p.color;

      if (p.kind === "star") {
        // Crisp 5-pixel retro cross star
        const s = Math.max(2, Math.floor(p.size * 0.5));
        const rx = Math.round(p.x);
        const ry = Math.round(p.y);
        bgCtx.fillRect(rx - s, ry, s * 3, s);
        bgCtx.fillRect(rx, ry - s, s, s * 3);
      } else if (p.kind === "glitch") {
        bgCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size * p.widthMult, p.size);
      } else if (p.kind === "matrix") {
        // Vertical 3-cell trailing matrix drop
        bgCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        bgCtx.globalAlpha = alpha * 0.5;
        bgCtx.fillRect(Math.round(p.x), Math.round(p.y - p.size * 1.6), p.size, p.size);
        bgCtx.globalAlpha = alpha * 0.22;
        bgCtx.fillRect(Math.round(p.x), Math.round(p.y - p.size * 3.2), p.size, p.size);
      } else {
        bgCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
      bgCtx.restore();
    }
  }

  function triggerWordmarkFx(clientX, clientY) {
    if (prefersReducedMotion || !wmGrid) return;
    const mode = nextFxMode();
    const wmRect = wmCanvas.getBoundingClientRect();
    const heroRect = heroEl.getBoundingClientRect();
    const scaleX = wmGrid.cssW / Math.max(1, wmRect.width);
    const scaleY = wmGrid.cssH / Math.max(1, wmRect.height);
    const localX = (clientX - wmRect.left) * scaleX - wmGrid.padPx;
    const localY = (clientY - wmRect.top) * scaleY - wmGrid.padPx;
    const originCol = Math.max(0, Math.min(wmGrid.totalCols, localX / wmCellSize));
    const originRow = Math.max(0, Math.min(wmGrid.totalRows, localY / wmCellSize));

    activeFx = {
      mode,
      startTime: performance.now() * 0.001,
      duration: mode.duration,
      originCol,
      originRow,
    };

    const heroClickX = clientX - heroRect.left;
    const heroClickY = clientY - heroRect.top;
    spawnFxBurst(mode, heroClickX, heroClickY);
    triggerClearShockwave(heroClickX, heroClickY, mode.burstColors[0]);

    window.dispatchEvent(
      new CustomEvent("wordmark-fx", {
        detail: {
          id: mode.id,
          labelEn: mode.labelEn,
          labelAr: mode.labelAr,
        },
      })
    );
  }

  function nextSpriteFromBag() {
    if (spriteBag.length === 0) {
      spriteBag = [...RAIN_SPRITES];
      for (let i = spriteBag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [spriteBag[i], spriteBag[j]] = [spriteBag[j], spriteBag[i]];
      }
    }
    return spriteBag.pop();
  }

  function pickNonOverlappingX(existingDrops, spritePixelW) {
    const margin = Math.max(36, spritePixelW);
    const minSep = Math.min(220, heroW * 0.26);
    for (let attempt = 0; attempt < 16; attempt++) {
      const candidate = margin + Math.random() * Math.max(10, heroW - margin * 2 - spritePixelW);
      const tooClose = existingDrops.some((d) => Math.abs(d.x - candidate) < minSep);
      if (!tooClose) return candidate;
    }
    return margin + Math.random() * Math.max(10, heroW - margin * 2 - spritePixelW);
  }

  function createRainDrop(initialStaggerIdx = null) {
    const sprite = nextSpriteFromBag();
    const pxSize = heroW < 640 ? 3 : 4;
    const spriteW = sprite.rows[0].length * pxSize;
    const spriteH = sprite.rows.length * pxSize;
    const x = pickNonOverlappingX(rainDrops, spriteW);
    const startY =
      initialStaggerIdx !== null
        ? 40 + initialStaggerIdx * ((heroH - 120) / MAX_DROPS) + Math.random() * 60
        : -spriteH - 40 - Math.random() * 140;

    return {
      sprite,
      pxSize,
      spriteW,
      spriteH,
      x,
      y: startY,
      speed: 34 + Math.random() * 24,
      swayAmp: 4 + Math.random() * 7,
      swayFreq: 0.6 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: 0.36 + Math.random() * 0.14,
    };
  }

  function initRain() {
    rainDrops = [];
    for (let i = 0; i < MAX_DROPS; i++) {
      rainDrops.push(createRainDrop(i));
    }
  }

  function drawRain(dt, timeSec) {
    for (let i = 0; i < rainDrops.length; i++) {
      const d = rainDrops[i];
      if (!prefersReducedMotion) {
        d.y += d.speed * dt;
      }

      if (d.y > heroH + 30) {
        rainDrops[i] = createRainDrop(null);
        continue;
      }

      let alpha = d.baseAlpha;
      if (d.y < 90) {
        alpha *= Math.max(0, (d.y + d.spriteH) / (90 + d.spriteH));
      } else if (d.y + d.spriteH > heroH - 90) {
        alpha *= Math.max(0, (heroH - d.y) / (90 + d.spriteH));
      }
      if (alpha <= 0.01) continue;

      const swayX = prefersReducedMotion
        ? 0
        : Math.round(Math.sin(timeSec * d.swayFreq + d.phase) * d.swayAmp);
      const drawX = Math.round(d.x + swayX);
      const drawY = Math.round(d.y);

      bgCtx.save();
      bgCtx.globalAlpha = alpha;
      const rows = d.sprite.rows;
      for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        for (let c = 0; c < row.length; c++) {
          const code = row[c];
          if (code === ".") continue;
          const color = SPRITE_COLORS[code];
          if (!color) continue;
          bgCtx.fillStyle = color;
          bgCtx.fillRect(drawX + c * d.pxSize, drawY + r * d.pxSize, d.pxSize, d.pxSize);
        }
      }
      bgCtx.restore();
    }
  }

  function seedBgField() {
    const rect = heroEl.getBoundingClientRect();
    heroW = rect.width || 1280;
    heroH = rect.height || 800;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bgCanvas.width = Math.max(1, Math.floor(heroW * dpr));
    bgCanvas.height = Math.max(1, Math.floor(heroH * dpr));
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    bgStep = heroW < 640 ? 12 : 14;
    bgPixel = heroW < 640 ? 6 : 8;
    bgCols = Math.ceil(heroW / bgStep);
    bgRows = Math.ceil(heroH / bgStep);
    bgCells = [];

    let seed = 42197;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    for (let r = 0; r < bgRows; r++) {
      const ny = r / Math.max(1, bgRows - 1);
      for (let c = 0; c < bgCols; c++) {
        const nx = c / Math.max(1, bgCols - 1);
        const edgeDist = Math.min(nx, 1 - nx);

        let prob = 0;
        if (ny > 0.72) {
          prob += Math.pow((ny - 0.72) / 0.28, 1.55) * 0.52;
        }
        if (edgeDist < 0.16) {
          prob += Math.pow((0.16 - edgeDist) / 0.16, 1.8) * 0.28;
        }
        if (nx < 0.22 && ny > 0.56) {
          prob += 0.22 * (1 - nx / 0.22) * ((ny - 0.56) / 0.44);
        }
        if (nx > 0.78 && ny > 0.62) {
          prob += 0.22 * ((nx - 0.78) / 0.22) * ((ny - 0.62) / 0.38);
        }
        const dxCenter = (nx - 0.5) / 0.36;
        const dyCenter = (ny - 0.45) / 0.35;
        if (dxCenter * dxCenter + dyCenter * dyCenter < 1) {
          prob *= 0.04;
        }

        const roll = rand();
        if (roll < prob) {
          const baseLevel =
            ny > 0.88 && rand() > 0.55
              ? 2
              : rand() > 0.72
              ? 3
              : 4;
          bgCells.push({
            x: c * bgStep + Math.floor((bgStep - bgPixel) / 2),
            y: r * bgStep + Math.floor((bgStep - bgPixel) / 2),
            baseLevel,
            phase: rand() * Math.PI * 2,
            speed: 0.4 + rand() * 1.1,
            energy: 0,
          });
        }
      }
    }
  }

  function setupWordmark() {
    const wrap = wmCanvas.parentElement;
    const availW = Math.min(wrap.clientWidth || 960, 1000);
    const isNarrow = window.innerWidth < 600;
    const lines = isNarrow
      ? ["MOHAMED", "TAREK", "EL-TANTAWY"]
      : ["MOHAMED TAREK", "EL-TANTAWY"];

    wmGrid = buildWordmarkGrid(lines, 2, isNarrow ? 3 : 4);
    wmCellSize = Math.max(3, Math.floor(availW / wmGrid.totalCols));

    // Add 3-cell visual padding around wordmark inside canvas so glitch/shatter/wave never clips!
    const padPx = wmCellSize * 3;
    const cssW = wmGrid.totalCols * wmCellSize + padPx * 2;
    const cssH = wmGrid.totalRows * wmCellSize + padPx * 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    wmCanvas.style.width = `${Math.min(availW, cssW)}px`;
    wmCanvas.style.height = "auto";
    wmCanvas.width = Math.floor(cssW * dpr);
    wmCanvas.height = Math.floor(cssH * dpr);
    wmCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    wmGrid.padPx = padPx;
    wmGrid.cssW = cssW;
    wmGrid.cssH = cssH;
  }

  function drawWordmark(timeSec) {
    if (!wmGrid) return;
    const { cells, totalCols, totalRows, padPx, cssW, cssH } = wmGrid;
    wmCtx.clearRect(0, 0, cssW, cssH);

    // Check active click FX progress
    let fx = activeFx;
    let t = 0;
    if (fx) {
      t = (timeSec - fx.startTime) / fx.duration;
      if (t >= 1) {
        activeFx = null;
        fx = null;
      }
    }

    // Envelope: smooth ramp up, hold, smooth settle back to 0 at end
    const env = fx ? Math.sin(Math.min(1, t) * Math.PI) : 0;

    if (fx && fx.mode.id === "cyberpunk") {
      // CYBERPUNK: Chromatic aberration split + horizontal scanline glitch tears + acid yellow sparks
      const glitchPulse = Math.sin(timeSec * 38) > 0.25 ? 1 : 0.35;
      const splitPx = wmCellSize * (1.25 * env * glitchPulse);

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        // Horizontal row-strip glitch tear
        const stripHash = Math.sin(Math.floor(cell.y / 2) * 19.7 + Math.floor(timeSec * 18) * 7.3);
        const tearX = stripHash > 0.76 ? (stripHash - 0.76) * 14 * wmCellSize * env : 0;
        const px = padPx + cell.x * wmCellSize + tearX;
        const py = padPx + cell.y * wmCellSize;

        // Magenta left ghost + Cyan right ghost
        wmCtx.globalAlpha = 0.65 * env;
        wmCtx.fillStyle = "#ff2a85";
        wmCtx.fillRect(px - splitPx, py, wmCellSize + 0.3, wmCellSize + 0.3);

        wmCtx.fillStyle = "#00f5ff";
        wmCtx.fillRect(px + splitPx, py, wmCellSize + 0.3, wmCellSize + 0.3);

        // Main pixel with occasional cyber yellow/white surge
        wmCtx.globalAlpha = 1;
        const surge = Math.sin(cell.x * 0.5 + timeSec * 28 + cell.seed * 12) > 0.91;
        wmCtx.fillStyle = surge && env > 0.3 ? "#fcee0a" : palette.bands[cell.band];
        wmCtx.fillRect(px, py, wmCellSize + 0.3, wmCellSize + 0.3);
      }
      wmCtx.globalAlpha = 1;
      return;
    }

    if (fx && fx.mode.id === "cosmic") {
      // COSMIC: Nebula starlight palette + radial gravitational ripple & orbital float
      const waveRadius = t * (totalCols * 1.15);
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const dx = cell.x - fx.originCol;
        const dy = cell.y - fx.originRow;
        const dist = Math.hypot(dx, dy);
        const ringHit = Math.max(0, 1 - Math.abs(dist - waveRadius) / 14);

        const orbitAmp = wmCellSize * 1.55 * env * (0.4 + 0.6 * ringHit);
        const ox = Math.cos(timeSec * 4.5 + cell.angle) * orbitAmp;
        const oy = Math.sin(timeSec * 4.5 + cell.angle) * orbitAmp;

        const px = padPx + cell.x * wmCellSize + ox;
        const py = padPx + cell.y * wmCellSize + oy;

        const twinkle = Math.sin(timeSec * 16 + cell.seed * 30) > 0.82;
        const blendBand = (cell.band + Math.floor(timeSec * 4 + dist * 0.08)) % 5;
        wmCtx.fillStyle =
          twinkle || ringHit > 0.6
            ? "#fff7ff"
            : t > 0.8
            ? palette.bands[cell.band]
            : COSMIC_BANDS[blendBand];
        wmCtx.fillRect(px, py, wmCellSize + 0.3, wmCellSize + 0.3);
      }
      return;
    }

    if (fx && fx.mode.id === "hacker") {
      // HACKER: Matrix green scramble & column-by-column decrypt back to HIMSS azure
      const decryptFront = t * (totalCols + 28) - 10;
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const px = padPx + cell.x * wmCellSize;
        const py = padPx + cell.y * wmCellSize;

        if (t < 0.38) {
          // Phase 1: Matrix green cascade & digital flicker
          const flicker = Math.sin(timeSec * 42 + cell.x * 1.7 + cell.y * 3.1) > -0.35;
          if (!flicker) continue;
          const dropShift = Math.floor(Math.sin(timeSec * 14 + cell.x * 0.7) * 1.2) * wmCellSize;
          wmCtx.fillStyle = HACKER_BANDS[cell.band];
          wmCtx.fillRect(px, py + dropShift, wmCellSize + 0.3, wmCellSize + 0.3);
        } else {
          // Phase 2: Left-to-right decrypt scanner locking pixels back into azure
          const lockProgress = (t - 0.38) / 0.62;
          const scanCol = lockProgress * (totalCols + 16) - 6;
          if (Math.abs(cell.x - scanCol) < 3) {
            wmCtx.fillStyle = "#ecfdf5"; // bright white-green decrypt laser
          } else if (cell.x < scanCol) {
            wmCtx.fillStyle = palette.bands[cell.band]; // decrypted!
          } else {
            const bitOn = Math.sin(timeSec * 36 + cell.seed * 50) > -0.25;
            if (!bitOn) continue;
            wmCtx.fillStyle = HACKER_BANDS[(cell.band + Math.floor(timeSec * 10 + cell.x)) % 5];
          }
          wmCtx.fillRect(px, py, wmCellSize + 0.3, wmCellSize + 0.3);
        }
      }
      // Subtle vertical decrypt scan bar during phase 2
      if (t >= 0.38 && t < 0.96) {
        const scanCol = ((t - 0.38) / 0.62) * (totalCols + 16) - 6;
        const barX = padPx + scanCol * wmCellSize;
        wmCtx.save();
        wmCtx.fillStyle = "rgba(134, 239, 172, 0.22)";
        wmCtx.fillRect(barX - wmCellSize, padPx * 0.4, wmCellSize * 2.5, totalRows * wmCellSize + padPx * 1.2);
        wmCtx.restore();
      }
      return;
    }

    if (fx && fx.mode.id === "emp") {
      // EMP SHATTER: Radial explosion from click point then magnetic pixel reassembly
      const blast = Math.pow(Math.sin(t * Math.PI), 1.35);
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const dx = cell.x - fx.originCol;
        const dy = cell.y - fx.originRow;
        const dist = Math.max(1, Math.hypot(dx, dy));
        const power = (16 / (dist + 6) + 0.35) * (0.65 + cell.seed * 0.9);
        const push = blast * wmCellSize * 3.8 * power;

        const px = padPx + cell.x * wmCellSize + (dx / dist) * push;
        const py = padPx + cell.y * wmCellSize + (dy / dist) * push;

        if (blast > 0.65 && cell.seed > 0.65) {
          wmCtx.fillStyle = "#e0f4ff";
        } else if (blast > 0.35 && cell.seed < 0.3) {
          wmCtx.fillStyle = "#818cf8";
        } else {
          wmCtx.fillStyle = palette.bands[Math.max(0, cell.band - (blast > 0.4 ? 1 : 0))];
        }
        wmCtx.fillRect(px, py, wmCellSize + 0.3, wmCellSize + 0.3);
      }
      return;
    }

    if (fx && fx.mode.id === "synthwave") {
      // SYNTHWAVE: Diagonal neon plasma wave + vertical pixel sine dance + laser sweep
      const sweepCol = t * (totalCols + 24) - 12;
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const waveY = Math.sin(cell.x * 0.22 - timeSec * 11) * wmCellSize * 1.4 * env;
        const px = padPx + cell.x * wmCellSize;
        const py = padPx + cell.y * wmCellSize + waveY;

        const plasmaIdx = Math.abs(Math.floor(cell.band + Math.sin(cell.x * 0.12 - timeSec * 6) * 2.2)) % 5;
        const nearLaser = Math.abs(cell.x - sweepCol) < 3.2;
        wmCtx.fillStyle = nearLaser
          ? "#fff0f6"
          : t > 0.82
          ? palette.bands[cell.band]
          : SYNTH_BANDS[plasmaIdx];
        wmCtx.fillRect(px, py, wmCellSize + 0.3, wmCellSize + 0.3);
      }
      return;
    }

    // DEFAULT IDLE STATE: 5-Band HIMSS Gradient + Hover Shimmer + Gentle Periodic Sheen
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const px = padPx + cell.x * wmCellSize;
      const py = padPx + cell.y * wmCellSize;
      let band = cell.band;

      if (wmMouse.active) {
        const dx = px + wmCellSize * 0.5 - wmMouse.x;
        const dy = py + wmCellSize * 0.5 - wmMouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < wmCellSize * 7) {
          band = Math.max(0, band - (dist < wmCellSize * 3.5 ? 2 : 1));
        }
      } else if (!prefersReducedMotion) {
        const sweepPos = ((timeSec * 22) % (totalCols + 45)) - 20;
        if (Math.abs(cell.x - sweepPos) < 2.2) {
          band = Math.max(0, band - 1);
        }
      }

      wmCtx.fillStyle = palette.bands[band];
      wmCtx.fillRect(px, py, wmCellSize + 0.3, wmCellSize + 0.3);
    }
  }

  let lastTimeSec = performance.now() * 0.001;

  function drawFrame(timeSec) {
    const dt = Math.min(0.05, Math.max(0, timeSec - lastTimeSec));
    lastTimeSec = timeSec;

    // 1. Background Pixel Field
    bgCtx.clearRect(0, 0, heroW, heroH);

    for (let i = 0; i < bgCells.length; i++) {
      const cell = bgCells[i];
      let level = cell.baseLevel;

      if (!prefersReducedMotion) {
        const wave = Math.sin(timeSec * cell.speed + cell.phase);
        if (wave > 0.88 && level > 2) level -= 1;
      }

      if (bgMouse.active) {
        const dx = cell.x + bgPixel * 0.5 - bgMouse.x;
        const dy = cell.y + bgPixel * 0.5 - bgMouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) {
          cell.energy = Math.max(cell.energy, 1 - dist / 110);
        }
      }

      if (clearWave) {
        const cdx = cell.x + bgPixel * 0.5 - clearWave.x;
        const cdy = cell.y + bgPixel * 0.5 - clearWave.y;
        const cdist = Math.hypot(cdx, cdy);
        if (Math.abs(cdist - clearWave.radius) < 36) {
          cell.energy = Math.max(cell.energy, 0.9);
        }
      }

      if (cell.energy > 0.01) {
        const boost = cell.energy > 0.68 ? 3 : cell.energy > 0.35 ? 2 : 1;
        level = Math.max(0, level - boost);
        cell.energy *= 0.92;
      }

      bgCtx.fillStyle = palette.bands[level];
      bgCtx.fillRect(cell.x, cell.y, bgPixel, bgPixel);
    }

    // Continuous pressurized injection while pointer is held down on hero background
    if (isInjecting) {
      injectAccum += dt;
      while (injectAccum >= 0.055) {
        injectAccum -= 0.055;
        injectPixelsAt(injectPos.x, injectPos.y, 10);
      }
    }

    // 2. Syringe-Injected Background Pixels (blasted clean on name impact!)
    drawInjectedPixels(dt, timeSec);

    // 3. Ambient Healthcare & AI Pixel-Art Rain (2–3 items at a time)
    drawRain(dt, timeSec);

    // 4. Click Animation Burst Particles & Shockwave Rings
    drawFxParticles(dt, timeSec);

    // 5. Pixel-Art Name Wordmark (Idle or Active Click Animation)
    drawWordmark(timeSec);
  }

  heroEl.addEventListener("pointermove", (e) => {
    const rect = heroEl.getBoundingClientRect();
    bgMouse.x = e.clientX - rect.left;
    bgMouse.y = e.clientY - rect.top;
    bgMouse.active = true;
    if (isInjecting) {
      injectPos.x = bgMouse.x;
      injectPos.y = bgMouse.y;
    }
  });

  heroEl.addEventListener("pointerleave", () => {
    bgMouse.active = false;
    isInjecting = false;
  });

  wmCanvas.addEventListener("pointermove", (e) => {
    const rect = wmCanvas.getBoundingClientRect();
    const scaleX = wmGrid ? wmGrid.cssW / Math.max(1, rect.width) : 1;
    const scaleY = wmGrid ? wmGrid.cssH / Math.max(1, rect.height) : 1;
    wmMouse.x = (e.clientX - rect.left) * scaleX;
    wmMouse.y = (e.clientY - rect.top) * scaleY;
    wmMouse.active = true;
  });

  wmCanvas.addEventListener("pointerleave", () => {
    wmMouse.active = false;
  });

  // Press & hold anywhere on hero pixel background to continuously inject pixels until release!
  heroEl.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    if (e.target.closest("a, button, #hero-wordmark-canvas")) return;
    const rect = heroEl.getBoundingClientRect();
    injectPos.x = e.clientX - rect.left;
    injectPos.y = e.clientY - rect.top;
    isInjecting = true;
    injectAccum = 0;
    injectPixelsAt(injectPos.x, injectPos.y, 24);
  });

  const stopInjecting = () => {
    isInjecting = false;
    injectAccum = 0;
  };
  window.addEventListener("pointerup", stopInjecting);
  window.addEventListener("pointercancel", stopInjecting);
  window.addEventListener("blur", stopInjecting);

  // Trigger a new animation + impact shockwave every time the user clicks the pixel-art name!
  wmCanvas.addEventListener("click", (e) => {
    e.stopPropagation();
    stopInjecting();
    triggerWordmarkFx(e.clientX, e.clientY);
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      seedBgField();
      setupWordmark();
      initRain();
      drawFrame(performance.now() * 0.001);
    }, 100);
  });

  seedBgField();
  setupWordmark();
  initRain();

  let rafId = null;
  let isHeroVisible = true;

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(heroEl);
  }

  function loop(now) {
    if (isHeroVisible) {
      drawFrame(now * 0.001);
    } else {
      lastTimeSec = now * 0.001;
    }
    rafId = requestAnimationFrame(loop);
  }

  if (prefersReducedMotion) {
    drawFrame(performance.now() * 0.001);
  } else {
    rafId = requestAnimationFrame(loop);
  }

  return {
    refreshTheme() {
      palette = getThemePalette();
      drawFrame(performance.now() * 0.001);
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
    },
  };
}
