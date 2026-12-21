// sprite.js — the people in the pictures: cute chibi pixel sprites drawn from hand-made grids.
// A big head with huge, voluminous hair (strand lines, no shine), a small face with tall
// solid eyes and no visible mouth, a short body in a jacket, stubby legs, shoes and a soft
// shadow on the ground. 24 px wide; an adult is 31 px tall. Children keep the same head on
// a shorter body. Colours come from the look the player chose (scene.js LOOK).
//
// Rows are written run-length: "3.4H1h" = 3 empty, 4 hair, 1 hair-dark. Every row is 24 wide.
// Letters:  K outline · r skin outline · s skin · S skin shade · E eye · b blush
//   H hair · h hair dark · l hair strand · T top · t top shade · P trousers · p trousers shade
//   O shoe · o shoe dark · X earring · G ground shadow · '.' nothing
(function (root) {
  "use strict";
  const W = 24;
  const rle = (str) => str.replace(/(\d+)(.)/g, (_, n, c) => c.repeat(+n));
  const grid = (rows) => rows.map(rle);

  // the face (drawn over the back hair): rows 7..16
  const FACE = grid([
    "7.1r8s1r7.",          // 7
    "6.1r10s1r6.",         // 8
    "6.1r10s1r6.",         // 9
    "6.1r1s2E4s2E1s1r6.",  // 10 eyes, two wide
    "6.1r1s2E4s2E1s1r6.",  // 11
    "6.1r1s2E4s2E1s1r6.",  // 12 three tall
    "6.1r2b6s2b1r6.",      // 13 blush
    "7.1r8s1r7.",          // 14
    "8.2r4s2r8.",          // 15 chin
    "10.1r2S1r10.",        // 16 neck
  ]);
  const FACE_TOP = 7;

  // adult body, rows 17..30 (+ the ground shadow under the feet)
  const BODY = grid([
    "6.1K3T1r2S1r3T1K6.",          // 17 collar
    "4.1K6T2t6T1K4.",              // 18 shoulders, jacket opening
    "4.1K1T1t4T2t4T1t1T1K4.",      // 19
    "4.1K1T1t4T2t4T1t1T1K4.",      // 20
    "4.1K1T1K4T2t4T1K1T1K4.",      // 21 arms apart from the body
    "4.1r1s1K4T2t4T1K1s1r4.",      // 22 hands
    "4.1r1s1K10T1K1s1r4.",         // 23
    "5.1r1K10P1K1r5.",             // 24 trousers
    "6.1K4P2K4P1K6.",              // 25
    "6.1K3P1p1K1K3P1p1K6.",        // 26 legs
    "6.1K3P1p1K1K3P1p1K6.",        // 27
    "5.1K5O2K5O1K5.",              // 28 shoes
    "5.1K1o4O2K4O1o1K5.",          // 29
    "5.6K2.6K5.",                  // 30
  ]);
  const SKIRT = { 25: rle("5.1K12P1K5."), 26: rle("4.1K14P1K4."), 27: rle("4.16K4.") };
  const SKIRT_LEGS = { 28: rle("7.1r2s1r2.1r2s1r7."), 29: rle("6.1K4O2.4O1K6."), 30: rle("6.5K2.5K6.") };
  const DRESS = {
    23: rle("4.1r1s1K10P1K1s1r4."), 24: rle("5.1r1K10P1K1r5."), 25: rle("5.1K12P1K5."), 26: rle("4.1K14P1K4."),
    27: rle("4.1K14P1K4."), 28: rle("3.1K16P1K3."), 29: rle("3.1K2P1p10P1p2P1K3."), 30: rle("3.18K3."),
  };
  const SHADOW = rle("5.14G5.");
  const ROWS = {
    adult: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
    elder: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 28, 29, 30],
    teen: [17, 18, 19, 21, 22, 23, 24, 25, 26, 28, 29, 30],
    child: [17, 18, 19, 22, 24, 25, 26, 28, 29, 30],
    toddler: [17, 18, 22, 24, 25, 28, 30],
  };

  // ---------------------------------------------------------------- hair
  // back: the big shape behind the face (rows 0..15); front: bangs and locks over the face.
  const BACK_MESSY = [   // tufts on top, strands flowing down, pointed tips at the sides
    "........KKK..KKK........",
    "......KKHHHKKHHHKK......",
    "....KKHlHHHHHHHHlHKK....",
    "...KHHHlHHHHlHHHHHlHK...",
    "..KHHHlHHHHHlHHHHlHHHK..",
    "..KHHlHHHHHlHHHHHlHHHK..",
    ".KHHHlHHHHHlHHHHHHlHHHK.",
    ".KHHlHHHHHHlHHHHHHlHHHK.",
    ".KHHlHHHHHHHHHHHHHHlHHK.",
    ".KHlHHHHHHHHHHHHHHHlHHK.",
    ".KHlHHHHHHHHHHHHHHHHlHK.",
    ".KHlHHHHHHHHHHHHHHHHlHK.",
    ".KhlHHHHHHHHHHHHHHHHlhK.",
    ".KhHHHHHHHHHHHHHHHHHHhK.",
    ".KhKhK............KhKhK.",
    ".K..K..............K..K.",
  ];
  const BACK_ROUND = grid([
    "24.",
    "8.8K8.",
    "6.2K8H2K6.",
    "5.1K3H1l6H1l1H1K5.",
    "4.1K4H1l5H1l3H1K4.",
    "3.1K5H1l6H1l3H1K3.",
    "3.1K5H1l6H1l3H1K3.",
    "2.1K18H1K2.",
    "2.1K18H1K2.",
    "2.1K2H1h12H1h2H1K2.",
    "2.1K2H1h12H1h2H1K2.",
    "2.1K1h16H1h1K2.",
    "3.1K1h14H1h1K3.",
    "4.1K1h12H1h1K4.",
    "5.14K5.",
    "24.",
  ]);
  const FRONT_MESSY = {   // pointed bangs, one strand falling between the eyes
    6: "...HHHHHHHHHHHHHHHHHH...",
    7: "...HlHHHHlHHHHHlHHHHl...",
    8: "...HHlHHHHhHHHHlHHhHH...",
    9: "...HHHhHHh.HHHh.HHhHH...",
    10: "...HHHh....h.....hHHH...",
    11: "...HHH.....h......HHH...",
    12: "...HHh............hHH...",
    13: "...Hh..............hH...",
    14: "...h................h...",
  };
  const FRONT_STRAIGHT = { 6: rle("4.16H4."), 7: rle("4.3H1l8H1l3H4."), 8: rle("4.16H4."), 9: rle("4.2H1h10H1h2H4."),
    10: rle("4.2H12.2H4."), 11: rle("4.2H12.2H4."), 12: rle("4.1H1h12.1h1H4.") };
  const FRONT_SIDE = { 6: rle("3.17H4."), 7: rle("3.6H1l7H1l2H4."), 8: rle("3.10H1h5H5."), 9: rle("3.6H1h1.6H1h2H4."),
    10: rle("3.4H1h11.1H4."), 11: rle("3.3H1h12.1H4."), 12: rle("3.2H1h14.4.") };
  const FRONT_SHORT = { 6: rle("4.16H4."), 7: rle("4.4H1l6H1l4H4."), 8: rle("4.2H1h3H1.2H1.3H1h2H4."), 9: rle("4.2H12.2H4.") };
  const LONG_BACK = [
    [16, rle("2.1K1H16.1H1K2.")], [17, rle("1.1K2H16.2H1K1.")], [18, rle("1.1K2H16.2H1K1.")], [19, rle("1.1K1H1h16.1h1H1K1.")],
    [20, rle("1.1K1h1H16.1H1h1K1.")], [21, rle("1.1K2h16.2h1K1.")], [22, rle("2.1K1h16.1h1K2.")], [23, rle("3.1K16.1K3.")],
  ];
  const BOB_SIDES = { 13: rle("2.1K2H14.2H1K2."), 14: rle("2.1K2H14.2H1K2."), 15: rle("2.1K1h1H14.1H1h1K2."), 16: rle("3.2K14.2K3.") };
  const PONY = [[2, rle("19.3K2.")], [3, rle("18.1K3H1K1.")], [4, rle("18.1K3H1K1.")], [5, rle("19.1K2H1K1.")], [6, rle("19.1K2H1K1.")],
    [7, rle("20.1K1h1K1.")], [8, rle("20.1K1h1K1.")], [9, rle("21.1K2.")]];
  const HAIR = {
    messy: { back: BACK_MESSY, front: FRONT_MESSY },
    short: { back: BACK_ROUND, front: FRONT_SHORT },
    side: { back: BACK_ROUND, front: FRONT_SIDE },
    bob: { back: BACK_ROUND, front: { ...FRONT_STRAIGHT, ...BOB_SIDES } },
    long: { back: BACK_ROUND, front: { ...FRONT_STRAIGHT, ...BOB_SIDES, 16: rle("2.1K2H14.2H1K2.") }, below: LONG_BACK },
    ponytail: { back: BACK_ROUND, front: FRONT_STRAIGHT, behind: PONY },
    buzz: { back: grid(["24.", "24.", "24.", "24.", "6.12K6.", "5.1K12h1K5.", "5.1K12h1K5."]), front: {} },
  };

  const ACC = {
    glasses: { 9: rle("6.5K2.5K6."), 10: rle("6.1K3.1K2K1.3.1K6."), 11: rle("6.1K3.1K2.1K3.1K6."), 12: rle("6.1K3.1K2.1K3.1K6."), 13: rle("6.5K2.5K6.") },
    cap: { 1: rle("7.10K7."), 2: rle("6.1K10T1K6."), 3: rle("5.1K12T1K5."), 4: rle("4.1K14T1K4."), 5: rle("4.1K14T5K") },
    ribbon: { 1: rle("16.2K1.2K3."), 2: rle("15.1K2b1K2b1K2."), 3: rle("16.2K1b2K3.") },
    earrings: { 13: rle("5.1X12.1X5."), 14: rle("5.1X12.1X5.") },
  };

  const mix = (a, b, t) => {
    const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    return "#" + [16, 8, 0].map((sh) => Math.round(((pa >> sh) & 255) * (1 - t) + ((pb >> sh) & 255) * t).toString(16).padStart(2, "0")).join("");
  };
  const tone = (hex, k) => {
    const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(k < 1 ? v * k : v + (255 - v) * (k - 1))));
    return "#" + [n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, "0")).join("");
  };

  // spec: { stage, fem, skin, hair, style, top, pants, acc, skirt, dress, grey, noShadow }
  // fill(x, y, w, h, colour); feet on y = base, centred on cx.
  function draw(fill, cx, base, spec) {
    const stage = ROWS[spec.stage] ? spec.stage : "adult";
    const hair = spec.grey ? "#d6d2ca" : spec.hair, skin = spec.skin;
    const pal = {
      K: "#21140e", r: mix(tone(skin, 0.55), "#8e2a12", 0.4), s: skin, S: tone(skin, 0.9), E: "#22161a", b: "#f2a493",
      H: hair, h: tone(hair, 0.72), l: spec.grey ? tone(hair, 0.86) : mix(hair, "#8a6a74", 0.35),
      T: spec.top, t: tone(spec.top, 0.78), P: spec.pants, p: tone(spec.pants, 0.78),
      O: "#3a3540", o: "#26222b", X: "#d7dce2", G: "rgba(60, 35, 15, 0.28)",
    };
    let lower = {};
    if (spec.dress) lower = DRESS;
    else if (spec.skirt) lower = { ...SKIRT, ...SKIRT_LEGS };
    const rows = ROWS[stage];
    const body = rows.map((n) => lower[n] || BODY[n - 17]);
    let style = spec.style;
    if (stage === "toddler" && (style === "long" || style === "ponytail")) style = "bob";
    const Hs = HAIR[style] || HAIR.messy;
    const headH = 17, height = headH + body.length, top = base - height, x0 = Math.round(cx - W / 2);
    const paint = (row, y, map = pal) => { for (let x = 0; x < W; x++) { const c = row[x]; if (c && c !== "." && map[c]) fill(x0 + x, top + y, 1, 1, map[c]); } };
    const bodyY = (n) => { let i = rows.indexOf(n); if (i < 0) i = rows.findIndex((m) => m > n); return headH + Math.max(0, i < 0 ? rows.length - 1 : i); };

    if (!spec.noShadow) paint(SHADOW, height - 1);
    for (const [y, row] of Hs.below || []) paint(row, y < headH ? y : bodyY(y));        // long hair behind the shoulders
    for (const [y, row] of Hs.behind || []) paint(row, y);                               // a ponytail
    Hs.back.forEach((row, y) => paint(row, y));
    FACE.forEach((row, i) => paint(row, FACE_TOP + i));
    body.forEach((row, i) => paint(row, headH + i));
    for (const [y, row] of Object.entries(Hs.front)) paint(row, +y);
    if (spec.acc && ACC[spec.acc]) {
      const map = spec.acc === "cap" ? { ...pal, T: tone(spec.top, 0.85) } : spec.acc === "ribbon" ? { ...pal, b: "#e0473f" } : spec.acc === "glasses" ? { ...pal, K: "#5a3420" } : pal;
      for (const [y, row] of Object.entries(ACC[spec.acc])) paint(row, +y, map);
    }
    return { x0, top, height, headH, rowY: (n) => top + bodyY(n) };
  }
  root.KLS = root.KLS || {};
  root.KLS.sprite = { draw, W, FACE, BODY, ROWS, HAIR, ACC, tone, mix, rle };
})(typeof window !== "undefined" ? window : globalThis);
