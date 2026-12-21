// scene.js — a small pixel "story scene" for the dashboard: your dot character at the
// size of their age (baby → toddler → child → teen → adult → old), in a backdrop for the
// part of life you're in (hospital, kindergarten, classroom, campus, barracks, office,
// wedding hall, home with your family, park bench…). Static pictures, redrawn when the
// story moves on — no animation. Same chibi style and palette as the portrait (ui.js).
(function (root) {
  "use strict";
  const W = 160, H = 90, FLOOR = 70, SCALE = 2;   // drawn in 160x90 units on a 320x180 canvas
  const C = {
    out: "#2e1c10", skinOut: "#a2462a", skin: "#f8dcc4", blush: "#f2a7a0", white: "#ffffff", grey: "#cfcfcf",
    hairM: "#3a2a24", hairF: "#4a2f26", bow: "#f2c14e",
    casualM: "#5fae73", casualF: "#7cc08a", jeans: "#3d5a80", smock: "#f2c14e", navy: "#2f3e5c",
    olive: "#5b6b3a", oliveDark: "#3f4a28", suit: "#33363d", tie: "#c0504d", apron: "#efe7d2",
    vest: "#f08a24", helmet: "#f2c14e", cardigan: "#b98d6a", dress: "#ffffff", veil: "#eef4f8",
  };

  // ---------------------------------------------------------------- looks you can choose
  // S.look = { skin, hair, style, top, pants, acc } — indexes into these lists.
  const LOOK = {
    skin: ["#fbe4d0", "#f6d2b2", "#eab98e", "#d69e72", "#ad744c", "#7b4b2d"],
    hair: ["#231a17", "#4a2f26", "#6e4426", "#a06c3a", "#d2a85e", "#e3ddd2", "#7d2f2a", "#3d466e"],
    style: ["short", "messy", "side", "bob", "long", "ponytail"],
    top: ["#5fae73", "#2b2d36", "#5b9bd5", "#c0504d", "#f2c14e", "#f2a7a0", "#f4f1e8", "#8a6bbf"],
    pants: ["#3d5a80", "#2b2d36", "#7a5534", "#5b6b3a", "#9aa6b0", "#b2554d"],
    acc: ["none", "glasses", "ribbon", "cap", "earrings"],
  };
  const STYLE_NAMES = { short: "Short", messy: "Messy", side: "Side part", bob: "Bob", long: "Long", ponytail: "Ponytail" };
  const ACC_NAMES = { none: "None", glasses: "Glasses", ribbon: "Ribbon", cap: "Cap", earrings: "Earrings" };
  const defaultLook = (g) => (g === "female" ? { skin: 0, hair: 1, style: 4, top: 5, pants: 0, acc: 0 } : { skin: 1, hair: 0, style: 1, top: 1, pants: 1, acc: 0 });
  function resolveLook(l, g) {
    l = l || defaultLook(g);
    const pick = (k) => LOOK[k][((l[k] || 0) % LOOK[k].length + LOOK[k].length) % LOOK[k].length];
    return { skin: pick("skin"), hair: pick("hair"), style: pick("style"), top: pick("top"), pants: pick("pants"), acc: pick("acc") };
  }
  // someone else's look, steady for the same name (partner, children inherit some of yours)
  function lookFromName(name, g, base) {
    let h = 7; for (const ch of String(name || "x")) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const r = (n) => { h = (h * 1103515245 + 12345) >>> 0; return h % n; };
    return { skin: base ? base.skin : r(4), hair: base ? base.hair : r(4), style: g === "female" ? [3, 4, 5][r(3)] : [0, 1, 2][r(3)], top: r(8), pants: r(6), acc: 0 };
  }
  const tone = (hex, k) => {   // k < 1 darker, k > 1 lighter
    const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(k < 1 ? v * k : v + (255 - v) * (k - 1))));
    return "#" + [n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, "0")).join("");
  };

  // ---------------------------------------------------------------- what to show
  function stageOf(age) {
    if (age < 2) return "baby";
    if (age < 6) return "toddler";
    if (age < 13) return "child";
    if (age < 19) return "teen";
    if (age < 62) return "adult";
    return "elder";
  }
  // -> { key, caption }
  function sceneFor(s) {
    const a = s.player_age, st = s.life_stage, l = s.love || {}, f = s.flags || {};
    const kids = s.children || [];
    if (s.dead_cause) return { key: "memorial", caption: "In memory" };
    const ev = s.scene_event;
    if (ev && ev.ttl > 0 && EVENTS[ev.key]) return { key: ev.key, caption: EVENTS[ev.key].cap(ev), event: true };
    if (a < 1) return { key: "hospital", caption: "The hospital nursery" };
    if (a < 2) return { key: "dol", caption: "First birthday (dol)" };
    if (a < 3) return { key: "toddler_home", caption: "At home" };
    if (a < 7) return { key: "kinder", caption: "Kindergarten" };
    if (a < 10) return { key: "classroom", caption: "Elementary school" };
    if (a < 13) {
      if (f.hagwon_kid) return { key: "hagwon", caption: "Hagwon after school" };
      if (f.has_passion && s.passion === "piano") return { key: "piano", caption: "Piano lessons" };
      if (f.has_passion && s.passion === "taekwondo") return { key: "dojang", caption: "Taekwondo" };
      if (f.has_passion && s.passion === "drawing") return { key: "art", caption: "Art class" };
      return { key: "playground", caption: "The playground" };
    }
    if (a < 16) return { key: "uniform_class", caption: "Middle school" };
    if (!st && a >= 18) return { key: "study_desk", caption: "The Suneung year" };
    if (!st) return { key: "uniform_class", caption: "High school" };
    if (l.married_age === a) return { key: "wedding", caption: "Wedding day" };
    if (kids.some((k) => a - k.born <= 1)) return { key: "home", caption: "A new baby" };
    if (st === "military") return { key: "military", caption: "Military service" };
    if (st === "university" || st === "leave") return { key: "campus", caption: "University" };
    if (st === "jobless" || st === "dropout") return { key: "oneroom", caption: "Job hunting" };
    if (st === "retired" && s.country_life) return { key: "countryside", caption: s.country_life === "farm" ? "Your farm" : "Back in your hometown" };
    if (st === "retired") return { key: "park", caption: "Retired" };
    if (st === "business") return { key: "shop", caption: "Your own shop" };
    if (l.status === "married") return { key: "home", caption: "Home" };
    if (st === "exam_prep") return { key: "study_desk", caption: "Exam prep" };
    if (st === "law_school") return { key: "campus", caption: "Law school" };
    if (st === "working") {
      const j = s.job || "";
      if (JOB_SCENE[j]) return { key: JOB_SCENE[j][0], caption: JOB_SCENE[j][1] };
      if (j === "pt_field" || j === "pt_delivery") return { key: "site", caption: "A shift at the site" };
      if (j === "pt_store" || j === "pt_cafe") return { key: "store", caption: "A part-time shift" };
      if (j === "own") return { key: "shop", caption: "Your own shop" };
      return { key: "office", caption: "The office" };
    }
    return { key: "park", caption: "Life goes on" };
  }

  // the exam careers: where you work and what you wear there
  const JOB_SCENE = { police: ["police", "On patrol"], firefighter: ["firestation", "The fire station"], soldier: ["military", "On base"],
    doctor: ["clinic", "The hospital"], teacher: ["teaching", "Your classroom"], developer: ["office", "The office"], civil: ["office", "The district office"],
    lawyer: ["office", "The law firm"], cpa: ["office", "The accounting firm"], patent: ["office", "The patent firm"], pt_delivery: ["delivery", "Out on deliveries"],
    nurse: ["clinic", "The hospital ward"], pilot: ["airport", "The airport"], attendant: ["airport", "The airport"], chef: ["kitchen", "The restaurant kitchen"],
    researcher: ["lab", "The research lab"], mechanic: ["garage", "The garage"], driver: ["busstop", "Your bus route"],
    judge: ["court", "The courthouse"], prosecutor: ["court", "The prosecutors' office"], banker: ["bank", "The bank"], factory: ["factory", "The factory floor"], large: ["meeting", "The meeting room"], public_corp: ["meeting", "The meeting room"],
    pharmacist: ["pharmacy", "The pharmacy"], pd: ["studio", "The broadcast studio"], reporter: ["street", "On assignment"], marketer: ["office", "The office"],
    architect: ["office", "The design office"], designer: ["office", "The studio"], librarian: ["library", "The library"], photographer: ["park", "A photo shoot"],
    writer: ["oneroom", "Your writing desk"], idol: ["stage", "The stage"], musician: ["stage", "The concert hall"], arts_teacher: ["teaching", "The academy"], curator: ["studio", "The gallery"], sports_instructor: ["gym", "The sports centre"], actor: ["stage", "The theatre"], athlete: ["stadium", "The stadium"], trainer: ["gym", "The gym"],
    hairdresser: ["salon", "The hair salon"], florist: ["flowershop", "The flower shop"], bartender: ["bar", "The bar"], guard: ["office", "The lobby"], farmer: ["farm", "The farm"] };
  const JOB_OUTFIT = { own: "job:owner", sports_instructor: "job:sports_instructor", civil: "job:civil", public: "job:civil", lawyer: "job:lawyer", cpa: "job:cpa", patent: "job:patent", curator: "job:curator", large: "job:salaried", mid: "job:salaried", small: "job:salaried", public_corp: "job:salaried", marketer: "job:salaried", judge: "job:judge", prosecutor: "job:prosecutor", banker: "job:banker", factory: "job:factory", musician: "job:musician", actor: "job:actor", arts_teacher: "job:arts_teacher", police: "job:police", firefighter: "job:firefighter", soldier: "job:soldier", doctor: "job:doctor", teacher: "job:teacher",
    developer: "job:developer", pt_delivery: "job:courier", pt_cafe: "job:barista", pt_store: "job:clerk", pt_field: "vest",
    nurse: "job:nurse", pilot: "job:pilot", attendant: "job:attendant", chef: "job:chef", researcher: "job:scientist", mechanic: "job:mechanic", driver: "job:driver",
    paramedic: "job:paramedic", pharmacist: "job:pharmacist", pd: "job:pd", reporter: "job:reporter", marketer: "job:marketer", architect: "job:architect",
    designer: "job:designer", librarian: "job:librarian", photographer: "job:photographer", writer: "job:writer", idol: "job:idol", athlete: "job:athlete",
    trainer: "job:trainer", hairdresser: "job:hairdresser", florist: "job:florist", bartender: "job:bartender", guard: "job:guard", farmer: "job:farmer" };
  const workOutfit = (s, dflt) => JOB_OUTFIT[s.job] || dflt;

  // ---------------------------------------------------------------- drawing helpers
  function painter(g) {
    const r = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
    // a sheet sprite at canvas pixels (one art pixel = one canvas pixel), feet on y = base, centred on cx
    const blit = (img, cx, base) => {
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
      g.drawImage(img, Math.round(cx * SCALE - img.width / 2), Math.round(base * SCALE) - img.height);
      g.restore();
    };
    // outlined shapes: all outlines first, then all fills, so shapes merge cleanly
    const group = (shapes) => {
      for (const [x, y, w, h, , o] of shapes) r(x - 1, y - 1, w + 2, h + 2, o || C.out);
      for (const [x, y, w, h, c] of shapes) r(x, y, w, h, c);
    };
    return { r, group, blit };
  }

  // ---------------------------------------------------------------- the sheet characters
  // Frames cut from data/art/character_sheet*.png by tools/build_sprites.py (web/sprites_meta.js):
  // a man and a woman (adult, and smaller for teens), a boy and a girl (child, smaller for toddlers),
  // an old man and an old woman. Drawn exactly as the owner made them: no recolouring, nothing drawn
  // on top. sprite.js (hand-made grids) only draws if the atlas can't be loaded.
  const SHEET = (() => {
    const D = root.KLS_SPRITES;
    if (!D || typeof Image === "undefined" || typeof document === "undefined") return null;
    const st = { ready: false, cache: new Map(), frames: D.frames };
    st.img = new Image();
    st.img.onload = () => {
      st.ready = true;
      if (root.dispatchEvent && typeof Event !== "undefined") root.dispatchEvent(new Event("kls-sprites-ready"));
    };
    st.img.src = D.atlas;
    return st;
  })();
  const SHEET_SET = { baby: "_toddler", toddler: "_toddler", child: "_child", teen: "_teen", adult: "", elder: "_elder" };
  const sheetSet = (fem, stage) => SHEET.frames[(fem ? "f" : "m") + (SHEET_SET[stage] ?? "")] || SHEET.frames[fem ? "f" : "m"];
  const sheetHas = (fem, stage, pose) => !!(SHEET && SHEET.ready && sheetSet(fem, stage)[pose]);
  function sheetFrame(fem, stage, name) {
    const key = [fem, stage, name].join("|");
    let cv = SHEET.cache.get(key);
    if (cv) return cv;
    const [fx, fy, w, h] = sheetSet(fem, stage)[name];
    cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    cv.getContext("2d").drawImage(SHEET.img, fx, fy, w, h, 0, 0, w, h);
    SHEET.cache.set(key, cv);
    return cv;
  }
  // poses for you in each scene (anything this age doesn't have falls back to standing)
  const POSE = { study_desk: "sit", hagwon: "sit", suneung: "sit", oneroom: "think", campus: "tablet", office: "tablet", first_job: "suit",
    accepted: "cheer", graduation: "cheer", alone: "sit", rain: "umbrella", caught: "crossed", enlist: "back", funeral: "suit_back", laid_off: "crossed",
    surgery: "think", wedding: "suit", retire: "suit", reunion: "front", playground: "jump", dog: "cheer" };
  const JOB_ALT = { sports_instructor: "trainer" };
  // outfits and job uniforms from the owner's outfit and job sheets (frames in set "x"); null = everyday clothes
  function outfitFrame(outfit, fem, stage, pose, o = {}) {
    const back = pose === "back" || pose === "suit_back", sx = fem ? "f" : "m";
    const kid = stage === "toddler" || stage === "baby", child = stage === "child", adult = stage === "adult", old = stage === "elder";
    if (o.retro) {   // before about 1970: the clothes of the time
      if (outfit === "uniform" && stage === "teen") return `retro_uniform_${sx}`;
      if (outfit === "military" && !fem) return back ? "retro_military_back" : "retro_military";
      if (outfit === "job:farmer" && !fem) return o.retro2 ? "retro_farmer_m2" : "retro_farmer_m";
      if ((outfit === "casual" || outfit === "suit" || outfit === "cardigan") && adult && !back) return fem ? (o.retro2 ? "retro_f2" : "retro_f") : "retro_m";
    }
    if (outfit.startsWith("job:") && !xFrame(`job_${outfit.slice(4)}_${sx}`) && JOB_ALT[outfit.slice(4)]) outfit = "job:" + JOB_ALT[outfit.slice(4)];
    if (outfit.startsWith("job:")) return adult || old || stage === "teen" ? (back && xFrame(`job_${outfit.slice(4)}_${sx}_back`) ? `job_${outfit.slice(4)}_${sx}_back` : `job_${outfit.slice(4)}_${sx}`) : null;
    switch (outfit) {
      case "uniform":
        if (stage !== "teen") return null;
        if (!fem) return back ? "uniform_m_back" : ["front", "side"].includes(pose) ? "uniform_m" : null;   // other poses: the teen sheet's own
        if (o.mid && (pose === "front" || back)) return back ? "uniform_f_mid_back" : "uniform_f_mid";
        if (back) return "uniform_f_back";
        return SHEET && SHEET.frames.x && SHEET.frames.x["uniform_f_" + pose] ? "uniform_f_" + pose : "uniform_f";
      case "military": return fem ? "job_soldier_f" : back ? "military_back" : "military";
      case "dress": return fem ? "wedding" : null;
      case "trainee": return (stage === "teen" || adult) ? `trainee_${sx}` : null;
      case "hanbok": return fem && kid ? "hanbok_girl" : fem && child ? "hanbok_girl_c" : adult ? `hanbok_adult_${sx}` : null;
      case "party": return adult ? (fem ? "party_f2" : "tux_m") : null;
      case "winter": return adult ? `winter_${sx}` : null;
      case "grad": return adult ? `grad_${sx}` : null;
      case "black": return old ? (fem ? (back ? "elder_f_back" : null) : "funeral_elder_m") : fem ? (back ? "funeral_f_back" : null) : back ? null : "funeral_m";
      case "cardigan": return adult ? `cardigan_${sx}` : null;
      case "smock": return kid ? `kinder_${sx}` : null;
      case "gown": return child || kid ? `taekwondo_${sx}` : null;
      case "apron": return adult ? `apron_${sx}` : null;
      case "vest": return adult ? `job_construction_${sx}` : null;
      case "patient": return old ? "patient_elder" : null;
    }
    if (back && old && fem) return "elder_f_back";
    if (pose === "suit_back" && fem && adult) return "suit_f_back";
    return null;
  }
  const xFrame = (name) => (SHEET && SHEET.ready && SHEET.frames.x && SHEET.frames.x[name] ? sheetFrameX(name) : null);
  function sheetFrameX(name) {
    const key = "x|" + name;
    let cv = SHEET.cache.get(key);
    if (cv) return cv;
    const [fx, fy, w, h] = SHEET.frames.x[name];
    cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    cv.getContext("2d").drawImage(SHEET.img, fx, fy, w, h, 0, 0, w, h);
    SHEET.cache.set(key, cv);
    return cv;
  }
  // a whole-scene picture from the owner's sheets (bg_*, ev_*): centred, bottom at the canvas edge; false if not loaded
  const full = (P, name) => obj(P, name, 80, H + 1);
  // an object from the owner's object sheets, standing on y = base; returns false if it isn't loaded
  function obj(P, name, cx, base) {
    const img = xFrame(name);
    if (img) P.blit(img, cx, base);
    return !!img;
  }
  let RETRO = false;   // the scene's calendar year is before about 1970: people wear the clothes of the time
  function sheetPerson(P, cx, base, o) {
    if (o.retro === undefined && RETRO) o = { ...o, retro: true, retro2: cx > 80 };
    const fem = !!o.fem, stage = o.stage || "adult", set = sheetSet(fem, stage);
    const outfit = o.outfit || "casual", suit = outfit === "suit" || outfit === "black";
    const special = xFrame(outfitFrame(outfit, fem, stage, o.pose || "front", o) || "");
    if (special) {
      P.r(cx - special.width / 4, base - 1, special.width / 2, 1, "rgba(46,28,16,0.22)");
      P.blit(special, cx, base);
      return;
    }
    let pose = o.pose || "front";
    if (suit) pose = pose === "suit_back" || pose === "back" ? "suit_back" : pose === "side" ? "suit_side" : "suit";
    else if (pose.startsWith("suit")) pose = "front";
    if (o.cane && set.cane) pose = "cane";
    if (pose === "study" && !xFrame(`study_${stage}_${fem ? "f" : "m"}`)) pose = "sit";
    if (!set[pose]) {   // a pose this age's sheet doesn't have may come from the outfit sheet (children at play)
      const extra = xFrame(`${pose}_${stage}_${fem ? "f" : "m"}`);
      if (extra) { P.r(cx - extra.width / 4, base - 1, extra.width / 2, 1, "rgba(46,28,16,0.22)"); P.blit(extra, cx, base); return; }
      pose = pose.endsWith("back") && set.back ? "back" : "front";
    }
    const img = sheetFrame(fem, stage, pose);
    P.r(cx - img.width / 4, base - 1, img.width / 2, 1, "rgba(46,28,16,0.22)");   // shadow under the feet
    P.blit(img, cx, base);
  }
  const DIMS = {   // head, body (w,h), legs — a big chibi head that grows slower than the body
    toddler: { hw: 12, hh: 11, bw: 9, bh: 7, lh: 4 },
    child: { hw: 13, hh: 12, bw: 10, bh: 9, lh: 6 },
    teen: { hw: 14, hh: 13, bw: 11, bh: 12, lh: 9 },
    adult: { hw: 14, hh: 13, bw: 12, bh: 14, lh: 11 },
    elder: { hw: 14, hh: 13, bw: 12, bh: 13, lh: 10 },
  };
  // A chibi person standing on y = base, centred on cx. o: { stage, fem, outfit, grey, cane, face }
  // A person standing on y = base, centred on cx — drawn by sprite.js from hand-made pixel grids.
  // o: { stage, fem, outfit, grey, cane, look (resolved, see resolveLook), buzz, bandage, lanyard, phone }
  function person(P, cx, base, o) {
    const fem = !!o.fem, outfit = o.outfit || "casual";
    const lk = o.look || resolveLook(null, fem ? "female" : "male");
    const TOP = { casual: lk.top, smock: C.smock, uniform: C.navy, military: C.olive, suit: C.suit, apron: lk.top, vest: C.vest, cardigan: C.cardigan,
      dress: C.dress, gown: C.white, hanbok: "#f2a7a0", grad: "#1f2430", black: "#26282c", patient: "#a9cce3" };
    const LEGS = { uniform: C.navy, military: C.olive, suit: C.suit, dress: C.dress, gown: C.white, hanbok: "#5b9bd5", grad: "#1f2430", black: "#26282c", patient: "#a9cce3" };
    if (SHEET && SHEET.ready) return sheetPerson(P, cx, base, o);
    let style = lk.style;
    if (o.buzz || outfit === "military") style = "buzz";
    const capLike = ["military", "vest", "grad"].includes(outfit);
    const m = root.KLS.sprite.draw(P.r, cx, base, {
      stage: o.stage === "baby" ? "toddler" : o.stage, fem, skin: lk.skin, hair: lk.hair, style, grey: o.grey,
      top: TOP[outfit] || lk.top, pants: LEGS[outfit] || lk.pants,
      acc: capLike || outfit === "dress" ? (lk.acc === "glasses" ? "glasses" : null) : lk.acc === "none" ? null : lk.acc,
      skirt: fem && outfit === "uniform", dress: outfit === "dress" || (fem && outfit === "hanbok"),
    });
    const X = (dx) => m.x0 + dx, Y = (n) => m.rowY(n), px = (dx, y, w, h, c) => P.r(X(dx), y, w, h, c);
    // hats (24-px sprite: the head spans columns 3..20, the top of the hair is row 0)
    if (outfit === "military") { px(5, m.top + 2, 14, 4, C.oliveDark); px(4, m.top + 5, 16, 2, C.olive); px(5, m.top + 1, 14, 1, C.out); }
    if (outfit === "vest") { px(5, m.top + 2, 14, 4, C.helmet); px(3, m.top + 5, 18, 1, "#d9a400"); px(5, m.top + 1, 14, 1, C.out); }
    if (outfit === "grad") { px(2, m.top + 1, 20, 2, "#1f2430"); px(7, m.top + 3, 10, 2, "#1f2430"); px(20, m.top + 2, 1, 7, C.bow); }
    if (outfit === "dress") { px(5, m.top + 1, 14, 2, C.veil); px(2, m.top + 3, 2, 16, C.veil); px(20, m.top + 3, 2, 16, C.veil); }
    // clothes (torso columns 5..18, centre 11.5; body rows numbered 17..30)
    const r17 = Y(17), r18 = Y(18), r22 = Y(22), r24 = Y(24);
    if (outfit === "uniform") { px(8, r17, 3, 1, C.white); px(13, r17, 3, 1, C.white); px(11, r18, 2, 3, C.tie); }
    if (outfit === "suit" || outfit === "black") { px(10, r17, 4, 2, C.white); if (!fem && outfit === "suit") px(11, r18, 2, Math.max(2, r24 - r18 - 1), C.tie); }
    if (outfit === "apron") { px(8, r18 + 1, 8, Math.max(2, r24 - r18 - 1), C.apron); }
    if (outfit === "vest") { px(5, r18 + 1, 14, 1, "#fff2a8"); px(5, r22, 14, 1, "#fff2a8"); }
    if (outfit === "hanbok") for (let i = 0; i < 4; i++) { const c = ["#f2c14e", "#7cc08a", "#5b9bd5", "#c0504d"][i]; px(5, r18 + i, 1, 1, c); px(18, r18 + i, 1, 1, c); }
    if (o.lanyard) { px(9, r18, 1, 3, "#5b9bd5"); px(14, r18, 1, 3, "#5b9bd5"); px(10, r18 + 3, 4, 3, C.white); }
    if (o.phone) { px(19, r22 - 3, 3, 5, "#2b2b2b"); px(20, r22 - 2, 1, 3, "#9fd0a9"); }
    if (o.bandage) { px(7, m.top + 9, 10, 1, C.white); px(7, m.top + 13, 10, 1, C.white); }
    if (o.cane) { px(21, r22, 1, base - r22, "#7a5534"); px(20, r22, 2, 1, "#7a5534"); }
  }
  function baby(P, cx, cy) {   // a swaddled baby, lying down
    if (obj(P, "baby", cx - 3, cy + 9)) return;
    P.group([[cx - 9, cy, 20, 8, "#fff6d6"], [cx - 16, cy - 2, 10, 10, C.skin]]);
    P.r(cx - 15, cy - 2, 8, 2, C.hairM);
    P.r(cx - 14, cy + 2, 1, 2, C.out); P.r(cx - 10, cy + 2, 1, 2, C.out); P.r(cx - 15, cy + 5, 2, 1, C.blush); P.r(cx - 9, cy + 5, 2, 1, C.blush);
    P.r(cx - 3, cy + 2, 12, 1, "#f2a7a0");
  }
  const kidStage = (age) => (age < 2 ? "baby" : stageOf(age));

  // ---------------------------------------------------------------- backdrops
  function room(P, wall, floor) { P.r(0, 0, W, FLOOR, wall); P.r(0, FLOOR, W, H - FLOOR, floor); P.r(0, FLOOR, W, 1, C.out); }
  function windowAt(P, x, y, w, h, sky) { P.group([[x, y, w, h, sky]]); P.r(x + w / 2, y, 1, h, C.out); P.r(x, y + h / 2, w, 1, C.out); }
  function desk(P, x, w) { P.group([[x, FLOOR - 14, w, 3, "#b98d6a"]]); P.r(x + 1, FLOOR - 11, 2, 11, "#7a5534"); P.r(x + w - 3, FLOOR - 11, 2, 11, "#7a5534"); }
  function board(P, x, y, w, h) { P.group([[x, y, w, h, "#3f6b4f"]]); P.r(x, y + h, w, 2, "#b98d6a"); P.r(x + 4, y + 4, 14, 1, "#e8f0e8"); P.r(x + 4, y + 7, 22, 1, "#e8f0e8"); P.r(x + 4, y + 10, 10, 1, "#e8f0e8"); }
  function tree(P, x) { P.r(x + 5, FLOOR - 16, 4, 16, "#7a5534"); P.group([[x, FLOOR - 34, 14, 18, "#5fae73"]]); P.r(x + 3, FLOOR - 31, 3, 3, "#8fd19e"); }
  const BACKDROPS = {
    hospital(P) { if (full(P, "bg_maternity")) return;   // the maternity ward: a window, a mobile, and a bassinet in the middle
      room(P, "#eef4f2", "#c9dcd4"); windowAt(P, 112, 10, 34, 24, "#bfe0f2");
      P.r(80, 0, 1, 12, "#9aa6a0"); P.r(70, 12, 21, 1, "#9aa6a0"); for (const [x, c] of [[70, "#f2a7a0"], [80, "#f2c14e"], [90, "#7cc08a"]]) P.group([[x - 2, 14, 4, 4, c]]);
      if (!obj(P, "plant", 150, FLOOR + 1)) P.r(150, FLOOR - 8, 6, 8, "#5fae73");
      P.group([[62, FLOOR - 22, 36, 10, "#ffffff"]]); P.r(64, FLOOR - 12, 2, 12, "#9aa6a0"); P.r(94, FLOOR - 12, 2, 12, "#9aa6a0"); P.r(62, FLOOR - 22, 36, 2, "#f2a7a0"); },
    dol(P) { if (full(P, "ev_dol")) return; room(P, "#f6efe0", "#d9c3a0"); for (let i = 0; i < 9; i++) P.r(14 + i * 15, 8 + (i % 2) * 2, 8, 6, ["#f2a7a0", "#f2c14e", "#7cc08a"][i % 3]); P.r(10, 8, 140, 1, C.out);
      P.group([[46, 18, 68, 12, "#c0504d"]]); P.r(50, 22, 60, 4, "#f2c14e"); },
    dolTable(P) {   // the doljabi table, in front of the child: pencil, money, thread, microphone
      P.group([[40, FLOOR - 12, 80, 6, "#c0504d"]]); P.r(40, FLOOR - 6, 80, 1, "#8f2f2c"); P.r(46, FLOOR - 6, 3, 6, "#7a5534"); P.r(111, FLOOR - 6, 3, 6, "#7a5534");
      P.group([[48, FLOOR - 16, 2, 4, "#f2c14e"], [60, FLOOR - 15, 7, 3, "#7cc08a"], [98, FLOOR - 15, 6, 3, "#ffffff"], [110, FLOOR - 18, 3, 6, "#9aa6a0"]]); },
    kinder(P) { if (full(P, "bg_kinder")) return; room(P, "#fff2c9", "#e0c9a0"); for (let i = 0; i < 5; i++) P.group([[12 + i * 9, FLOOR - 8, 7, 7, ["#f2a7a0", "#7cc08a", "#5b9bd5", "#f2c14e", "#b98dd5"][i]]]);
      P.group([[112, FLOOR - 30, 4, 30, "#5b9bd5"], [116, FLOOR - 30, 26, 4, "#f2a7a0"], [138, FLOOR - 26, 4, 26, "#5b9bd5"]]); windowAt(P, 20, 10, 26, 18, "#bfe0f2"); },
    classroom(P) { if (!RETRO && full(P, "bg_elementary")) return; room(P, "#eaf2e6", "#c8b38e"); board(P, 30, 8, 100, 30); desk(P, 16, 26); desk(P, 118, 26); },
    uniform_class(P) { BACKDROPS.classroom(P); P.r(4, 6, 12, 8, "#ffffff"); P.r(6, 8, 8, 1, C.out); P.r(6, 11, 6, 1, C.out); },
    hagwon(P) { if (full(P, "bg_academy")) return; room(P, "#dfe7f0", "#b9a888"); windowAt(P, 118, 8, 30, 20, "#2f3e5c"); P.r(124, 12, 2, 2, "#f2c14e"); board(P, 10, 8, 70, 24); desk(P, 96, 40); for (let i = 0; i < 4; i++) P.r(100 + i * 4, FLOOR - 20, 3, 6, ["#c0504d", "#5b9bd5", "#7cc08a", "#f2c14e"][i]); },
    playground(P) { if (full(P, "bg_playground")) return; P.r(0, 0, W, FLOOR, "#bfe0f2"); P.r(0, FLOOR, W, H - FLOOR, "#e8d6a8"); P.r(0, FLOOR, W, 1, C.out); tree(P, 8);
      P.group([[112, FLOOR - 34, 4, 34, "#c0504d"], [114, FLOOR - 34, 30, 4, "#c0504d"], [142, FLOOR - 34, 4, 34, "#c0504d"]]); P.r(122, FLOOR - 30, 1, 18, C.out); P.group([[118, FLOOR - 12, 10, 2, "#7a5534"]]); P.r(30, 10, 10, 6, "#ffffff"); P.r(26, 12, 18, 4, "#ffffff"); },
    piano(P) { room(P, "#efe6f2", "#c8b38e"); if (obj(P, "piano", 122, FLOOR + 2)) { P.r(20, 10, 18, 14, "#ffffff"); P.r(24, 14, 2, 6, C.out); P.r(30, 12, 2, 8, C.out); return; } P.group([[96, FLOOR - 26, 50, 26, "#2b2b2b"]]); P.r(98, FLOOR - 18, 46, 4, "#ffffff"); for (let i = 0; i < 9; i++) P.r(100 + i * 5, FLOOR - 18, 2, 2, "#2b2b2b"); P.r(20, 10, 18, 14, "#ffffff"); P.r(24, 14, 2, 6, C.out); P.r(30, 12, 2, 8, C.out); },
    dojang(P) { room(P, "#f6efe0", "#5b9bd5"); P.r(0, FLOOR, W, H - FLOOR, "#e05a4f"); P.r(30, FLOOR + 6, 100, 8, "#5b9bd5"); P.r(10, 8, 40, 12, "#ffffff"); P.r(14, 12, 32, 2, "#c0504d"); P.r(118, 8, 30, 3, "#2b2b2b"); },
    art(P) { if (xFrame("art_room")) { room(P, "#fbf3e6", "#c8b38e"); obj(P, "art_room", 62, FLOOR + 2); obj(P, "easel", 132, FLOOR + 1); obj(P, "statues", 152, FLOOR + 1); return; } room(P, "#fbf3e6", "#c8b38e"); P.group([[104, FLOOR - 40, 30, 26, "#ffffff"]]); P.r(108, FLOOR - 34, 10, 8, "#7cc08a"); P.r(118, FLOOR - 30, 10, 10, "#f2a7a0"); P.r(116, FLOOR - 14, 2, 14, "#7a5534"); P.r(108, FLOOR - 14, 2, 14, "#7a5534"); P.r(126, FLOOR - 14, 2, 14, "#7a5534"); },
    study_desk(P) { if (full(P, "bg_teenroom")) return; room(P, "#d6dbe6", "#8f7c62"); windowAt(P, 14, 8, 28, 22, "#1f2a44"); P.r(20, 12, 2, 2, "#f2c14e"); desk(P, 84, 60);
      for (let i = 0; i < 6; i++) P.group([[90, FLOOR - 16 - i * 3, 18, 2, ["#c0504d", "#5b9bd5", "#7cc08a", "#f2c14e", "#b98dd5", "#ffffff"][i]]]); P.group([[128, FLOOR - 26, 2, 12, "#9aa6a0"], [124, FLOOR - 28, 10, 3, "#f2c14e"]]); },
    campus(P) { if (full(P, "bg_campus")) return; P.r(0, 0, W, FLOOR, "#cfe6f5"); P.r(0, FLOOR, W, H - FLOOR, "#9fd0a9"); P.r(0, FLOOR, W, 1, C.out); P.group([[90, 14, 64, 56, "#d8c7a8"]]);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) P.r(98 + i * 18, 22 + j * 18, 10, 10, "#7fb3d5"); P.group([[116, 6, 12, 8, "#c0504d"]]);
      if (obj(P, "pine", 14, FLOOR + 1)) { obj(P, "bench", 48, FLOOR + 1); return; }
      tree(P, 10); P.group([[36, FLOOR - 8, 30, 3, "#7a5534"]]); },
    // work scenes for the exam careers
    street(P) { P.r(0, 0, W, FLOOR, "#cfe6f5"); P.r(0, FLOOR, W, H - FLOOR, "#8f969c"); P.r(0, FLOOR, W, 1, C.out); for (let i = 0; i < 8; i++) P.r(6 + i * 20, FLOOR + 9, 10, 2, "#f4f1e8");
      P.group([[4, 18, 44, 52, "#d8c7a8"], [112, 10, 44, 60, "#b9c3cc"]]); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { P.r(10 + i * 20, 24 + j * 14, 10, 8, "#7fb3d5"); P.r(118 + i * 20, 16 + j * 16, 10, 9, "#7fb3d5"); }
      obj(P, "streetlight", 58, FLOOR + 1); },
    police(P) { BACKDROPS.street(P); obj(P, "police_car", 120, FLOOR + 6); },
    firestation(P) { P.r(0, 0, W, FLOOR, "#cfe6f5"); P.r(0, FLOOR, W, H - FLOOR, "#a8a8a0"); P.r(0, FLOOR, W, 1, C.out); P.group([[62, 8, 96, 62, "#c0504d"]]); P.r(70, 24, 80, 46, "#3a3f46"); P.r(70, 12, 80, 8, "#f4f1e8"); P.r(80, 15, 60, 2, "#c0504d"); obj(P, "fire_truck", 112, FLOOR + 4); },
    clinic(P) { if (full(P, "bg_clinic")) return; room(P, "#eef4f6", "#cdd8de"); P.group([[14, 8, 16, 16, "#ffffff"]]); P.r(20, 10, 4, 12, "#c0504d"); P.r(16, 14, 12, 4, "#c0504d"); windowAt(P, 100, 6, 52, 30, "#bfe0f2");
      if (!obj(P, "bed", 124, FLOOR + 2)) P.group([[104, FLOOR - 14, 44, 10, "#ffffff"]]); obj(P, "plant", 40, FLOOR + 1); },
    teaching(P) { room(P, "#eaf2e6", "#c8b38e"); if (!obj(P, "whiteboard", 80, 46)) board(P, 30, 8, 100, 30); desk(P, 16, 26); desk(P, 118, 26); },
    delivery(P) { BACKDROPS.street(P); obj(P, "scooter", 116, FLOOR + 3); },
    airport(P) { P.r(0, 0, W, FLOOR, "#cfe6f5"); P.r(0, FLOOR, W, H - FLOOR, "#9aa6b0"); P.r(0, FLOOR, W, 1, C.out); P.group([[0, 30, W, 40, "#e3e8ec"]]);
      for (let i = 0; i < 6; i++) P.r(6 + i * 26, 36, 20, 20, "#bfe0f2");   // the terminal's glass wall
      P.group([[96, 40, 52, 8, "#ffffff"], [118, 30, 8, 10, "#ffffff"], [104, 48, 10, 4, "#ffffff"], [134, 48, 10, 4, "#ffffff"]]); P.r(96, 43, 52, 1, "#5b9bd5"); P.r(144, 34, 4, 6, "#c0504d");
      if (obj(P, "departures", 44, 28)) { obj(P, "airport_seats", 30, FLOOR + 1); obj(P, "checkin", 132, FLOOR + 1); } },
    bank(P) { BACKDROPS.office(P); obj(P, "bank_teller", 44, FLOOR + 1); obj(P, "finance_chart", 140, FLOOR + 1); },
    meeting(P) { if (!xFrame("meeting_room")) { BACKDROPS.office(P); return; } room(P, "#e3e8ec", "#9aa6b0"); obj(P, "meeting_room", 70, FLOOR + 2); obj(P, "plant", 150, FLOOR + 1); },
    factory(P) { room(P, "#d9d6cf", "#8f8c86"); P.r(0, 10, W, 3, "#f2c14e"); P.group([[0, FLOOR - 16, W, 6, "#5f6670"]]);
      for (let i = 0; i < 9; i++) P.r(6 + i * 18, FLOOR - 15, 10, 4, "#9aa6b0"); obj(P, "factory_work", 122, FLOOR + 1); },
    countryside(P) { P.r(0, 0, W, 44, "#cfe6f5"); P.r(0, 44, W, H - 44, "#8fbf6a"); P.r(0, FLOOR, W, H - FLOOR, "#a7865a"); P.r(0, FLOOR, W, 1, C.out);
      P.r(20, 8, 10, 3, "#ffffff"); P.r(110, 12, 12, 3, "#ffffff");
      if (!obj(P, "country_house", 44, FLOOR + 1)) BACKDROPS.farm(P); obj(P, "field", 126, FLOOR + 2); },
    kitchen(P) { room(P, "#eef0ec", "#b9b4a8"); for (let i = 0; i < 10; i++) P.r(0, 8 + i * 6, W, 1, "#dfe3dd");
      if (!obj(P, "sink", 112, FLOOR + 1)) P.group([[90, FLOOR - 20, 60, 20, "#cfd3cc"]]); obj(P, "stove", 30, FLOOR + 1); obj(P, "fridge", 148, FLOOR + 1); },
    lab(P) { room(P, "#eef3f6", "#c3ccd2"); windowAt(P, 104, 8, 44, 24, "#bfe0f2"); desk(P, 10, 56);
      for (let i = 0; i < 5; i++) P.group([[16 + i * 10, FLOOR - 22, 4, 8, ["#7cc08a", "#5b9bd5", "#f2c14e", "#f2a7a0", "#b98dd5"][i]]]); obj(P, "computer", 56, FLOOR - 14); obj(P, "bookshelf", 140, FLOOR + 1); },
    garage(P) { room(P, "#d9d6cf", "#8f8c86"); P.r(0, 10, W, 3, "#f2c14e"); for (let i = 0; i < 8; i++) P.r(8 + i * 8, 20, 2, 10, "#5f6670");
      obj(P, "car", 112, FLOOR + 2); },
    pharmacy(P) { BACKDROPS.store(P); P.group([[120, 8, 16, 16, "#ffffff"]]); P.r(126, 10, 4, 12, "#5fae73"); P.r(122, 14, 12, 4, "#5fae73"); },
    studio(P) { room(P, "#2b2d36", "#3a3d48"); for (let i = 0; i < 4; i++) P.group([[14 + i * 38, 6, 10, 6, "#f2c14e"]]); P.group([[104, 26, 44, 28, "#7fb3d5"]]); P.r(106, 28, 40, 24, "#bfe0f2"); P.r(30, FLOOR - 26, 2, 26, "#9aa6b0"); P.group([[24, FLOOR - 34, 14, 10, "#2b2b2b"]]); },
    library(P) { room(P, "#efe6d6", "#b99a72"); for (const x of [16, 48, 112, 144]) obj(P, "bookshelf", x, FLOOR + 1); desk(P, 62, 36); },
    stage(P) { if (xFrame("stage_full")) { room(P, "#1f2430", "#3a2a3a"); obj(P, "stage_full", 80, FLOOR + 6); return; } room(P, "#1f2430", "#5b3a6b"); for (let i = 0; i < 6; i++) P.r(8 + i * 26, 4, 14, 3, ["#f2a7a0", "#f2c14e", "#7fb3d5"][i % 3]); P.group([[0, FLOOR - 6, W, 6, "#8a6bbf"]]); for (let i = 0; i < 12; i++) P.r(4 + i * 13, FLOOR + 8, 6, 6, "#2b2d36"); },
    stadium(P) { P.r(0, 0, W, 30, "#cfe6f5"); P.r(0, 30, W, 20, "#9aa6b0"); for (let i = 0; i < 40; i++) P.r((i * 37) % W, 32 + (i * 7) % 16, 2, 2, ["#c0504d", "#5b9bd5", "#f2c14e", "#ffffff"][i % 4]); P.r(0, 50, W, H - 50, "#5fae73"); P.r(0, FLOOR + 6, W, 1, "#ffffff"); P.r(0, 50, W, 1, C.out); },
    gym(P) { if (xFrame("gym_full")) { room(P, "#e3e8ec", "#b98d5a"); obj(P, "gym_full", 80, FLOOR + 4); return; } room(P, "#e3e8ec", "#7a7f86"); windowAt(P, 104, 8, 44, 24, "#bfe0f2"); for (const x of [20, 46]) { P.r(x, FLOOR - 20, 2, 20, "#5f6670"); P.group([[x - 6, FLOOR - 22, 14, 3, "#2b2b2b"]]); } P.group([[120, FLOOR - 8, 30, 8, "#c0504d"]]); },
    salon(P) { room(P, "#f6eef0", "#d8c8cc"); for (const x of [16, 56]) { P.group([[x, 14, 24, 28, "#bfe0f2"]]); P.group([[x + 4, FLOOR - 18, 16, 18, "#2b2b2b"]]); } obj(P, "plant", 150, FLOOR + 1); },
    flowershop(P) { BACKDROPS.shop(P); for (let i = 0; i < 8; i++) P.group([[8 + i * 10, FLOOR - 14 - (i % 2) * 4, 6, 6, ["#f2a7a0", "#f2c14e", "#c0504d", "#ffffff"][i % 4]]]); obj(P, "plant", 120, FLOOR + 1); },
    bar(P) { room(P, "#2f2a36", "#5c3f26"); for (let i = 0; i < 9; i++) P.group([[14 + i * 15, 18, 4, 10, ["#7cc08a", "#f2c14e", "#c0504d", "#7fb3d5"][i % 4]]]); P.r(10, 30, 140, 2, "#7a5534"); P.group([[20, FLOOR - 16, 120, 16, "#7a5534"]]); P.r(20, FLOOR - 16, 120, 2, "#b98d6a"); },
    farm(P) { P.r(0, 0, W, 40, "#cfe6f5"); P.r(0, 40, W, H - 40, "#7cc08a"); for (let j = 0; j < 5; j++) for (let i = 0; i < 20; i++) P.r(i * 8 + (j % 2) * 4, 44 + j * 6, 3, 3, "#4f9a5e"); P.group([[118, 22, 34, 18, "#d8c7a8"]]); P.r(118, 18, 34, 4, "#c0504d"); P.r(0, FLOOR, W, 1, C.out); obj(P, "truck", 30, FLOOR + 4); },
    busstop(P) { BACKDROPS.street(P); obj(P, "bus", 116, FLOOR + 6); },
    court(P) { if (full(P, "bg_court")) return; room(P, "#efe6d6", "#9c7a56"); P.group([[50, 10, 60, 22, "#7a5534"]]); P.r(76, 14, 8, 8, "#f2c14e"); P.group([[30, FLOOR - 18, 100, 18, "#7a5534"]]); P.r(30, FLOOR - 18, 100, 2, "#5c3f26"); },
    military(P) { if (full(P, "bg_military")) return; P.r(0, 0, W, FLOOR, "#d6e3c3"); P.r(0, FLOOR, W, H - FLOOR, "#a38f6a"); P.r(0, FLOOR, W, 1, C.out); P.group([[96, 26, 58, 44, "#8a9a6a"]]); P.r(96, 22, 58, 4, "#5b6b3a"); P.r(118, 48, 14, 22, "#3f4a28"); P.r(20, 6, 1, 40, "#7a5534"); P.r(21, 6, 18, 10, "#ffffff"); P.r(27, 9, 6, 4, "#c0504d"); },
    oneroom(P) { if (full(P, "bg_studio")) return; room(P, "#e8e4dc", "#b9a888"); windowAt(P, 18, 10, 22, 16, "#bfe0f2");
      if (obj(P, "bed", 28, FLOOR + 2)) { desk(P, 96, 50); obj(P, "laptop", 116, FLOOR - 14); obj(P, "plant", 150, FLOOR + 1); return; }
      desk(P, 96, 50); P.group([[106, FLOOR - 24, 20, 10, "#2b2b2b"]]); P.r(108, FLOOR - 22, 16, 6, "#7fb3d5"); P.group([[8, FLOOR - 10, 40, 10, "#f2a7a0"]]); P.r(132, 10, 18, 22, "#ffffff"); P.r(135, 14, 12, 1, C.out); P.r(135, 18, 9, 1, C.out); },
    office(P) { if (full(P, "bg_office")) return; room(P, "#e3e8ec", "#9aa6b0"); windowAt(P, 100, 6, 52, 30, "#bfe0f2"); for (let i = 0; i < 4; i++) P.r(104 + i * 12, 18 - (i % 2) * 6, 8, 18 + (i % 2) * 6, "#8fa3b5");
      desk(P, 10, 50);
      if (obj(P, "computer", 33, FLOOR - 14)) { obj(P, "plant", 124, FLOOR + 1); obj(P, "bookshelf", 148, FLOOR + 1); return; } P.group([[22, FLOOR - 26, 22, 12, "#2b2b2b"]]); P.r(24, FLOOR - 24, 18, 8, "#7fb3d5"); P.group([[120, FLOOR - 20, 8, 20, "#5fae73"]]); },
    store(P) { if (xFrame("store_counter")) { room(P, "#f3f6ee", "#c9d3c0"); for (let j = 0; j < 3; j++) P.r(8, 14 + j * 16, 54, 2, "#7a5534"); obj(P, "store_counter", 112, FLOOR + 2); return; } room(P, "#f3f6ee", "#c9d3c0"); for (let j = 0; j < 3; j++) { P.r(8, 14 + j * 16, 54, 2, "#7a5534"); for (let i = 0; i < 9; i++) P.r(10 + i * 6, 8 + j * 16, 4, 6, ["#c0504d", "#5b9bd5", "#f2c14e", "#7cc08a"][(i + j) % 4]); }
      P.group([[100, FLOOR - 16, 54, 16, "#5fae73"]]); P.group([[134, FLOOR - 24, 12, 8, "#2b2b2b"]]); },
    site(P) { P.r(0, 0, W, FLOOR, "#d5e6f2"); P.r(0, FLOOR, W, H - FLOOR, "#b5a27c"); P.r(0, FLOOR, W, 1, C.out); for (let i = 0; i < 4; i++) P.r(96 + i * 14, 10, 2, 60, "#9aa6a0"); for (let j = 0; j < 4; j++) P.r(94, 14 + j * 14, 46, 2, "#9aa6a0");
      P.group([[14, FLOOR - 10, 8, 10, "#f08a24"], [32, FLOOR - 10, 8, 10, "#f08a24"]]); P.r(14, FLOOR - 6, 8, 2, "#ffffff"); P.r(32, FLOOR - 6, 8, 2, "#ffffff"); },
    shop(P) { P.r(0, 0, W, FLOOR, "#f2ead8"); P.r(0, FLOOR, W, H - FLOOR, "#c8b38e"); P.r(0, FLOOR, W, 1, C.out); for (let i = 0; i < 8; i++) P.r(10 + i * 18, 8, 18, 10, i % 2 ? "#ffffff" : "#c0504d"); P.r(10, 18, 144, 1, C.out);
      P.group([[96, 26, 54, 30, "#cfe6f5"]]); P.group([[20, 28, 28, 14, "#fff6d6"]]); P.r(24, 33, 20, 2, "#7a5534"); P.group([[100, FLOOR - 14, 50, 14, "#b98d6a"]]); },
    wedding(P) { room(P, "#f8eef0", "#e6d6dc"); P.group([[40, 6, 80, 6, "#f2a7a0"], [40, 12, 6, 58, "#f2a7a0"], [114, 12, 6, 58, "#f2a7a0"]]); for (let i = 0; i < 6; i++) P.r(48 + i * 12, 14, 4, 4, "#ffffff");
      P.r(0, FLOOR, W, H - FLOOR, "#e6d6dc"); P.r(70, FLOOR, 20, H - FLOOR, "#c0504d"); },
    toddler_home(P) { BACKDROPS.home(P); },
    home(P) { if (full(P, "bg_living")) return; room(P, "#f3eadb", "#c8a882"); windowAt(P, 14, 10, 30, 22, "#bfe0f2");
      if (xFrame("sofa")) { P.r(60, 12, 16, 12, "#ffffff"); P.r(62, 14, 12, 8, "#9fd0a9"); obj(P, "tv", 22, FLOOR + 1); obj(P, "sofa", 128, FLOOR + 1); obj(P, "plant", 152, FLOOR + 1); return; } P.group([[118, FLOOR - 18, 36, 12, "#7cc08a"], [118, FLOOR - 26, 36, 8, "#5fae73"]]); P.r(60, 12, 16, 12, "#ffffff"); P.r(62, 14, 12, 8, "#9fd0a9"); },
    park(P) { if (full(P, "bg_park")) return; P.r(0, 0, W, FLOOR, "#cfe6f5"); P.r(0, FLOOR, W, H - FLOOR, "#9fd0a9"); P.r(0, FLOOR, W, 1, C.out);
      if (obj(P, "trees", 126, FLOOR + 3)) { obj(P, "pine", 14, FLOOR + 1); obj(P, "bench", 66, FLOOR + 1); return; } tree(P, 120); tree(P, 8); P.group([[40, FLOOR - 12, 50, 3, "#b98d6a"], [40, FLOOR - 20, 50, 3, "#b98d6a"]]); P.r(44, FLOOR - 9, 2, 9, "#7a5534"); P.r(84, FLOOR - 9, 2, 9, "#7a5534"); },
    memorial(P) { if (full(P, "ev_memorial")) return; room(P, "#ecefea", "#d9ddd6"); P.group([[54, 8, 52, 42, "#2b2b2b"]]); P.r(58, 12, 44, 34, "#f6fbf4"); P.group([[40, FLOOR - 14, 80, 14, "#ffffff"]]);
      for (let i = 0; i < 9; i++) P.group([[44 + i * 8, FLOOR - 18, 5, 5, i % 2 ? "#ffffff" : "#f2e6a8"]]); },
  };

  // ---------------------------------------------------------------- event scenes
  // Shown for a few lines when something big happens (S.scene_event, set by engine.markScene).
  const heart = (P, x, y, c = "#e05a4f") => { P.r(x, y, 2, 2, c); P.r(x + 3, y, 2, 2, c); P.r(x - 1, y + 1, 7, 2, c); P.r(x, y + 3, 5, 1, c); P.r(x + 1, y + 4, 3, 1, c); P.r(x + 2, y + 5, 1, 1, c); };
  function lying(P, cx, cy, o) {   // someone in a bed, under a blanket
    P.group([[cx - 30, cy - 2, 60, 12, "#ffffff"], [cx - 34, cy - 10, 6, 20, "#b98d6a"], [cx + 28, cy - 4, 6, 14, "#b98d6a"]]);
    P.group([[cx - 26, cy - 4, 12, 7, "#eef4f8"], [cx - 12, cy - 1, 38, 9, o.blanket || "#a9cce3"]]);
    P.group([[cx - 24, cy - 9, 11, 10, C.skin]]);
    P.r(cx - 24, cy - 9, 11, 3, o.grey ? C.grey : o.fem ? C.hairF : C.hairM);
    P.r(cx - 21, cy - 4, 1, 2, C.out); P.r(cx - 17, cy - 4, 1, 2, C.out); P.r(cx - 22, cy - 1, 2, 1, C.blush);
    if (o.cast) P.group([[cx + 6, cy - 6, 14, 6, C.white]]);
    if (o.iv) { P.r(cx - 40, cy - 34, 1, 34, "#9aa6a0"); P.group([[cx - 43, cy - 36, 6, 8, "#eef4f8"]]); }
  }
  let PET_CAT = false;   // the pet in this scene is a cat (set per draw)
  function dog(P, x, pose = "stand") {
    if (PET_CAT && obj(P, { stand: "cat_sit", stand2: "cat_small", sit: "cat_sit", lie: "cat_lie" }[pose], x + 8, FLOOR + 1)) return;
    if (obj(P, { stand: "dog_stand", stand2: "dog_stand2", sit: "dog_sit", lie: "dog_lie" }[pose], x + 8, FLOOR + 1)) return;
    P.group([[x, FLOOR - 9, 14, 6, "#d9a066"], [x + 11, FLOOR - 14, 7, 7, "#d9a066"]]); P.r(x + 1, FLOOR - 3, 2, 3, "#d9a066"); P.r(x + 10, FLOOR - 3, 2, 3, "#d9a066"); P.r(x + 16, FLOOR - 11, 1, 1, C.out); P.r(x + 12, FLOOR - 15, 2, 3, "#a86f3a"); P.r(x - 2, FLOOR - 10, 3, 1, "#d9a066"); }
  function flowers(P, x0, n, c) { for (let i = 0; i < n; i++) P.group([[x0 + i * 7, FLOOR - 24 - (i % 2) * 3, 5, 5, c]]); }
  const EVENTS = {
    date: { cap: () => "A new relationship" },
    rain: { cap: () => "Heartbreak" },
    caught: { cap: () => "Caught by a teacher" },
    birth: { cap: (e) => (e.n >= 3 ? "Triplets!" : e.n === 2 ? "Twins!" : "A baby is born") },
    clinic: { cap: () => "The fertility clinic" },
    enlist: { cap: () => "Enlistment day" },
    graduation: { cap: () => "Graduation" },
    suneung: { cap: () => "Suneung day" },
    accepted: { cap: () => "Accepted!" },
    first_job: { cap: () => "First day at work" },
    laid_off: { cap: () => "Laid off" },
    injury: { cap: () => "Hurt on the job" },
    hospital_bed: { cap: () => "In hospital" },
    funeral: { cap: () => "The funeral" },
    surgery: { cap: () => "After the surgery" },
    shop_open: { cap: () => "Opening day" },
    shop_closed: { cap: () => "Closing the shop" },
    retire: { cap: () => "Retirement party" },
    chuseok: { cap: () => "Chuseok" },
    jeju: { cap: () => "Family trip to Jeju" },
    dog: { cap: (e) => (e.cat ? "A new cat" : "A new dog") },
    reunion: { cap: () => "Class reunion" },
    guest_wedding: { cap: () => "A friend's wedding" },
    exam_pass: { cap: () => "You passed!" },
    alone: { cap: () => "A quiet evening" },
    late_night: { cap: () => "Studying past midnight" },
    care_home: { cap: () => "The care home" },
    pyebaek: { cap: () => "The pyebaek" },
    proposal: { cap: () => "The proposal" },
    promoted: { cap: () => "Promoted!" },
    grandkids: { cap: () => "With the grandchildren" },
    tears: { cap: () => "Tears" },
    hoesik: { cap: () => "Team dinner" },
    overtime: { cap: () => "Working late" },
    sebae: { cap: () => "New Year's bow" },
    army_visit: { cap: () => "Visiting day" },
    club_fair: { cap: () => "The club fair" },
    mt: { cap: () => "Freshman MT" },
    sanggyeonrye: { cap: () => "The families meet" },
    realestate: { cap: () => "The real estate office" },
    suneung_cheer: { cap: () => "Suneung morning" },
    flight_school: { cap: () => "Flight school" },
    first_pay: { cap: () => "Your first paycheck" },
    hiking: { cap: () => "The summit" },
    gateball: { cap: () => "Gateball" },
    garden: { cap: () => "The vegetable patch" },
    choir: { cap: () => "The choir" },
    dance: { cap: () => "Dance class" },
    smartphone: { cap: () => "Smartphone class" },
    walking: { cap: () => "The river walk" },
    study: { cap: (e) => ({ home: "Studying at home", school_library: "The university library", study_cafe: "The study café", managed: "The managed study room", academy: "The retake academy" })[e.place] || "Another year of study" },
    transfer_exam: { cap: () => "The transfer exam" },
    admin: { cap: () => "The admin office" },
    audition: { cap: () => "The audition" },
    trainee: { cap: () => "The practice room" },
    debut: { cap: () => "Debut stage" },
    senior_center: { cap: () => "The senior centre" },
    baduk: { cap: () => "A game of baduk" },
    senior_job: { cap: () => "A senior job" },
    holiday_rush: { cap: () => "Going home for the holiday" },
    family_hug: { cap: () => "Home for the holidays" },
    visit_parent: { cap: () => "Visiting your parent" },
    abroad_uni: { cap: () => "A campus abroad" },
    backpack: { cap: () => "On the road" },
    night_cry: { cap: () => "Another sleepless night" },
    pet_farewell: { cap: () => "Goodbye, old friend" },
    interview: { cap: () => "The interview" },
    child_wedding: { cap: (e) => (e.son ? "Your son's wedding" : "Your daughter's wedding") },
    hug: { cap: (e) => (e.carry ? "Welcome back" : e.old ? "Still together" : "Making up") },
  };
  function drawEvent(P, key, s, ev) {
    const a = s.player_age, fem = s.player_gender === "female", stage = stageOf(a);
    const look = resolveLook(s.look, s.player_gender);
    const me = (cx, outfit, extra = {}) => person(P, cx, FLOOR, { stage, fem, outfit, look, grey: stage === "elder", pose: POSE[key], ...extra });
    const p = (s.love && s.love.partner) || (s.love && s.love.past && s.love.past.length ? { gender: fem ? "male" : "female", gap: 0, name: s.love.past[s.love.past.length - 1].name } : null);
    const partner = (cx, outfit) => { if (p) person(P, cx, FLOOR, { stage: stageOf(a + (p.gap || 0)), fem: p.gender === "female", outfit, look: resolveLook(lookFromName(p.name, p.gender), p.gender) }); };
    const student = a < 19 && !s.life_stage;
    switch (key) {
      case "date": if (ev.blind && (room(P, "#2b2118", "#2b2118"), full(P, "ev_blind_date"))) break;
        if (full(P, "ev_date")) break;
        room(P, "#f6e7e0", "#c8a882"); windowAt(P, 110, 8, 36, 24, "#f7c59f"); P.group([[58, FLOOR - 16, 44, 3, "#b98d6a"]]); P.r(78, FLOOR - 13, 4, 13, "#7a5534");
        P.group([[64, FLOOR - 21, 5, 5, "#ffffff"], [90, FLOOR - 21, 5, 5, "#ffffff"]]); me(46, student ? "uniform" : "casual"); partner(114, student ? "uniform" : "casual"); heart(P, 77, 16); break;
      case "rain": if (full(P, "ev_rain")) break;
        P.r(0, 0, W, FLOOR, "#5d6b7a"); P.r(0, FLOOR, W, H - FLOOR, "#3e4a55"); P.r(0, FLOOR, W, 1, C.out);
        for (let i = 0; i < 40; i++) P.r((i * 37) % W, (i * 23) % (FLOOR - 6), 1, 4, "#a9c4d8");
        P.group([[10, 20, 30, 50, "#4a5866"]]); for (let j = 0; j < 4; j++) P.r(14, 24 + j * 11, 8, 6, j % 2 ? "#f2c14e" : "#6c7a88");
        me(84, student ? "uniform" : "casual"); if (!sheetHas(fem, stage, "umbrella")) { P.group([[70, 18, 28, 5, "#c0504d"]]); P.r(83, 23, 1, 14, "#2b2b2b"); } break;
      case "caught": if (full(P, "ev_caught")) break;
        room(P, "#e4e8dc", "#b9a888"); board(P, 8, 8, 52, 22); desk(P, 96, 56); person(P, 128, FLOOR - 1, { stage: "adult", fem: false, outfit: "suit", grey: true });
        me(58, "uniform"); partner(78, "uniform"); P.r(30, 40, 12, 10, "#ffffff"); P.r(32, 43, 8, 1, "#c0504d"); P.r(32, 46, 6, 1, "#c0504d"); break;
      case "birth": if (!(s.love && s.love.partner) && xFrame(fem ? "mother_baby" : "father_baby")) { BACKDROPS.hospital(P); obj(P, fem ? "mother_baby" : "father_baby", 80, FLOOR + 1); break; }
        if (xFrame("parent_baby")) { BACKDROPS.hospital(P); obj(P, "parent_baby", 80, FLOOR + 1); break; } {   // the mother in bed, the baby (or twins, triplets) in bassinets beside her
        room(P, "#eef4f2", "#c9dcd4"); windowAt(P, 124, 6, 28, 18, "#bfe0f2");
        const n = Math.max(1, Math.min(3, ev.n || 1));
        lying(P, 46, FLOOR - 18, { fem: true, blanket: "#f2a7a0" });
        if (!fem) me(146, "casual");
        for (let i = 0; i < n; i++) { const x = 98 + i * 20; P.group([[x - 10, FLOOR - 12, 20, 10, "#ffffff"]]); P.r(x - 8, FLOOR - 2, 2, 2, "#9aa6a0"); P.r(x + 6, FLOOR - 2, 2, 2, "#9aa6a0"); baby(P, x + 4, FLOOR - 20); }
        heart(P, 60, 10); break;
      }
      case "clinic": if (full(P, "ev_fertility")) break;
        room(P, "#f0f4f6", "#cdd8de"); P.group([[14, 8, 16, 16, "#ffffff"]]); P.r(20, 10, 4, 12, "#5fae73"); P.r(16, 14, 12, 4, "#5fae73");
        P.group([[96, FLOOR - 24, 54, 24, "#dfe9ee"]]); P.r(104, FLOOR - 18, 18, 10, "#ffffff"); P.r(108, FLOOR - 14, 10, 1, C.out);
        me(54, "casual"); partner(74, "casual"); break;
      case "enlist": if (full(P, "ev_enlist")) break;
        P.r(0, 0, W, FLOOR, "#d6e3c3"); P.r(0, FLOOR, W, H - FLOOR, "#a38f6a"); P.r(0, FLOOR, W, 1, C.out);
        P.group([[94, 10, 6, 60, "#8a9a6a"], [146, 10, 6, 60, "#8a9a6a"], [94, 10, 58, 8, "#5b6b3a"]]); P.r(104, 12, 38, 4, "#f2c14e");
        me(70, "casual", { buzz: true }); person(P, 40, FLOOR, { stage: "adult", fem: true, outfit: "cardigan", grey: a > 40 }); break;
      case "graduation":
        BACKDROPS.campus(P); me(62, "grad"); partner(84, "casual"); P.r(40, 10, 4, 4, C.bow); P.r(60, 6, 4, 4, "#f2a7a0"); P.r(30, 20, 4, 4, "#7cc08a"); break;
      case "suneung": if (full(P, "ev_examhall")) break;
        room(P, "#e8ecef", "#b9a888"); board(P, 30, 6, 100, 24); P.group([[136, 8, 14, 14, "#ffffff"]]); P.r(142, 10, 1, 6, C.out); P.r(142, 15, 4, 1, C.out);
        if (xFrame("exam_desk_a")) { obj(P, "exam_desk_a", 24, FLOOR + 1); obj(P, "exam_desk_b", 136, FLOOR + 1); obj(P, "exam_desk_a", 108, FLOOR + 1); obj(P, "exam_sign", 150, FLOOR + 1); } else { for (const x of [14, 120]) desk(P, x, 28); }
        desk(P, 62, 34); me(80, "uniform"); break;
      case "accepted": if (student && full(P, "ev_passing")) break;
        room(P, "#fff7e0", "#d9c3a0"); for (let i = 0; i < 18; i++) P.r((i * 29) % W, (i * 13) % 50 + 4, 2, 2, ["#f2a7a0", "#f2c14e", "#7cc08a", "#5b9bd5"][i % 4]);
        P.group([[100, 20, 40, 22, "#ffffff"]]); P.r(106, 26, 6, 10, "#5fae73"); P.r(114, 26, 6, 10, "#5fae73"); P.r(122, 26, 6, 10, "#5fae73"); P.r(130, 26, 6, 10, "#5fae73");
        me(70, student ? "uniform" : "casual", { phone: true }); break;
      case "alone": if (xFrame("ev_lonely")) { room(P, "#141826", "#141826"); full(P, "ev_lonely"); break; } {   // an evening at home with nobody to talk to: the TV on, the room dim
        room(P, "#5b5f74", "#6e5c4c"); windowAt(P, 18, 8, 30, 22, "#2b3150"); P.r(30, 12, 2, 2, "#f2c14e");
        if (!obj(P, "tv", 128, FLOOR + 1)) { P.r(114, FLOOR - 22, 30, 18, "#2a2a2a"); }
        P.r(112, FLOOR - 26, 34, 4, "rgba(150,190,255,0.25)");
        if (stage === "teen" && fem) me(76, "uniform", { pose: "hug" }); else me(76, "casual", { pose: "sit" });
        break;
      }
      case "late_night": if (xFrame("ev_study")) { room(P, "#1d1a22", "#1d1a22"); full(P, "ev_study"); break; } {   // asleep over the books
        room(P, "#3d4566", "#7a6650"); windowAt(P, 110, 8, 36, 24, "#1f2540"); P.r(120, 12, 2, 2, "#ffffff"); P.r(136, 18, 2, 2, "#ffffff");
        desk(P, 40, 34); P.r(52, FLOOR - 24, 14, 3, "#ffffff"); P.r(70, FLOOR - 30, 4, 6, "#f2c14e");
        me(80, student ? "uniform" : "casual", { pose: "lie" }); break;
      }
      case "exam_pass": {   // your new uniform, at your new workplace, with confetti
        const j = ev.job, place = (JOB_SCENE[j] || ["office"])[0];
        (BACKDROPS[place] || BACKDROPS.office)(P);
        for (let i = 0; i < 18; i++) P.r((i * 29) % W, (i * 13) % 50 + 4, 2, 2, ["#f2a7a0", "#f2c14e", "#7cc08a", "#5b9bd5"][i % 4]);
        me(80, JOB_OUTFIT[j] || "suit"); break;
      }
      case "guest_wedding": {   // a friend's wedding: the couple in the middle, you in your best clothes
        if (xFrame("wedding_hall")) { room(P, "#fbeff0", "#d9b8a8"); obj(P, "wedding_hall", 94, FLOOR + 3); obj(P, "wedding_board2", 152, FLOOR + 1); obj(P, "guest_dress_a", 36, FLOOR + 1); me(16, "party"); break; }
        BACKDROPS.wedding(P);
        person(P, 70, FLOOR, { stage: "adult", fem: false, outfit: "suit" }); person(P, 92, FLOOR, { stage: "adult", fem: true, outfit: "dress" });
        me(30, "party"); person(P, 134, FLOOR, { stage: "adult", fem: !fem, outfit: "party" }); break;
      }
      case "first_job":
        BACKDROPS.office(P); me(80, workOutfit(s, "suit"), { lanyard: true }); break;
      case "laid_off": if (xFrame("ev_box")) { BACKDROPS.office(P); obj(P, "ev_box", 70, FLOOR + 1); break; }
        P.r(0, 0, W, FLOOR, "#cfd8de"); P.r(0, FLOOR, W, H - FLOOR, "#9aa6b0"); P.r(0, FLOOR, W, 1, C.out); P.group([[92, 6, 62, 64, "#8fa3b5"]]);
        for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) P.r(98 + i * 18, 10 + j * 14, 10, 8, "#bfe0f2");
        me(56, "suit"); P.group([[44, FLOOR - 23, 24, 11, "#c9a46a"]]); P.r(48, FLOOR - 27, 4, 4, "#5fae73"); P.r(56, FLOOR - 26, 6, 3, "#ffffff"); break;
      case "injury": if (full(P, "ev_injured")) break; room(P, "#eef4f2", "#c9dcd4"); windowAt(P, 120, 8, 30, 22, "#bfe0f2"); lying(P, 70, FLOOR - 18, { fem, cast: true, grey: stage === "elder" }); break;
      case "hospital_bed": if (stage !== "elder" && full(P, "ev_hospitalized")) break; room(P, "#eef4f2", "#c9dcd4"); windowAt(P, 120, 8, 30, 22, "#bfe0f2");
        if (stage === "elder" && obj(P, fem ? "sickbed_visit" : "sickbed", 76, FLOOR + 2)) break;
        lying(P, 76, FLOOR - 18, { fem, iv: true, grey: stage === "elder" }); break;
      case "promoted": if (!["banker", "factory"].includes(s.job) && full(P, "ev_promotion")) break; {   // your workplace, and you cheering
        const j = s.job, place = (JOB_SCENE[j] || ["office"])[0];
        (BACKDROPS[place] || BACKDROPS.office)(P);
        for (let i = 0; i < 14; i++) P.r((i * 29) % W, (i * 13) % 40 + 4, 2, 2, ["#f2a7a0", "#f2c14e", "#7cc08a", "#5b9bd5"][i % 4]);
        if (j === "banker" && !fem && obj(P, "bank_desk", 92, FLOOR + 1)) break;
        if (j === "factory" && !fem && obj(P, "factory_cheer", 60, FLOOR + 1)) break;
        me(80, JOB_OUTFIT[j] && !["job:judge", "job:prosecutor"].includes(JOB_OUTFIT[j]) ? JOB_OUTFIT[j] : "suit", { pose: "cheer" }); break;
      }
      case "tears": {   // crying alone at home: the picture for your age (no crying picture for little girls or the old: you sit quietly)
        BACKDROPS.home(P);
        const pic = stage === "toddler" ? (fem ? (a % 2 ? "cry_sit_toddler_f" : "cry_toddler_f") : "cry_toddler_m") : stage === "child" ? (fem ? (a % 2 ? "cry_child_f2" : "cry_child_f") : "cry_child_m")
          : stage === "elder" ? (fem ? (a % 2 ? "cry_old_f_sit" : "cry_old_f") : (a % 2 ? "cry_old_m_sit" : "cry_old_m"))
          : stage === "teen" ? (fem ? (a % 2 ? "cry_teen_f_desk" : "cry_teen_f") : "cry_teen_m") : fem ? (a % 2 ? "cry_sit_adult_f" : "cry_adult_f") : (a % 2 ? "cry_sit_adult_m" : "cry_adult_m");
        if (!(pic && obj(P, pic, 80, FLOOR + 1))) me(80, "casual", { pose: "sit" });
        else if (stage === "teen") obj(P, "mock_paper", 108, FLOOR + 1);   // the score sheet on the floor
        break;
      }
      case "hug": {   // back from the army, making up after a fight, or an old couple who stayed together
        const pic = ev.carry ? "hug_carry" : ev.old ? "hug_old" : a % 2 ? "hug_b" : "hug_a";
        (ev.old || ev.carry ? BACKDROPS.park : BACKDROPS.home)(P);
        if (!obj(P, pic, ev.old || ev.carry ? 48 : 80, FLOOR + 1)) { me(70, ev.carry ? "military" : "casual"); partner(92, "casual"); heart(P, 81, 14); } break;
      }
      case "study": {   // where a retake or bansu year is spent
        const pic = { home: "bg_home_study", school_library: "bg_uni_library", study_cafe: "bg_study_cafe", managed: "bg_managed_study", academy: "bg_retake_academy" }[ev.place];
        room(P, "#2b2118", "#2b2118"); if (!(pic && full(P, pic))) { room(P, "#3d4566", "#7a6650"); desk(P, 40, 34); me(80, "casual", { pose: "sit" }); } break;
      }
      case "hoesik": case "overtime": case "sebae": case "army_visit": case "club_fair": case "mt": case "sanggyeonrye": case "realestate": case "suneung_cheer": case "flight_school":
      case "hiking": case "gateball": case "garden": case "choir": case "dance": case "smartphone": case "walking": {
        const pic = { hoesik: "ev_hoesik", overtime: "ev_overtime", sebae: "ev_sebae", army_visit: ev.alt ? "ev_army_visit" : "ev_army_visit2", club_fair: "ev_club_fair", mt: "ev_mt",
          sanggyeonrye: "ev_sanggyeonrye", realestate: "ev_realestate", suneung_cheer: "ev_suneung_cheer", flight_school: ev.alt ? "ev_flight_school2" : "ev_flight_school",
          hiking: "ev_hiking", gateball: "ev_gateball", garden: "ev_garden", choir: a % 2 ? "ev_singing" : "ev_choir", dance: "ev_dance", smartphone: "ev_smartphone", walking: a % 2 ? "ev_walking2" : "ev_walking" }[key];
        room(P, "#2b2118", "#2b2118"); if (!full(P, pic)) { BACKDROPS.park(P); me(80, "casual"); } break;
      }
      case "first_pay": BACKDROPS.home(P); if (!obj(P, fem ? "first_pay_f" : "first_pay_m", 80, FLOOR + 1)) me(80, "suit"); break;
      case "transfer_exam": case "admin": case "audition": case "trainee": case "debut": case "senior_center": case "holiday_rush": case "abroad_uni": case "backpack": {
        const pic = { transfer_exam: "ev_transfer_exam", admin: "ev_admin_office", audition: "ev_audition", trainee: "ev_idol_practice", debut: "ev_debut_stage", senior_center: "ev_senior_center", holiday_rush: "ev_holiday_rush", abroad_uni: "ev_abroad_uni", backpack: "ev_backpack" }[key];
        room(P, "#2b2118", "#2b2118"); if (!full(P, pic)) { BACKDROPS.campus(P); me(80, "casual"); } break;
      }
      case "baduk": BACKDROPS.park(P); if (!obj(P, "elders_baduk", 80, FLOOR + 1)) me(80, "cardigan", { pose: "sit" }); break;
      case "senior_job": BACKDROPS.park(P); if (!obj(P, "elders_job", 80, FLOOR + 1)) me(80, "vest"); break;
      case "family_hug": BACKDROPS.home(P); if (!obj(P, a % 2 ? "hug_parent_b" : "hug_parent_a", 80, FLOOR + 1)) { me(70, "cardigan"); heart(P, 81, 14); } break;
      case "visit_parent": room(P, "#eef4f2", "#c9dcd4"); windowAt(P, 18, 8, 34, 24, "#bfe0f2"); obj(P, "plant", 150, FLOOR + 1); if (!obj(P, "elder_parent_bed", 80, FLOOR + 1)) me(80, "casual"); break;
      case "night_cry":   // the baby awake at 3 a.m., you on the floor beside it
        room(P, "#2b3150", "#4a4060"); windowAt(P, 18, 8, 30, 22, "#1f2540"); P.r(30, 12, 2, 2, "#ffffff"); P.r(40, 18, 2, 2, "#ffffff");
        if (!obj(P, ev.f ? "cry_baby_f" : "cry_baby", 96, FLOOR + 1)) baby(P, 96, FLOOR - 7);
        me(70, "casual", { pose: "sit" }); break;
      case "pet_farewell": if (full(P, "ev_pet_farewell")) break; BACKDROPS.clinic(P); me(80, "casual"); break;
      case "interview": if (full(P, "bg_interview")) break; BACKDROPS.meeting(P); obj(P, "interviewer", 110, FLOOR + 1); me(50, "suit", { pose: "back" }); break;
      case "child_wedding": {   // your child's wedding: the couple under the arch, you in hanbok at the side
        room(P, "#fbf1f2", "#c9524f");
        if (!obj(P, "wedding_arch", 80, FLOOR + 2)) { BACKDROPS.wedding(P); }
        const g = xFrame("groom"), b = xFrame("bride");
        if (g && b) { P.blit(g, 68, FLOOR); P.blit(b, 92, FLOOR); }
        // the parents of the couple at the side: the mother in hanbok (in tears), the father in hanbok beside her
        const sp = s.love && s.love.status === "married" && s.love.partner;
        const old = (who) => (who === "me" ? a : a + ((sp && sp.gap) || 0)) >= 62;
        const mom = (x, who) => { if (!obj(P, old(who) ? "elder_hanbok_f" : "mom_hanbok_cry", x, FLOOR + 1)) person(P, x, FLOOR, { stage: "adult", fem: true, outfit: "hanbok" }); };
        const dad = (x, who, look) => { if (!(old(who) && obj(P, "elder_hanbok_m", x, FLOOR + 1))) person(P, x, FLOOR, { stage: "adult", fem: false, outfit: "hanbok", look }); };
        if (fem) { mom(122, "me"); if (sp) dad(144, "sp"); }
        else { dad(122, "me", look); if (sp) mom(144, "sp"); }
        obj(P, "flower_stand", 22, FLOOR + 1); break;
      }
      case "proposal": BACKDROPS.park(P); if (!obj(P, "proposal", 80, FLOOR + 1)) { me(70, "suit"); partner(92, "casual"); } break;
      case "pyebaek": {   // the folding screen, the elders on cushions, the table of jujubes and chestnuts, the two of you in hanbok
        room(P, "#f3e7d3", "#b7463e");
        if (!obj(P, "pb_screen", 80, FLOOR - 6)) { me(80, "hanbok"); break; }
        obj(P, "pb_elder_m", 64, FLOOR - 8); obj(P, "pb_elder_f", 96, FLOOR - 8); obj(P, "pb_table", 80, FLOOR + 2);
        obj(P, "pb_groom", 30, FLOOR + 1); obj(P, "pb_bride", 130, FLOOR + 1); obj(P, "pb_ducks", 80, FLOOR - 22); break;
      }
      case "care_home": room(P, "#f3efe6", "#cdbfa8"); windowAt(P, 18, 8, 34, 24, "#bfe0f2"); obj(P, "plant", 150, FLOOR + 1);
        if (!obj(P, "wheelchair", 92, FLOOR + 1)) me(80, "casual"); break;
      case "grandkids": room(P, "#f6ecdc", "#c8a882"); windowAt(P, 112, 8, 36, 24, "#bfe0f2"); obj(P, "sofa", 130, FLOOR + 1);
        if (!obj(P, ev.steps ? "first_steps" : fem ? (ev.alt ? "grandkids_f2" : "grandkids_f") : (ev.alt ? "grandkids_m2" : "grandkids_m"), 66, FLOOR + 1)) me(70, "cardigan"); break;
      case "funeral":
        if (xFrame("funeral_hall")) { room(P, "#eceeea", "#cfd3cc"); obj(P, "funeral_hall", 96, FLOOR + 2); me(16, "black", { pose: "front" }); break; }
        room(P, "#eceeea", "#cfd3cc"); P.group([[64, 6, 32, 34, "#2b2b2b"]]); P.r(68, 10, 24, 26, "#f6fbf4"); P.r(64, 6, 6, 6, "#26282c");
        person(P, 80, 38, { stage: "child", fem: !fem, outfit: "casual", grey: true });
        P.group([[40, FLOOR - 16, 80, 16, "#ffffff"]]); flowers(P, 44, 11, "#ffffff"); flowers(P, 47, 10, "#f2e6a8");
        me(22, "black"); if (s.love && s.love.partner) partner(140, "black"); break;
      case "surgery": if (stage !== "elder" && full(P, "ev_ward")) break; room(P, "#f3f0f6", "#d8d2de"); P.group([[104, 20, 34, 26, "#ffffff"]]); P.r(108, 24, 26, 18, "#cfe6f5"); me(70, "casual", { bandage: true }); break;
      case "shop_open": if (full(P, "ev_party")) break; BACKDROPS.shop(P); P.r(40, 50, 60, 2, "#c0504d"); P.group([[64, 46, 10, 8, "#c0504d"]]); for (const [x, c] of [[20, "#f2a7a0"], [140, "#f2c14e"]]) { P.group([[x, 20, 8, 10, c]]); P.r(x + 4, 30, 1, 20, C.out); } me(86, "apron"); break;
      case "shop_closed": if (full(P, "ev_closed")) break; P.r(0, 0, W, FLOOR, "#d8d2c8"); P.r(0, FLOOR, W, H - FLOOR, "#a8a090"); P.r(0, FLOOR, W, 1, C.out);
        P.group([[10, 8, 112, 62, "#9aa0a6"]]); for (let j = 0; j < 12; j++) P.r(10, 12 + j * 5, 112, 1, "#7d848a"); P.group([[50, 30, 32, 12, "#ffffff"]]); P.r(54, 35, 24, 2, "#c0504d"); me(140, "casual"); break;
      case "retire": if (xFrame("ev_flowers")) { BACKDROPS.office(P); obj(P, "ev_flowers", 80, FLOOR + 1); break; } BACKDROPS.office(P); P.group([[60, FLOOR - 22, 24, 8, "#fff6d6"]]); P.r(60, FLOOR - 22, 24, 2, "#f2a7a0"); for (let i = 0; i < 3; i++) P.r(64 + i * 7, FLOOR - 27, 1, 5, "#f2c14e");
        me(100, "suit", { grey: a >= 55 }); person(P, 132, FLOOR, { stage: "adult", fem: !fem, outfit: "suit" }); break;
      case "chuseok": if (full(P, "ev_chuseok")) break; room(P, "#f6efe0", "#d9c3a0"); P.group([[30, FLOOR - 12, 100, 5, "#7a5534"]]); for (let i = 0; i < 8; i++) P.group([[36 + i * 11, FLOOR - 16, 7, 3, i % 2 ? "#f2c14e" : "#e0b070"]]);
        person(P, 22, FLOOR, { stage: "elder", fem: true, outfit: "hanbok", grey: true }); me(80, "hanbok"); person(P, 140, FLOOR, { stage: "elder", fem: false, outfit: "cardigan", grey: true }); break;
      case "jeju": if (full(P, "ev_jeju")) break; P.r(0, 0, W, 40, "#bfe0f2"); P.r(0, 40, W, 30, "#5b9bd5"); for (let i = 0; i < 6; i++) P.r(i * 28 + 6, 48 + (i % 2) * 8, 10, 1, "#ffffff"); P.r(0, FLOOR, W, H - FLOOR, "#f0e0b0"); P.r(0, FLOOR, W, 1, C.out);
        P.r(130, 40, 4, 30, "#7a5534"); P.group([[120, 24, 24, 18, "#5fae73"]]); for (const [x, y] of [[124, 30], [134, 28], [138, 36]]) P.r(x, y, 3, 3, "#f08a24"); me(70, "casual"); break;
      case "dog": if (ev.cat) { BACKDROPS.home(P); me(70, "casual"); PET_CAT = true; dog(P, 96, "sit"); heart(P, 104, 30); break; }
        if (full(P, "ev_puppy")) break; BACKDROPS.home(P); me(70, "casual"); dog(P, 92); heart(P, 98, 30); break;
      case "reunion": if (full(P, "ev_reunion")) break; room(P, "#efe4d2", "#b99a72"); P.r(10, 10, 60, 10, "#f2c14e"); P.group([[30, FLOOR - 16, 100, 4, "#7a5534"]]);
        for (let i = 0; i < 4; i++) P.group([[40 + i * 22, FLOOR - 22, 4, 6, "#9fd0a9"]]); for (const [x, f] of [[24, !fem], [56, fem], [104, !fem], [136, fem]]) person(P, x, FLOOR, { stage: stageOf(a), fem: f, outfit: "winter", grey: a >= 62 }); me(80, "winter"); break;   // a year-end reunion: winter coats
    }
  }

  // ---------------------------------------------------------------- people in each scene
  function cast(P, key, s) {
    const a = s.player_age, fem = s.player_gender === "female", stage = stageOf(a);
    const look = resolveLook(s.look, s.player_gender);
    const me = (cx, outfit, extra = {}) => person(P, cx, FLOOR, { stage, fem, outfit, look, grey: stage === "elder", cane: a >= 75, pose: POSE[key], ...extra });
    const partner = s.love && s.love.partner;
    const drawPartner = (cx, outfit) => { if (partner) person(P, cx, FLOOR, { stage: stageOf(a + partner.gap), fem: partner.gender === "female", outfit, grey: a + partner.gap >= 62, look: resolveLook(lookFromName(partner.name, partner.gender), partner.gender) }); };
    let held = false;   // the newborn is in your arms
    const drawKids = (x0) => {
      let x = x0;
      for (const k of (s.children || []).slice(0, 4)) {
        const ka = a - k.born, st = kidStage(ka);
        if (held && ka < 1) continue;
        if (st === "baby") { if (!(ka >= 1 && obj(P, ["crawl", "crawl2", "crawl3", "crawl4"][(k.name || "").length % 4], x + 6, FLOOR + 1))) baby(P, x + 6, FLOOR - 7); } else person(P, x, FLOOR, { stage: st, fem: k.gender === "female", outfit: "casual", grey: st === "elder", pose: (st === "toddler" || st === "child") && (k.name || "").length % 2 ? "walk" : "front", look: resolveLook(lookFromName(k.name, k.gender, s.look || defaultLook(s.player_gender)), k.gender) });
        x += st === "baby" ? 24 : 21;
      }
    };
    switch (key) {
      case "hospital": {   // your parents, and you in the bassinet
        person(P, 40, FLOOR, { stage: "adult", fem: true, outfit: "casual" });
        if (!s.family || s.family.household !== "mother") person(P, 122, FLOOR, { stage: "adult", fem: false, outfit: "casual" });
        if (!obj(P, "baby", 80, FLOOR - 21)) baby(P, 84, FLOOR - 28);
        break;
      }
      case "dol":   // you behind the doljabi table, your parents on either side
        if (xFrame("ev_dol")) break;
        person(P, 22, FLOOR, { stage: "adult", fem: true, outfit: "casual" }); person(P, 140, FLOOR, { stage: "adult", fem: false, outfit: "casual" });
        person(P, 80, FLOOR - 7, { stage: "toddler", fem, outfit: "hanbok", look });
        BACKDROPS.dolTable(P); break;
      case "toddler_home": person(P, 52, FLOOR, { stage: "adult", fem: true, outfit: "casual" }); me(80, "casual", { pose: "play" }); person(P, 108, FLOOR, { stage: "adult", fem: false, outfit: "casual" }); if (s.pet_since != null) dog(P, 126, "lie"); break;
      case "kinder": {   // classmates and the teacher
        const other = (x, f) => { const img = xFrame(f ? "kinder_f" : "kinder_m2"); if (img) { P.r(x - img.width / 4, FLOOR - 1, img.width / 2, 1, "rgba(46,28,16,0.22)"); P.blit(img, x, FLOOR); } };
        other(52, !fem); other(90, fem); me(70, "smock"); person(P, 128, FLOOR, { stage: "adult", fem: true, outfit: "job:teacher" }); break;
      }
      case "classroom":   // first grade: a classmate and your teacher
        if (RETRO) { obj(P, "old_stove", 146, FLOOR + 1); obj(P, "flag", 146, 24); }
        person(P, 54, FLOOR, { stage: "child", fem: !fem, outfit: "casual" }); me(80, "casual"); person(P, 108, FLOOR, { stage: "adult", fem: true, outfit: "job:teacher" }); break;
      case "uniform_class": if (RETRO) { obj(P, "old_stove", 146, FLOOR + 1); obj(P, "flag", 146, 24); } me(80, "uniform", { mid: a < 16 }); break;
      case "hagwon": me(110, "casual", { pose: "study" }); break;
      case "playground": me(64, "casual", stage === "toddler" ? { pose: "walk" } : {}); if (s.pet_since != null) dog(P, 82, "stand2"); break;
      case "piano": me(70, "casual"); break;
      case "dojang": me(80, "gown"); break;
      case "art": me(80, "casual"); break;
      case "study_desk": me(66, s.flags && s.flags.trainee && !s.flags.debut_missed ? "trainee" : "uniform"); break;
      case "campus": me(70, "casual"); break;
      case "military": me(64, s.life_stage === "working" ? "job:soldier" : "military"); break;
      case "oneroom": me(70, workOutfit(s, "casual")); break;
      case "office": me(78, workOutfit(s, "suit")); break;
      case "police": me(64, "job:police"); break;
      case "firestation": me(36, "job:firefighter"); break;
      case "clinic": me(80, workOutfit(s, "job:doctor")); break;
      case "teaching": me(110, workOutfit(s, "job:teacher")); break;
      case "delivery": me(70, "job:courier"); break;
      case "airport": me(60, workOutfit(s, "casual")); break;
      case "kitchen": me(76, "job:chef"); break;
      case "lab": me(92, "job:scientist"); break;
      case "garage": me(50, workOutfit(s, "job:mechanic")); break;
      case "bank": me(104, workOutfit(s, "suit")); break;
      case "meeting": me(140, workOutfit(s, "suit")); break;
      case "factory": me(60, workOutfit(s, "vest")); break;
      case "busstop": me(52, "job:driver"); break;
      case "court": me(80, workOutfit(s, "suit")); break;
      case "pharmacy": me(116, "job:pharmacist"); break;
      case "studio": me(70, "job:pd"); break;
      case "library": me(80, "job:librarian"); break;
      case "stage": me(80, workOutfit(s, "job:idol")); break;
      case "stadium": me(80, "job:athlete"); break;
      case "gym": me(84, workOutfit(s, "job:trainer")); break;
      case "salon": me(110, "job:hairdresser"); break;
      case "flowershop": me(100, "job:florist"); break;
      case "bar": me(80, "job:bartender"); break;
      case "farm": me(86, "job:farmer"); break;
      case "store": me(xFrame("store_counter") ? 40 : 116, workOutfit(s, "apron")); break;
      case "site": me(70, "vest"); break;
      case "shop": me(70, s.life_stage === "business" || s.job === "own" ? "job:owner" : "apron"); break;
      case "wedding": if (xFrame("wedding_arch")) {
        room(P, "#fbf1f2", "#c9524f"); obj(P, "wedding_arch", 80, FLOOR + 2); obj(P, "flower_stand", 22, FLOOR + 1); obj(P, "flower_stand", 138, FLOOR + 1); obj(P, "wreath", 150, FLOOR + 1); obj(P, "wedding_board", 10, FLOOR + 1);
        const g = xFrame("groom"), b = xFrame("bride");
        if (g && b) { P.blit(g, 68, FLOOR); P.blit(b, 92, FLOOR); obj(P, "mom_hanbok", 44, FLOOR + 1); obj(P, "mom_hanbok_cry", 116, FLOOR + 1); break; }
      }
      if (fem) { drawPartner(64, "suit"); me(96, "dress"); } else { me(64, "suit"); drawPartner(96, "dress"); } break;
      case "home": {   // the family in a row: you, your partner, then the children, centred in the room
        const n = Math.min(4, (s.children || []).length), step = 21;
        const x = Math.round(80 - ((n + 2) * step) / 2 + step / 2);
        const trying = (s.love || {}).kids_plan === "yes" && !(s.children || []).some((k) => a - k.born < 1) && xFrame("pregnant_f");
        if (trying && fem) { P.blit(xFrame("pregnant_f"), x, FLOOR); drawPartner(x + step, "casual"); }
        else if (trying && partner && partner.gender === "female") { me(x, "casual"); P.blit(xFrame("pregnant_f2"), x + step, FLOOR); }
        else if ((s.children || []).some((k) => a - k.born < 1) && xFrame(fem ? "mother_baby" : "father_baby")) { held = true; P.blit(xFrame(fem ? "mother_baby" : "father_baby"), x, FLOOR); drawPartner(x + step, "casual"); }
        else { me(x, "casual"); drawPartner(x + step, "casual"); }
        drawKids(x + 2 * step);
        if (s.pet_since != null) dog(P, 136, "sit");   // the family dog
        break;
      }
      case "park": if (s.pet_since != null) dog(P, 118);   // out for a walk with the dog
        if (s.life_stage === "retired" && s.love && s.love.status === "married" && s.love.partner && obj(P, "bench_elders", 80, FLOOR + 1)) break;
        if (s.life_stage === "working" && JOB_OUTFIT[s.job]) { me(80, JOB_OUTFIT[s.job]); break; } me(54, "cardigan"); drawPartner(76, "cardigan"); break;
      case "memorial": if (xFrame("ev_memorial")) break; person(P, 80, 46, { stage: "teen", fem, outfit: "casual", grey: a >= 62, look }); break;
      default: me(80, "casual");
    }
  }

  // The profile portrait: you, at your age now, standing in a little framed landscape.
  function drawPortrait(cv, s, opts = {}) {
    const PW = 40, PH = 50, base = 46;
    cv.width = PW * SCALE; cv.height = PH * SCALE;
    const g = cv.getContext("2d"); g.setTransform(SCALE, 0, 0, SCALE, 0, 0); g.imageSmoothingEnabled = false;
    const P = painter(g), a = opts.age ?? s.player_age ?? 25, fem = s.player_gender === "female";
    RETRO = !!s.birth_year && s.birth_year + a < 1970;
    ["#4f98dc", "#62a8e4", "#78b9ec", "#8fcaf2"].forEach((c, i) => P.r(0, Math.round(i * base / 4), PW, Math.ceil(base / 4), c));   // sky in flat bands
    P.r(4, 6, 8, 2, "#ffffff"); P.r(6, 4, 4, 2, "#ffffff"); P.r(27, 9, 8, 2, "#ffffff"); P.r(29, 7, 3, 2, "#ffffff");
    P.r(0, base - 3, PW, PH - base + 3, "#7cc08a"); P.r(0, base - 3, PW, 1, "#4f9a5e"); for (let x = 2; x < PW; x += 6) P.r(x, base + (x % 3), 1, 1, "#4f9a5e");
    const look = resolveLook(opts.look || s.look, s.player_gender);
    const st = stageOf(a);
    if (st === "baby") baby(P, 26, base - 10);
    else person(P, 20, base, { stage: st, fem, outfit: "casual", look, grey: st === "elder" });
    return cv;
  }

  function draw(cv, s) {
    cv.width = W * SCALE; cv.height = H * SCALE;
    const g = cv.getContext("2d");
    g.setTransform(SCALE, 0, 0, SCALE, 0, 0); g.imageSmoothingEnabled = false;
    const P = painter(g), sc = sceneFor(s);
    RETRO = !!s.birth_year && s.birth_year + (s.player_age || 0) < 1970;
    PET_CAT = s.pet_kind === "cat";
    if (sc.event) drawEvent(P, sc.key, s, s.scene_event);
    else { (BACKDROPS[sc.key] || BACKDROPS.park)(P); cast(P, sc.key, s); }
    g.strokeStyle = C.out; g.lineWidth = 2; g.strokeRect(1, 1, W - 2, H - 2);
    return sc;
  }

  root.KLS = root.KLS || {};
  root.KLS.scene = { draw, drawPortrait, sceneFor, stageOf, LOOK, STYLE_NAMES, ACC_NAMES, defaultLook, resolveLook, EVENT_KEYS: Object.keys(EVENTS), sheetReady: () => !!(SHEET && SHEET.ready) };
})(typeof window !== "undefined" ? window : globalThis);
