// A pixel-art Seoul skyline behind the page, in place of the old clouds: Bugaksan and the far ridges,
// hanok roofs, Gwanghwamun with the statues of King Sejong and Admiral Yi Sun-sin in the square,
// N Seoul Tower on Namsan, apartment blocks and the Lotte World Tower. Drawn once per theme (day, night)
// into a small canvas and handed to CSS as --skyline-day / --skyline-night (see body::after in index.html).
(function (root) {
  if (typeof document === "undefined") return;
  const W = 640, H = 120, G = 108;   // strip size in art pixels; G = ground line

  const PAL = {
    day: { far: "#8fb3d1", far2: "#7ea6c6", near: "#5d8c6c", near2: "#4f7c5e", city: "#9db6cc", cityWin: "#c9d9e6", tower: "#e8eef2", towerShade: "#b8c4cc",
      lotte: "#b5cbe0", lotteShade: "#94afc9", stone: "#d4cbb8", stoneLine: "#b3a993", arch: "#3b2f2a", pillar: "#a8322d", band: "#3f8f6a", band2: "#d9b44a",
      roof: "#4a4c55", roofEdge: "#2f3038", wall: "#efe6d2", plaza: "#d8cbb0", plazaLine: "#c6b796", grass: "#6f9a4e", grass2: "#5f8a42",
      gold: "#d2a93c", goldShade: "#a7802a", bronze: "#56745f", bronzeShade: "#3d5646", ped: "#9d9487", pedShade: "#857c70", book: "#efe2b0", moon: null, star: null, lit: null },
    night: { far: "#1d2d55", far2: "#192849", near: "#15233f", near2: "#111d35", city: "#1f2d4e", cityWin: "#f2c75a", tower: "#c8d2e6", towerShade: "#8f9bb5",
      lotte: "#24365e", lotteShade: "#1b2a4b", stone: "#5a5670", stoneLine: "#46435a", arch: "#0d0f1a", pillar: "#6e2a33", band: "#2c5b56", band2: "#f2c75a",
      roof: "#1a1c28", roofEdge: "#0e0f17", wall: "#3c3a52", plaza: "#2b2c40", plazaLine: "#25263a", grass: "#14261f", grass2: "#10201a",
      gold: "#e6bf55", goldShade: "#b58f30", bronze: "#3c5546", bronzeShade: "#2a3d32", ped: "#4a4758", pedShade: "#3b3848", book: "#f6e7a8", moon: "#fff3c4", star: "#fff6c8", lit: "#ffd76a" },
  };

  function draw(theme) {
    const c = PAL[theme];
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const g = cv.getContext("2d");
    const r = (x, y, w, h, col) => { if (col && w > 0 && h > 0) { g.fillStyle = col; g.fillRect(x | 0, y | 0, w | 0, h | 0); } };

    // night: a moon and a few stars low over the city (the rest of the sky's stars come from the page)
    if (c.moon) {
      const mx = 96, my = 16;
      for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) if (x * x + y * y <= 26 && !((x + 2) * (x + 2) + (y - 1) * (y - 1) <= 18)) r(mx + x, my + y, 1, 1, c.moon);
      [[30, 10], [150, 6], [212, 22], [330, 12], [402, 26], [520, 8], [560, 30], [626, 18], [250, 4], [70, 34]].forEach(([x, y]) => r(x, y, 1, 1, c.star));
    }

    // mountains: each column's height is the highest of a few peaks
    const ridge = (peaks, col, col2) => {
      for (let x = 0; x < W; x++) {
        let h = 0;
        for (const [px, ph, s] of peaks) h = Math.max(h, ph - Math.abs(x - px) * s);
        // a little roughness on the ridge, stepped like pixel art
        h = Math.round(h + ((x * 7) % 5 === 0 ? 1 : 0));
        if (h > 0) { r(x, G - h, 1, h, col); if (col2) r(x, G - h, 1, 2, col2); }
      }
    };
    ridge([[40, 64, 0.5], [140, 56, 0.55], [250, 70, 0.42], [380, 52, 0.5], [470, 58, 0.5], [600, 66, 0.5]], c.far, c.far2);   // Bukhansan and the far ridges
    ridge([[205, 50, 0.55], [330, 30, 0.6], [470, 44, 0.62], [70, 26, 0.5]], c.near, c.near2);                                 // Bugaksan behind the palace, Namsan

    // N Seoul Tower on top of Namsan (x 470)
    const tx = 470, ttop = G - 44;
    r(tx - 3, ttop - 2, 7, 3, c.towerShade);                 // the base building
    r(tx - 1, ttop - 30, 3, 28, c.tower); r(tx + 1, ttop - 30, 1, 28, c.towerShade);   // the shaft
    r(tx - 4, ttop - 34, 9, 5, c.tower); r(tx - 4, ttop - 30, 9, 1, c.towerShade);    // the observation pod
    if (c.lit) { r(tx - 3, ttop - 33, 7, 1, c.lit); r(tx - 3, ttop - 31, 7, 1, c.lit); }
    r(tx, ttop - 46, 1, 12, c.towerShade);                   // the antenna
    if (c.lit) r(tx, ttop - 47, 1, 1, "#ff6b6b");

    // apartment blocks on both sides
    const block = (x, w, h) => {
      r(x, G - h, w, h, c.city);
      for (let y = G - h + 3; y < G - 3; y += 4) for (let xx = x + 2; xx < x + w - 2; xx += 3) {
        const on = !c.lit || ((xx * 13 + y * 7) % 5 === 0);
        if (on) r(xx, y, 1, 2, c.cityWin);
      }
    };
    [[330, 18, 26], [350, 14, 34], [366, 20, 22], [388, 16, 30], [406, 22, 20], [498, 18, 28], [518, 14, 36], [536, 20, 24], [620, 20, 30]].forEach(([x, w, h]) => block(x, w, h));

    // the Lotte World Tower: tall and tapering
    const lx = 584;
    for (let y = 6; y < G; y++) {
      const t = (y - 6) / (G - 6), w = Math.round(4 + t * 12);
      r(lx - (w >> 1), y, w, 1, c.lotte); r(lx + (w >> 1) - 2, y, 2, 1, c.lotteShade);
    }
    r(lx - 1, 2, 2, 4, c.lotteShade);
    if (c.lit) { for (let y = 20; y < G - 4; y += 6) r(lx - 2, y, 4, 1, c.lit); r(lx - 1, 2, 2, 1, c.lit); }

    // hanok houses on the left: white walls, dark tile roofs with lifted eaves
    const hanok = (x, w) => {
      r(x + 3, G - 10, w - 6, 10, c.wall); r(x + 3, G - 10, w - 6, 1, c.stoneLine);
      for (let xx = x + 5; xx < x + w - 5; xx += 6) r(xx, G - 8, 3, 5, c.pillar);
      r(x, G - 14, w, 4, c.roof); r(x + 2, G - 16, w - 4, 2, c.roof); r(x + 4, G - 17, w - 8, 1, c.roofEdge);
      r(x - 1, G - 15, 2, 2, c.roof); r(x + w - 1, G - 15, 2, 2, c.roof);   // the lifted corners
      r(x, G - 10, w, 1, c.roofEdge);
    };
    hanok(8, 30); hanok(44, 26); hanok(286, 26);

    // the ground: grass, and the stone-paved square in front of the gate
    r(0, G, W, H - G, c.grass); for (let x = 0; x < W; x += 4) r(x, G, 2, 1, c.grass2);
    r(96, G, 220, H - G, c.plaza); for (let x = 96; x < 316; x += 10) r(x, G, 1, H - G, c.plazaLine); r(96, G + 6, 220, 1, c.plazaLine);

    // Gwanghwamun: the stone base with three arches, two tiers of red pillars and painted beams, curved tiled roofs
    const gx = 206;
    r(gx - 42, G - 24, 84, 24, c.stone);
    for (let y = G - 20; y < G; y += 5) r(gx - 42, y, 84, 1, c.stoneLine);
    for (let y = G - 24, row = 0; y < G; y += 5, row++) for (let x = gx - 42 + (row % 2) * 6; x < gx + 42; x += 12) r(x, y, 1, 5, c.stoneLine);
    const arch = (cx, w, h) => { r(cx - (w >> 1), G - h + 2, w, h - 2, c.arch); r(cx - (w >> 1) + 1, G - h + 1, w - 2, 1, c.arch); r(cx - (w >> 1) + 2, G - h, w - 4, 1, c.arch); };
    arch(gx, 12, 17); arch(gx - 24, 8, 12); arch(gx + 24, 8, 12);
    if (c.lit) { r(gx - 5, G - 4, 10, 4, "#3a2f1a"); }
    // lower pavilion
    r(gx - 34, G - 34, 68, 10, c.pillar);
    for (let x = gx - 32; x < gx + 34; x += 8) r(x + 3, G - 33, 2, 9, c.band);   // the spaces between pillars
    r(gx - 34, G - 36, 68, 2, c.band); r(gx - 34, G - 37, 68, 1, c.band2);
    // lower roof: wide, with the corners swept up
    for (let i = 0; i < 6; i++) r(gx - 52 + i * 2, G - 38 - i, 104 - i * 4, 1, c.roof);
    r(gx - 54, G - 39, 3, 2, c.roof); r(gx + 51, G - 39, 3, 2, c.roof); r(gx - 55, G - 41, 2, 2, c.roof); r(gx + 53, G - 41, 2, 2, c.roof);
    r(gx - 52, G - 37, 104, 1, c.roofEdge);
    // upper pavilion
    r(gx - 22, G - 52, 44, 8, c.pillar);
    for (let x = gx - 20; x < gx + 22; x += 8) r(x + 3, G - 51, 2, 7, c.band);
    r(gx - 22, G - 54, 44, 2, c.band); r(gx - 22, G - 55, 44, 1, c.band2);
    // upper roof and its ridge
    for (let i = 0; i < 7; i++) r(gx - 38 + i * 2, G - 56 - i, 76 - i * 4, 1, c.roof);
    r(gx - 40, G - 57, 3, 2, c.roof); r(gx + 37, G - 57, 3, 2, c.roof); r(gx - 41, G - 59, 2, 2, c.roof); r(gx + 39, G - 59, 2, 2, c.roof);
    r(gx - 38, G - 55, 76, 1, c.roofEdge);
    r(gx - 20, G - 64, 40, 2, c.roofEdge); r(gx - 22, G - 66, 3, 3, c.roofEdge); r(gx + 19, G - 66, 3, 3, c.roofEdge);
    if (c.lit) { r(gx - 30, G - 33, 60, 1, c.lit); r(gx - 18, G - 51, 36, 1, c.lit); }

    // King Sejong, seated in gold on a wide stone pedestal: winged crown, broad robe, a book open on his lap
    const sx = 132, base = G - 12;
    r(sx - 15, base, 30, 12, c.ped); r(sx - 15, base, 30, 2, c.pedShade); r(sx - 17, G - 3, 34, 3, c.pedShade); r(sx + 9, base + 2, 6, 7, c.pedShade);
    r(sx - 11, base - 3, 22, 3, c.goldShade);                              // the seat
    r(sx - 10, base - 9, 20, 6, c.gold); r(sx - 10, base - 4, 20, 1, c.goldShade);   // lap and knees under the robe
    r(sx - 10, base - 10, 3, 2, c.gold); r(sx + 7, base - 10, 3, 2, c.gold);         // the two knees
    r(sx - 9, base - 4, 4, 4, c.gold); r(sx + 5, base - 4, 4, 4, c.gold);            // robe falling to the feet
    r(sx - 7, base - 21, 14, 12, c.gold); r(sx + 3, base - 21, 4, 12, c.goldShade);  // body
    r(sx - 9, base - 20, 3, 8, c.gold); r(sx + 6, base - 20, 3, 8, c.goldShade);     // shoulders and sleeves
    r(sx - 6, base - 12, 12, 3, c.goldShade); r(sx - 5, base - 13, 10, 2, c.book); r(sx, base - 13, 1, 2, c.goldShade);   // hands and the open book
    r(sx - 2, base - 22, 4, 1, c.goldShade);                                          // collar
    r(sx - 3, base - 28, 6, 6, c.gold); r(sx + 1, base - 28, 2, 6, c.goldShade);      // face
    r(sx - 3, base - 31, 6, 3, c.goldShade); r(sx - 2, base - 32, 4, 1, c.goldShade); // the crown
    r(sx - 6, base - 30, 3, 2, c.goldShade); r(sx + 3, base - 30, 3, 2, c.goldShade); // its two wings

    // Admiral Yi Sun-sin, standing in bronze on a tall pedestal, sword planted before him
    const yx = 284;
    r(yx - 6, G - 30, 12, 30, c.ped); r(yx + 3, G - 30, 3, 30, c.pedShade); r(yx - 8, G - 32, 16, 2, c.pedShade); r(yx - 9, G - 3, 18, 3, c.pedShade);
    r(yx - 4, G - 48, 8, 16, c.bronze); r(yx + 1, G - 48, 3, 16, c.bronzeShade);   // armoured body
    r(yx - 5, G - 44, 10, 3, c.bronzeShade);                                        // shoulders
    r(yx - 2, G - 53, 4, 5, c.bronze); r(yx - 3, G - 55, 6, 2, c.bronzeShade); r(yx, G - 57, 1, 2, c.bronzeShade);   // head and helmet
    r(yx + 5, G - 46, 1, 14, c.bronzeShade); r(yx + 4, G - 46, 3, 1, c.bronzeShade);   // the sword

    return cv.toDataURL("image/png");
  }


  // ---------------------------------------------------------------- the Taegeukgi drawn over a pixel map of South Korea
  // Map cells are 4 art pixels; the flag's circle and trigrams are drawn at 1-pixel detail, clipped to the land.
  const MAP = [
    "...........##.......",
    ".......#######......",
    ".....##########.....",
    "....############....",
    "...#############....",
    "..###############...",
    "...###############..",
    "..################..",
    ".#################..",
    "..################..",
    "...###############..",
    "..################..",
    "...###############..",
    "..################..",
    "..################..",
    "...###############..",
    "..#################.",
    "..#################.",
    "...################.",
    "..################..",
    "..###############...",
    ".################...",
    "..##############....",
    ".#.###.#####.##.....",
    "..#.#..#.#..#.......",
    ".#....#.............",
    "....................",
    "..####..............",
    ".#####..............",
    "....................",
  ];
  function flagMap() {
    const CS = 4, MW = MAP[0].length * CS, MH = MAP.length * CS, pad = 3;
    const cv = document.createElement("canvas"); cv.width = MW + pad * 2; cv.height = MH + pad * 2;
    const g = cv.getContext("2d");
    const land = (x, y) => { const row = MAP[Math.floor(y / CS)]; return !!row && row[Math.floor(x / CS)] === "#"; };
    const px = (x, y, col) => { g.fillStyle = col; g.fillRect(x + pad, y + pad, 1, 1); };
    // outline first (one pixel around the land), then the white field
    for (let y = -1; y <= MH; y++) for (let x = -1; x <= MW; x++) {
      if (land(x, y)) continue;
      if (land(x - 1, y) || land(x + 1, y) || land(x, y - 1) || land(x, y + 1)) px(x, y, "#3b2414");
    }
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (land(x, y)) px(x, y, "#f7f4ee");
    // the taegeuk: red above, blue below, an S along the flag's diagonal (slope 2:3)
    const cx = 41, cy = 50, R = 15;
    const d1 = [3 / Math.hypot(3, 2), 2 / Math.hypot(3, 2)], n1 = [-d1[1], d1[0]];
    for (let y = cy - R; y <= cy + R; y++) for (let x = cx - R; x <= cx + R; x++) {
      const dx = x - cx + 0.5, dy = y - cy + 0.5;
      if (dx * dx + dy * dy > R * R || !land(x, y)) continue;
      const u = dx * d1[0] + dy * d1[1], v = dx * n1[0] + dy * n1[1];
      const inRed = Math.hypot(u + R / 2, v) < R / 2, inBlue = Math.hypot(u - R / 2, v) < R / 2;
      px(x, y, inRed ? "#cd2e3a" : inBlue ? "#0047a0" : v < 0 ? "#cd2e3a" : "#0047a0");
    }
    // the four trigrams on the diagonals: geon (upper left), gam (upper right), ri (lower left), gon (lower right)
    const tri = (dir, pattern) => {   // pattern: three bars from the centre outwards, true = broken
      const L = 14, bw = 2, gap = 2, s0 = R + 4, along = [-dir[1], dir[0]];
      for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
        const dx = x - cx + 0.5, dy = y - cy + 0.5;
        const s = dx * dir[0] + dy * dir[1], tt = dx * along[0] + dy * along[1];
        for (let k = 0; k < 3; k++) {
          const a = s0 + k * (bw + gap);
          if (s >= a && s < a + bw && Math.abs(tt) < L / 2 && !(pattern[k] && Math.abs(tt) < 1.5) && land(x, y)) px(x, y, "#1d1d1d");
        }
      }
    };
    const nrm = (x, y) => [x / Math.hypot(x, y), y / Math.hypot(x, y)];
    tri(nrm(-3, -2), [false, false, false]);   // geon: three solid bars
    tri(nrm(3, 2), [true, true, true]);         // gon: three broken bars
    tri(nrm(3, -2), [true, false, true]);       // gam
    tri(nrm(-3, 2), [false, true, false]);      // ri
    return cv;
  }

  // ---------------------------------------------------------------- the sign wall: a repeating tile of Korean street signs and things
  // Hangul is drawn with a bold Korean font at a small size and snapped to whole pixels, so it reads as pixel lettering.
  const KFONT = '"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  const SIGN = {
    day: { line: "rgba(255,255,255,0.55)", text: "rgba(255,255,255,0.7)", fill: "rgba(255,255,255,0.10)", red: "rgba(232,120,120,0.55)", blue: "rgba(70,110,200,0.45)", green: "rgba(90,170,110,0.55)" },
    night: { line: "rgba(80,255,140,0.5)", text: "rgba(130,255,170,0.8)", fill: "rgba(80,255,140,0.08)", red: "rgba(255,120,140,0.55)", blue: "rgba(110,170,255,0.5)", green: "rgba(170,255,120,0.6)" },   // green neon
  };
  function signTile(theme) {
    const p = SIGN[theme], TW = 220, TH = 300;
    const cv = document.createElement("canvas"); cv.width = TW; cv.height = TH;
    const g = cv.getContext("2d");
    const r = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const box = (x, y, w, h, fill = true) => { if (fill) r(x, y, w, h, p.fill); r(x, y, w, 2, p.line); r(x, y + h - 2, w, 2, p.line); r(x, y, 2, h, p.line); r(x + w - 2, y, 2, h, p.line); };
    // crisp text: draw on a scratch canvas, keep only the solid pixels
    const text = (str, x, y, size, col = p.text, vertical = false) => {
      const chars = vertical ? [...str] : [str];
      chars.forEach((ch, i) => {
        const sc = document.createElement("canvas"), w = size * (vertical ? 1.2 : ch.length + 1), h = size * 1.4;
        sc.width = Math.ceil(w); sc.height = Math.ceil(h);
        const sg = sc.getContext("2d"); sg.font = `900 ${size}px ${KFONT}`; sg.textBaseline = "top"; sg.fillStyle = "#000"; sg.fillText(ch, 0, 0);
        const d = sg.getImageData(0, 0, sc.width, sc.height).data;
        g.fillStyle = col;
        for (let yy = 0; yy < sc.height; yy++) for (let xx = 0; xx < sc.width; xx++) if (d[(yy * sc.width + xx) * 4 + 3] > 120) g.fillRect(x + xx, y + yy + (vertical ? i * (size + 2) : 0), 1, 1);
      });
    };
    const circle = (cx, cy, rad, col, ring = 0) => { for (let y = -rad; y <= rad; y++) for (let x = -rad; x <= rad; x++) { const q = x * x + y * y; if (q <= rad * rad && (!ring || q >= (rad - ring) * (rad - ring))) r(cx + x, cy + y, 1, 1, col); } };

    // karaoke (noraebang): a tall sign, letters stacked
    box(8, 8, 30, 74); r(14, 4, 18, 4, p.line); r(14, 82, 18, 4, p.line); text("노래방", 12, 14, 18, p.text, true);
    // coffee
    box(48, 8, 68, 22); text("COFFEE", 54, 11, 13);
    // PC bang
    box(126, 6, 86, 34); text("PC방", 134, 9, 24);
    // "open" (yeongeopjung): an oval
    box(50, 40, 70, 26); r(48, 46, 2, 14, p.line); r(120, 46, 2, 14, p.line); text("영업중", 56, 44, 16);
    // hot spring mark for the jjimjilbang
    circle(160, 70, 20, p.line, 2); circle(160, 74, 9, p.line, 2);
    for (const x of [153, 160, 167]) { r(x, 50, 2, 8, p.text); r(x + 1, 46, 2, 4, p.text); }
    text("찜질방", 136, 94, 14);
    // chicken: tall sign with a drumstick
    box(8, 96, 34, 66); text("치킨", 12, 102, 20, p.text, true); circle(25, 150, 6, p.red); r(29, 144, 6, 3, p.line);
    // blue-and-red silk lanterns (cheongsachorong)
    for (const lx of [62, 92]) { r(lx + 5, 74, 2, 8, p.line); r(lx, 82, 12, 9, p.blue); r(lx, 91, 12, 9, p.red); r(lx - 1, 81, 14, 2, p.line); r(lx - 1, 99, 14, 2, p.line); r(lx + 5, 101, 2, 7, p.red); }
    // pharmacy: a box with a cross
    box(120, 118, 92, 30); r(128, 124, 6, 18, p.green); r(122, 130, 18, 6, p.green); text("약국", 148, 121, 22);
    // a 24-hour store
    box(52, 116, 60, 60); text("24", 58, 118, 34); text("편의점", 58, 156, 15);
    // snack bar (bunsik) and tteokbokki
    box(8, 176, 98, 26); text("분식", 14, 179, 19); text("떡볶이", 54, 182, 14);
    // a small Taegeukgi on a pole
    r(120, 160, 2, 60, p.line); box(122, 160, 42, 28, false); r(124, 162, 38, 24, theme === "day" ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.12)");
    for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) if (x * x + y * y <= 36) r(143 + x, 174 + y, 1, 1, (y - x * 0.6 < 0) ? p.red : p.blue);
    // a claw machine with plush toys
    box(172, 160, 42, 70); r(176, 166, 34, 36, p.fill); r(192, 166, 2, 12, p.line); r(188, 178, 10, 3, p.line);
    circle(182, 196, 5, p.red); circle(194, 197, 5, p.blue); circle(204, 195, 5, p.green); r(176, 206, 34, 2, p.line); r(186, 214, 14, 10, p.line);
    // a lucky pouch (bokjumeoni)
    circle(30, 232, 13, p.red); r(22, 216, 16, 6, p.red); r(20, 220, 20, 2, p.line); text("福", 22, 224, 16, p.text);
    // beer hall (hof) and dumplings (mandu)
    box(52, 212, 56, 24); text("호프", 60, 215, 18);
    box(52, 244, 56, 24); text("만두", 60, 247, 18);
    // a chimney-less bathhouse sign and a little rooftop water tank
    box(120, 236, 46, 56); text("목욕탕", 124, 241, 13); for (const x of [128, 138, 148]) r(x, 260, 2, 20, p.line);
    box(176, 244, 36, 26); r(178, 238, 32, 6, p.line); r(186, 270, 2, 22, p.line); r(200, 270, 2, 22, p.line);
    return cv;
  }

  function drawSigns() {
    try {
      const s = document.documentElement.style;
      s.setProperty("--signs-day", `url(${signTile("day").toDataURL()})`);
      s.setProperty("--signs-night", `url(${signTile("night").toDataURL()})`);
    } catch (e) { /* no canvas */ }
  }
  // the Korean letters need the web font; draw once it's in (or after a short wait, with whatever font there is)
  let signsDone = false;
  const once = () => { if (!signsDone) { signsDone = true; drawSigns(); } };
  try { document.fonts.load('900 16px "Noto Sans KR"', "노래방").then(once, once); } catch (e) { once(); }
  setTimeout(once, 2500);

  root.KLS = root.KLS || {};
  root.KLS.flagMap = flagMap;
  // the map goes at the top of the landing card "Where you might be born"
  const placeMap = () => {
    const bars = document.getElementById("land-bars");
    if (!bars || document.getElementById("land-map")) return;
    const cv = document.createElement("img"); cv.src = "korea_map.png"; cv.alt = ""; cv.id = "land-map"; cv.className = "land-map"; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "South Korea");
    bars.parentNode.insertBefore(cv, bars.parentNode.querySelector("p") || bars);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", placeMap); else placeMap();

  try {
    const s = document.documentElement.style;
    s.setProperty("--skyline-day", `url(${draw("day")})`);
    s.setProperty("--skyline-night", `url(${draw("night")})`);
  } catch (e) { /* no canvas: the plain sky stays */ }
})(typeof window !== "undefined" ? window : globalThis);
