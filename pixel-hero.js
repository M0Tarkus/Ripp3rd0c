/**
 * Interactive Pixel Field + 5-Band Pixel-Art Wordmark Engine
 * Recreates the signature hero visual motif of omarchy.org for
 * Mohamed Tarek El-Tantawy, dynamically synchronized with active CSS theme tokens.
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

  function seedBgField() {
    const rect = heroEl.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bgCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
    bgCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    bgStep = rect.width < 640 ? 12 : 14;
    bgPixel = rect.width < 640 ? 6 : 8;
    bgCols = Math.ceil(rect.width / bgStep);
    bgRows = Math.ceil(rect.height / bgStep);
    bgCells = [];

    // Deterministic pseudo-random generator for organic Omarchy edge/bottom clusters
    let seed = 42197;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    for (let r = 0; r < bgRows; r++) {
      const ny = r / Math.max(1, bgRows - 1); // 0 top -> 1 bottom
      for (let c = 0; c < bgCols; c++) {
        const nx = c / Math.max(1, bgCols - 1); // 0 left -> 1 right
        const edgeDist = Math.min(nx, 1 - nx);

        // Density sculpted like omarchy.org: dense bottom corners & bottom edge, sparse margins, clear center
        let prob = 0;
        if (ny > 0.72) {
          prob += Math.pow((ny - 0.72) / 0.28, 1.55) * 0.52;
        }
        if (edgeDist < 0.16) {
          prob += Math.pow((0.16 - edgeDist) / 0.16, 1.8) * 0.28;
        }
        // Bottom-left decorative pixel tower cluster (mirroring omarchy.org)
        if (nx < 0.22 && ny > 0.56) {
          prob += 0.22 * (1 - nx / 0.22) * ((ny - 0.56) / 0.44);
        }
        // Bottom-right decorative pixel cluster
        if (nx > 0.78 && ny > 0.62) {
          prob += 0.22 * ((nx - 0.78) / 0.22) * ((ny - 0.62) / 0.38);
        }
        // Keep central reading zone clean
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
              : 4; // 4 = dim, 3 = mid, 2 = lit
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

  function drawFrame(timeSec) {
    // 1. Draw Background Pixel Field
    const rect = heroEl.getBoundingClientRect();
    bgCtx.clearRect(0, 0, rect.width, rect.height);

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

    // 2. Draw 5-Band Gradient Pixel-Art Wordmark
    if (wmGrid) {
      const cssW = wmGrid.totalCols * wmCellSize;
      const cssH = wmGrid.totalRows * wmCellSize;
      wmCtx.clearRect(0, 0, cssW, cssH);

      for (let i = 0; i < wmGrid.cells.length; i++) {
        const cell = wmGrid.cells[i];
        const px = cell.x * wmCellSize;
        const py = cell.y * wmCellSize;
        let band = cell.band;

        // Subtle hover shimmer across letters
        if (wmMouse.active) {
          const dx = px + wmCellSize * 0.5 - wmMouse.x;
          const dy = py + wmCellSize * 0.5 - wmMouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < wmCellSize * 7) {
            band = Math.max(0, band - (dist < wmCellSize * 3.5 ? 2 : 1));
          }
        } else if (!prefersReducedMotion) {
          // Very gentle periodic sheen sweep across the wordmark
          const sweepPos = ((timeSec * 22) % (wmGrid.totalCols + 45)) - 20;
          if (Math.abs(cell.x - sweepPos) < 2.2) {
            band = Math.max(0, band - 1);
          }
        }

        wmCtx.fillStyle = palette.bands[band];
        // Slight +0.3px overlap avoids hairline seams on fractional zoom levels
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
      drawFrame(performance.now() * 0.001);
    }, 100);
  });

  seedBgField();
  setupWordmark();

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
    }
    rafId = requestAnimationFrame(loop);
  }

  if (prefersReducedMotion) {
    drawFrame(0);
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
