/**
 * Interactive Pixel Field + 5-Band Pixel-Art Wordmark + Ambient Healthcare/IT Pixel Rain
 * Renders Mohamed Tarek El-Tantawy in Omarchy's signature 5-band pixel style
 * with gentle ambient pixel-art rain (pill strips, injections, Claude, Gemini, AI, medical & code sprites).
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
  "1": "#133b66", // deep navy shade
  "2": "#1c6ea4", // HIMSS cerulean
  "3": "#38bdf8", // HIMSS azure
  "4": "#8cd8fc", // sky highlight
  "5": "#e0f4ff", // ice-white glint
  "6": "#d97757", // Claude terracotta
  "7": "#f2b097", // Claude warm highlight
  "8": "#818cf8", // Gemini indigo-blue accent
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
            cells.push({
              x: cursorX + c,
              y: offsetY + r,
              band: bandIdx,
              phase: (cursorX + c) * 0.14 + r * 0.25 + lineIdx * 1.1,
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
    // Initial drops staggered softly so 2–3 are gently drifting right away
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
      speed: 34 + Math.random() * 24, // calm ambient drift (px/sec)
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

      // Smooth fade-in at top and fade-out at bottom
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
          bgCtx.fillRect(
            drawX + c * d.pxSize,
            drawY + r * d.pxSize,
            d.pxSize,
            d.pxSize
          );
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

    const cssW = wmGrid.totalCols * wmCellSize;
    const cssH = wmGrid.totalRows * wmCellSize;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    wmCanvas.style.width = `${cssW}px`;
    wmCanvas.style.height = `${cssH}px`;
    wmCanvas.width = Math.floor(cssW * dpr);
    wmCanvas.height = Math.floor(cssH * dpr);
    wmCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  let lastTimeSec = performance.now() * 0.001;

  function drawFrame(timeSec) {
    const dt = Math.min(0.05, Math.max(0, timeSec - lastTimeSec));
    lastTimeSec = timeSec;

    // 1. Draw Background Pixel Field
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

      if (cell.energy > 0.01) {
        const boost = cell.energy > 0.68 ? 3 : cell.energy > 0.35 ? 2 : 1;
        level = Math.max(0, level - boost);
        cell.energy *= 0.92;
      }

      bgCtx.fillStyle = palette.bands[level];
      bgCtx.fillRect(cell.x, cell.y, bgPixel, bgPixel);
    }

    // 2. Draw Subtle Falling Healthcare & AI/IT Pixel-Art Rain (behind wordmark)
    drawRain(dt, timeSec);

    // 3. Draw 5-Band Gradient Pixel-Art Wordmark
    if (wmGrid) {
      const cssW = wmGrid.totalCols * wmCellSize;
      const cssH = wmGrid.totalRows * wmCellSize;
      wmCtx.clearRect(0, 0, cssW, cssH);

      for (let i = 0; i < wmGrid.cells.length; i++) {
        const cell = wmGrid.cells[i];
        const px = cell.x * wmCellSize;
        const py = cell.y * wmCellSize;
        let band = cell.band;

        if (wmMouse.active) {
          const dx = px + wmCellSize * 0.5 - wmMouse.x;
          const dy = py + wmCellSize * 0.5 - wmMouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < wmCellSize * 7) {
            band = Math.max(0, band - (dist < wmCellSize * 3.5 ? 2 : 1));
          }
        } else if (!prefersReducedMotion) {
          const sweepPos = ((timeSec * 22) % (wmGrid.totalCols + 45)) - 20;
          if (Math.abs(cell.x - sweepPos) < 2.2) {
            band = Math.max(0, band - 1);
          }
        }

        wmCtx.fillStyle = palette.bands[band];
        wmCtx.fillRect(px, py, wmCellSize + 0.3, wmCellSize + 0.3);
      }
    }
  }

  heroEl.addEventListener("pointermove", (e) => {
    const rect = heroEl.getBoundingClientRect();
    bgMouse.x = e.clientX - rect.left;
    bgMouse.y = e.clientY - rect.top;
    bgMouse.active = true;
  });

  heroEl.addEventListener("pointerleave", () => {
    bgMouse.active = false;
  });

  wmCanvas.addEventListener("pointermove", (e) => {
    const rect = wmCanvas.getBoundingClientRect();
    wmMouse.x = e.clientX - rect.left;
    wmMouse.y = e.clientY - rect.top;
    wmMouse.active = true;
  });

  wmCanvas.addEventListener("pointerleave", () => {
    wmMouse.active = false;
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
