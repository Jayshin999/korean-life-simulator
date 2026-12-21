// engine.js — game rules, ported from the Ren'Py source (game/*.rpy).
// No DOM here: the engine runs the same in the browser and in tools/websim.js.
// Data tables come from data.js (generated); code-like rules are below, by key.
(function (root) {
  "use strict";
  const D = root.KLS_DATA;

  // ================================================================ RNG
  const R = {
    random: () => Math.random(),
    gauss(mu = 0, sd = 1) {
      let u = 0, v = 0;
      while (u === 0) u = Math.random();
      while (v === 0) v = Math.random();
      return mu + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    },
    randint: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    choice: (arr) => arr[Math.floor(Math.random() * arr.length)],
    shuffle(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    },
    sample(arr, n) { return R.shuffle(arr.slice()).slice(0, n); },
  };

  function erf(x) {
    const s = Math.sign(x); x = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * x);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  const normalCdf = (x) => 0.5 * (1 + erf(x / Math.SQRT2));
  const clamp = (v, lo, hi = 100) => Math.max(lo, Math.min(hi, Math.round(v)));
  const fmt = (s, ...args) => { let i = 0; return s.replace(/%[sd]/g, () => String(args[i++])); };
  const signed = (n) => (n > 0 ? "+" : n < 0 ? "−" : "±") + Math.abs(n);

  // ================================================================ STATE
  const STAT_KEYS = D.STAT_INFO.map((s) => s[0]);
  const ATTR_KEYS = [];
  const ATTR_CAT = {};
  for (const [cat, , items] of D.ATTR_CATEGORIES) for (const [k] of items) { ATTR_KEYS.push(k); ATTR_CAT[k] = cat; }
  const TRAIT_KEYS = D.TRAIT_INFO.map((t) => t[0]);
  const TRAIT_LABELS = {}, TRAIT_GROUP = {}, TRAIT_RANGE = {};
  for (const [k, l, g, r] of D.TRAIT_INFO) { TRAIT_LABELS[k] = l; TRAIT_GROUP[k] = g; TRAIT_RANGE[k] = r; }
  const LABELS = {};
  for (const [k, l] of D.STAT_INFO) LABELS[k] = l;
  for (const [, , items] of D.ATTR_CATEGORIES) for (const [k, l] of items) LABELS[k] = l;
  Object.assign(LABELS, TRAIT_LABELS);

  const SCHOOLS = {}; for (const s of D.SCHOOLS) SCHOOLS[s.key] = s;
  const UNIS = {}; for (const u of D.UNIVERSITIES) UNIS[u.key] = u;
  const ACTS = {}; for (const a of D.ACTIVITIES) ACTS[a.key] = a;
  const HABITS = {}; for (const h of D.HABITS) HABITS[h.key] = h;
  const HAPS = {}; for (const h of D.HAPPENINGS) HAPS[h.key] = h;

  let S = null; // the one game state; plain JSON

  function newState() {
    const s = {
      v: 1, player_name: "", player_gender: null, player_age: 0, eval_age: 0,
      attrs: {}, potential: {}, train: {}, attr_bonus: {}, insight: {}, reveal_jitter: {},
      seen: {}, flags: {}, schools: {}, focus: {}, traits: {}, trait_base: {},
      trait_known: {}, trait_signs: {}, habits: {}, plan: {}, act_count: {},
      event_log: [], band_ctx: {}, growth_count: 0, passion: null, family_means: null,
      birth_area: null, doljabi: null, newborn: null, current_band: null, retakes: 0,
      life_stage: null, natural_death_age: 83.5, lifespan_adj: 0, dead_cause: null, adult_started: false,
      military_done: false, military_left: 0, military_kind: null, pre_military_stage: null,
      uni_major: null, uni_required: 8, semesters_done: 0, gpa_points: 0, uni_on_leave: 0, leave_kind: null,
      uni_history: [], soulmate_age: null, job: null, work_years: 0, career_checked: 0, business_years: 0, debt: 0, naesin: null, suneung: null, cosmetic_done: [], cosmetic_goal: null,
      last_revealed: [], last_observed: [], portrait: null, checkpoint: null,
      love: null, friend_group: null, best_friend: null, children: [], parents_gone: [], life_length: 30, world: "now",
      military_declines: 0, parttime_declines: 0, hunt_failed: false, cosmetic_waits: 0,
    };
    for (const k of STAT_KEYS) s[k] = 50;
    s.network = 10; s.fame = 0;
    return s;
  }

  const has = (setObj, k) => !!setObj[k];
  // A picture for something that just happened: the story scene (scene.js) shows it for a few lines.
  const markScene = (key, extra = {}) => {
    if (!S) return;
    S.scene_event = { key, ttl: 4, ...extra };
    const al = S.album || (S.album = []);   // the life album on the ending card: the first time each big moment happened
    if (al.length < 60 && !al.some((e) => e.key === key)) al.push({ key, age: S.player_age, ...extra });
  };
  const hasFlag = (f) => !!S.flags[f];
  const setFlag = (f) => { S.flags[f] = true; };
  const trait = (k) => S.traits[k];
  const did = (k, n = 1) => (S.act_count[k] || 0) >= n;
  const anyDid = (tag, n = 1) => D.ACTIVITIES.some((a) => a.tags.includes(tag) && (S.act_count[a.key] || 0) >= n);
  const isSeen = (k) => !!S.seen[k];

  // ================================================================ GROWTH MODEL (stats.rpy)
  const talentMult = (k) => 0.6 + S.potential[k] / 100;
  const learningMult = () => 0.85 + S.potential.learning / 400;
  function realized(k) {
    const base = D.ATTR_BASE[k] ?? D.DEFAULT_BASE;
    const eff = Math.max(0, S.train[k]) * talentMult(k) * learningMult();
    return base + (1 - base) * (1 - Math.exp(-eff / D.TRAIN_TAU));
  }
  function proficiency(k) {
    const base = D.ATTR_BASE[k] ?? D.DEFAULT_BASE;
    return Math.round(100 * (realized(k) - base) / (1 - base));
  }
  function condition(k) {
    let c = 1;
    if (D.PHYSICAL_KEYS.includes(k) && S.health < 30) c -= (30 - S.health) * 0.004;
    if (S.happiness < 25) c -= (25 - S.happiness) * 0.002;
    return c;
  }
  // attr_bonus: permanent changes training can't give (cosmetic surgery on looks)
  const projected = (k) => S.potential[k] * realized(k) * condition(k) + ((S.attr_bonus || {})[k] || 0);

  function ageTarget(k, age) {
    const t = D.AGE_TARGETS[k], A = D.TARGET_AGES;
    if (age >= A[A.length - 1]) return t[t.length - 1];
    for (let i = 0; i < A.length - 1; i++) {
      if (age <= A[i + 1]) return t[i] + (t[i + 1] - t[i]) * (age - A[i]) / (A[i + 1] - A[i]);
    }
    return t[t.length - 1];
  }
  const devFraction = (k, age) => ageTarget(k, age) / D.AGE_TARGETS[k][D.AGE_TARGETS[k].length - 1];
  function bandsDone(age) {
    const pts = [[0, 0], [3, 0], [7, 1], [10, 2], [13, 3], [16, 4], [19, 5]];
    for (let i = 0; i < pts.length - 1; i++) {
      const [a0, b0] = pts[i], [a1, b1] = pts[i + 1];
      if (age <= a1) return b0 + (b1 - b0) * (age - a0) / (a1 - a0);
    }
    return 5;
  }
  function typicalRealized(k, age) {
    const base = D.ATTR_BASE[k] ?? D.DEFAULT_BASE;
    const eff = D.TYPICAL_TRAIN_PER_BAND * bandsDone(age) * 1.36;
    return base + (1 - base) * (1 - Math.exp(-eff / D.TRAIN_TAU));
  }
  const ageComp = (k, age) => typicalRealized(k, 19) / typicalRealized(k, Math.min(age, 19));
  function aging(k, age) {
    if (age > 30 && D.AGING_BODY.includes(k)) {
      const rate = 0.006 * (S.habits.exercise_daily ? 0.6 : 1);
      return Math.max(0.4, 1 - (age - 30) * rate);
    }
    if (age > 60 && (k === "memory" || k === "learning")) return Math.max(0.5, 1 - (age - 60) * 0.01);
    return 1;
  }
  function recompute(age) {
    for (const k of ATTR_KEYS) {
      const v = projected(k) * devFraction(k, age) * ageComp(k, age) * aging(k, age);
      S.attrs[k] = clamp(Math.min(v, S.potential[k] + ((S.attr_bonus || {})[k] || 0)), 1);
    }
    S.eval_age = age;
  }
  function normAt(k, age) {
    const table = D.NORMS[k];
    if (!table) return [D.POTENTIAL_MEAN * 0.75, 9];
    if (age <= table[0][0]) return [table[0][1], table[0][2]];
    for (let i = 0; i < table.length - 1; i++) {
      const [a0, m0, s0] = table[i], [a1, m1, s1] = table[i + 1];
      if (age <= a1) { const t = (age - a0) / (a1 - a0); return [m0 + (m1 - m0) * t, s0 + (s1 - s0) * t]; }
    }
    const last = table[table.length - 1];
    return [last[1], last[2]];
  }
  function peer(k) {
    const [mu, sd] = normAt(k, S.eval_age);
    return Math.max(1, Math.min(99, Math.round(50 + 12 * (projected(k) - mu) / sd)));
  }
  function peerThreshold(k, thr) {
    const [mu, sd] = normAt(k, S.eval_age), age = S.eval_age;
    return Math.ceil((mu + sd * (thr - 50) / 12) * devFraction(k, age) * ageComp(k, age));
  }
  const potentialStars = (k) => Math.max(1, Math.min(5, Math.round((S.potential[k] - 30) / 14)));
  function potentialRange(k) {
    const lvl = S.insight[k] || 0, s = potentialStars(k);
    if (lvl >= 3) return [s, s];
    if (lvl === 0) return null;
    const width = lvl === 1 ? 3 : 2;
    let lo = s - S.reveal_jitter[k][lvl - 1];
    lo = Math.max(1, Math.min(lo, 6 - width));
    return [lo, lo + width - 1];
  }
  function potentialNote(k) {
    const lvl = S.insight[k] || 0;
    return lvl >= 3 ? "Known" : lvl === 0 ? "Unknown yet" : "Still uncertain";
  }
  function tier(v) { // peer rating -> css tier
    if (v >= 85) return "gold"; if (v >= 70) return "strong"; if (v >= 50) return "good"; if (v >= 30) return "avg"; return "weak";
  }
  const overall = () => Math.round(ATTR_KEYS.reduce((a, k) => a + S.attrs[k], 0) / ATTR_KEYS.length);

  function initStats(values) { for (const [k, v] of Object.entries(values)) S[k] = clamp(v, 0); }
  function rollAttributes() {
    const vals = {};
    for (const [, , items] of D.ATTR_CATEGORIES) {
      const off = R.gauss(0, 6);
      for (const [k] of items) vals[k] = R.gauss(D.POTENTIAL_MEAN, 9) + off;
    }
    const gifts = R.sample(ATTR_KEYS, 3);
    const weak = R.sample(ATTR_KEYS.filter((k) => !gifts.includes(k)), 2);
    for (const k of gifts) vals[k] += R.randint(12, 20);
    for (const k of weak) vals[k] -= R.randint(12, 18);
    for (const k of ATTR_KEYS) {
      S.potential[k] = clamp(vals[k], 30, 99);
      S.train[k] = 0; S.attrs[k] = 1; S.insight[k] = 0;
      S.reveal_jitter[k] = [R.randint(0, 2), R.randint(0, 1)];
    }
    recompute(0);
  }

  // ================================================================ CHANGES
  let onNotify = () => {};
  function changeTrait(k, delta) {
    const base = S.trait_base[k];
    const lo = Math.max(1, base - TRAIT_RANGE[k]), hi = Math.min(100, base + TRAIT_RANGE[k]);
    const old = S.traits[k];
    S.traits[k] = Math.trunc(Math.max(lo, Math.min(hi, old + delta)));
    return S.traits[k] - old;
  }
  function changeStats(deltas, notify = true) {
    const statParts = [], attrParts = [];
    for (const [k, d] of Object.entries(deltas)) {
      if (STAT_KEYS.includes(k)) {
        const old = S[k]; const nw = clamp(old + d, 0); S[k] = nw;
        if (nw !== old) statParts.push(`${LABELS[k]} ${signed(nw - old)}`);
      } else if (k in S.train) {
        S.train[k] = Math.max(0, S.train[k] + d);
        if (d) attrParts.push(`${LABELS[k]} ${signed(d)}`);
      } else if (TRAIT_KEYS.includes(k)) {
        const ch = changeTrait(k, d);
        if (ch && S.trait_known[k]) statParts.push(`${LABELS[k]} ${signed(ch)}`);
      } else throw new Error("Unknown stat or attribute: " + k);
    }
    if (notify && (statParts.length || attrParts.length)) {
      const lines = [];
      if (statParts.length) lines.push(statParts.join("  "));
      if (attrParts.length) lines.push("Training: " + attrParts.join("  "));
      onNotify(lines);
    }
  }
  function scaled(eff, mult) {
    const out = {};
    for (const [k, v] of Object.entries(eff)) out[k] = (k in S.train && v > 0) ? Math.round(v * mult) : v;
    return out;
  }
  // Apply mixed effects quietly; return a short visible summary.
  function applyEffects(eff, scale = 1, negScale = 1) {
    const parts = [], clean = {};
    for (let [k, v] of Object.entries(eff)) {
      v = Math.round(v * (v < 0 ? negScale : scale));
      if (!v) continue;
      if (TRAIT_KEYS.includes(k)) {
        const d = changeTrait(k, v);
        if (d && S.trait_known[k]) parts.push(`${LABELS[k]} ${signed(d)}`);
        continue;
      }
      clean[k] = v;
      if (STAT_KEYS.includes(k) || (k in S.train && S.seen[k])) parts.push(`${LABELS[k]} ${signed(v)}`);
    }
    if (Object.keys(clean).length) changeStats(clean, false);
    return parts.join(" · ");
  }
  const L = (text, summary = "") => ({ text, summary });

  // ================================================================ CURRICULUM (curriculum.rpy)
  function bandInfo(band) {
    if (D.BAND_INFO[band]) return D.BAND_INFO[band];
    const [a0, a1] = band.slice(1).split("-").map(Number);
    return [4, a0, a1, a0 === a1 ? `Age ${a0}` : `Ages ${a0}–${a1}`];
  }
  const curriculumLine = (k, band) => D.CURRICULUM[k][1][bandInfo(band)[0]];
  function commonTraining(band) {
    if (D.COMMON_TRAINING[band]) return D.COMMON_TRAINING[band];
    const [, a0, a1] = bandInfo(band);
    const base = D.ADULT_TRAINING[S.life_stage] || D.ADULT_TRAINING.working;
    const out = {}; for (const [c, v] of Object.entries(base)) out[c] = v * (a1 - a0 + 1);
    return out;
  }
  const focusCost = (k) => (k === "height" ? 0 : D.PAID_FOCUS_CATS.includes(ATTR_CAT[k]) ? D.LESSON_COST : 0);
  function setFocus(band, keys) {
    S.focus[band] = keys.slice();
    const cost = keys.reduce((a, k) => a + focusCost(k), 0);
    if (cost) changeStats({ money: cost });
  }
  function targetRatio(k, age = S.eval_age) { return S.attrs[k] / Math.max(1, ageTarget(k, age)); }
  function targetStatus(k, age = S.eval_age) {
    if (D.UNGRADED.includes(k) || age < 3) return "ungraded";
    const r = targetRatio(k, age);
    return r >= 1 ? "exceeds" : r >= 0.85 ? "on_track" : r >= 0.65 ? "developing" : "behind";
  }
  function statusCounts(age) {
    const c = { exceeds: 0, on_track: 0, developing: 0, behind: 0 };
    for (const k of ATTR_KEYS) { if (!S.seen[k]) continue; const s = targetStatus(k, age); if (s in c) c[s]++; }
    return c;
  }
  function milestoneResults(mkey, age) {
    const [, items] = D.MILESTONES[mkey];
    return items.map(([label, keys, mode]) => {
      let r;
      if (mode === "award") r = hasFlag("award") ? 1 : 0.6;
      else {
        const ratios = keys.filter((k) => !D.UNGRADED.includes(k)).map((k) => targetRatio(k, age));
        r = mode === "best" ? Math.max(...ratios) : ratios.reduce((a, b) => a + b, 0) / ratios.length;
      }
      return [label, r >= 0.85 ? "met" : r >= 0.65 ? "partial" : "missed"];
    });
  }
  function tryExperience(band) {
    const picks = S.focus[band] || [];
    if (!picks.length) return null;
    const k = picks.reduce((a, b) => (peer(b) > peer(a) ? b : a));
    const p = peer(k);
    if (p < 62 || R.random() > Math.min(0.8, (p - 55) / 40)) return null;
    changeStats({ happiness: 3, career: 2, [k]: 6 }, false);
    setFlag("award"); S.insight[k] = 3; S.seen[k] = true;
    if (band === "A") return L(`Your kindergarten teacher writes in your report that you stand out in ${LABELS[k].toLowerCase()}.`);
    return L(D.EXPERIENCE_TEXT[ATTR_CAT[k]]);
  }
  function observe(age, extra = []) {
    const nw = ATTR_KEYS.filter((k) => !S.seen[k] && (D.OBSERVE_AGE[k] <= age || extra.includes(k)));
    for (const k of nw) { S.seen[k] = true; S.insight[k] = Math.max(S.insight[k], 1); }
    const strong = nw.filter((k) => peer(k) >= 65).sort((a, b) => peer(b) - peer(a)).slice(0, 4);
    const weak = nw.filter((k) => peer(k) <= 35).sort((a, b) => peer(a) - peer(b)).slice(0, 2);
    const lines = strong.map((k) => L(D.OBS_TEXT[k][0])).concat(weak.map((k) => L(D.OBS_TEXT[k][1])));
    if (nw.length && !lines.length) lines.push(L("Nothing stands out yet. You're right in the middle of the pack — which leaves every door open."));
    S.last_observed = nw;
    return lines;
  }
  function updateInsight(band, age, seenBefore) {
    const focused = S.focus[band] || [];
    for (const k of ATTR_KEYS) {
      if (!S.seen[k]) continue;
      const step = (seenBefore[k] ? 1 : 0) + (focused.includes(k) ? 1 : 0);
      S.insight[k] = Math.min(3, S.insight[k] + step);
      if (age >= 19) S.insight[k] = 3;
    }
  }
  function runBandTraining(band) {
    const common = commonTraining(band);
    for (const k of ATTR_KEYS) S.train[k] += common[ATTR_CAT[k]];
    for (const k of S.focus[band] || []) S.train[k] += D.FOCUS_POINTS;
  }
  // Childhood costs are temporary: each school band the family's money recovers
  // 40% of the way back to its usual level (never pushes it down).
  function familyIncome(band) {
    if (!D.BAND_INFO[band] || !S.family_means) return;
    const base = D.FAMILY_MEANS.find((m) => m[0] === S.family_means)[2];
    if (S.money < base) changeStats({ money: Math.round((base - S.money) * 0.4) }, false);
  }
  function evaluate(band, age) {
    const before = { ...S.attrs }, knownBefore = { ...S.insight }, seenBefore = { ...S.seen };
    const lifeLines = runLifeBand(band, age);
    familyIncome(band);
    runBandTraining(band);
    recompute(age);
    updateInsight(band, age, seenBefore);
    let events = observe(age, S.focus[band] || []);
    const exp = tryExperience(band);
    if (exp) { events.push(exp); recompute(age); }
    events = lifeLines.concat(events, revealTraits(age));
    S.last_revealed = ATTR_KEYS.filter((k) => S.insight[k] === 3 && (knownBefore[k] || 0) < 3)
      .sort((a, b) => S.potential[b] - S.potential[a]);
    return { before, events };
  }

  // ================================================================ EDUCATION (education.rpy)
  const spread = (raw) => 50 + (raw - 50) * 2.6;
  const A = (k) => peer(k);
  const bestArtsKey = (keys = D.ARTS_KEYS) => keys.reduce((a, b) => (peer(b) > peer(a) ? b : a));
  const bestArts = (keys) => peer(bestArtsKey(keys));
  const declining = () => hasFlag("declining_area");
  function eduBonus(kind) {
    let t = 0;
    for (const key of Object.values(S.schools)) if (SCHOOLS[key]) t += SCHOOLS[key][kind];
    if (kind === "acad") { if (hasFlag("hakgun")) t += 3; if (hasFlag("hagwon_kid")) t += 2; }
    return t;
  }
  const academicScore = () => spread(0.20 * A("intelligence") + 0.15 * A("reasoning") + 0.15 * A("math_science")
    + 0.15 * A("language") + 0.10 * A("memory") + 0.10 * A("learning") + 0.10 * A("willpower") + 0.05 * A("resilience")) + eduBonus("acad");
  const scienceScore = () => spread(0.35 * A("math_science") + 0.25 * A("reasoning") + 0.20 * A("intelligence") + 0.20 * A("learning")) + eduBonus("sci");
  const languageScore = () => spread(0.6 * A("language") + 0.2 * A("communication") + 0.2 * A("learning")) + eduBonus("acad") * 0.5;
  const artsScore = (keys) => spread(0.6 * bestArts(keys) + 0.2 * A("expressiveness") + 0.2 * A("creativity") - 8) + eduBonus("arts") + ((S.passion === "piano" || S.passion === "drawing") ? 3 : 0);
  const athleticScore = () => spread(0.45 * A("athleticism") + 0.30 * A("stamina") + 0.15 * A("physique") + 0.10 * A("willpower")) + eduBonus("ath") + (S.passion === "taekwondo" ? 3 : 0);
  const practicalScore = () => spread(0.4 * A("execution") + 0.3 * A("math_science") + 0.3 * A("planning"));
  const selective = (score, cutoff, sd = 5) => normalCdf((score - cutoff) / sd);

  function needAttr(...pairs) {
    return () => {
      const missing = [];
      for (const [k, thr] of pairs) {
        const needed = peerThreshold(k, thr);
        if (S.attrs[k] < needed) missing.push(`${LABELS[k]} ${needed}+ (you: ${S.seen[k] ? S.attrs[k] : "?"})`);
      }
      return missing.length ? "Needs " + missing.join(", ") + "." : null;
    };
  }
  const needArts = (thr, keys = D.ARTS_KEYS) => () => (keys.some((k) => S.attrs[k] >= peerThreshold(k, thr)) ? null
    : keys === D.ARTS_KEYS ? "Needs one arts skill well above others your age." : `Needs ${keys.map((k) => LABELS[k]).join(" or ")} well above others your age.`);
  const artsEffects = () => ({ [bestArtsKey()]: 7, expressiveness: 3, happiness: 2, career: 2 });

  const SCHOOL_RULES = {
    kg_tiny: { visible: declining }, el_small: { visible: declining },
    mid_girls: { visible: () => S.player_gender === "female" }, mid_boys: { visible: () => S.player_gender === "male" },
    hs_girls: { visible: () => S.player_gender === "female" }, hs_boys: { visible: () => S.player_gender === "male" },
    mid_public: { visible: () => false }, mid_private_rep: { visible: () => false }, mid_small: { visible: () => false },
    mid_lottery: { outcomes: () => [["mid_public", 60], ["mid_private_rep", 25], ["mid_small", declining() ? 15 : 0]] },
    mid_international: { chance: () => Math.min(0.5, 0.3 + (A("language") - 55) * 0.01), requires: needAttr(["language", 55]) },
    mid_arts: { chance: () => selective(artsScore(), 66), requires: needArts(55), effects: artsEffects },
    mid_athlete: { chance: () => selective(athleticScore(), 60), requires: needAttr(["athleticism", 55]) },
    hs_gifted: { chance: () => selective(scienceScore(), 84, 4), requires: needAttr(["math_science", 65]) },
    hs_science: { chance: () => selective(scienceScore(), 76), requires: needAttr(["math_science", 60]) },
    hs_language: { chance: () => selective(languageScore(), 72), requires: needAttr(["language", 58]) },
    hs_jasago: { chance: () => selective(academicScore(), 66, 6) },
    hs_arts: { chance: () => selective(artsScore(), 70), requires: needArts(58), effects: artsEffects },
    hs_sports: { chance: () => selective(athleticScore(), 70), requires: needAttr(["athleticism", 60]) },
    hs_meister: { chance: () => selective(practicalScore(), 55, 6) },
  };
  const schoolVisible = (s) => (SCHOOL_RULES[s.key]?.visible ? SCHOOL_RULES[s.key].visible() : true);
  function schoolBlocked(s) {
    if (s.min_money && S.money < s.min_money) return "Your family can't afford this.";
    return SCHOOL_RULES[s.key]?.requires ? SCHOOL_RULES[s.key].requires() : null;
  }
  function schoolChance(s) {
    if (s.admission === "open" || s.admission === "assigned") return 1;
    const c = s.chance === "fn" ? SCHOOL_RULES[s.key].chance() : s.chance;
    return Math.max(0, Math.min(1, c ?? 1));
  }
  const schoolOptions = (stage) => D.SCHOOLS.filter((s) => s.stage === stage && schoolVisible(s)).map((s) => s.key);
  function oddsLabel(p) {
    let s = p >= 0.8 ? "Safe" : p >= 0.5 ? "Match" : p >= 0.2 ? "Reach" : "Long shot";
    if (S.traits.intuition !== undefined && trait("intuition") >= 65) s += ` — your gut says about ${Math.round(p * 20) * 5}%`;
    return s;
  }
  function chanceLabel(key) {
    const s = SCHOOLS[key], p = schoolChance(s);
    if (s.admission === "open" || s.admission === "assigned") return "Guaranteed";
    if (s.admission === "lottery") return `Lottery: about ${Math.round(p * 20) * 5}%`;
    return oddsLabel(p);
  }
  function costLabel(c) {
    if (c >= 0) return "Free"; if (c > -4) return "Low cost"; if (c > -9) return "Moderate cost"; if (c > -15) return "High cost"; return "Very high cost";
  }
  function tryAdmission(key) {
    const s = SCHOOLS[key]; const base = schoolChance(s); let p = base;
    if (s.admission === "selective" || s.admission === "audition") p += (trait("clutch") - 50) / 400;
    else if (s.admission === "lottery") p += (trait("lucky") - 50) / 500;
    const ok = R.random() < p;
    if (ok && base < 0.5) {
      if (s.admission === "lottery" && trait("lucky") >= 60) traitSign("lucky");
      else if (trait("clutch") >= 60) traitSign("clutch");
    }
    return ok;
  }
  function enroll(stage, key) {
    let s = SCHOOLS[key];
    if (s.outcomes) {
      const opts = SCHOOL_RULES[key].outcomes().filter(([, w]) => w > 0);
      let roll = R.random() * opts.reduce((a, [, w]) => a + w, 0), pick = opts[0][0];
      for (const [k, w] of opts) { roll -= w; if (roll < 0) { pick = k; break; } }
      s = SCHOOLS[pick];
    }
    S.schools[stage] = s.key;
    for (const f of s.flags) setFlag(f);
    const eff = s.effects === "fn" ? SCHOOL_RULES[s.key].effects() : { ...s.effects };
    if (s.cost) eff.money = (eff.money || 0) + s.cost;
    changeStats(eff);
    return s.key;
  }
  function anySchoolName(key) {
    if (SCHOOLS[key]) return SCHOOLS[key].name;
    if (UNIS[key]) return UNIS[key].name;
    return (D.OTHER_PATH_NAMES || {})[key] || key;
  }

  // ================================================================ TRAITS (life.rpy)
  function rollTraits() {
    const t = {};
    for (const k of TRAIT_KEYS) {
      if (k === "pessimism") continue;
      const [mu, sd] = D.TRAIT_ROLL[k];
      t[k] = clamp(R.gauss(mu, sd), 5, 95);
    }
    t.pessimism = clamp(100 - t.positivity + R.gauss(-10, 12), 5, 95);
    S.traits = t; S.trait_base = { ...t }; S.trait_known = {};
    S.trait_signs = {}; for (const k of TRAIT_KEYS) S.trait_signs[k] = 0;
  }
  const traitSign = (k) => { S.trait_signs[k] = (S.trait_signs[k] || 0) + 1; };
  function revealTraits(age) {
    const lines = [];
    for (const k of TRAIT_KEYS) {
      if (S.trait_known[k]) continue;
      const v = S.traits[k], [strong, weak] = D.TRAIT_TEXT[k];
      let show = null;
      if (TRAIT_GROUP[k] === "fate") { if (v >= 65 && (S.trait_signs[k] || 0) >= 2) show = strong; }
      else {
        const due = age >= (D.TRAIT_OBSERVE_AGE[k] ?? 13);
        if (due && v >= 65) show = strong;
        else if (due && v <= 35 && weak) show = weak;
        else if (age >= 19) S.trait_known[k] = true;
      }
      if (show) { S.trait_known[k] = true; lines.push({ text: show, trait: TRAIT_LABELS[k] }); }
    }
    return lines;
  }

  // ================================================================ ACTIVITIES / HABITS / HAPPENINGS
  const inBand = (tag) => (S.band_ctx.acts || []).some((k) => ACTS[k].tags.includes(tag));
  const bandHas = (k) => (S.band_ctx.acts || []).includes(k);
  const betterOf = (...keys) => () => keys.reduce((a, b) => (peer(b) > peer(a) ? b : a));
  const low = (k) => 1.5 - trait(k) / 100;

  const ACT_RULES = {
    music_club: { main: betterOf("singing", "musicality") },
    idol_audition: { main: betterOf("singing", "dance"), requires: () => peer("singing") >= 55 || peer("dance") >= 55 },
    academic_contest: { main: betterOf("reasoning", "math_science"), requires: () => hasFlag("debate_done") || hasFlag("olympiad_done") },
    book_club: { requires: () => hasFlag("readinghabit") },
    debate: { requires: () => hasFlag("book_club_done") },
    hackathon: { requires: () => did("coding") || hasFlag("olympiad_done") },
    club_leader: { requires: () => anyDid("club") },
    investing: { requires: () => did("investing_study") },
  };
  function actMain(a) {
    if (a.main === "fn") return ACT_RULES[a.key].main();
    if (a.main) return a.main;
    const keys = Object.keys(a.train);
    return keys.length ? keys.reduce((x, y) => (a.train[y] > a.train[x] ? y : x)) : "execution";
  }
  function actLocked(a) {
    if (a.requires && !ACT_RULES[a.key].requires()) return a.req_text || "Not available yet.";
    const need = Math.max(a.min_money, a.cost < 0 ? -a.cost : 0);
    if (S.money < need) return "Your family can't afford this right now.";
    return null;
  }
  const HABIT_DRIFT = {
    screen_time: () => low("self_control"),
    sns_scroll: () => low("self_control") * (S.habits.digital_detox ? 0.3 : 1),
    shorts_binge: () => low("self_control") * (S.habits.digital_detox ? 0.3 : 1),
    all_nighter: () => ((S.band_ctx.stress || 0) >= 4 || hasFlag("comparison") ? 1.8 : 1) * (S.habits.regular_sleep ? 0.4 : 1),
    overspending: () => low("self_control") * (S.fame >= 20 ? 1.4 : 1),
    procrastination: () => low("grit") * (S.habits.sns_scroll || S.habits.shorts_binge ? 1.4 : 1),
    avoid_challenges: () => low("self_efficacy") * low("adventurous"),
    late_gaming: () => ((S.band_ctx.acts || []).includes("online_gaming") ? low("self_control") : 0),
    drinking: () => low("self_control"),
    smoking: () => low("self_control"),
  };
  const HAP_RULES = {
    scholarship: () => academicScore() >= 65 || hasFlag("award"),
    research_invite: () => hasFlag("contest_win"),
    collab_offer: () => did("content"),
    scouted: () => hasFlag("audition_callback") || (did("content", 2) && S.fame >= 15) || (hasFlag("award") && bestArts() >= 70),
    model_scout: () => peer("looks") >= 65 && peer("physique") >= 60 && (did("sports_club") || did("dance_crew")),
    injury: () => inBand("sport") || (S.band_ctx.over || 0) > 0,
    club_conflict: () => inBand("club"),
    cyberbullying: () => inBand("content") || S.habits.sns_scroll || S.fame >= 20,
    burnout: () => (S.band_ctx.stress || 0) >= 5,
    comparison: () => !!S.habits.sns_scroll,
    missed_chance: () => !!S.habits.procrastination,
    went_viral: () => inBand("content"),
    sponsorship: () => hasFlag("viral") && inBand("content"),
    popular_club: () => inBand("club"),
    trainee_offer: () => hasFlag("scouted") || hasFlag("audition_callback"),
    invest_win: () => bandHas("investing"), invest_loss: () => bandHas("investing"),
    startup_hit: () => bandHas("startup"), startup_fail: () => bandHas("startup"),
  };
  const HAP_P = { went_viral: () => ((S.act_count.content || 0) < 2 ? 0.15 : 0.35) };
  function hapChance(h) {
    let p = h.p === "fn" ? HAP_P[h.key]() : h.p;
    for (const [k, d] of Object.entries(h.weights)) p *= d > 0 ? 0.5 + trait(k) / 100 : 1.5 - trait(k) / 100;
    if (h.kind === "good") p *= 0.6 + trait("lucky") / 125;
    else if (h.kind === "bad") p *= 0.6 + trait("unlucky") / 125;
    else if (h.kind === "mixed") p *= 0.8 + (trait("lucky") + trait("opportunist")) / 500;
    return Math.min(0.9, p);
  }

  function timeBudget(band) {
    if (!(band in D.BAND_TIME)) return adultTimeBudget();
    let t = D.BAND_TIME[band];
    if ((band === "D" || band === "E") && D.HEAVY_SCHOOL_FLAGS.some(hasFlag)) t -= 1;
    return t;
  }
  // between jobs you have the most free time of your adult life
  const adultTimeBudget = () => ({ university: 5, leave: 6, military: 1, working: 3, dropout: 5, jobless: 7, business: 2, retired: 5, exam_prep: 2, law_school: 3 })[S.life_stage] ?? 4;
  const badHabitTime = () => 0;   // bad habits come and go on their own (driftHabits); they no longer take planned time (2026-12-02)
  const fatigueCapacity = () => 3 + peer("stamina") / 25;
  function availableActivities(band) {
    const [, a0, a1] = bandInfo(band);
    return D.ACTIVITIES.filter((a) => a.min_age <= a1 && a.max_age >= a0).map((a) => a.key);
  }
  function availableHabits(band) {
    const [, a0, a1] = bandInfo(band);
    return D.HABITS.filter((h) => h.good && h.min_age <= a1 && h.max_age >= a0).map((h) => h.key);
  }
  function planNumbers(band, acts, habs) {
    let t = badHabitTime(), f = 0, s = 0, m = 0;
    for (const k of acts) { const a = ACTS[k]; t += a.time; f += a.fatigue; s += a.stress; m += a.cost; }
    for (const k of habs) { const h = HABITS[k]; t += h.time; f += h.fatigue; }
    for (const k of Object.keys(S.habits)) if (!HABITS[k].good) f += HABITS[k].fatigue;
    return { time: t, fatigue: f, stress: s, money: m };
  }
  function setPlan(band, choice) {
    const lines = [];
    S.plan[band] = (choice.acts || []).slice();
    S.current_band = band;
    const wanted = new Set(choice.habits || []);
    for (const k of Object.keys(S.habits)) if (HABITS[k].good && !wanted.has(k)) delete S.habits[k];
    for (const k of wanted) if (!S.habits[k]) { S.habits[k] = true; if (k === "reading_daily") setFlag("readinghabit"); }
    for (const k of choice.quit || []) {
      const p = 0.25 + (trait("self_control") + trait("grit")) / 250;
      const name = HABITS[k].name;
      if (R.random() < p) {
        delete S.habits[k]; changeTrait("self_control", 2); changeTrait("self_efficacy", 1);
        lines.push(L(`You manage to quit: ${name}. It wasn't easy.`));
      } else { changeTrait("self_efficacy", -1); lines.push(L(`You try to quit (${name}), but it pulls you back in.`)); }
    }
    return lines;
  }

  function activityQuality(a) {
    let q = (peer(actMain(a)) - 50) / 100;
    q += (trait("lucky") - trait("unlucky")) / 300;
    q += (trait("self_efficacy") - 50) / 400;
    q += (trait("perfectionism") - 50) / 400;
    if (did(a.key)) q += (trait("grit") - 50) / 300;
    if (a.tags.includes("competition")) q += (trait("competitive") - 50) / 300 + (trait("clutch") - 50) / 400;
    if (a.tags.includes("risky")) q += R.gauss(0, 0.15) * (trait("adventurous") / 50);
    q += R.gauss(0, 0.3);
    return q >= 0.35 ? "great" : q <= -0.3 ? "poor" : "ok";
  }
  function adversityGrowth() {
    const p = 0.3 + trait("bounce_back") / 200 + trait("positivity") / 400 - trait("pessimism") / 400;
    if (R.random() < p) {
      const s = applyEffects({ resilience: 3, adaptability: 2, bounce_back: 2, risk_dodge: 1 });
      S.growth_count++;
      return [L("It took a while, but you came out of it stronger.", s)];
    }
    return [];
  }
  function resolveActivity(a) {
    const lines = [];
    const t = activityQuality(a), name = a.name;
    const eff = scaled(a.train, D.TIER_MULT[t]);
    if (S.goal === "athlete") for (const k of D.ATHLETE_DREAM_ATTRS) if (eff[k] > 0) eff[k] = Math.round(eff[k] * D.ATHLETE_DREAM_BOOST);   // a dream to play gives practice an edge
    Object.assign(eff, a.other);
    if (a.cost) eff.money = (eff.money || 0) + a.cost;
    const first = !did(a.key);
    const sc = S.band_ctx.scale || 1;
    const summary = applyEffects(eff, sc, sc);
    S.act_count[a.key] = (S.act_count[a.key] || 0) + 1;
    if (a.unlock) setFlag(a.unlock);
    const comp = a.tags.includes("competition");
    if (comp && t === "great") {
      const extra = applyEffects({ self_efficacy: 3, competitive: 1, relationships: -2, fame: 2 });
      setFlag("award");
      if (a.key === "academic_contest") setFlag("contest_win");
      if (a.key === "idol_audition") {
        setFlag("audition_callback");
        lines.push(L(`${name}: you make the final round, and an agency asks for your number.`, extra));
      } else lines.push(L(`${name}: you win! A trophy, a certificate, and a rival who won't forget you.`, extra));
      if (trait("clutch") >= 60) traitSign("clutch");
      if (trait("competitive") >= 60) traitSign("competitive");
    } else if (comp && t === "poor") {
      const extra = applyEffects({ self_efficacy: -1, happiness: -2 });
      lines.push(L(`${name}: you're knocked out early. It stings.`, extra));
      lines.push(...adversityGrowth());
    } else if (t === "great") {
      applyEffects({ self_efficacy: 1 });
      lines.push(L(`${name}: it clicked. You got far more out of it than expected.`, summary));
      if (trait("lucky") >= 60) traitSign("lucky");
    } else if (t === "poor") {
      applyEffects({ happiness: -1 });
      lines.push(L(`${name}: a struggle. You got less out of it than you hoped.`, summary));
    } else if (first) lines.push(L(`${name}: steady progress.`, summary));

    const m = actMain(a);
    if (first && S.potential[m] >= 80 && (S.insight[m] || 0) < 3 && R.random() < 0.5 * (0.5 + trait("curiosity") / 100)) {
      S.seen[m] = true; S.insight[m] = 3; applyEffects({ [m]: 4 });
      lines.push(L(`Turns out you're a natural at ${LABELS[m].toLowerCase()}. Nobody saw that coming.`));
    }
    if (a.side && R.random() < a.side[0]) lines.push(L(a.side[2], applyEffects(a.side[1])));
    return lines;
  }
  function fireHappening(h) {
    const lines = [];
    S.event_log.push([S.player_age, h.key]);
    if (h.unlock) setFlag(h.unlock);
    if (h.kind === "bad") {
      if (R.random() < trait("risk_dodge") / 300) {
        traitSign("risk_dodge");
        return [L(`${h.title} — almost. A close call; you walk away without a scratch.`)];
      }
      let neg = (1 - trait("bounce_back") / 250) * (1 + (trait("pessimism") - trait("positivity")) / 200);
      const helped = R.random() < trait("benefactor") / 220;
      if (helped) neg *= 0.5;
      lines.push(L(h.text, applyEffects(h.effects, 1, neg)));
      if (helped) {
        traitSign("benefactor"); changeTrait("people_luck", 1);
        lines.push(L("Someone steps in to help — a neighbour, a teacher, a stranger. It makes all the difference."));
      }
      if (trait("unlucky") >= 60) traitSign("unlucky");
      lines.push(...adversityGrowth());
    } else {
      lines.push(L(h.text, applyEffects(h.effects)));
      if (h.kind === "good" && trait("lucky") >= 60) traitSign("lucky");
    }
    if (h.sign && trait(h.sign) >= 60) traitSign(h.sign);
    return lines;
  }
  function rollHappenings(age) {
    const done = new Set(S.event_log.map((e) => e[1]));
    const pool = R.shuffle(D.HAPPENINGS.filter((h) => h.min_age <= age && h.max_age >= age - 3
      && !(h.once && done.has(h.key)) && !(h.requires && !HAP_RULES[h.key]())));
    const lines = []; let fired = 0;
    for (const h of pool) {
      if (fired >= D.MAX_EVENTS_PER_BAND) break;
      if (R.random() < hapChance(h) * (S.band_ctx.scale || 1)) { lines.push(...fireHappening(h)); fired++; }
    }
    return lines;
  }
  function driftHabits(age) {
    const lines = []; let n = 0;
    // good habits grow out of your traits (no longer chosen in the planner, 2026-12-02), and can lapse
    for (const h of D.HABITS) {
      if (!h.good || !(h.min_age <= age && h.max_age >= age - 3)) continue;
      const tr = D.GOOD_HABIT_TRAITS[h.key] || "self_control", lean = trait(tr) / 100;
      if (S.habits[h.key]) {
        if (R.random() < 0.08 * (1.2 - lean)) { delete S.habits[h.key]; lines.push(L(`A good habit slips away: ${h.name}.`)); }
      } else if (n < 3 && R.random() < 0.3 * lean + 0.05) {
        S.habits[h.key] = true; n++; if (h.key === "reading_daily") setFlag("readinghabit");
        lines.push(L(`A good habit takes root, almost by itself: ${h.name}.`));
      }
    }
    // bad habits you have can fade by themselves — more easily with self-control and grit
    for (const k of Object.keys(S.habits)) {
      if (HABITS[k].good) continue;
      if (R.random() < 0.15 + (trait("self_control") + trait("grit")) / 500) {
        delete S.habits[k];
        lines.push(L(`Without quite noticing, you've let go of a habit: ${HABITS[k].name}.`));
      }
    }
    for (const h of D.HABITS) {
      if (h.good || S.habits[h.key] || !(h.min_age <= age && h.max_age >= age - 3)) continue;
      const p = h.drift * (h.drift_mod ? HABIT_DRIFT[h.key]() : 1);
      if (n < 2 && R.random() < p) {
        S.habits[h.key] = true; n++;
        lines.push(L(`Somewhere along the way, a habit crept in: ${h.name.charAt(0).toLowerCase() + h.name.slice(1)}.`));
      }
    }
    return lines;
  }
  function runLifeBand(band, age) {
    const acts = S.plan[band] || [];
    const n = planNumbers(band, acts, []);   // habits no longer take planned time: they come and go with your traits
    let stress = n.stress + Math.max(0, Math.trunc((trait("perfectionism") - 60) / 15));
    stress += acts.filter((k) => ACTS[k].tags.includes("competition") && trait("competitive") >= 65).length;
    const over = Math.max(0, n.fatigue - fatigueCapacity());
    const [, a0, a1] = bandInfo(band);
    const scale = D.BAND_INFO[band] ? 1 : Math.max(0.3, (a1 - a0 + 1) / 4);
    S.band_ctx = { acts: acts.slice(), stress, over, scale };
    const lines = [];
    for (const k of acts) lines.push(...resolveActivity(ACTS[k]));
    for (const k of Object.keys(S.habits).sort()) applyEffects(HABITS[k].effects, scale, scale);
    if (over > 0) lines.push(L("You were stretched too thin these years — always tired, always behind.", applyEffects({ health: -3 * over, happiness: -2 * over })));
    if (stress > 0) { const hit = stress * 1.5 * (1 - trait("bounce_back") / 150); if (hit >= 1) applyEffects({ happiness: -hit }); }
    lines.push(...rollHappenings(age));
    lines.push(...driftHabits(age));
    return lines;
  }

  // ================================================================ UNIVERSITY ADMISSIONS (university.rpy)
  const recordScore = () => spread(0.5 * S.career + 0.25 * A("willpower") + 0.25 * A("planning")) + eduBonus("record");
  const militaryScore = () => 0.7 * academicScore() + 0.3 * spread(0.4 * A("stamina") + 0.3 * A("courage") + 0.3 * A("willpower"));
  const teacherScore = () => 0.85 * academicScore() + 0.15 * spread(0.5 * A("communication") + 0.5 * A("sensitivity"));
  const UNI_RULES = {
    uni_medical_local: { visible: () => !hasFlag("out_of_school") },
    uni_womens: { visible: () => S.player_gender === "female" },
    uni_womens_top: { visible: () => S.player_gender === "female" },
    uni_institute: { requires: needAttr(["math_science", 60]) },
    uni_military: { requires: needAttr(["stamina", 50], ["courage", 45]) },
    uni_arts: { requires: needArts(50), effects: () => ({ [bestArtsKey()]: 6, creativity: 3, career: 4 }) },
    uni_arts_national: { requires: needArts(80), effects: () => ({ [bestArtsKey()]: 8, creativity: 3, career: 8, fame: 1 }) },
    uni_music: { requires: needArts(60, D.UNIVERSITIES.find((u) => u.key === "uni_music").arts_keys), effects: () => ({ musicality: 6, singing: 3, career: 5 }) },
    uni_fine_art: { requires: needArts(60, D.UNIVERSITIES.find((u) => u.key === "uni_fine_art").arts_keys), effects: () => ({ creativity: 6, expressiveness: 3, career: 5 }) },
    uni_performing: { requires: needArts(60, D.UNIVERSITIES.find((u) => u.key === "uni_performing").arts_keys), effects: () => ({ acting: 4, dance: 3, expressiveness: 3, career: 5 }) },
    uni_sports_seoul: { requires: needAttr(["athleticism", 62], ["stamina", 55]) },
    uni_sports_regional: { requires: needAttr(["athleticism", 52]) },
    uni_sports: { requires: () => (hasFlag("student_athlete") || hasFlag("sports_hs") || S.schools.middle === "mid_athlete" ? null : "Needs a competition record (student-athlete, or a sports middle or high school).") },
    uni_abroad: { requires: needAttr(["language", 65]) },
  };
  function uniBlocked(key) {
    const u = UNIS[key];
    if (u.min_money && S.money < u.min_money) return "Your family can't afford this.";
    return UNI_RULES[key]?.requires ? UNI_RULES[key].requires() : null;
  }
  const uniOptions = () => D.UNIVERSITIES.filter((u) => (UNI_RULES[u.key]?.visible ? UNI_RULES[u.key].visible() : true)).map((u) => u.key);
  function luckLine(luck) {
    if (luck >= 4) return "It was the best exam season of your life. Everything you studied showed up.";
    if (luck >= 1) return "A solid year. A couple of lucky guesses went your way.";
    if (luck > -1) return "About what you expected — no miracles, no disasters.";
    if (luck > -4) return "A rough exam day. You blanked on a question you knew cold.";
    return "Everything went wrong: a cold, a sleepless night, a section that fell apart.";
  }
  function leaveUniversity() {   // bansu: you withdraw, and your old school's marks on you go with it
    const u = UNIS[S.schools.university];
    if (u) for (const f of u.flags) delete S.flags[f];
    S.schools.university = null; S.bansu_gpa_hit = 0;
  }
  function enrollUniversity(key) {
    const u = UNIS[key];
    S.schools.university = key;
    for (const f of u.flags) setFlag(f);
    const eff = u.effects === "fn" ? UNI_RULES[key].effects() : { ...u.effects };
    if (u.cost) eff.money = (eff.money || 0) + u.cost;
    changeStats(eff);
  }

  // ================================================================ ADMISSIONS v2 (admissions.rpy)
  // Each application is a university + a major + a track. Susi before the Suneung
  // (school record / review / essay / practical, with Suneung minimums), jeongsi after.
  const topFraction = (score) => 1 - normalCdf((score - D.ACAD_MU) / D.ACAD_SD);
  function naesinFromTop(t) {
    const P = D.NAESIN_POINTS;
    for (let i = 0; i < P.length - 1; i++) {
      const [t0, g0] = P[i], [t1, g1] = P[i + 1];
      if (t <= t1) return g0 + (g1 - g0) * (t - t0) / (t1 - t0);
    }
    return 5;
  }
  // naesin: half academic ability, half steady work (school record), on the academic scale
  const recordAcad = () => D.ACAD_MU + D.ACAD_SD * ((0.5 * (recordScore() - D.RECORD_SHIFT) + 0.5 * academicScore()) - D.NAESIN_MU) / D.NAESIN_SD;
  function computeNaesin() {
    if (hasFlag("out_of_school")) { S.naesin = null; return; }
    S.naesin = Math.round(naesinFromTop(Math.max(0, Math.min(1, topFraction(recordAcad())))) * 100) / 100;
  }
  const naesinFor = (score) => naesinFromTop(Math.max(0, Math.min(1, topFraction(score))));
  const essayScore = () => D.ACAD_MU + D.ACAD_SD * (spread(0.35 * A("language") + 0.35 * A("reasoning") + 0.3 * A("intelligence")) - D.ESSAY_MU) / D.ESSAY_SD + eduBonus("acad") * 0.5;
  function reviewBonus() {
    let b = 0;
    if (hasFlag("award")) b += 3;
    if (hasFlag("contest_win")) b += 2;
    if (did("club_leader") || did("student_council")) b += 2;
    if (did("volunteer")) b += 1;
    return b;
  }
  const majorCut = (uni, major) => UNIS[uni].cutoff + (D.MAJOR_CUT[major] || 0);
  const suneungBase = () => academicScore() + (A("resilience") - 50) * 0.1;
  function areaDevs() {
    const vals = D.SUNEUNG_AREAS.map(([, , ws]) => Object.entries(ws).reduce((a, [k, w]) => a + w * A(k), 0));
    const m = vals.reduce((a, b) => a + b, 0) / vals.length;
    return vals.map((v) => 1.6 * (v - m));
  }
  const gradeFromScore = (s) => { const t = topFraction(s); return 1 + D.SUNEUNG_CUM.filter((c) => t > c).length; };
  function sitSuneung() {
    const luck = R.gauss((trait("clutch") - 50) / 12.5, D.UNI_LUCK_SD);
    if (luck > 3 && trait("clutch") >= 60) traitSign("clutch");
    const comp = suneungBase() + luck;
    const grades = areaDevs().map((d) => gradeFromScore(comp + d + R.gauss(0, D.AREA_NOISE_SD)));
    S.suneung = { score: comp, grades, luck };
    return luck;
  }
  // What mock exams suggest, before the real thing (no exam-day luck).
  const mockGrades = () => { const b = suneungBase() + (trait("clutch") - 50) / 12.5; return areaDevs().map((d) => gradeFromScore(b + d)); };
  const minimumMet = (min, grades) => !min || grades.slice().sort((a, b) => a - b).slice(0, min[0]).reduce((a, b) => a + b, 0) <= min[1];
  const minimumText = (min) => (min[0] === 4 ? `all four Suneung areas` : `best ${min[0]} Suneung areas`) + ` add up to ${min[1]} or lower`;
  function firstStage(uni, track) {   // [score, noise sd, extra bar]
    const u = UNIS[uni];
    if (track === "record") return [recordAcad(), 2.5, 1];
    if (track === "review") {
      const base = u.score === "science" ? scienceScore() : u.score === "teacher" ? teacherScore() : academicScore();
      return [0.55 * base + 0.45 * recordAcad() + reviewBonus(), 3, 0];
    }
    if (track === "essay") return [essayScore(), 5, 3];
    if (track === "practical") return [u.score === "arts" ? 0.7 * artsScore(u.arts_keys) + 0.3 * academicScore() : athleticScore(), 3, 0];
    if (track === "academy") return [militaryScore(), 3, 0];
    if (track === "overseas") return [0.5 * academicScore() + 0.5 * languageScore(), 3, 0];
    return [999, 1, 0];
  }
  function stage1Chance(uni, major, track) {
    if (UNIS[uni].score === "open") return 1;
    const [s, sd, extra] = firstStage(uni, track);
    return openDoor(uni, normalCdf((s - majorCut(uni, major) - extra) / sd));
  }
  // extra chance where seats outnumber applicants (admissions.rpy OPEN_DOOR)
  const openDoor = (uni, p) => { const f = D.OPEN_DOOR[uni] || 0; return f + (1 - f) * p; };
  const trackMin = (uni, track) => (D.UNI_TRACKS[uni] || {})[track] || null;
  function susiTracks(uni) {   // [{track, min, blocked}]
    return Object.entries(D.UNI_TRACKS[uni] || {}).map(([track, min]) => ({
      track, min, blocked: S.naesin === null && (track === "record" || track === "review") ? "Needs a high school transcript." : null }));
  }
  function jeongsiScore(uni) {
    const u = UNIS[uni], comp = S.suneung.score;
    if (u.score === "arts") return 0.7 * artsScore(u.arts_keys) + 0.3 * comp;
    if (u.score === "athletic") return 0.6 * athleticScore() + 0.4 * comp;
    if (u.score === "teacher") return comp + (teacherScore() - academicScore());
    if (u.score === "open") return 999;
    return comp;
  }
  const jeongsiChance = (uni, major) => openDoor(uni, normalCdf((jeongsiScore(uni) - majorCut(uni, major)) / D.UNI_NOISE_SD));
  const jeongsiOptions = () => uniOptions().filter((k) => !D.NO_JEONGSI.includes(k));
  // After the Suneung: every university and major you qualify for, and the route that gets you there.
  // A place is open when your best route's chance clears ADMIT_SURE; choosing it means you're in.
  function admissionRoute(uni, major) {
    let best = null;
    for (const t of susiTracks(uni)) {
      if (t.blocked) continue;
      const p = stage1Chance(uni, major, t.track) * (minimumMet(t.min, S.suneung.grades) ? 1 : 0);
      if (!best || p > best.p) best = { track: t.track, p };
    }
    if (!D.NO_JEONGSI.includes(uni)) { const p = jeongsiChance(uni, major); if (!best || p > best.p) best = { track: "regular", p }; }
    return best || { track: "regular", p: 0 };
  }
  function admissionChoices() {   // [{uni, open, route, majors: [{major, route, open}]}]
    return uniOptions().map((u) => {
      if (uniBlocked(u)) return { uni: u, open: false, why: uniBlocked(u), majors: [] };
      const majors = majorsFor(u).map((m) => { const r = admissionRoute(u, m); return { major: m, route: r, open: UNIS[u].score === "open" || r.p >= D.ADMIT_SURE }; });
      const open = majors.filter((x) => x.open).sort((a, b) => b.route.p - a.route.p);
      return { uni: u, open: open.length > 0, route: open.length ? open[0].route : null, majors };
    });
  }
  const suneungTop = () => topFraction(S.suneung.score);
  // "about the top 12%" for good results, "better than about 30%" for the rest
  const suneungRankText = () => { const t = suneungTop(); return t <= 0.5 ? `about the top ${Math.max(1, Math.round(t * 100))}% of test takers` : `better than about ${Math.max(1, Math.round((1 - t) * 100))}% of test takers`; };
  const majorFit = (m) => { const v = majorAptitude(m); return v >= 62 ? "strong fit" : v >= 45 ? "fair fit" : "weak fit"; };

  // ================================================================ COSMETIC SURGERY (cosmetic.rpy)
  const cosmeticNeed = (k) => D.COSMETIC_OPTIONS[k][2] + D.COSMETIC_RESERVE;
  const cosmeticAffordable = (k) => S.money >= cosmeticNeed(k);
  function cosmeticTrip(k) {
    S.cosmetic_goal = null;
    return L("You spend the money on a trip instead: two weeks, one backpack, no regrets.", applyEffects({ happiness: 5, money: -Math.floor(D.COSMETIC_OPTIONS[k][2] / 2) }));
  }
  function haveCosmetic(k) {
    const [, , cost, bonus, risk, hurt] = D.COSMETIC_OPTIONS[k];
    setFlag("cosmetic_" + k);
    markScene("surgery");
    S.cosmetic_done = (S.cosmetic_done || []).concat([k]);
    const poor = R.random() < risk;
    S.attr_bonus.looks = (S.attr_bonus.looks || 0) + (poor ? Math.floor(bonus / 2) : bonus);
    recompute(S.eval_age);
    if (poor) return L("The result isn't what you hoped for. It takes months to settle, and you wonder whether it was worth it.",
      applyEffects({ money: -cost, health: -hurt - 2, happiness: -5, self_efficacy: -1 }));
    return L("The swelling goes down. Looking in the mirror, you feel a little more like yourself.",
      applyEffects({ money: -cost, health: -hurt, happiness: 3, self_efficacy: 2 }));
  }

  // ================================================================ LIFESPAN (adult.rpy)
  // The natural death age is never shown to the player.
  const currentActs = () => S.plan[S.current_band] || [];
  const lifeMean = () => D.LIFE_EXPECTANCY[S.player_gender] ?? 83.5;
  function rollLifespan() {
    S.natural_death_age = lifeMean() + (D.NATURAL_OFFSET[S.player_gender] ?? 6.5) + R.gauss(0, 6) + (S.potential.constitution - 72) / 4;
    S.lifespan_adj = 0;
  }
  function deathAge() {
    const m = lifeMean();
    return Math.max(m - D.LIFESPAN_WINDOW, Math.min(m + D.LIFESPAN_WINDOW, S.natural_death_age + S.lifespan_adj));
  }
  function updateLifespan() {
    let d = -0.03; const hb = S.habits;
    if (hb.smoking) d -= 0.12;
    if (hb.drinking) d -= 0.08;
    if (hb.all_nighter) d -= 0.05;
    if (hb.exercise_daily) d += 0.05;
    if (hb.regular_sleep) d += 0.02;
    if (hb.checkups) d += 0.02;
    if (S.health < 30) d -= 0.1; else if (S.health > 70) d += 0.02;
    if (S.happiness < 25) d -= 0.03;
    S.lifespan_adj += d;
  }
  function hazard(cause, age) {
    const t = S.traits, hb = S.habits;
    const luck = 0.7 + t.unlucky / 125, sex = S.player_gender === "male" ? 1.5 : 0.7;
    let p;
    if (cause === "cancer") {
      p = Math.min(0.06, 0.0025 * Math.exp((age - 45) * 0.09)) * sex;
      if (hb.smoking) p *= 2.5;
      if (hb.drinking) p *= 1.4;
      if (hb.exercise_daily) p *= 0.85;
      if (S.potential.constitution < 60) p *= 1.4;
      return p * luck;
    }
    if (cause === "cardio") {
      p = Math.min(0.05, 0.0006 * Math.exp((age - 45) * 0.1)) * sex;
      if (hb.smoking) p *= 2;
      if (hb.drinking) p *= 1.3;
      if (hb.exercise_daily) p *= 0.7;
      if (hb.all_nighter) p *= 1.3;
      if (S.health < 40) p *= 1.3;
      return p * luck;
    }
    if (cause === "traffic") {
      p = 0.0002 * (age < 30 ? 1.5 : age >= 70 ? 1.3 : 1) * sex;
      if (hb.drinking) p *= 1.6;
      p *= (0.7 + t.adventurous / 125) * (1.4 - t.risk_dodge / 100);
      return p * luck;
    }
    if (cause === "rare") return 0.00003 * (S.potential.constitution < 55 ? 2 : 1) * luck;
    if (cause === "extreme") {
      if (!currentActs().includes("extreme_sports")) return 0;
      return 0.001 * (0.7 + t.adventurous / 125) * (1.4 - t.risk_dodge / 100);
    }
    return 0;
  }
  function checkMortality(age) {
    if (age >= deathAge()) return { lines: [], cause: "natural" };
    const lines = [];
    for (const cause of ["traffic", "extreme", "rare", "cardio", "cancer"]) {
      if (R.random() >= hazard(cause, age)) continue;
      let s = D.SURVIVAL[cause] + (S.health - 50) / 250;
      if (cause === "cancer" && S.habits.checkups) s += 0.25;
      if (cause === "traffic" || cause === "extreme") s += trait("risk_dodge") / 400;
      s += trait("benefactor") / 600;
      if (R.random() < Math.min(0.95, s)) {
        const summ = applyEffects(D.SERIOUS_HIT);
        S.lifespan_adj -= 2;
        S.event_log.push([age, "survived_" + cause]);
        markScene("hospital_bed");
        lines.push(L(D.CAUSES[cause][2], summ));
        lines.push(...insurancePayout(cause === "cancer" ? "cancer" : "hospital"));
        lines.push(...adversityGrowth());
      } else return { lines, cause };
    }
    return { lines, cause: null };
  }

  // ================================================================ MILITARY
  const militaryPending = () => S.player_gender === "male" && !S.military_done && !S.military_left;
  const militaryForced = () => militaryPending() && S.player_age >= D.DEFER_LIMIT_AGE;
  function startService() {
    markScene("enlist");
    // army service by enlistment year (Ministry of National Defense white papers), counted in 6-month terms
    const y = calendarYear(), era = D.ARMY_MONTHS_BY_YEAR.find(([before]) => y < before), months = era ? era[1] : 18;
    S.military_left = era ? Math.round(months / 6) : D.MILITARY_SEMESTERS;
    S.military_kind = peer("constitution") < 8 ? "social" : "army";
    S.pre_military_stage = S.life_stage;
    S.life_stage = "military";
    return S.military_kind === "social"
      ? "Your health check grades you for alternative service: you'll serve as a social service agent at a public office."
      : months > 18 ? `You get your hair cut short and report to the training centre. Army service in your time lasts ${months} months.`
      : "You get your hair cut short and report to the training centre. For the next eighteen months, you belong to the army.";
  }
  function serveSemester() {
    S.military_left -= 1;
    const visit = S.military_kind !== "social" && S.military_left > 0 && R.random() < 0.25;
    applyEffects(S.military_kind === "social"
      ? { execution: 2, communication: 2, adaptability: 2, happiness: -2, money: 1 }
      : { stamina: 4, physique: 3, willpower: 3, resilience: 3, adaptability: 2, leadership: 1, happiness: -3, relationships: -1, network: 1, money: 1 });
    if (S.military_left > 0) {
      if (!visit) return [];
      const p = love().partner;
      markScene("army_visit", { alt: !!p });
      return [L(p ? `Visiting day at the base: ${p.name} brings fried chicken and a letter you read three times after they leave.` : "Visiting day at the base: your family brings fried chicken and your mother's side dishes. Two hours go by in ten minutes.", applyEffects({ happiness: 3 }))];
    }
    S.military_done = true; setFlag("served");
    S.life_stage = S.pre_military_stage && S.pre_military_stage !== "military" ? S.pre_military_stage : "working";
    if (S.life_stage === "university") S.uni_on_leave = 0;
    if (love().partner) markScene("hug", { carry: true });
    return [L("Discharged. The first morning you wake up without a bugle, you don't know what to do with yourself.")];
  }

  // ================================================================ UNIVERSITY LIFE
  // pharmacy is only taught at the most selective universities in this game (places are few)
  const majorsFor = (uni) => (D.UNI_MAJORS[uni] || D.GENERAL_MAJORS).filter((m) => m !== "pharmacy" || D.PHARMACY_UNIS.includes(uni));
  const majorName = (m) => D.MAJORS[m][0];
  const requiredSemesters = (uni) => (uni === "uni_medical" || uni === "uni_medical_local" ? 12 : uni === "uni_junior" ? 4 : 8);
  function setupUniversity(major) {
    S.uni_major = major;
    S.uni_required = requiredSemesters(S.schools.university);
    S.semesters_done = 0; S.gpa_points = 0; S.uni_on_leave = 0;
    S.life_stage = "university";
    if (S.schools.university === "uni_military") { S.military_done = true; setFlag("served"); }
  }
  const majorAptitude = (m = S.uni_major) => { const keys = D.MAJORS[m][1]; return keys.reduce((a, k) => a + peer(k), 0) / keys.length; };
  const gpa = () => (S.semesters_done ? S.gpa_points / S.semesters_done : 0);
  function semesterGpa() {
    let g = D.GPA_BASE + (majorAptitude() - 50) / 35 + (peer("willpower") - 50) / 100;   // GPA_BASE ≈ a typical Korean university average
    g -= 0.15 * currentActs().filter((k) => ACTS[k].time >= 2).length;
    g += R.gauss(0, 0.35);
    if (S.bansu_gpa_hit > 0) g -= 0.4;   // a semester spent half on Suneung books
    return Math.max(1, Math.min(4.5, g));
  }
  const LEAVE_OK = {
    working_holiday: () => S.player_age <= 30 && S.money >= 20,
    travel: () => S.money >= 30,
    business: () => S.money >= 25,
  };
  const leaveOk = (k) => (LEAVE_OK[k] ? LEAVE_OK[k]() : true);
  const TRANSFER_LADDER = D.TRANSFER_LADDER;
  function semesterOptions() {
    const uni = S.schools.university, sd = S.semesters_done;
    const opts = [{ label: "Keep studying", value: "continue" }];
    if (uni !== "uni_military") {
      if (sd >= 2 && sd <= 6 && majorsFor(uni).length > 1) opts.push({ label: "Change your major (needs GPA 3.3+)", value: "change_major" });
      if (uni !== "uni_junior" && sd >= 4 && sd <= 5 && !hasFlag("transfer_tried_" + sd)) for (const kind of ["private", "national"]) {
        const tg = transferTarget(kind);
        if (!tg) continue;
        const label = kind === "private" ? `Transfer exam for a private university (pyeonip, mostly English): ${UNIS[tg].name}` : `Transfer exam for a national university (pyeonip: English, your major, and your GPA): ${UNIS[tg].name}`;
        const why = transferWhy();
        opts.push(why ? { label: `${label} — not open: ${why}`, value: "transfer_" + kind, disabled: true } : { label, value: "transfer_" + kind });
      }
      if (militaryPending()) opts.push({ label: "Take military leave and enlist", value: "enlist" });
      // time abroad: open to everyone, but men back from service are short of time before job hunting
      const late = agePressure();
      const abroad = (label, value) => opts.push(late === "closed" ? { label: `${label} — not open: ${D.AGE_PRESSURE_CLOSED}`, value, disabled: true }
        : { label: late === "pressure" ? `${label} — ${D.AGE_PRESSURE_WARN}` : label, value });
      if (sd >= 2 && sd <= 6 && !hasFlag("exchange_student")) abroad("An exchange semester abroad", "exchange");
      if (sd >= 1 && S.trip_year !== S.player_age) abroad("Keep studying, and go backpacking in the break", "break_trip");
      for (const k of Object.keys(D.LEAVES).sort()) if (leaveOk(k)) {
        if (D.ABROAD_LEAVES.includes(k)) abroad("Leave of absence: " + D.LEAVES[k][0], "leave_" + k);
        else opts.push({ label: "Leave of absence: " + D.LEAVES[k][0], value: "leave_" + k });
      }
    }
    opts.push({ label: "Drop out", value: "dropout" });
    opts.push({ label: "Drop out and start working right away — jobs that need a 4-year degree stay closed", value: "dropout_work" });
    return opts;
  }
  // men who have done their service come back to campus later, with job hunting close
  function agePressure() {
    if (S.player_gender !== "male" || !S.military_done) return null;
    return S.player_age >= D.AGE_PRESSURE_CLOSED_AGE ? "closed" : S.player_age >= D.AGE_PRESSURE_AGE ? "pressure" : null;
  }
  function pressureCost() { return agePressure() === "pressure" ? applyEffects({ career: -2, happiness: -1 }) : null; }
  function exchangeSemester() {
    setFlag("exchange_student"); markScene("abroad_uni");
    const p = pressureCost();
    const lines = continueSemester();
    lines.unshift(L("An exchange semester abroad: a dorm room with a view of somewhere new, classes in English, and weekend trips on cheap trains.", applyEffects({ language: 4, adaptability: 3, communication: 2, network: 2, happiness: 4, money: -4 })));
    if (p) lines.push(L("Back home, your friends from the army are writing cover letters. You feel the clock ticking.", p));
    return lines;
  }
  function breakTrip() {
    S.trip_year = S.player_age; markScene("backpack");
    const p = pressureCost();
    const lines = continueSemester();
    lines.push(L(R.choice(D.BREAK_TRIPS), applyEffects({ happiness: 3, adaptability: 1, sensitivity: 1, money: -2 })));
    if (p) lines.push(L("Your friends who came back from the army spent the break on certificates and internships.", p));
    return lines;
  }
  // what your classmates are up to while the men of your year are in the army
  function campusYearLines() {
    if (S.life_stage === "military" && S.military_kind !== "social" && R.random() < 0.3) return [L(R.choice(D.ARMY_FEED_LINES), applyEffects({ happiness: -1 }))];
    if (S.life_stage === "university" && S.player_gender === "female" && S.semesters_done >= 2 && S.semesters_done <= 5 && R.random() < 0.2)
      return [L("Half the men in your year are in the army. Your group chat is full of exchange applications, internship plans and cheap flights.")];
    return [];
  }
  function continueSemester() {
    const g = semesterGpa();
    if (S.bansu_gpa_hit > 0) S.bansu_gpa_hit -= 1;
    const first = S.semesters_done === 0 && !hasFlag("bansu_attend");
    S.gpa_points += g; S.semesters_done += 1;
    const eff = { career: 1 };
    for (const k of D.MAJORS[S.uni_major][1]) eff[k] = 2;
    applyEffects(eff);
    const lines = [];
    if (g >= 4.2 && R.random() < 0.5) lines.push(L("Top of your year this semester: a merit scholarship.", applyEffects({ money: 3, self_efficacy: 1 })));
    else if (g < 2.0) lines.push(L(`Academic probation. Your GPA this semester: ${g.toFixed(1)}.`, applyEffects({ happiness: -3, self_efficacy: -1 })));
    if (first) { markScene(R.random() < 0.5 ? "club_fair" : "mt"); lines.unshift(L("Your first semester: the club fair, a freshman MT in the countryside, and a lot of people whose names you forget by morning.", applyEffects({ relationships: 2, happiness: 2 }))); }
    if (S.semesters_done >= S.uni_required) lines.push(...graduate());
    return lines;
  }
  // arts and sports high schools: the competitions that decide so much
  function artsSchoolLines() {
    const lines = [];
    if (hasFlag("arts_hs")) {
      const k = bestArtsKey(), good = peer(k) >= 65;
      lines.push(L(good ? "A national arts competition in your second year: you place. Your teacher frames the certificate for the school hallway." : "A national arts competition in your second year. No prize this time — but you hear the winner, and you know what to work on.",
        applyEffects(good ? { [k]: 3, self_efficacy: 2, happiness: 3 } : { [k]: 2, willpower: 2, happiness: -1 })));
    }
    if (hasFlag("sports_hs")) {
      if (R.random() < 0.2) {
        setFlag("hs_injury");
        lines.push(L("A torn ligament in your final season. Months of rehab, watching your team from the bench, and a long talk about your future.", applyEffects({ health: -5, happiness: -4, athleticism: -2, resilience: 3 })));
      } else {
        const good = peer("athleticism") >= 65;
        lines.push(L(good ? "The National Sports Festival: you win a medal for your province. Scouts start calling the coach." : "The National Sports Festival: you're knocked out early. On the bus home, the team captain says next year is yours.",
          applyEffects(good ? { athleticism: 3, fame: 2, self_efficacy: 2 } : { athleticism: 2, resilience: 2 })));
        if (good) setFlag("student_athlete");
      }
    }
    return lines;
  }
  function graduationShow() {
    const m = S.uni_major;
    if (["music", "fine_arts", "performing_arts", "arts"].includes(m))
      return [L(m === "fine_arts" ? "Your graduation exhibition: four years of work on white walls, and a stranger who stands in front of your piece for a long time." : m === "music" ? "Your graduation recital. Your hands shake for the first bar, and then they don't." : "Your graduation performance: a full house, mostly friends and family, and a standing ovation anyway.", applyEffects({ happiness: 4, expressiveness: 2, career: 2 }))];
    if (m === "sports") return [L("Your last university competition, and then the practical teaching placement at a school. The kids call you 'coach'.", applyEffects({ happiness: 2, leadership: 2, career: 1 }))];
    return [];
  }
  function graduate() {
    setFlag("graduated");
    markScene("graduation");
    const s = applyEffects({ career: 6, happiness: 4, self_efficacy: 2 });
    const lines = graduationShow().concat([L(`Graduation day. A gown, a cap, a photo with your family — a degree in ${majorName(S.uni_major).toLowerCase()}, GPA ${gpa().toFixed(2)} / 4.5.`, s)]);
    if (hasFlag("civil_service_pass")) { takeJob("civil"); return lines; }
    if (S.schools.university === "uni_military") { takeJob("soldier"); lines.push(L("You're commissioned as an officer the same week.")); return lines; }
    if (["medicine", "nursing", "pharmacy"].includes(S.uni_major)) {   // the licensing exam comes right after medical, nursing or pharmacy school
      return lines.concat([passExam({ medicine: "medical", nursing: "nurse", pharmacy: "pharm" }[S.uni_major])]);
    }
    // everyone else applies for jobs at the start of the next year (jobs.rpy)
    S.life_stage = "jobless"; setFlag("job_seeker");
    if (S.schools.university === "uni_junior") {   // a junior college diploma: a transfer into third year of a 4-year university is open, with the grades for it
      if (!transferWhy()) S.life_pending = "junior_transfer";
      else lines.push(L(`A transfer into a 4-year university would need a GPA of ${D.TRANSFER_GPA}+ and strong English. You start looking for work.`));
    }
    lines.push(L("You join the job seekers (chwijunsaeng): applications, aptitude tests, interviews — and a lot of free time."));
    return lines;
  }
  function changeMajor(m) {
    const g = gpa(), p = g >= 3.3 ? 0.6 + (g - 3.3) / 2 : 0;
    if (R.random() < p) {
      S.uni_major = m; S.semesters_done = Math.max(S.semesters_done, 2);
      return [L(`Your request to change majors is approved: ${majorName(m)}.`, applyEffects({ happiness: 2 }))];
    }
    return [L("Your request to change majors is turned down. Places are limited, and your GPA wasn't high enough.", applyEffects({ self_efficacy: -1 }))];
  }
  // pyeonip after four semesters: private universities test mostly English; national universities weigh English, your major and your GPA
  // a transfer needs top grades where you are now and strong English
  function transferWhy() {
    if (gpa() < D.TRANSFER_GPA) return `needs a GPA of ${D.TRANSFER_GPA}+ (yours: ${gpa().toFixed(2)})`;
    if (peer("language") < D.TRANSFER_ENGLISH_PEER) return "needs strong English";
    return null;
  }
  const isNational = (k) => (UNIS[k].flags || []).some((f) => f === "regional_national" || f === "top_uni");
  function transferTarget(kind = "any") {
    const i = TRANSFER_LADDER.indexOf(S.schools.university);
    if (i < 0) return null;
    const above = TRANSFER_LADDER.slice(i + 1).filter((k) => kind === "any" || (kind === "national") === isNational(k));
    return above.length ? above[0] : null;
  }
  function tryTransfer(kind = "any") {
    setFlag("transfer_tried_" + S.semesters_done); markScene("transfer_exam");
    const target = transferTarget(kind), u = UNIS[target];
    const score = kind === "private" ? 0.6 * spread(peer("language")) + 0.25 * academicScore() + 0.15 * (gpa() * 20)
      : kind === "national" ? 0.35 * spread(peer("language")) + 0.3 * spread(majorAptitude()) + 0.35 * (gpa() * 20)
      : 0.45 * academicScore() + 0.35 * spread(peer("language")) + 0.2 * (gpa() * 20);
    const ease = target === "uni_flagship" ? D.TRANSFER_FLAGSHIP_EASE : 0;   // regional national universities take more transfer students
    const p = normalCdf((score - u.cutoff + ease + 6) / 5) + (trait("clutch") - 50) / 400;
    const lines = S.schools.university === "uni_junior" ? [] : continueSemester();
    if (R.random() < p) {
      S.uni_history = (S.uni_history || []).concat([S.schools.university]);
      S.schools.university = target;
      for (const f of u.flags) setFlag(f);
      S.uni_required = requiredSemesters(target);
      if (!majorsFor(target).includes(S.uni_major)) S.uni_major = majorsFor(target)[0];
      S.semesters_done = Math.max(S.semesters_done, 4);
      setFlag("transferred");
      lines.unshift(L(`Transfer accepted! You'll start your third year at: ${u.name}.`, applyEffects({ career: 4, self_efficacy: 3, happiness: 4 })));
    } else lines.unshift(L("The transfer exam doesn't go your way. You stay where you are.", applyEffects({ self_efficacy: -1, happiness: -2 })));
    return lines;
  }
  function startLeave(kind) {
    S.life_stage = "leave"; S.leave_kind = kind; S.uni_on_leave = 2;
    markScene(kind === "working_holiday" || kind === "travel" ? "backpack" : "admin");
    setFlag("took_leave");
    if (D.ABROAD_LEAVES.includes(kind)) pressureCost();
    return leaveSemester();
  }
  function leaveSemester() {
    applyEffects(D.LEAVES[S.leave_kind][1]);
    S.uni_on_leave -= 1;
    const lines = [];
    if (S.uni_on_leave > 0) return lines;
    const k = S.leave_kind;
    if (k === "working_holiday") { setFlag("working_holiday"); lines.push(L("A year of farm shifts, café jobs and new friends from everywhere. Your English is a different language now.")); }
    else if (k === "travel") { setFlag("world_travel"); lines.push(L("Thirty countries on a shoestring. You come back thinner, broker and a little different.")); }
    else if (k === "business") {
      const q = (peer("strategy") + peer("execution")) / 200 + (trait("lucky") - trait("unlucky")) / 300 + R.gauss(0, 0.2);
      if (q > 0.65) { setFlag("business_success"); lines.push(L("Your little business actually works. Customers, revenue, a reason to keep going.", applyEffects({ money: 14, fame: 3, self_efficacy: 3, career: 4 }))); }
      else { setFlag("business_failed"); lines.push(L("The business doesn't survive the year. You learn more from it than from any class.", applyEffects({ money: -6, self_efficacy: -2 }))); lines.push(...adversityGrowth()); }
    } else if (k === "exam_prep") {
      if (R.random() < normalCdf((0.5 * peer("memory") + 0.5 * peer("willpower") - 62) / 8)) {
        setFlag("civil_service_pass");
        lines.push(L("You pass the civil service exam. A stable job waits after graduation.", applyEffects({ career: 8, self_efficacy: 3, happiness: 4 })));
      } else lines.push(L("You miss the civil service cut-off by a few points.", applyEffects({ self_efficacy: -2, happiness: -3 })));
    } else lines.push(L("A year off. You come back rested."));
    S.life_stage = "university";
    return lines;
  }
  function dropOutToWork() {
    markScene("admin"); S.life_stage = "jobless"; setFlag("dropped_out"); setFlag("job_seeker");
    return [L("You hand in the withdrawal form and start sending out applications the same week. Without a 4-year degree, some doors are closed — you'll see which ones.", applyEffects({ happiness: -1, career: -2, money: 1 }))];
  }
  // a year of Suneung study for a retake (jaesu) or from a university seat (bansu): where you study and what you pay for decide how much sticks
  function studyYear(mode, place, inkang) {
    const P = D.STUDY_PLACES[place];
    let mult = P[2] + (inkang ? D.INKANG[1] : 0);
    if (place === "home") mult = 0.35 + trait("self_control") / 200 + (inkang ? D.INKANG[1] : 0);   // at home it's all self-control
    if (mode === "attend") mult *= 0.6;
    const gain = (n) => Math.max(1, Math.round(n * mult));
    const eff = { memory: gain(4), math_science: gain(4), language: gain(4), willpower: gain(3), money: P[1] + (inkang ? D.INKANG[0] : 0),
      happiness: (mode === "attend" ? -3 : -6) + P[3], relationships: mode === "attend" ? -3 : -4, self_efficacy: mode === "attend" ? -1 : -2, resilience: mode === "jaesu" ? 3 : 1 };
    markScene("study", { place });
    if (mode === "attend") S.bansu_gpa_hit = 2;
    if (mode === "leave") { setFlag("took_leave"); S.uni_required += 1; }   // a semester away from classes
    const lines = [L(D.STUDY_YEAR_LINES[place], applyEffects(eff))];
    if (inkang) lines.push(L("At night, the online lectures you paid for, at double speed."));
    return lines;
  }
  function dropOut() {
    markScene("admin"); S.life_stage = "dropout"; setFlag("dropped_out");
    return [L("You hand in the withdrawal form. The administrator doesn't even look up.", applyEffects({ happiness: -2, career: -3 }))];
  }

  // ================================================================ SOULMATE
  function socialLevel() {
    let n = currentActs().filter((k) => ACTS[k].cat === "social" || ACTS[k].tags.includes("club")).length;
    n += D.SOCIAL_HABITS.filter((h) => S.habits[h]).length;
    if (S.life_stage === "leave" && (S.leave_kind === "working_holiday" || S.leave_kind === "travel")) n += 2;
    if (S.life_stage === "university") n += 1;
    return n;
  }
  function soulmateChance(base) {
    const appeal = Math.pow((peer("looks") + peer("intelligence")) / 100, 1.5);
    const social = 0.5 + 0.5 * socialLevel();
    const luck = 0.5 + trait("love_luck") / 100;
    const charm = 0.8 + peer("charisma") / 250;
    const age = S.player_age;
    const timing = age <= 25 ? 1 : Math.max(0.1, 1 - (age - 25) / 30);
    return base * appeal * social * luck * charm * timing;
  }
  function rollSoulmate(base) {
    if (hasFlag("soulmate") || R.random() >= soulmateChance(base)) return [];
    setFlag("soulmate"); S.soulmate_age = S.player_age;
    S.event_log.push([S.player_age, "soulmate"]);
    if (trait("love_luck") >= 60) traitSign("love_luck");
    return [L("You meet someone. A friend of a friend, a seat next to yours — and somehow, you both know.", applyEffects({ relationships: 8, happiness: 6, sensitivity: 2 }))];
  }

  // ================================================================ RELATIONSHIPS (relationships.rpy)
  // Friends, first love, dating, marriage, children and family. A decision the player
  // has to make is left in S.love.pending; the story shows the menu and calls resolveLove().
  const byAge = (table, age) => { for (const [top, v] of table) if (age <= top) return v; return table[table.length - 1][1]; };
  const newLove = () => ({ status: "single", partner: null, past: [], first_love: null, first_love_name: null, demerits: 0, caught_at: [],
    pending: null, married_age: null, infertile: false, kids_plan: null, kids_ask_age: null, trying_years: 0, ivf_cycles: 0, ivf_births: 0, next_kid_age: null });
  const love = () => (S.love || (S.love = newLove()));
  const singleParent = () => !!(S.family && S.family.household !== "both");
  const partnerWord = (p) => (love().status === "married" ? (p.gender === "male" ? "husband" : "wife") : (p.gender === "male" ? "boyfriend" : "girlfriend"));
  function romanceAppeal() {
    const a = (peer("looks") * 0.4 + peer("charisma") * 0.25 + peer("communication") * 0.2 + peer("intelligence") * 0.15) / 50;
    return Math.max(0.5, Math.min(1.6, a * (0.8 + trait("love_luck") / 250)));
  }
  function newPartner(where) {
    const g = S.player_gender === "male" ? "female" : "male";
    let gap = g === "female" ? R.choice([-4, -3, -3, -2, -2, -2, -1, -1, 0]) : R.choice([0, 1, 1, 2, 2, 2, 3, 3, 4]);
    if (S.player_age < 19) gap = Math.max(-1, Math.min(1, gap));
    return { name: R.choice(D.PARTNER_NAMES[g]), surname: R.choice(D.PARTNER_SURNAMES), gender: g, gap, met: S.player_age, where, years: 0,
      bond: Math.round(R.gauss(58, 10)), loyalty: Math.round(Math.max(5, Math.min(100, R.gauss(68, 18)))) };
  }
  function startDating(p) {
    const l = love();
    l.status = "dating"; l.partner = p;
    if (l.first_love === null) { l.first_love = S.player_age; l.first_love_name = p.name; setFlag("first_love"); }
    setFlag("has_dated");
    if (!S.life_stage) setFlag("dated_in_school");
    S.event_log.push([S.player_age, "dating"]);
    markScene("date", { blind: S.player_age >= 20 && ["blind", "app", "friend"].includes(p.where) });
    return L(fmt(D.MEET_LINES[p.where], p.name), applyEffects({ happiness: 6, relationships: 3, sensitivity: 1 }));
  }
  function endRelationship(how) {
    const l = love(), p = l.partner;
    if (p) l.past.push({ name: p.name, from: p.met, to: S.player_age, how, married: l.status === "married" });
    l.status = l.status === "married" ? "divorced" : "single"; l.partner = null; l.pending = null;
    markScene(/divorce/.test(how) ? "tears" : "rain");
    if (p) { l.crush_last = "after"; l.ex_name = p.name; }
    if (l.status === "divorced") setFlag("divorced");
  }
  // ---------------------------------------------------------------- school
  const schoolNow = () => S.schools.high || S.schools.middle;
  const datingBanned = () => D.DATING_BAN_SCHOOLS.includes(schoolNow()) || hasFlag("strict_private_hs");
  function highSchoolRules() {
    if (hasFlag("general_hs") && R.random() < D.STRICT_PRIVATE_HS) {
      setFlag("strict_private_hs");
      return ["Your high school turns out to be an old private school with strict rules: hair length, phone boxes in homeroom — and no dating between students."];
    }
    if (D.DATING_BAN_SCHOOLS.includes(schoolNow())) return ["The student handbook has a rule you read twice: no dating between students."];
    return [];
  }
  function schoolMeetPlaces() {
    const places = ["academy", "friend"];
    if (!D.SINGLE_SEX_SCHOOLS.includes(schoolNow())) places.push("class", "class", "class");
    if (S.family && ["protestant", "catholic"].includes(S.family.religion)) places.push("church");
    return places;
  }
  function schoolCrushChance() {
    let p = 0.28 * romanceAppeal() * (D.FRIEND_GROUP_ROMANCE[S.friend_group] || 1);
    if (D.SINGLE_SEX_SCHOOLS.includes(schoolNow())) p *= 0.6;
    if (love().caught_at.includes(schoolNow())) p *= 0.3;
    else if (datingBanned()) p *= 0.75;
    return Math.min(0.9, p);
  }
  const rollSchoolCrush = () => (love().status !== "single" || R.random() >= schoolCrushChance() ? null : newPartner(R.choice(schoolMeetPlaces())));
  const confessChance = () => Math.max(0.15, Math.min(0.85, 0.45 * romanceAppeal() + (peer("courage") - 50) / 200));
  function confess(p, bonus = 0) {
    if (R.random() < confessChance() + bonus) return { ok: true, lines: [startDating(p)] };
    love().crush_last = "rejected";
    markScene("rain");
    return { ok: false, lines: [L(`${p.name} says they'd rather stay friends. You survive. Barely.`, applyEffects({ happiness: -4, courage: 2, resilience: 2 }))] };
  }
  function keepSecret(p) {
    const l = love();
    l.crush_last = "secret";
    if (l.first_love === null) { l.first_love = S.player_age; l.first_love_name = p.name; setFlag("first_love"); setFlag("first_love_unspoken"); }
    return [L(`You never say a word to ${p.name}. Years later, you still remember which song was playing.`, applyEffects({ sensitivity: 2, happiness: -1 }))];
  }
  function schoolLoveYear() {
    const l = love();
    if (l.status !== "dating") return { lines: [], caught: false };
    const p = l.partner;
    p.years += 1; p.bond += Math.round(R.gauss(0, 8));
    if (datingBanned() && R.random() < D.DATING_BAN_CAUGHT) {
      l.demerits += 2;
      if (!l.caught_at.includes(schoolNow())) l.caught_at.push(schoolNow());
      setFlag("caught_dating");
      markScene("caught");
      return { lines: [L(`A teacher spots you and ${p.name} holding hands behind the gym. Dating is against school rules: penalty points (beoljeom) for both of you, and a call to your parents.`, applyEffects({ career: -3, happiness: -4, relationships: -2 }))], caught: true };
    }
    if (p.bond < 30) { endRelationship("drifted"); return { lines: [L(`You and ${p.name} drift apart. A last message, left on read.`, applyEffects({ happiness: -5 }))], caught: false }; }
    return { lines: [L(`Another year with ${p.name}: shared earphones, exam-week snacks, a photo booth strip in your wallet.`, applyEffects({ happiness: 2, sensitivity: 1 }))], caught: false };
  }
  // the answer to the crush menu, whichever variant it was (relationships.rpy crush_choice)
  function crushChoice(p, choice) {
    if (choice === "secret") return keepSecret(p);
    if (choice === "brave") { applyEffects({ courage: 2 }); return confess(p, 0.1).lines; }
    if (choice === "letter") return ["You write it all down: three drafts, one envelope, a desk drawer at lunchtime."].concat(confess(p, 0.05 + (peer("communication") - 50) / 200).lines);
    if (choice === "slow") return [L(`You become friends with ${p.name} first: the same bus, the same snacks, long walks home.`, applyEffects({ communication: 2 }))].concat(confess(p, 0.12).lines);
    if (choice === "ask_friend") {
      if (R.random() < confessChance() + 0.15) return [`Your friend reports back: ${p.name} likes you too. Somehow you end up walking home together.`, startDating(p)];
      love().crush_last = "secret";
      return [L(`Your friend reports back: ${p.name} just sees you as a friend. At least you didn't hear it in person.`, applyEffects({ happiness: -2 }))];
    }
    return confess(p).lines;
  }
  const schoolKeep = () => [love().demerits > 2 ? "Only outside school from now on: different exits, different cafés, separate photos." : "You keep seeing each other — more carefully. Different exits, separate buses."];
  function friendFollowup(optId) {
    const o = D.FRIEND_FOLLOWUPS[S.friend_group][1].find((x) => x[0] === optId);
    if (!o) return [];
    S.friend_group = o[2]; setFlag("group_" + o[2]);
    return [L(o[3], applyEffects(o[4]))];
  }
  // A decision you've made before comes back with a new question and new options (relationships.rpy DECISIONS).
  function decisionVariant(key) {
    const l = love(), p = l.partner || {};
    switch (key) {
      case "home": return homeVariant();
      case "parental_leave": return leaveVariant();
      case "invest": return fin().invest_mode === "none" ? "first" : "again";
      case "retire_money": return retireMoneyVariant();
      case "headhunt": case "burnout": case "extend": case "care": case "sibling_loan": case "parent_care": case "holiday": case "child_study": case "child_abroad": case "grandkid_care": return lifeVariant(key);
      case "pet_adopt": return S.pet_lost ? "after" : "first";
      case "retire_life": return S.retire_life ? "again" : "first";
      case "pyebaek": return "first";
      case "lonely": return hasFlag("late_depression") ? "depressed" : ((S.children || []).length ? "lonely" : "lonely_nokids") + (S.pet_since != null ? "_dog" : "");
      case "child_path": return askedChild().wish;
      case "crush": return l.crush_last || "first";
      case "caught": return l.demerits > 2 ? "again" : "first";
      case "cheated": return p.forgiven ? "again" : "first";
      case "doubts": return p.talked ? "again" : "first";
      case "proposal": return p.waits ? "again" : "first";
      case "divorce": return p.counselled ? "again" : "first";
      case "kids_plan": return l.kids_ask_age !== null && l.kids_ask_age !== undefined ? "again" : "first";
      case "ivf": return l.ivf_cycles ? "again" : "first";
      case "more_kids": return S.children.length >= 2 ? "third" : "second";
      case "lend": return hasFlag("lent_lost") ? "burned" : hasFlag("lent_repaid") ? "repaid" : "first";
      case "military": return S.player_age >= D.DEFER_LIMIT_AGE - 2 ? "last" : S.military_declines ? "again" : "first";
      case "parttime": return S.hunt_failed ? "failed" : S.parttime_declines ? "again" : "first";
      case "cosmetic_go": return S.cosmetic_waits ? "again" : "first";
      default: return "first";
    }
  }
  function decisionArgs(key, p) {
    const l = love();
    if (key === "crush") return decisionVariant("crush") === "after" ? [l.ex_name, p.name] : [p.name];
    if (key === "ivf") return [String(l.ivf_cycles)];
    if (key === "military") return [String(D.DEFER_LIMIT_AGE)];
    if (key === "invest") return [D.INVEST_NAMES[fin().invest_mode] || ""];
    if (key === "bench") return [String(S.job_years || 0)];
    if (key.startsWith("child_")) return [askedChild().name, askedChild().name];
    if (key === "grandkid_care") { const k = (S.children || []).find((x) => x.kids); return [k ? k.name : ""]; }
    if (key === "pet_adopt") return [S.pet_lost || ""];
    return l.partner ? [l.partner.name] : [];
  }
  function decisionMenu(key, args = []) {
    const [prompt, opts] = D.DECISIONS[key][decisionVariant(key)];
    return { prompt: fmt(prompt, ...args), opts: opts.map(([label, value]) => ({ label, value })) };
  }
  const careerPrompt = () => fmt(D.CAREER_PROMPTS[S.player_age >= 45 ? "senior" : S.career_checked ? "mid" : "first"], S.work_years);
  function parttimeChoice(choice) {
    if (choice === "shifts") return [L("You take the extra shifts. More money, less sleep.", applyEffects({ money: 2, health: -1 }))];
    if (choice === "cert") { S.act_count.certificates = (S.act_count.certificates || 0) + 1; return [L("You spend the year studying for a certificate between shifts — and pass.", applyEffects({ career: 2, money: -1 }))]; }
    S.parttime_declines = (S.parttime_declines || 0) + 1;
    return [];
  }
  function schoolBreakup() {
    const p = love().partner;
    endRelationship("you");
    return [L(`You and ${p.name} agree to stop before it gets worse. You see each other in the hallway every day.`, applyEffects({ happiness: -5, career: 1 }))];
  }
  function chooseFriendGroup(key) {
    S.friend_group = key; setFlag("group_" + key);
    const [name, , eff] = D.FRIEND_GROUPS[key];
    return [L(`Your crowd: ${name}.`, applyEffects(eff))];
  }
  const suggestPartnerName = (g) => R.choice(D.PARTNER_NAMES[g]);
  // ---------------------------------------------------------------- adult years
  function adultMeetChance() {
    const age = S.player_age;
    let base = age < 30 ? 0.24 : age < 36 ? 0.12 : age < 46 ? 0.05 : 0.02;
    if (S.life_stage === "military") base *= 0.3;
    return Math.min(0.8, base * romanceAppeal() * (0.7 + 0.6 * socialLevel()));
  }
  function adultMeetPlace() {
    if (["university", "leave"].includes(S.life_stage)) return R.choice(["campus", "club", "blind", "friend"]);
    if (S.life_stage === "working") return R.choice(["work", "blind", "app", "hobby", "wedding"]);
    return R.choice(["blind", "app", "hobby", "friend"]);
  }
  const motherAge = () => { const p = love().partner; return S.player_gender === "female" || !p ? S.player_age : S.player_age + p.gap; };
  function marryChance() {
    const p = love().partner, age = S.player_age - (S.player_gender === "male" ? D.MALE_MARRIAGE_SHIFT : D.FEMALE_MARRIAGE_SHIFT);
    if (p.years < 1 || p.late) return 0;   // late-life companions stay partners
    return byAge(D.MARRY_HAZARD, age) * Math.max(0.2, Math.min(1.4, p.bond / 65));
  }
  function loveYear() {
    const l = love(), lines = [];
    l.pending = null;
    if (l.status === "single" || l.status === "divorced" || l.status === "widowed") {
      if (R.random() < adultMeetChance()) lines.push(startDating(newPartner(adultMeetPlace())));
      return lines;
    }
    const p = l.partner, married = l.status === "married";
    p.years += 1;
    const drift = R.gauss(0, married ? 5 : 7) + (peer("communication") - 50) / 25 + (trait("positivity") - 50) / 40 + (married ? 0.5 : -1);
    p.bond = Math.round(Math.max(0, Math.min(100, p.bond + drift)));
    if (l.status === "dating" && S.life_stage === "military" && R.random() < 0.2) {
      endRelationship("waited");
      lines.push(L(`${p.name} says they can't wait any longer. A letter, then nothing. Soldiers have a word for it: the 'gomusin' turned backwards.`, applyEffects({ happiness: -7, resilience: 2 })));
      return lines;
    }
    if (R.random() < (100 - p.loyalty) / 100 * (married ? 0.015 : 0.06)) { l.pending = "cheated"; return lines; }
    if (!married && p.bond < 20) {
      endRelationship("they");
      lines.push(L(`${p.name} ends it. 'It's not you,' they say, which somehow makes it worse.`, applyEffects({ happiness: -8, relationships: -2 })));
      return lines;
    }
    if (married && p.bond < 10) { l.pending = "divorce"; return lines; }
    if (!married && p.bond < 38 && R.random() < 0.5) { l.pending = "doubts"; return lines; }
    if (!married && R.random() < marryChance()) { l.pending = "proposal"; markScene("proposal"); return lines; }
    if (married) return lines.concat(familyPlanningYear());
    if (R.random() < 0.25 && markScene("hug") === undefined) lines.push(L(`A big fight with ${p.name} about nothing, then about everything. You make up over tteokbokki.`, applyEffects({ happiness: -2, communication: 1 })));
    return lines;
  }
  function resolveLove(key, choice) {
    const l = love(), p = l.partner;
    l.pending = null;
    if (key === "cheated") {
      if (choice === "forgive") {
        p.forgiven = (p.forgiven || 0) + 1; p.bond -= 15; p.loyalty = Math.min(100, p.loyalty + 20);
        return [L(`You forgive ${p.name}. Trust comes back slowly, if it does.`, applyEffects({ happiness: -8, resilience: 2 }))];
      }
      const how = l.status === "married" ? "divorce" : "cheated";
      endRelationship(how);
      return [L(`You leave. Friends bring soju and say they never liked ${p.name} anyway.`, applyEffects({ happiness: -10, relationships: -3, money: how === "divorce" ? -6 : 0, resilience: 3 }))];
    }
    if (key === "doubts") {
      if (choice === "stay") { p.talked = 1; p.bond += 10; return [L(`You and ${p.name} talk it through, properly this time.`, applyEffects({ happiness: 1, communication: 2 }))]; }
      if (choice === "counsel") { p.bond += 15; return [L(`Couples counselling: an hour a week of saying things you and ${p.name} had never said. It helps.`, applyEffects({ happiness: 1, communication: 3, money: -2 }))]; }
      if (choice === "pause") {
        if (R.random() < 0.5) { p.bond += 12; return [`After a month apart, you and ${p.name} both realise you'd rather be together.`]; }
        endRelationship("pause");
        return [L(`The break with ${p.name} quietly becomes a breakup.`, applyEffects({ happiness: -5 }))];
      }
      endRelationship("you");
      return [L(`You break up with ${p.name}. It hurts, and it was the right call.`, applyEffects({ happiness: -5, resilience: 1 }))];
    }
    if (key === "proposal") {
      if (choice === "marry") return getMarried();
      if (choice === "never") {
        if (R.random() < 0.6) { endRelationship("they"); return [L(`${p.name} wants a marriage, and you don't. You part as kindly as you can.`, applyEffects({ happiness: -7 }))]; }
        p.bond -= 15;
        return [`${p.name} goes quiet for a week. Then stays — for now.`];
      }
      p.waits = (p.waits || 0) + 1; p.bond -= 6;
      return [`You tell ${p.name} you're not ready. They say they understand. They look at their phone a long time.`];
    }
    if (key === "divorce") {
      if (choice === "divorce") { endRelationship("divorce"); return [L(`You and ${p.name} divorce. The paperwork takes an afternoon; the rest takes longer.`, applyEffects({ happiness: -6, money: -8, resilience: 2 }))]; }
      if (choice === "apart") { p.bond += 6; return [L(`You and ${p.name} live apart for a while: two small flats, long phone calls about bills.`, applyEffects({ happiness: -3, money: -3 }))]; }
      p.counselled = 1; p.bond += 12;
      return [L(`You and ${p.name} try counselling. Some weeks it helps.`, applyEffects({ happiness: -2, communication: 2 }))];
    }
    if (key === "kids_plan") {
      l.kids_plan = choice; l.kids_ask_age = S.player_age;
      if (choice === "yes") return ["You decide to try for a baby."];
      if (choice === "no") return ["You decide not to have children. Your parents bring it up at every holiday anyway."];
      return ["Not yet. You'll talk about it again in a couple of years."];
    }
    if (key === "ivf") {
      if (choice === "ivf") return ivfYear();
      if (choice === "ivf_plus") return ivfYear(true);
      if (choice === "stop") { l.kids_plan = "no"; return [L("You stop trying. It's a quiet decision, and a heavy one.", applyEffects({ happiness: -4 }))]; }
      return naturalTry();
    }
    if (key === "more_kids") {
      l.kids_plan = choice === "yes" ? "yes" : "done";
      return [choice === "yes" ? "You decide to try for another." : "Your family feels complete."];
    }
    if (key === "lend") {
      if (choice === "lend" || choice === "small") {
        const full = choice === "lend";
        if (R.random() < 0.5) { setFlag("lent_repaid"); return [L("You lend the money. A year later it comes back, with dinner on top.", applyEffects({ relationships: full ? 3 : 2 }))]; }
        setFlag("lent_lost");
        return [L("You lend the money. Then the messages stop.", applyEffects({ money: full ? -4 : -2, relationships: full ? -4 : -2 }))];
      }
      if (choice === "help") return [L("You don't lend money, but you help them find a job lead and a cheaper room. They don't forget it.", applyEffects({ relationships: 2, communication: 1 }))];
      return [L("You say no. It's awkward for a while.", applyEffects({ relationships: -2 }))];
    }
    return [];
  }
  function getMarried() {
    const l = love(), p = l.partner;
    l.status = "married"; l.married_age = S.player_age;
    setFlag("married");
    S.event_log.push([S.player_age, "married"]);
    l.infertile = R.random() < D.INFERTILE_BASE + D.INFERTILE_PER_YEAR * Math.max(0, motherAge() - 30);
    if (p.bond >= 60 && !hasFlag("soulmate")) { setFlag("soulmate"); S.soulmate_age = p.met; }
    if (!S.life_pending && S.player_age >= 19) S.life_pending = "pyebaek";   // asked right after the ceremony
    markScene("sanggyeonrye");
    return [L("First, the sanggyeonrye: both families around a long table at a traditional restaurant, very polite and very careful, comparing hometowns and complimenting the food."),
      L(`You marry ${p.name}. A wedding hall, a photographer, three hundred guests and a ceremony that lasts thirty minutes.`, applyEffects({ happiness: 10, relationships: 5, money: -8 }))];
  }
  function familyPlanningYear() {
    const l = love(), lines = [];
    const under = S.children.filter((c) => S.player_age - c.born < 20).length;
    if (under) {
      const s = applyEffects({ money: -Math.min(3, under), happiness: 1 });
      if (R.random() < 0.25) lines.push(L("Tuition, hagwon fees, braces: raising children isn't cheap.", s));
    }
    if (motherAge() >= 46) { if (l.kids_plan === "yes") l.kids_plan = "done"; return lines; }
    if (S.player_age - l.married_age < 0) return lines;
    if (l.kids_plan === null || (l.kids_plan === "later" && S.player_age - l.kids_ask_age >= 1)) { l.pending = "kids_plan"; return lines; }
    if (l.kids_plan === "done_wait" && S.player_age >= l.next_kid_age) { l.pending = "more_kids"; return lines; }
    if (l.kids_plan !== "yes") return lines;
    if (l.trying_years >= 2 || (l.trying_years >= 1 && (l.infertile || motherAge() >= 38))) { l.pending = "ivf"; return lines; }
    return lines.concat(naturalTry());
  }
  function naturalTry() {
    const l = love(), p = l.infertile ? 0.05 : byAge(D.NATURAL_FERTILITY, motherAge());
    if (R.random() < p) return haveBabies(R.random() < D.NATURAL_TWINS ? 2 : 1, false);
    l.trying_years += 1;
    return ["Another year of trying, and of hoping every month."];
  }
  function ivfYear(biggerClinic = false) {
    const l = love();
    l.ivf_cycles += D.IVF_CYCLES_PER_YEAR; setFlag("ivf");
    markScene("clinic");
    const p1 = byAge(D.IVF_SUCCESS, motherAge()) + (biggerClinic ? 0.05 : 0);
    const cost = { money: biggerClinic ? -8 : -5, happiness: -2 };
    if (S.player_gender === "female") cost.health = -3;
    const lines = [L("IVF (siheomgwan): hormone injections at the same time every evening, early clinic visits before work, and the long wait for results. Government support covers part of the cost.", applyEffects(cost))];
    let ok = false;
    for (let i = 0; i < D.IVF_CYCLES_PER_YEAR && !ok; i++) ok = R.random() < p1;
    if (!ok) { l.trying_years += 1; lines.push("Not this time."); return lines; }
    const r = R.random(), n = r < D.IVF_TRIPLETS ? 3 : r < D.IVF_TRIPLETS + D.IVF_TWINS ? 2 : 1;
    l.ivf_births += 1;
    return lines.concat(haveBabies(n, true));
  }
  function haveBabies(n, ivf) {
    const l = love(), names = [];
    l.trying_years = 0;
    for (let i = 0; i < n; i++) {
      const g = R.random() < 0.5 ? "male" : "female";
      let nm = R.choice(D.PARTNER_NAMES[g]);
      while (names.includes(nm) || S.children.some((c) => c.name === nm)) nm = R.choice(D.PARTNER_NAMES[g]);   // no two children with the same name
      names.push(nm);
      S.children.push({ name: nm, gender: g, born: S.player_age, ivf, mother_age: motherAge(), n });
    }
    setFlag("parent");
    if (isFullTime()) fin().leave_pending = true;
    S.event_log.push([S.player_age, "child"]);
    markScene("birth", { n });
    l.kids_plan = "done_wait"; l.next_kid_age = S.player_age + 1;
    const s = applyEffects({ happiness: 10 + 3 * (n - 1), relationships: 4, money: -3 * n, sensitivity: 2, health: -2 });
    if (n === 3) return [L(`Triplets: ${names[0]}, ${names[1]} and ${names[2]}. The hospital staff come by just to see.`, s)];
    if (n === 2) return [L(`Twins: ${names[0]} and ${names[1]}. Two cribs, two of everything, and no sleep at all.`, s)];
    return [L(`A baby: ${names[0]}. Tiny fingers, a loud voice, and a whole new life around them.`, s)];
  }
  function friendsYear() {
    const age = S.player_age, r = R.random();
    if (age >= 27 && age <= 38 && r < 0.14) markScene("guest_wedding");
    if (age >= 27 && age <= 38 && r < 0.14) return [L("Another friend's wedding. You hand over an envelope of congratulatory money and eat at the buffet.", applyEffects({ money: -1, relationships: 1 }))];
    if (r < 0.17 && love().pending === null) { love().pending = "lend"; return []; }
    if (r < 0.22) markScene("reunion");
    if (r < 0.22) return [L("A class reunion. Some faces you'd know anywhere; some names you'd forgotten.", applyEffects({ happiness: 3, relationships: 2 }))];
    if (r < 0.25 && S.best_friend) return [L(`You realise you haven't talked to ${S.best_friend} in over a year.`, applyEffects({ relationships: -2 }))];
    return [];
  }
  // ---------------------------------------------------------------- family
  function rollFamilyEvent() {
    const opts = D.CHILD_FAMILY_EVENTS.filter(([k]) => !hasFlag("fam_" + k) && !(k === "divorce" && singleParent()) && !((k === "pet" || k === "pet_cat") && (S.pet_since != null || hasFlag("fam_pet") || hasFlag("fam_pet_cat"))));
    const tot = opts.reduce((a, o) => a + o[3], 0);
    let r = R.random() * tot;
    for (const [k, line, eff, w] of opts) {
      r -= w;
      if (r < 0) {
        setFlag("fam_" + k);
        const pic = { chuseok: "chuseok", grandparent: "funeral", trip: "jeju", pet: "dog", pet_cat: "dog", divorce: "tears" }[k];
        if (pic) markScene(pic, k === "pet_cat" ? { cat: true } : {});
        if (k === "divorce" && S.family) S.family.divorced = true;
        if (k === "pet") { newPet(0); setFlag("child_dog"); }
        if (k === "pet_cat") { newPet(0, "cat"); setFlag("child_dog"); setFlag("child_cat"); }
        return [L(line, applyEffects(eff))];
      }
    }
    return [];
  }
  const parentAgesAtBirth = () => ({ father: S.family ? S.family.father : 35, mother: S.family ? S.family.mother : 33 });
  function parentsYear() {
    const lines = [];
    S.parents_gone = S.parents_gone || [];
    for (const [who, a0] of Object.entries(parentAgesAtBirth())) {
      if (a0 === null || a0 === undefined || S.parents_gone.includes(who)) continue;
      const age = a0 + S.player_age;
      const q = 0.006 * Math.exp(0.095 * (age - 65)) * (who === "mother" ? 0.7 : 1);
      if (R.random() < q) {
        S.parents_gone.push(who);
        markScene("funeral");
        const share = Math.round((D.INHERITANCE[S.family_means] || 0) / ((S.family.siblings || []).length + 1) / (S.parents_gone.length === 1 && S.family.household === "both" ? 2 : 1));
        if (share > 0) { fin().cash += share; lines.push(L(`Your share of the inheritance: ${won(share)}.`)); }
        if (share > 0 && (S.family.siblings || []).length && R.random() < D.INHERITANCE_FIGHT_P) lines.push(L("Dividing what your parents left turns into a fight with your siblings: who looked after them, who got help with a deposit years ago. The family group chat goes silent.", applyEffects({ relationships: -4, happiness: -3 })));
        lines.push(L(who === "mother" ? `Your mother passes away at ${age}. The three days of the funeral go by in a blur of bows, flowers and old relatives.`
          : `Your father passes away at ${age}. The three days of the funeral go by in a blur of bows, flowers and old relatives.`, applyEffects({ happiness: -12, relationships: -2, resilience: 2 })));
      } else if (age >= 62 && R.random() < 0.025) {
        markScene("visit_parent");
        lines.push(L(who === "mother" ? "Your mother spends weeks in hospital. You take turns sleeping on the cot beside her bed."
          : "Your father spends weeks in hospital. You take turns sleeping on the cot beside his bed.", applyEffects({ money: -2, happiness: -3, relationships: 1 })));
      }
    }
    return lines;
  }
  function loveSummary() {
    const l = S.love || newLove(), lines = [];
    if (l.first_love_name) lines.push(`First love: ${l.first_love_name}, at ${l.first_love}.`);
    if (l.married_age) lines.push(`Married at ${l.married_age}.`);
    if ((S.children || []).length) lines.push(`Children: ${S.children.map((c) => c.name).join(", ")}.`);
    return lines;
  }

  // ---------------------------------------------------------------- applying for work (jobs.rpy)
  const hasFourYear = () => hasFlag("graduated") && ![undefined, null, "work", "uni_junior"].includes(S.schools.university);
  function docScore() {
    const u = S.schools.university;
    let s = 50 + (S.career - 50) * 0.6;
    if (hasFlag("graduated") && D.UNI_CAREER[u]) s += D.UNI_CAREER[u][0] + (gpa() - D.GPA_BASE - 0.4) * 8; else s -= 10;
    if (did("certificates")) s += 5;
    if (did("internship")) s += 6;
    return s + Math.min(S.work_years || 0, 6) * 1.5;
  }
  const testScore = () => (peer("intelligence") + peer("reasoning") + peer("math_science")) / 3;
  const interviewScore = (k) => {
    const own = D.INTERVIEW_ATTRS[k];   // some jobs interview for something else (flight attendants, chefs, mechanics)
    return own ? own.reduce((a, x) => a + peer(x), 0) / own.length : 0.45 * peer("communication") + 0.3 * peer("charisma") + 0.25 * peer("resilience");
  };
  function jobBlocked(k) {
    if (D.EMPLOYERS[k][4] && !hasFourYear()) return "Needs a 4-year degree.";
    if (D.JOB_MIN_AGE[k] && S.player_age < D.JOB_MIN_AGE[k]) return k === "driver" ? "Needs a few more years of driving experience." : "You're too young for this job.";
    if (D.JOB_MAX_AGE[k] && S.player_age > D.JOB_MAX_AGE[k]) return "Hiring stops well before your age.";
    if (D.JOB_REQ[k] === "sports" && S.schools.high !== "hs_sports" && S.schools.middle !== "mid_athlete" && !hasFlag("sports_uni") && !hasFlag("student_athlete") && peer("athleticism") < D.ATHLETE_TRYOUT_PEER) return "For athletes from a sports school or program, or with a tryout-level fitness record.";
    if (D.JOB_REQ[k] === "rural" && !(S.birthplace && S.birthplace.kind === "m")) return "For people from farming townships.";
    const m = D.JOB_MAJORS[k];
    if (m && !(hasFourYear() && m[0].includes(S.uni_major))) return m[1];
    return null;
  }
  function stageChance(k, stage) {
    if (D.EMPLOYERS[k][1] === "parttime") {
      let p = D.PARTTIME_BASE[k] + (peer("communication") - 50) / 250;
      if (k === "pt_field") p += (peer("stamina") - 50) / 200;
      return Math.max(0.05, Math.min(0.95, p));
    }
    if (stage === "documents") return normalCdf((docScore() - D.DOC_BAR[k]) / 9);
    if (stage === "test") return normalCdf((testScore() - D.TEST_BAR) / 10);
    if (stage === "physical") return normalCdf(((peer("stamina") + peer("physique") + peer("athleticism")) / 3 - (D.PHYS_BAR[k] || 50)) / 10);
    return normalCdf((interviewScore(k) - D.INTERVIEW_BAR[k] - (stage === "interview2" ? 3 : 0)) / 10);
  }
  // the button opens when every hiring stage's score meets its bar (abilities, not luck); choosing it means you're hired
  function jobStageScore(k, stage) {
    if (stage === "documents") return docScore() - D.DOC_BAR[k];
    if (stage === "test") return testScore() - D.TEST_BAR;
    if (stage === "physical") return (peer("stamina") + peer("physique") + peer("athleticism")) / 3 - (D.PHYS_BAR[k] || 50);
    return interviewScore(k) - D.INTERVIEW_BAR[k] - (stage === "interview2" ? 3 : 0);
  }
  function jobReachable(k) {
    if (jobBlocked(k)) return false;
    if (D.EMPLOYERS[k][1] === "parttime") return stageChance(k, "interview") >= 0.5;
    return D.EMPLOYERS[k][2].every((st) => jobStageScore(k, st) >= 0);
  }
  function takeJob(k) {
    if (D.EMPLOYERS[k][1] !== "parttime" && !hasFlag("had_fulltime")) S.first_pay_due = true;
    if (k === "pilot" && !hasFlag("pilot_trained")) { setFlag("pilot_trained"); fin().loan += D.PILOT_TRAINING_COST; }   // flight training, paid by you
    goalReached(k); if (!(S.jobs_held = S.jobs_held || []).includes(k)) S.jobs_held.push(k); S.job = k; S.life_stage = "working"; S.rank = 0; S.rank_years = 0; S.job_years = 0; S.raise = 0; if (D.EMPLOYERS[k][1] !== "parttime") setFlag("had_fulltime"); }
  function jobYear() {
    const promo = promotionYear();
    const e = D.EMPLOYERS[S.job] || D.EMPLOYERS.small;
    const eff = { money: e[5] + Math.floor(S.career / 40), career: S.player_age < 55 ? e[6] : 0 };
    if (e[8]) eff.health = -e[8];
    applyEffects(eff);
    const lines = [];
    if (e[7] && R.random() < e[7]) {
      markScene("injury");
      lines.push(L("You get hurt on the job. Weeks off work, and a back that remembers it.", applyEffects({ health: -10, happiness: -4, money: -2 })));
      lines.push(...insurancePayout("injury"));
    }
    return promo.concat(lines);
  }
  const jobName = (k) => (D.EMPLOYERS[k] || D.EMPLOYERS.small)[0];
  const isPartTime = () => S.life_stage === "working" && (S.job || "").startsWith("pt_");

  // ---------------------------------------------------------------- career moves (adult.rpy)
  const careerDecisionDue = () => S.life_stage === "working" && !hasFlag("own_business") && S.player_age < 55
    && (S.work_years || 0) - (S.career_checked || 0) >= (S.career_checked ? D.CAREER_DECISION_EVERY : D.CAREER_FIRST_DECISION);
  function jobChangeChance() {
    let p = 0.35 + (S.career - 50) / 100 + (S.network - 10) / 150 + (peer("communication") - 50) / 300;
    p -= 0.01 * Math.max(0, S.player_age - 40);
    return Math.max(0.1, Math.min(0.85, p));
  }
  function stayInJob() {
    S.career_checked = S.work_years;
    return [L("You stay. Familiar desk, familiar people, and a small raise at the end of the year.", applyEffects({ career: 1, happiness: 1 }))];
  }
  function changeJob() {
    S.career_checked = S.work_years;
    if (R.random() < jobChangeChance()) {
      setFlag("changed_jobs");
      // one step up: part-time -> small -> mid -> large (large needs a 4-year degree)
      S.job = ({ small: "mid", mid: hasFourYear() ? "large" : "mid" })[S.job] || ((S.job || "").startsWith("pt_") ? "small" : S.job);
      return [L("An experienced-hire offer: a better title, a better salary, a new commute.", applyEffects({ career: 5, money: 4, happiness: 2 }))];
    }
    return [L("Interviews, but no offer that beats what you have. You stay put — for now.", applyEffects({ self_efficacy: -1 }))];
  }
  function takeTimeOff() {
    S.career_checked = S.work_years; S.life_stage = "jobless";
    return [L("You hand in your notice. For the first time in years, your mornings are your own.", applyEffects({ happiness: 4, money: -2 }))];
  }
  function startBusiness() {
    S.career_checked = S.work_years; S.life_stage = "business"; S.business_years = 0;
    S.debt = (S.debt || 0) + D.BUSINESS_LOAN;
    setFlag("started_business");
    markScene("shop_open");
    return [L("You quit, take out a bank loan and sign a lease. Your name is on the sign — and on the loan.", applyEffects({ happiness: 3, self_efficacy: 2 }))];
  }
  function businessYear() {   // most close within a few years
    S.business_years += 1;
    const q = (peer("strategy") + peer("execution")) / 200 + (trait("wealth_luck") - 50) / 300 + (trait("lucky") - trait("unlucky")) / 300 + R.gauss(0, 0.25);
    if (q > D.BUSINESS_SUCCESS_Q) {
      setFlag("business_success"); setFlag("own_business");
      S.life_stage = "working"; S.job = "own"; S.debt = Math.max(0, S.debt - D.BUSINESS_LOAN);
      if (trait("wealth_luck") >= 60) traitSign("wealth_luck");
      return [L("It takes off. Regulars, then a second location, then people asking you for advice. You pay off the loan.", applyEffects({ money: 25, fame: 5, career: 8, happiness: 8, self_efficacy: 3 }))];
    }
    if (q < D.BUSINESS_FAIL_Q || S.business_years >= 3) {
      setFlag("business_failed"); S.life_stage = "jobless"; markScene("shop_closed");
      return [L("You close the business. The equipment sells for almost nothing; the loan is still there.", applyEffects({ happiness: -8, self_efficacy: -2, money: -4 })), ...adversityGrowth()];
    }
    return [L("Another year of fourteen-hour days. Some months are good; most just about cover the rent.", applyEffects({ money: -2, happiness: -2, strategy: 2, execution: 2 }))];
  }
  // ---------------------------------------------------------------- state exams and licenses (exam prep)
  // A year at a time: study (academy, library, or around a part-time job), then sit the exam. Each stage
  // compares your relevant abilities (peer scores) plus what your study has built up against a bar.
  const examName = (k) => D.EXAMS[k].name;
  function examBlocked(k) {
    const x = D.EXAMS[k];
    if (x.max_age && S.player_age > x.max_age) return "You're past the age limit.";
    if (x.needs_degree && !hasFourYear()) return "Needs a 4-year degree.";
    if (x.needs_major && !(hasFlag("graduated") && x.needs_major.includes(S.uni_major))) return `Needs a degree in ${majorName(x.needs_major[0]).toLowerCase()}.`;
    if (x.needs_flag && !hasFlag(x.needs_flag)) return "For law school graduates.";
    if (x.elite && examAbility(x.stages[0][1]) < D.ELITE_PEER) return shortText(eliteShort(x.stages[0][1]));
    if (k === "bar" && (S.bar_tries || 0) >= x.max_tries) return "You've used all your attempts.";
    const r = examReadiness(k);
    if (r.margin < 0) return `Not ready yet: ${examShort(k).slice(0, 2).map(shortText).join("; ")}`;
    if ((S.exam_years_total || 0) >= D.EXAM_LIFETIME_YEARS && k !== "bar") return "You've already spent years of your life on exams.";
    return null;
  }
  const examsOpen = () => D.EXAM_ORDER.filter((k) => !examBlocked(k));
  // ready = every stage's abilities, plus what a normal stretch of study adds, clear its bar; the margin sets how long it takes
  function examReadiness(k) {
    let margin = Infinity, weak = null;
    for (const [, attrs, bar] of D.EXAMS[k].stages) {
      const m = examAbility(attrs) + examBonus(D.EXAM_READY_PREP) - bar;
      if (m < margin) { margin = m; weak = attrs.reduce((a, b) => (peer(b) < peer(a) ? b : a)); }
    }
    return { margin, weak };
  }
  // ---------------------------------------------------------------- what's missing: for locked buttons and goals
  // a shortfall is {what: stage name, n: points short of the bar (peer scale), attrs: abilities that count} or {what, hint}
  const attrList = (attrs) => attrs.map((a) => LABELS[a]).join(" · ");
  const shortText = (s) => (s.n ? `${s.what} −${s.n} (${s.attrs ? attrList(s.attrs) : s.hint})` : s.what);
  const shortN = (gap) => Math.max(1, Math.ceil(-gap));
  function jobStageAttrs(k, stage) {
    if (stage === "test") return ["intelligence", "reasoning", "math_science"];
    if (stage === "physical") return ["stamina", "physique", "athleticism"];
    return D.INTERVIEW_ATTRS[k] || ["communication", "charisma", "resilience"];
  }
  // every hiring stage below its bar, worst first; skipDocs: for goals before you have a degree to show
  function jobShorts(k, skipDocs = false) {
    if (D.EMPLOYERS[k][1] === "parttime") {
      const p = stageChance(k, "interview");
      return p >= 0.5 ? [] : [{ what: D.STAGE_NAMES.interview, n: shortN((p - 0.5) * 250), attrs: ["communication"] }];
    }
    return D.EMPLOYERS[k][2].filter((st) => !(skipDocs && st === "documents")).map((st) => [st, jobStageScore(k, st)]).filter(([, g]) => g < 0)
      .sort((a, b) => a[1] - b[1]).map(([st, g]) => st === "documents" ? { what: D.STAGE_NAMES[st], n: shortN(g), hint: D.DOC_HINT } : { what: D.STAGE_NAMES[st], n: shortN(g), attrs: jobStageAttrs(k, st) });
  }
  function examShort(k) {   // every exam stage your abilities (plus a normal stretch of study) don't yet clear, worst first
    return D.EXAMS[k].stages.map(([st, attrs, bar]) => ({ what: D.STAGE_NAMES[st], gap: examAbility(attrs) + examBonus(D.EXAM_READY_PREP) - bar, attrs }))
      .filter((x) => x.gap < 0).sort((a, b) => a.gap - b.gap).map((x) => ({ what: x.what, n: shortN(x.gap), attrs: x.attrs }));
  }
  const eliteShort = (attrs) => ({ what: D.ELITE_LABEL, n: shortN(examAbility(attrs) - D.ELITE_PEER), attrs });
  // the closest route into a university, for its cheapest major: how far below the cut you are
  function uniShort(uni) {
    const u = UNIS[uni];
    if (u.score === "open" || uniBlocked(uni)) return null;
    const m = majorsFor(uni).reduce((a, b) => (majorCut(uni, b) < majorCut(uni, a) ? b : a));
    let best = null;
    for (const t of susiTracks(uni)) {
      if (t.blocked || !minimumMet(t.min, S.suneung.grades)) continue;
      const [sc, , extra] = firstStage(uni, t.track), g = sc - extra - majorCut(uni, m);
      if (!best || g > best.g) best = { g, track: t.track };
    }
    if (!D.NO_JEONGSI.includes(uni)) { const g = jeongsiScore(uni) - majorCut(uni, m); if (!best || g > best.g) best = { g, track: "regular" }; }
    if (!best) return { what: D.MIN_GRADES_SHORT };
    const ta = D.TRACK_ATTRS[best.track];
    return { what: D.ADMISSION_TRACKS[best.track][0], n: shortN(best.g / D.SCORE_SPREAD), attrs: Array.isArray(ta) ? ta : ta[u.score] || ta.other };
  }
  // ---------------------------------------------------------------- goals: what you want to be (asked at 13, again at 16)
  function goalShorts(g = S.goal) {   // [] = your abilities already reach it
    const [, kind, target] = D.GOALS[g];
    if (kind === "exam") return examShort(target);
    if (kind === "law") return examAbility(D.LAW_ATTRS) >= D.ELITE_PEER ? [] : [eliteShort(D.LAW_ATTRS)];
    if (kind === "medical") {
      const gap = suneungBase() - Math.min(...D.MEDICAL_UNIS.map((u) => majorCut(u, "medicine")));
      return gap >= 0 ? [] : [{ what: D.GOAL_MEDICAL_LABEL, n: shortN(gap / D.SCORE_SPREAD), attrs: D.TRACK_ATTRS.regular }];
    }
    return jobShorts(target, !hasFourYear());
  }
  // the abilities your dream needs: the ones still short first, otherwise all of them
  function goalAttrs(g = S.goal) {
    const short = goalShorts(g).flatMap((x) => x.attrs || []);
    if (short.length) return [...new Set(short)];
    const [, kind, target] = D.GOALS[g];
    if (kind === "exam") return [...new Set(D.EXAMS[target].stages.flatMap(([, at]) => at))];
    if (kind === "law") return D.LAW_ATTRS;
    if (kind === "medical") return D.TRACK_ATTRS.regular;
    return [...new Set(D.EMPLOYERS[target][2].filter((st) => st !== "documents").flatMap((st) => jobStageAttrs(target, st)))];
  }
  // mid-career: a door to the dream job, when your abilities reach it
  const dreamJobOpen = () => !!(S.goal && !hasFlag("goal_met") && D.GOALS[S.goal][1] === "job" && S.job !== D.GOALS[S.goal][2] && jobReachable(D.GOALS[S.goal][2]));
  // a competition record and the body for it: a pro team signs you out of high school
  // the idol trainee route: an agency audition in middle or high school, trainee years, and a debut lineup that may or may not include you
  const idolPeer = () => Math.max(peer("singing"), peer("dance"));
  const auditionOpen = () => !hasFlag("trainee") && !hasFlag("trainee_quit") && (S.goal === "idol" || idolPeer() >= D.TRAINEE_ASK_PEER);
  function traineeAudition() {
    markScene("audition");
    const p = Math.max(0.05, Math.min(0.85, (idolPeer() - 45) / 25 + (peer("looks") - 50) / 100));
    if (R.random() < p) {
      setFlag("trainee"); setFlag("audition_callback"); markScene("trainee");
      return [L("A callback, then a second one, then a contract. You're an agency trainee now: lessons every day after school, monthly evaluations, and no promise of a debut.", applyEffects({ singing: 4, dance: 4, happiness: 4, fame: 1 }))];
    }
    return [L("You sing sixteen bars in front of a long table. They thank you and call the next number. Thousands audition; almost everyone hears the same thing.", applyEffects({ happiness: -3, courage: 2, resilience: 1 }))];
  }
  function traineeYears(n) {   // the years between chapters: practice rooms instead of study halls
    if (!hasFlag("trainee")) return [];
    markScene("trainee");
    applyEffects({ singing: 3 * n, dance: 3 * n, expressiveness: 2 * n, stamina: n, happiness: -n, math_science: -n, language: -n });
    return [L("Trainee life: school in the day, the practice room until midnight, and a monthly evaluation where someone always goes home.")];
  }
  function debutOffer() {   // decided once, the winter you finish high school
    if (!hasFlag("trainee")) return false;
    const ip = idolPeer(), p = ip < D.DEBUT_PEER ? 0.01 : Math.min(0.75, 0.25 + (ip - D.DEBUT_PEER) / 25) * (S.goal === "idol" ? 1.6 : 0.4);
    if (S.debut_offer == null) S.debut_offer = R.random() < p;
    return S.debut_offer;
  }
  const proReady = () => hasFlag("student_athlete") && peer("athleticism") >= D.PRO_ATHLETE_PEER;
  function goalState(g = S.goal) {   // met | on_way | short | ready
    if (hasFlag("goal_met")) return "met";
    const [, kind, target] = D.GOALS[g];
    if (kind === "medical" && D.MEDICAL_UNIS.includes(S.schools.university)) return "on_way";
    if (kind === "law" && (hasFlag("law_school") || hasFlag("law_school_done"))) return "on_way";
    if (kind === "exam" && S.exam && S.exam.key === target) return "on_way";
    return goalShorts(g).length ? "short" : "ready";
  }
  function setGoal(g) {
    if (g === "none") { S.goal = null; return; }
    if (g !== S.goal) { S.goal = g; S.goal_age = S.player_age; }
  }
  function goalReached(k) {
    if (S.goal && D.GOALS[S.goal][3] === k && !hasFlag("goal_met")) { setFlag("goal_met"); S.goal_met_age = S.player_age; S.goal_news = true; }
  }
  function goalNews() {   // a line in the year you get there
    if (!S.goal_news) return [];
    S.goal_news = false;
    return [L(`The dream you chose at ${S.goal_age} comes true: ${D.GOALS[S.goal][0]}.`, applyEffects({ happiness: 6, self_efficacy: 3 }))];
  }
  const examYears = (k) => { const m = examReadiness(k).margin; return m >= D.EXAM_FAST_MARGIN ? 1 : m >= D.EXAM_MID_MARGIN ? 2 : 3; };
  const lawSchoolOpen = () => hasFourYear() && !hasFlag("law_school_done") && !hasFlag("law_school") && S.player_age < 45;
  const lawSchoolElite = () => examAbility(D.LAW_ATTRS) >= D.ELITE_PEER;   // lawyers: the top 3% only
  const examAbility = (attrs) => attrs.reduce((a, k) => a + peer(k), 0) / attrs.length;
  const examBonus = (prep) => D.EXAM_PREP_BONUS * Math.min(2.2, Math.sqrt(prep));
  function startExamPrep(k) {
    S.life_stage = "exam_prep";
    const n = k === "bar" ? 1 : examYears(k);
    S.exam = { key: k, years: 0, years_left: n, prep: 0, last: null };
    setFlag("exam_prep");
    return [L(`You start preparing for the ${examName(k)}. ${D.EXAMS[k].desc}`), L(n === 1 ? "You're well prepared: about a year of study should do it." : `About ${n} years of study before you're ready.`)];
  }
  function passExam(k) {   // the job that the exam leads to
    const x = D.EXAMS[k];
    setFlag("passed_" + k);
    takeJob(x.job);
    S.exam = null;
    markScene("exam_pass", { job: x.job });
    return L(`You pass the ${examName(k)}. Your name is on the list — you'll start as a ${jobName(x.job).toLowerCase()}.`, applyEffects({ career: 10, happiness: 8, self_efficacy: 4, money: 2 }));
  }
  // a year of exam prep: no lottery — when the years you needed are done, you pass
  function examStudyYear() {
    const k = S.exam.key, x = D.EXAMS[k];
    S.exam.years += 1; S.exam.years_left -= 1; S.exam_years_total = (S.exam_years_total || 0) + 1;
    const eff = { money: -2, happiness: S.exam.years >= 3 ? -3 : -1 };
    for (const a of x.stages[0][1]) eff[a] = 2;
    const lines = [L(`Year ${S.exam.years} of studying for the ${examName(k)}: past papers, mock exams and early mornings.`, applyEffects(eff))];
    if (S.exam.years_left <= 0) lines.push(passExam(k));
    return lines;
  }
  // law school: needs a 4-year degree; an entrance test plus your GPA, then three years of school, then the bar exam
  function applyLawSchool() {
    if (lawSchoolElite()) {   // the button only opens for the top 3%, and then you're in
      setFlag("law_school"); S.life_stage = "law_school"; S.law_years = 0;
      return [L("An acceptance letter from a law school. Three years of cases, statutes and very little sleep.", applyEffects({ career: 4, happiness: 4, self_efficacy: 2 }))];
    }
    return [L("The law school entrance test doesn't go your way. No acceptance this year.", applyEffects({ happiness: -3, self_efficacy: -1 }))];
  }
  function lawSchoolYear() {
    S.law_years += 1;
    const lines = [L(`Law school, year ${S.law_years}: case books, moot court, and tuition that hurts.`, applyEffects({ money: -3, happiness: -1, reasoning: 2, language: 2, memory: 1 }))];
    if (S.law_years >= D.LAW_SCHOOL_YEARS) {
      setFlag("law_school_done");
      lines.push(L("You graduate from law school. Next: the bar exam."), ...startExamPrep("bar"));
    }
    return lines;
  }

  // ---------------------------------------------------------------- money: a monthly budget (in units of 10,000 won)
  // Pay by job, minus housing, living costs, children and insurance; what's left is saved (or borrowed).
  // Housing: with your parents, monthly rent (wolse) with a deposit, a lump-sum lease (jeonse) on a bank
  // loan, or your own home on a mortgage. The amounts are rough game estimates (docs/culture_notes.md).
  function fin() {
    if (!S.fin) S.fin = { rate: Math.round(Math.max(1, inflation() + D.REAL_RATE) * 10) / 10, cash: 0, home: "parents", deposit: 0, loan: 0, mortgage_years: 0, home_value: 0, insured: false,
      invest_mode: "none", invested: 0, public_years: 0, pension_years: 0, pension: 0, asked: {}, leave_pending: false, last: null };
    return S.fin;
  }
  // past worlds: prices and pay follow the calendar year (D.PRICE_INDEX / D.WAGE_INDEX, official yearly series),
  // relative to the latest year in the table; with no table, every year is priced like today
  function levelAt(table, year) {
    const ys = Object.keys(table).map(Number).sort((a, b) => a - b);
    if (!ys.length) return 1;
    const last = table[ys[ys.length - 1]];
    if (year >= ys[ys.length - 1]) return 1;
    if (year <= ys[0]) return table[ys[0]] / last;
    let k = ys.findIndex((y) => y > year);
    const y0 = ys[k - 1], y1 = ys[k], t = (year - y0) / (y1 - y0);
    return (table[y0] * (1 - t) + table[y1] * t) / last;
  }
  const calendarYear = () => (S.birth_year || new Date().getFullYear()) + S.player_age;
  const priceLevel = () => levelAt(D.WAGE_INDEX, calendarYear());   // what things cost in that year's money: follows incomes
  // inflation in a given year (%), from the consumer price index; today's (latest) inflation for future years
  function inflation(year = calendarYear()) {
    const t = D.PRICE_INDEX, ys = Object.keys(t).map(Number), last = Math.max(...ys);
    const y = Math.min(year, last), a = t[y], b = t[y - 1];
    return a && b ? 100 * (a / b - 1) : 2;
  }
  const wageLevel = () => levelAt(D.WAGE_INDEX, calendarYear());
  const PUBLIC_PENSION_JOBS = ["civil", "police", "firefighter", "soldier", "teacher", "public", "judge", "prosecutor"];
  function monthlyPay() {
    const st = S.life_stage, j = S.job;
    if (st === "working") {
      const base = D.SALARY[j] ?? D.SALARY.small;
      const grow = (D.EMPLOYERS[j] || [])[1] === "parttime" ? 1 : 1 + D.PAY_GROWTH * Math.min(S.work_years || 0, D.PAY_GROWTH_YEARS);
      return Math.round(base * grow * (0.85 + S.career / 330) * payFactor());
    }
    if (st === "business") return D.SALARY.business_struggling;
    if (st === "exam_prep" && S.exam && S.exam.last === "parttime") return D.SALARY.pt_cafe;
    if (st === "retired") return fin().pension + (S.player_age < 75 ? fin().side_pay || 0 : 0);
    return 0;
  }
  function budget() {
    const f = fin(), l = love(), kids = (S.children || []).filter((k) => S.player_age - k.born < 19).length;
    const married = l.status === "married";
    const student = ["university", "leave", "military"].includes(S.life_stage);
    const pay = monthlyPay(), partner = married && S.player_age < D.RETIRE_AGE ? D.PARTNER_PAY : 0;
    const rate = f.rate || D.RATE_START;
    const housing = student ? 0 : f.home === "jeonse" ? Math.round(f.loan * rate / 1200) + D.HOUSING_MONTHLY.own
      : D.HOUSING_MONTHLY[f.home] + (f.home === "own" && f.mortgage_years > 0 ? Math.round(D.MORTGAGE_MONTHLY * (0.7 + 0.3 * rate / D.RATE_START)) : 0) - (f.cheap_home ? 20 : 0);
    const living = student ? 0 : f.home === "parents" ? D.LIVING_AT_HOME : D.LIVING_ALONE + (married ? D.LIVING_PARTNER : 0);
    const children = kids * D.CHILD_MONTHLY + (S.children || []).filter((k) => S.player_age - k.born < 19).reduce((a, k) => a + (D.CHILD_HAGWON_MONTHLY[k.edu ?? 1] || 0), 0);
    const insurance = f.insured ? D.INSURANCE_MONTHLY : 0;
    const parents = (supportingParents() ? D.PARENT_SUPPORT : 0) + (f.care || 0) + (f.parent_care || 0);
    const help = f.kid_help || 0;
    const living2 = f.frugal ? Math.round(living * 0.7) : living;
    // pay and spending both follow income levels of the year (people bought less when they earned less);
    // that year's inflation shows up in interest rates, investment returns and home prices (financeYear)
    const wl = wageLevel(), w = (x) => Math.round(x * wl), p = w;
    const out = { pay: w(pay), partner: w(partner), help: w(help), housing: p(housing), living: p(living2), children: p(children), insurance: p(insurance), parents: p(parents) };
    out.income = out.pay + out.partner + out.help; out.spend = out.housing + out.living + out.children + out.insurance + out.parents;
    out.net = out.income - out.spend;
    return out;
  }
  const supportingParents = () => S.player_age >= D.PARENT_SUPPORT_AGE && S.family_means !== "comfortable" && S.family
    && (S.parents_gone || []).length < (S.family.household === "both" ? 2 : 1);
  const isFullTime = () => S.life_stage === "working" && (D.EMPLOYERS[S.job] || [])[1] !== "parttime";
  function financeYear() {
    if (!S.adult_started || S.player_age < 19) return [];
    const f = fin(), b = budget(), lines = [];
    let net = b.net * 12;
    if (S.life_stage === "working") {
      if (PUBLIC_PENSION_JOBS.includes(S.job)) f.public_years += 1; else if (isFullTime()) f.pension_years += 1;
    }
    if (f.leave_year) {   // a year of parental leave: the leave benefit instead of full pay
      net -= Math.round(b.pay * 12 * (1 - D.LEAVE_PAY_SHARE)); f.leave_year = false;
    }
    if (f.mortgage_years > 0 && f.home === "own") f.mortgage_years -= 1;
    // interest rates drift; a big move is news if you owe or save
    // interest rates drift toward that year's inflation plus a real rate (high in the 1980s-90s, low lately)
    const old = f.rate || D.RATE_START, target = Math.max(1, inflation() + D.REAL_RATE);
    f.rate = Math.round(Math.max(0.5, Math.min(20, old + 0.5 * (target - old) + R.gauss(0, D.RATE_SD))) * 10) / 10;
    if (Math.abs(f.rate - old) >= 1 && (f.loan > 0 || f.mortgage_years > 0)) lines.push(L(f.rate > old ? `Interest rates jump to ${f.rate}%. Your loan payments go up.` : `Interest rates fall to ${f.rate}%. Your loan gets cheaper.`, applyEffects({ happiness: f.rate > old ? -2 : 2 })));
    if (f.home === "own") {
      const r = R.random();
      if (r < D.HOME_CRASH) { f.home_value = Math.round(f.home_value * 0.8); lines.push(L("Apartment prices crash. Your home is worth a fifth less than last year — on paper.", applyEffects({ happiness: -4, money: -2 }))); }
      else if (r < D.HOME_CRASH + D.HOME_BOOM) { f.home_value = Math.round(f.home_value * 1.15); lines.push(L("A housing boom: apartments in your area jump in price. Your home is suddenly worth a lot more.", applyEffects({ happiness: 3, money: 2 }))); }
      else f.home_value = Math.round(f.home_value * (1 + R.gauss(D.HOME_GROWTH + inflation() / 100 - 0.02, 0.05)));
    }
    if (supportingParents() && !f.parents_said) { f.parents_said = true; lines.push(L("Your parents are getting older, and their savings are thin. You start sending them money every month.", applyEffects({ relationships: 2, money: -1 }))); }
    // investments
    if (f.invested > 0 && f.invest_mode !== "none") {
      const [mu0, sd, floor] = D.INVEST_RETURN[f.invest_mode];
      const mu = f.invest_mode === "savings" ? (f.rate || D.RATE_START) / 100 - 0.005 : mu0 + Math.max(0, inflation() - 2) / 100;   // nominal returns carry the era's inflation
      const r = Math.max(floor, R.gauss(mu, sd)), gain = Math.round(f.invested * r);
      f.invested = Math.max(0, f.invested + gain);
      if (r <= -0.4) lines.push(L(`${D.INVEST_NAMES[f.invest_mode]}: a crash. ${won(-gain)} gone this year.`, applyEffects({ happiness: -6, money: -4 })));
      else if (r >= 0.5) lines.push(L(`${D.INVEST_NAMES[f.invest_mode]}: a huge year. Up ${won(gain)}.`, applyEffects({ happiness: 5, money: 4 })));
      else if (Math.abs(gain) >= 100) applyEffects({ money: gain > 0 ? 1 : -1 });
    }
    // jeonse deposit fraud: a small yearly risk on a lump-sum lease
    if (f.home === "jeonse" && R.random() < D.JEONSE_FRAUD) {
      const lost = Math.round(f.deposit * 0.5);
      f.deposit -= lost; f.loan = Math.max(0, f.loan);
      lines.push(L(`Your landlord can't return the lease deposit — the building is mortgaged to the hilt. You lose ${won(lost)}.`, applyEffects({ happiness: -10, money: -8, self_efficacy: -2 })));
    }
    f.cash += net;
    if (f.cash < 0) {   // overdraft: borrow, and feel it
      f.loan += -f.cash; f.cash = 0;
      const said = f.short_said && S.player_age - f.short_said < 3;   // said once, then quietly every few years
      if (!said) { f.short_said = S.player_age; lines.push(L("The money runs out before the month does. You borrow to cover it.", applyEffects({ money: -3, happiness: -2 }))); }
      else applyEffects({ money: -2, happiness: -1 });
    } else if (f.loan > 0 && f.home !== "jeonse") { const pay = Math.min(f.loan, f.cash); f.loan -= pay; f.cash -= pay; }
    if (net > 0) applyEffects({ money: net >= 1500 ? 2 : 1 }); else if (net < 0) applyEffects({ money: -1 });
    f.last = { ...b, year: net };
    S.peak_rank = Math.max(S.peak_rank || 0, S.rank || 0); if (rankName()) S.peak_rank_name = S.rank >= (S.peak_rank_n || 0) ? rankName() : S.peak_rank_name; S.peak_rank_n = Math.max(S.peak_rank_n || 0, S.rank || 0);
    if (S.player_age % 10 === 0) (S.worth_by_decade = S.worth_by_decade || {})[S.player_age] = netWorth();
    return lines;
  }
  // amounts are in units of 10,000 won: 100 = ₩1 million, 100,000 = ₩1 billion
  const won = (m) => (Math.abs(m) >= 100000 ? `₩${(m / 100000).toFixed(1)} billion` : `₩${(m / 100).toFixed(1)} million`);
  const mortgageLeft = () => { const f = fin(); return f.home === "own" ? Math.round((D.HOME_PRICE - D.HOME_DOWN) * f.mortgage_years / D.MORTGAGE_YEARS) : 0; };
  const netWorth = () => { const f = fin(); return f.cash + f.deposit + f.invested + (f.home === "own" ? f.home_value - mortgageLeft() : 0) - f.loan; };
  // money decisions waiting this year (asked once each, or when something changes): -> key or null
  function moneyDue() {
    if (!S.adult_started || S.player_age < 20) return null;
    const f = fin(), l = love();
    if (f.leave_pending) return "parental_leave";
    if (S.life_stage === "retired" && !f.asked.short) { const b = budget(); if (b.net < 0 && f.cash < -b.net * 12) return "retire_money"; }
    if (isFullTime() && !f.asked.home) return "home";
    if (isFullTime() && !f.asked.insurance) return "insurance";
    if (l.status === "married" && !f.asked.married_home && f.home !== "own") return "home";
    if (f.home !== "own" && f.cash >= D.HOME_DOWN * priceLevel() && (!f.asked.buy || S.player_age - f.asked.buy >= 5)) return "home";
    if (f.cash >= D.INVEST_MIN && S.player_age < 75 && (!f.asked.invest || S.player_age - f.asked.invest >= (yearlyMode() ? 3 : 5))) return "invest";
    return null;
  }
  function homeVariant() {
    const f = fin(), l = love();
    if (f.home !== "own" && f.cash >= D.HOME_DOWN * priceLevel() && f.asked.home) return "buy";
    if (l.status === "married" && f.asked.home) return "married";
    return "first";
  }
  function homeChoice(c) {
    const f = fin(), v = homeVariant(), l = love();
    f.asked.home = true;
    if (v === "married") f.asked.married_home = true;
    if (v === "buy") f.asked.buy = S.player_age;
    const back = f.deposit; f.cash += back; f.deposit = 0;   // the old deposit comes back when you move
    if (c !== "parents" && c !== "stay" && c !== "no") markScene("realestate");   // contracts are signed at the neighbourhood real estate office
    if (c === "parents") { f.home = "parents"; return [L("You stay at your parents' place. No rent — and no privacy.", applyEffects({ happiness: -1, relationships: 1 }))]; }
    if (c === "wolse") {
      f.home = "wolse"; f.deposit = Math.round(D.WOLSE_DEPOSIT * priceLevel()); f.cash -= f.deposit;
      return [L(`A place of your own on monthly rent: a ${won(f.deposit)} deposit, then rent every month.`, applyEffects({ happiness: 3 }))];
    }
    if (c === "jeonse") {
      f.home = "jeonse"; f.deposit = Math.round(D.JEONSE_DEPOSIT * priceLevel());
      const own = Math.min(f.cash, Math.round(f.deposit * 0.3)); f.cash -= own; f.loan += f.deposit - own;
      return [L(`A jeonse lease: one big deposit of ${won(f.deposit)}, mostly a bank loan, and no monthly rent — just the loan interest.`, applyEffects({ happiness: 3, money: -1 }))];
    }
    if (c === "buy") {
      f.home = "own"; f.home_value = Math.round(D.HOME_PRICE * priceLevel()); f.cash -= Math.round(D.HOME_DOWN * priceLevel()); f.mortgage_years = D.MORTGAGE_YEARS;
      f.loan = Math.max(0, f.loan - back);
      setFlag("home_owner");
      return [L(`You buy an apartment: ${won(f.home_value)}, ${won(Math.round(D.HOME_DOWN * priceLevel()))} down and a ${D.MORTGAGE_YEARS}-year mortgage for the rest.`, applyEffects({ happiness: 8, money: -3, self_efficacy: 2 }))];
    }
    return [];   // keep things as they are
  }
  function insuranceChoice(c) {
    const f = fin(); f.asked.insurance = true; f.insured = c === "yes";
    return f.insured ? [L("You sign up for private health insurance. A small premium every month, just in case.")] : [];
  }
  function insurancePayout(kind) {   // a hospital stay or an injury: insurance pays some of it back
    const f = fin();
    if (!S.adult_started || !f.insured) return [];
    const amt = D.INSURANCE_PAYOUT[kind] || 100;
    f.cash += amt;
    return [L(`Your insurance pays out ${won(amt)} toward the bills.`, applyEffects({ money: 2 }))];
  }
  function investChoice(c) {
    const f = fin(); f.asked.invest = S.player_age;
    if (c === "keep") return [];
    f.cash += f.invested; f.invested = 0; f.invest_mode = c;
    if (c === "none") return [L("You cash out and keep your money where you can see it.")];
    const put = Math.round(f.cash * D.INVEST_SHARE[c]); f.cash -= put; f.invested = put;
    if (c === "crypto") setFlag("crypto");
    if (c === "leveraged") setFlag("leveraged");
    return [L(`${D.INVEST_NAMES[c]}: you put in ${won(put)}.`, applyEffects(c === "crypto" || c === "leveraged" ? { happiness: 2, resilience: -1 } : { happiness: 1 }))];
  }
  // parental leave: asked when a child is born while you work full-time (mothers and fathers both)
  function leaveVariant() { return hasFlag("took_parental_leave") ? "again" : "first"; }
  function leaveChoice(c) {
    const f = fin(); f.leave_pending = false;
    const mom = S.player_gender === "female";
    const intro = mom ? "Maternity leave covers the first months after the birth." : "You take a few days of paternity leave for the birth.";
    if (c === "year") {
      setFlag("took_parental_leave"); f.leave_year = true;
      return [L(`${intro} Then a year of parental leave: a reduced benefit instead of your salary, and every day at home with the baby.`, applyEffects({ happiness: 5, relationships: 5, career: -4, money: -2, sensitivity: 2 }))];
    }
    if (c === "months") {
      setFlag("took_parental_leave");
      return [L(`${intro} Then a few months of parental leave before you go back to work.`, applyEffects({ happiness: 3, relationships: 3, career: -1, money: -1 }))];
    }
    return [L(`${intro} Then straight back to work. The baby's first steps happen on a video call.`, applyEffects({ happiness: -2, relationships: -2, career: 1 }))];
  }
  function retireMoneyVariant() { const own = fin().home === "own", kids = (S.children || []).length > 0; return own && kids ? "own_kids" : own ? "own" : kids ? "kids" : "none"; }
  function retireMoneyChoice(c) {
    const f = fin(); f.asked.short = true;
    if (c === "downsize") {
      const freed = Math.round(f.home_value * 0.4); f.cash += freed; f.home_value -= freed;
      return [L(`You sell the apartment and move somewhere smaller. ${won(freed)} freed up for the years ahead.`, applyEffects({ happiness: -2 }))];
    }
    if (c === "cheaper") { f.cheap_home = true; return [L("You move to a cheaper place further out. Smaller rooms, a longer bus ride to the grandchildren.", applyEffects({ happiness: -2 }))]; }
    if (c === "work") { f.side_pay = D.SENIOR_JOB_PAY; return [L("You take a part-time job again: building security, a few shifts a week. It pays the bills and gets you out of the house.", applyEffects({ happiness: 1, health: -1 }))]; }
    if (c === "kids") { f.kid_help = D.KID_HELP * Math.min(3, S.children.length); return [L("Your children chip in every month. You're grateful, and a little embarrassed.", applyEffects({ relationships: 2, self_efficacy: -2 }))]; }
    f.frugal = true;
    return [L("You cut back on everything: no more eating out, the heating turned low.", applyEffects({ happiness: -4, health: -1 }))];
  }
  function retirePension() {   // decided once, on the last day of work
    const f = fin(), last = D.SALARY[S.job] ?? D.SALARY.small;
    f.pension = Math.round(D.PUBLIC_PENSION_RATE * Math.min(f.public_years, 36) * last + D.NATIONAL_PENSION_RATE * f.pension_years * Math.min(last, D.NATIONAL_PENSION_CAP));
    return f.pension;
  }

  // ---------------------------------------------------------------- the career ladder: ranks, raises, specialists, judges
  const rankLadder = () => (S.job === "civil" ? D.RANKS.civil : (D.EMPLOYERS[S.job] || [])[1] === "company" ? D.RANKS.company : null);
  const rankName = () => { const l = rankLadder(); return l ? l[Math.min(S.rank || 0, l.length - 1)] : null; };
  function payFactor() {   // rank, raises, residency and specialty on top of the base pay
    let f = 1 + D.RANK_PAY * (S.rank || 0) + (rankLadder() && (S.rank || 0) >= rankLadder().length - 1 ? D.EXEC_BONUS : 0);
    f *= 1 + (S.raise || 0);
    if (S.player_age >= D.RETIRE_AGE) f *= D.EXTEND_PAY;   // kept on past retirement age, as a contract worker
    if (S.job === "doctor") f *= S.residency_left > 0 ? D.RESIDENT_PAY : hasFlag("specialist") ? D.SPECIALIST_PAY : 1;
    return f;
  }
  function promotionYear() {   // called once a year at work
    const lines = [];
    S.job_years = (S.job_years || 0) + 1;
    if (S.job === "doctor" && S.residency_left > 0) {
      S.residency_left -= 1;
      if (!S.residency_left) { setFlag("specialist"); lines.push(L("Residency is over. You pass the specialist board exam: a specialist now, with the pay to match.", applyEffects({ career: 8, happiness: 6, money: 3 }))); }
      return lines;
    }
    const ladder = rankLadder();
    if (!ladder || !isFullTime()) return lines;
    S.rank = S.rank || 0; S.rank_years = (S.rank_years || 0) + 1;
    if (S.rank >= ladder.length - 1 || S.rank_years < D.RANK_YEARS[S.rank]) return lines;
    const top = S.rank === ladder.length - 2;
    const p = (top ? 0.12 : 0.55) + (peer("leadership") + peer("communication") - 100) / 200 + (S.career - 50) / 150 + (trait("benefactor") - 50) / 500;
    if (R.random() < Math.max(0.03, Math.min(0.9, p))) {
      S.rank += 1; S.rank_years = 0; markScene("promoted");
      lines.push(L(top ? `You're made an executive (imwon): ${ladder[S.rank]}. A corner office, a driver — and a contract renewed one year at a time.` : `Promoted: ${ladder[S.rank]}.`, applyEffects(top ? { career: 8, happiness: 6, fame: 2 } : { career: 3, happiness: 3 })));
    } else if (S.rank_years === D.RANK_YEARS[S.rank] + 2) lines.push(L("Passed over for promotion again. A younger colleague gets the title.", applyEffects({ happiness: -3, self_efficacy: -1 })));
    return lines;
  }
  const raiseChance = () => Math.max(0.1, Math.min(0.8, 0.35 + (peer("communication") + peer("charisma") - 100) / 200 + (S.career - 50) / 200));
  function askRaise() {
    S.career_checked = S.work_years;
    if (R.random() < raiseChance()) { S.raise = (S.raise || 0) + D.RAISE_STEP; return [L("You make your case, numbers and all. Your manager agrees: a raise from next month.", applyEffects({ money: 2, happiness: 3, self_efficacy: 2 }))]; }
    return [L("Your manager hears you out — and says the budget is frozen this year. It's awkward in meetings for a while.", applyEffects({ happiness: -2, relationships: -1 }))];
  }
  // one-off career turns for doctors and lawyers -> decision key or null
  function careerTurnDue() {
    if (S.life_stage !== "working") return null;
    if (S.job === "doctor" && !S.residency_asked) return "residency";
    if (S.job === "lawyer" && (S.job_years || 0) >= D.BENCH_YEARS && !S.bench_asked) return "bench";
    return null;
  }
  function residencyChoice(c) {
    S.residency_asked = true;
    if (c === "yes") { S.residency_left = D.RESIDENCY_YEARS; return [L("You start residency: thirty-six-hour shifts, little pay, and a lot of learning.", applyEffects({ health: -3, happiness: -2, career: 3 }))]; }
    return [L("You skip residency and start working at a local clinic as a general practitioner.", applyEffects({ happiness: 2 }))];
  }
  function benchChoice(c) {
    S.bench_asked = true;
    if (c === "stay") return [];
    const p = normalCdf(((peer("reasoning") + peer("leadership") + peer("willpower")) / 3 + (S.career - 50) / 5 - 62) / 7);
    if (R.random() < p) {
      takeJob(c); S.job_years = 0;
      return [L(c === "judge" ? "You're appointed a judge. A robe, a heavy caseload, and verdicts with your name on them." : "You're appointed a prosecutor. Investigations, indictments and long nights at the office.", applyEffects({ career: 6, fame: 3, happiness: 4 }))];
    }
    return [L("Your application isn't successful this time. You stay at the firm.", applyEffects({ happiness: -2 }))];
  }

  // ---------------------------------------------------------------- history: the year you live in (past worlds)
  // Big dated events, told at the age you were (a past world's birth year; today's world has none yet).
  function historyCatchUp() {
    const lines = [], seen = (S.history_seen = S.history_seen || []);
    // how things worked in your time (school, exams, war service), told at the age it applied
    for (const [y0, y1, a0, a1, key, text, menOnly] of D.ERA_NOTES) {
      if (seen.includes(key) || (menOnly && S.player_gender !== "male")) continue;
      for (let age = a0; age <= Math.min(a1, S.player_age); age++) {
        const y = S.birth_year + age;
        if (y < y0 || y > y1) continue;
        seen.push(key);
        lines.push(L(text, applyEffects(D.ERA_EFFECTS[key] || {})));
        if (key === "war_service") { S.military_done = true; setFlag("war_veteran"); }
        break;
      }
    }
    for (const ev of D.HISTORY) {
      const [year, key, text] = ev;
      const age = year - S.birth_year;
      if (age < 0 || age > S.player_age || seen.includes(key)) continue;
      seen.push(key);
      if (age < 4) continue;   // too young to remember
      lines.push(L(fmt(text, String(year), String(age)), applyEffects(ev[3] || {})));
      if (key === "imf" && S.life_stage === "working" && age === S.player_age && !["route"].includes((D.EMPLOYERS[S.job] || [])[1]) && S.job !== "public_corp" && R.random() < D.IMF_LAYOFF) {
        S.life_stage = "jobless"; markScene("laid_off");
        lines.push(L("Your company goes under in the crisis. You're one of the hundreds of thousands out of work that winter.", applyEffects({ money: -5, happiness: -6 })));
      }
      if ((key === "gfc" || key === "covid") && fin().invested > 0) { const loss = Math.round(fin().invested * 0.3); fin().invested -= loss; lines.push(L(`Your investments fall with the market: ${won(loss)} gone, for now.`, applyEffects({ happiness: -3 }))); }
    }
    return lines;
  }

  // ---------------------------------------------------------------- life events: work, old age, your children
  // Random once-a-year happenings; a decision they need is left in S.life_pending for the story to ask.
  function lifeYear() {
    const lines = [], a = S.player_age, l = love();
    // at work
    if (isFullTime() && a < (S.retire_at || D.RETIRE_AGE) && R.random() < D.WORK_EVENT_P) {
      const r = R.random();
      const own = D.JOB_EVENTS[S.job];
      if (r < 0.2 && (D.EMPLOYERS[S.job] || [])[1] === "company" && S.career >= 55 && !S.life_pending) S.life_pending = "headhunt";
      else if (r < 0.55 && own) { const [text, eff] = R.choice(own); lines.push(L(text, applyEffects(eff))); }
      else if (r < 0.65 && markScene("hoesik") === undefined) lines.push(L("A team dinner (hoesik) that goes to a second round, then a third. You learn a lot about your colleagues — and very little sleep.", applyEffects({ relationships: 1, health: -1 })));
      else if (r < 0.8) {
        S.overwork = (S.overwork || 0) + 1; markScene("overtime");
        lines.push(L("A crunch season at work: late nights all month, weekends included.", applyEffects({ health: -2, happiness: -2, career: 1 })));
        if (S.overwork >= 3 && !S.life_pending) S.life_pending = "burnout";
      } else if (["single", "divorced"].includes(l.status) && a >= 25 && a <= 32 && !l.partner && R.random() < 0.5) {
        lines.push(L("Something starts with a colleague: coffee breaks that run long, then dinner after work."), startDating(newPartner("work")));
      }
    }
    if (isFullTime() && !S.extend_asked && a === (D.RETIRE_AGE - 1) && !S.life_pending) S.life_pending = "extend";
    // your children growing up
    for (const k of S.children || []) lines.push(...childYear(k));
    const newborn = (S.children || []).find((k) => a - k.born === 1);
    if (newborn && R.random() < 0.4) {   // the first year: nobody sleeps
      markScene("night_cry", { f: newborn.gender === "female" });
      lines.push(L(`${newborn.name} wakes up crying every two hours. You learn to warm a bottle with your eyes closed.`, applyEffects({ health: -1, happiness: -1, resilience: 1 })));
    }
    if (S.first_pay_due && (S.parents_gone || []).length < 2) {
      S.first_pay_due = false; markScene("first_pay");
      lines.push(L("Your first paycheck. You buy your parents red long underwear — the old tradition for a first salary — and slip an envelope in with it. Your mother pretends it's too much.", applyEffects({ happiness: 3, relationships: 2, money: -1 })));
    } else S.first_pay_due = false;
    lines.push(...petYears());
    if (S.pet_since != null && R.random() < 0.15) lines.push(L(fmt(R.choice(S.pet_kind === "cat" ? D.CAT_LINES : D.DOG_LINES), S.pet_name), applyEffects({ happiness: 2, health: S.pet_kind === "cat" ? 0 : 1 })));
    if (isFullTime() && S.pet_since == null && !S.life_pending && a <= 70) {   // from your first job on, you can adopt a dog of your own
      const since = S.pet_asked == null ? 99 : a - S.pet_asked;
      if (S.pet_asked == null || (since >= (S.pet_lost ? 2 : 8) && R.random() < (S.pet_lost ? 0.4 : 0.2))) { S.pet_asked = a; S.life_pending = "pet_adopt"; }
    }
    lines.push(...familyYear());
    // old age
    if (a >= 60) {
      if (l.status === "married" && l.partner) {
        const sa = a + (l.partner.gap || 0), q = 0.006 * Math.exp(0.095 * (sa - 65)) * (l.partner.gender === "male" ? 1 : 0.7);
        if (R.random() < q) {
          const p = l.partner;
          l.past.push({ name: p.name, from: p.met, to: a, how: "widowed", married: true });
          l.status = "widowed"; l.partner = null; setFlag("widowed"); markScene("funeral");
          lines.push(L(`${p.name} passes away. After all those years, the apartment is very quiet.`, applyEffects({ happiness: -14, relationships: -3, health: -3 })));
        } else if (R.random() < D.LATE_DIVORCE) {
          lines.push(L(`After the children leave, you and ${l.partner.name} find you've been living separate lives for years. A late divorce (hwanghon ihon).`, applyEffects({ happiness: -4, money: -4 })));
          endRelationship("late divorce");
        }
      } else if (["widowed", "divorced", "single"].includes(l.status) && !l.partner && a <= 82 && R.random() < D.LATE_ROMANCE) {
        const np = newPartner("hobby"); np.late = true;
        lines.push(L("At the community centre's dance class, someone keeps choosing you as a partner."), startDating(np));
      }
    }
    lines.push(...lateLifeYear());
    if (a >= 75 && !hasFlag("dementia") && R.random() < D.DEMENTIA_P * (1 + (a - 75) / 5)) {
      setFlag("dementia");
      lines.push(L("You start forgetting things — names, the stove, the way home from the market. The doctor says it's dementia.", applyEffects({ memory: -12, happiness: -6, relationships: -2 })));
    }
    if (a >= 80 && !S.care_asked && (hasFlag("dementia") || S.health < 35) && !S.life_pending) S.life_pending = "care";
    return lines;
  }
  // living alone in old age: loneliness builds up unless something in your week brings people in; it can turn into depression
  const livesAlone = () => { const l = love(); return S.player_age >= D.LONELY_AGE && !(l.status === "married" && l.partner) && !S.lives_with_kids; };
  function socialTies() {
    let n = currentActs().filter((k) => D.SOCIAL_SENIOR.includes(k)).length;
    if (D.RETIRE_SOCIAL.includes(S.retire_life)) n += 1;
    if (S.senior_center) n += 1;
    if (S.checkin) n += 0.5;
    if (S.pet) n += 0.5;
    if ((S.children || []).some((k) => (k.bond || 0) >= 2)) n += S.far_from_kids ? 0.2 : 0.5;   // far away, a close child is a phone call
    if (S.country_life === "hometown") n += 0.5;   // old friends and relatives nearby
    if (love().partner) n += 1;   // a late-life companion
    return n;
  }
  // ---------------------------------------------------------------- the family dog
  // S.pet_since: your age when the dog came; S.pet_age0: the dog's age then. A dog lives about twelve to fifteen years; illness can come early.
  function newPet(age0, kind = "dog") {
    S.pet = true; S.pet_since = S.player_age; S.pet_age0 = age0; S.pet_kind = kind; S.pet_name = R.choice(kind === "cat" ? D.CAT_NAMES : D.PET_NAMES);
  }
  const petAge = () => S.player_age - S.pet_since + (S.pet_age0 || 0);
  function petYears() {   // every year since the last check (childhood chapters cover several years at once)
    const lines = [];
    if (!S.pet_init) {   // some families already have a dog when you're born
      S.pet_init = true; S.pet_checked = S.player_age;
      if (R.random() < D.HOME_DOG_AT_BIRTH) {
        const cat = R.random() < 0.35;
        newPet(R.randint(0, 7), cat ? "cat" : "dog"); S.pet_since = 0; setFlag("born_with_dog");
        lines.push(L(cat ? `There's a cat at home, ${S.pet_name}, who was here before you. It sleeps at the foot of your cot and pretends not to care about you.`
          : `There's a dog at home, ${S.pet_name}, who was here before you. It sleeps beside your cot and follows you everywhere once you can crawl.`, applyEffects({ happiness: 2 })));
      }
    }
    for (let y = (S.pet_checked ?? S.player_age) + 1; y <= S.player_age && S.pet_since != null; y++) {
      const pa = y - S.pet_since + (S.pet_age0 || 0);
      const q = S.pet_kind === "cat" ? (pa >= 17 ? 0.4 : pa >= 14 ? 0.2 : pa >= 9 ? 0.04 : 0.012)   // a cat lives about fifteen years, often longer
        : (pa >= 15 ? 0.5 : pa >= 12 ? 0.25 : pa >= 8 ? 0.06 : 0.015);
      if (R.random() < q) lines.push(petDies(y, pa < 8));
    }
    S.pet_checked = S.player_age;
    return lines;
  }
  function petDies(y, early) {
    const name = S.pet_name || "your dog";
    S.pet_lost = name; S.pet_since = null; S.pet = false;
    if (y < 13) {   // a child's first goodbye
      setFlag("pet_loss_child"); markScene("tears");
      return L(early ? `${name} gets sick suddenly and doesn't come home from the animal hospital. You cry yourself to sleep for a week, and your parents let you keep ${name}'s blanket.`
        : `${name}, old and slow now, goes to sleep one night and doesn't wake up. It's the first time someone you love has died. You keep the collar in your desk drawer.`, applyEffects({ happiness: -5, sensitivity: 2, resilience: 1 }));
    }
    markScene("pet_farewell");
    return L(early ? `${name} gets sick, years too soon. At the animal hospital the vet says there's nothing more to do, and you stay until the end.`
      : `At the animal hospital the vet says it's time. You stay with ${name} until the end and carry the collar home.`, applyEffects({ happiness: -5, sensitivity: 1 }));
  }
  function lonelinessYear() {
    const lines = [];
    if (!livesAlone()) { S.lonely = Math.max(0, (S.lonely || 0) - 1); }
    else S.lonely = Math.max(0, Math.min(6, (S.lonely || 0) + 1 - 0.4 * socialTies() - (S.relationships >= 60 ? 0.2 : 0)));
    const lonely = S.lonely || 0;
    if (hasFlag("late_depression")) {
      applyEffects({ happiness: -3, health: -1 }); S.lifespan_adj -= 0.15;
      const p = 0.12 + (S.depr_treated ? 0.35 : 0) + 0.08 * socialTies();
      if (R.random() < p) {
        delete S.flags.late_depression; S.lonely = Math.min(lonely, 1);
        lines.push(L(S.depr_treated ? "Slowly, the fog lifts. The medicine helps, the talks help, and one morning you notice you're hungry for breakfast." : "Slowly, the fog lifts. You start answering the phone again.", applyEffects({ happiness: 6 })));
      } else if (!S.life_pending && S.player_age - (S.lonely_asked || 0) >= 3) { S.lonely_asked = S.player_age; S.life_pending = "lonely"; }
      return lines;
    }
    if (lonely >= 3 && R.random() < 0.2 + 0.08 * (lonely - 3) + (hasFlag("widowed") ? 0.05 : 0)) {
      setFlag("late_depression"); S.depr_treated = false; markScene("alone");
      lines.push(L("The loneliness settles in deeper. You stop going out, stop cooking, stop picking up the phone. It's depression, though you wouldn't call it that.", applyEffects({ happiness: -8, health: -2 })));
      if (!S.life_pending) { S.lonely_asked = S.player_age; S.life_pending = "lonely"; }
    } else if (lonely >= 2 && !S.life_pending && S.player_age - (S.lonely_asked || 0) >= 5) { S.lonely_asked = S.player_age; S.life_pending = "lonely"; }
    else if (lonely >= 2 && R.random() < 0.3) { markScene("alone"); lines.push(L(R.choice(D.LONELY_LINES), applyEffects({ happiness: -2 }))); }
    return lines;
  }
  function lonelyChoice(c) {
    const was = hasFlag("late_depression");
    if (c === "treat") { S.depr_treated = true; return [L("You tell the doctor the truth. A referral, medicine, and a counsellor who calls every two weeks. It's a start.", applyEffects({ happiness: 2 }))]; }
    if (c === "center") { markScene("senior_center"); S.senior_center = true; S.lonely = Math.max(0, (S.lonely || 0) - 2); return [L("The senior centre smells of barley tea and floor wax. By the second week, people save you a seat at lunch.", applyEffects({ relationships: 3, happiness: 3 }))]; }
    if (c === "checkin") { S.checkin = true; S.lonely = Math.max(0, (S.lonely || 0) - 1); return [L("A care worker calls every morning and visits twice a week. Someone now knows how you are.", applyEffects({ happiness: 2, health: 1 }))]; }
    if (c === "pet") { newPet(R.randint(1, 4)); S.lonely = Math.max(0, (S.lonely || 0) - 1); return [L("A small dog from the shelter. It needs walking twice a day, so you go out twice a day — and the neighbours start talking to you.", applyEffects({ happiness: 4, health: 1, money: -1 }))]; }
    if (c === "kids") { S.lives_with_kids = true; S.far_from_kids = false; S.lonely = 0; return [L("You move into your child's apartment. Less space, more noise, and grandchildren knocking on your door.", applyEffects({ happiness: 3, relationships: 3 }))]; }
    return [L(was ? "\"I'm fine,\" you say. The doctor doesn't look convinced." : "You tell yourself you're used to it.", applyEffects({ happiness: -1 }))];
  }
  // retiring to your hometown or to a farm: cheaper, greener, and far from the children in the city
  function moveToCountry(c) {
    S.retire_life = c; S.country_life = c; fin().cheap_home = true;
    if ((S.children || []).length) S.far_from_kids = true;
    const home = S.birthplace && S.birthplace.kind === "m";
    if (c === "farm") return [L(`You sell up and move to a village with a field, a small house and a lot to learn. The neighbours call you the newcomer (gwinongin) for years.`, applyEffects({ health: 2, happiness: 3, money: -6, stamina: 2 }))];
    return [L(home ? "You move back to the township you grew up in. The school is closed now, but the bus stop is where it always was." : "You move back to your hometown. Half the shops are new; the bathhouse and the market are exactly the same.", applyEffects({ happiness: 4, relationships: 1 }))];
  }
  // grown children live in the cities; you see them at the holidays
  function emptyNestYear() {
    const a = S.player_age, kids = (S.children || []).filter((k) => a - k.born >= 22);
    if (a < 55 || !kids.length) return [];
    const far = S.far_from_kids || (S.birthplace && S.birthplace.kind === "m" && S.country_life !== undefined);
    const lines = [];
    if (S.country_life === "farm" && R.random() < 0.3) { const [t, e] = R.choice(D.FARM_YEARS); lines.push(L(t, applyEffects(e))); }
    if (far && R.random() < 0.35) {
      const [text, eff] = R.choice(D.EMPTY_NEST_LINES);
      markScene(R.random() < 0.5 ? "holiday_rush" : "family_hug");
      lines.push(L(text, applyEffects(eff)));
      if (livesAlone()) S.lonely = Math.min(6, (S.lonely || 0) + 0.5);
    } else if (!far && R.random() < 0.12) lines.push(L("Your children are busy with their own lives. Sunday lunches turn into a phone call every other week.", applyEffects({ happiness: -1 })));
    return lines;
  }
  // later life: grandchildren, retirement days, reunions, growing old together
  function lateLifeYear() {
    const lines = [], a = S.player_age, l = love();
    if (S.grandkids && a >= 55 && a <= 78 && !S.grandkid_asked && !S.life_pending && R.random() < 0.3) { S.grandkid_asked = true; S.life_pending = "grandkid_care"; }
    if (S.life_stage === "retired" && !S.life_pending && (!S.retire_life || (a - (S.retire_asked || a) >= 5 && a < 85))) { S.life_pending = "retire_life"; }
    lines.push(...emptyNestYear());
    lines.push(...lonelinessYear());
    const rl = S.retire_life && a < 85 && R.random() < 0.25 ? D.RETIRE_DAYS[S.retire_life] : null;
    if (rl) lines.push(L(rl[0], applyEffects(rl[1])));
    if (S.grandkid_care && a < 78 && R.random() < 0.2 && markScene("grandkids", { steps: R.random() < 0.3, alt: R.random() < 0.5 }) === undefined) lines.push(L(S.grandkid_care === "yes" ? "Your grandchild's first word is a name for you. The whole family argues about which grandparent it meant." : "Weekend with the grandchildren: the apartment is a mess by noon and silent by eight.", applyEffects({ happiness: 3, health: S.grandkid_care === "yes" ? -1 : 0 })));
    if ([40, 50, 60, 70].includes(a) && R.random() < 0.5) {
      lines.push(L(a >= 60 ? "A class reunion: fewer chairs than last time, and everyone shows photos of grandchildren." : "A class reunion. Everyone looks older except, somehow, you — or so you tell yourself.", applyEffects({ relationships: 2, happiness: 2 })));
      if (["single", "divorced", "widowed"].includes(l.status) && !l.partner && a >= 50 && R.random() < 0.25) { const np = newPartner("friend"); np.late = a >= 60; lines.push(L("Someone from your old class sits next to you all evening. You exchange numbers."), startDating(np)); }
    }
    for (const [min, text, eff] of D.OLD_AGE_LINES) if (a >= min && a < 90 && R.random() < 0.04 && (min !== 65 || S.grandkids)) { lines.push(L(text, applyEffects(eff))); break; }
    if (l.status === "married" && l.partner && a >= 75 && !S.spouse_care && R.random() < 0.06) {
      S.spouse_care = true;
      lines.push(L(`${l.partner.name} has a stroke. You learn to cook the food the doctor allows, to help with the bath, to sleep lightly. You are old, and you are a carer.`, applyEffects({ health: -3, happiness: -4, relationships: 2 })));
    }
    if (l.status === "married" && l.partner && a >= 62 && R.random() < 0.1) {
      const yrs = l.married_age != null ? a - l.married_age : 0;
      const pick = R.choice(D.OLD_COUPLE.filter(([min]) => yrs >= min));
      if (R.random() < 0.5) markScene("hug", { old: true });
      lines.push(L(fmt(pick[1], l.partner.name), applyEffects(pick[2])));
    }
    return lines;
  }
  // brothers and sisters, ageing parents, holidays with two families; friends from your hobbies
  const sibWord = (sb) => (sb.sex === "male" ? (sb.older ? "older brother" : "younger brother") : (sb.older ? "older sister" : "younger sister"));
  function familyYear() {
    const lines = [], a = S.player_age, l = love();
    (S.family && S.family.siblings || []).forEach((sb, i) => {
      const age = a + (sb.older ? sb.age : -sb.age);
      if (!sb.married && age >= 28 && age <= 38 && R.random() < D.SIBLING_MARRY_P) {
        sb.married = true;
        lines.push(L(sb.sex === "male" ? (sb.older ? "Your older brother gets married. You give a speech, badly, and everyone cries anyway." : "Your younger brother gets married. You give a speech, badly, and everyone cries anyway.")
          : (sb.older ? "Your older sister gets married. You give a speech, badly, and everyone cries anyway." : "Your younger sister gets married. You give a speech, badly, and everyone cries anyway."), applyEffects({ happiness: 2, relationships: 2, money: -1 })));
      }
      if (!sb.biz && age >= 35 && age <= 55 && a >= 25 && R.random() < D.SIBLING_BIZ_P && !S.life_pending) { sb.biz = true; S.sib_loan = i; S.life_pending = "sibling_loan"; }
    });
    const alive = Object.entries(parentAgesAtBirth()).filter(([who, a0]) => a0 && !(S.parents_gone || []).includes(who));
    if (!S.parent_care_asked && alive.some(([, a0]) => a0 + a >= D.PARENT_CARE_AGE) && !S.life_pending) S.life_pending = "parent_care";
    if (!alive.length && fin().parent_care) fin().parent_care = 0;
    if (l.status === "married" && a >= 25 && a <= 65 && R.random() < D.HOLIDAY_P && !S.life_pending) S.life_pending = "holiday";
    // friends from your hobby clubs and bands
    const acts = currentActs();
    if (acts.some((k) => ["hobby_club", "band", "golf"].includes(k)) && R.random() < 0.15) {
      lines.push(L("A friendship from your club grows into the real thing: someone you call when things go wrong.", applyEffects({ relationships: 3, happiness: 2 })));
      if (["single", "divorced", "widowed"].includes(l.status) && !l.partner && a <= 32 && R.random() < 0.3) lines.push(startDating(newPartner("hobby")));
    }
    return lines;
  }
  // a child's milestones, told as they happen; where they end up depends on you, your money and luck
  // your choices as a parent: academies at 10, studying abroad at 15, the road they want at 18
  function childAsk(k, age) {
    if (S.life_pending) return;
    const i = S.children.indexOf(k);
    if (age >= 10 && age <= 12 && k.edu === undefined) { S.kid_ask = i; S.life_pending = "child_study"; }
    else if (age >= 15 && age <= 16 && !k.abroad_asked && S.player_age < 70) { S.kid_ask = i; S.life_pending = "child_abroad"; }
    else if (age === 18 && !k.wish) {
      k.wish = R.choice(D.CHILD_WISHES);
      if (k.wish !== "uni") { S.kid_ask = i; S.life_pending = "child_path"; }
    }
  }
  const askedChild = () => S.children[S.kid_ask];
  function childChoice(key, c) {
    const k = askedChild(), name = k.name;
    if (key === "child_study") {
      k.edu = { heavy: 2, some: 1, play: 0 }[c];
      if (c === "heavy") { k.bond = (k.bond || 0) - 1; return [L(`${name} goes from school to academy to academy, home after ten. The grades climb; the conversations at dinner get shorter.`, applyEffects({ happiness: -1 }))]; }
      if (c === "some") return [L(`English and math academies twice a week, and the rest of the time is ${name}'s own.`)];
      k.bond = (k.bond || 0) + 1;
      return [L(`No academies. ${name} spends afternoons at the playground and the library, and the other parents think you're brave or careless.`, applyEffects({ happiness: 2 }))];
    }
    if (key === "child_abroad") {
      k.abroad_asked = true;
      if (c === "stay") return [L(`${name} stays at school here, with the friends from the neighbourhood.`)];
      const cost = Math.round(D.CHILD_ABROAD_COST * wageLevel());
      fin().cash -= cost; k.abroad = true;
      if (c === "with") { k.bond = (k.bond || 0) + 1; return [L(`${name} goes to school abroad, and one parent goes along while the other stays and works: a 'goose family.' It costs ${won(cost)} and a lot of lonely evenings.`, applyEffects({ relationships: -4, happiness: -3 }))]; }
      return [L(`${name} flies off to a boarding school abroad. It costs ${won(cost)}. The video calls get shorter every month.`, applyEffects({ happiness: -2 }))];
    }
    if (key === "child_path") {
      if (c === "support") { k.path = k.wish; k.bond = (k.bond || 0) + 2; fin().cash -= Math.round(D.CHILD_PATH_COST * wageLevel()); return [L(`You back ${name}'s choice — lessons, gear, and you in the front row. ${name} will remember that.`, applyEffects({ happiness: 2, money: -1 }))]; }
      if (c === "push") { k.path = "uni"; k.bond = (k.bond || 0) - 2; return [L(`You insist on university first. ${name} gives in, and doesn't talk to you much that year.`, applyEffects({ relationships: -2, happiness: -2 }))]; }
      k.path = k.wish;
      return [L(`You tell ${name} it's their life. ${name} goes ahead, on their own.`)];
    }
    return [];
  }
  function childYear(k) {
    const age = S.player_age - k.born, lines = [];
    childAsk(k, age);
    if (age === 7) lines.push(L(k.gender === "male" ? `Your son ${k.name} starts elementary school, with a backpack bigger than he is.` : `Your daughter ${k.name} starts elementary school, with a backpack bigger than she is.`, applyEffects({ happiness: 2 })));
    if (age === 19 && !k.uni) {
      const score = (peer("intelligence") + peer("learning")) / 2 + (S.money - 50) / 4 + R.gauss(0, 15) + D.CHILD_EDU_BONUS * (k.edu || 0);
      const path = k.path || "uni";
      k.uni = path === "art" ? (score >= 58 ? R.choice(["uni_music", "uni_fine_art", "uni_performing"]) : score >= 35 ? "uni_arts" : "work") : path === "sports" ? (score >= 55 ? "uni_sports_seoul" : score >= 30 ? "uni_sports_regional" : "work") : path === "work" ? "work"
        : k.abroad && score >= 40 ? "uni_abroad"
        : score >= 75 ? "uni_seoul_top" : score >= 62 ? "uni_seoul_mid" : score >= 50 ? "uni_flagship" : score >= 38 ? "uni_regional_private" : score >= 28 ? "uni_junior" : "work";
      lines.push(L(k.uni === "work" ? `${k.name} skips university and starts working.` : `${k.name} gets into university: ${anySchoolName(k.uni)}.`, applyEffects(k.uni === "uni_seoul_top" ? { happiness: 6, fame: 1 } : { happiness: 2 })));
    }
    if (age === 27 && !k.job) {
      const tier = { uni_seoul_top: 0.7, uni_abroad: 0.55, uni_seoul_mid: 0.5, uni_flagship: 0.4, uni_regional_private: 0.3, uni_arts: 0.2, uni_music: 0.25, uni_fine_art: 0.3, uni_performing: 0.25, uni_sports: 0.2, uni_sports_seoul: 0.35, uni_sports_regional: 0.2, uni_junior: 0.2, work: 0.15 }[k.uni || "work"];
      const r = R.random(), own = D.CHILD_PATH_JOBS[k.path];
      k.job = own && r < 0.6 ? R.choice(own) : r < tier * 0.5 ? "large" : r < tier ? "public_corp" : r < tier + 0.35 ? "mid" : "small";
      lines.push(L(`${k.name} lands a full-time job: ${jobName(k.job)}.`, applyEffects({ happiness: 3 })));
    }
    if (age >= 29 && age <= 40 && !k.married && R.random() < 0.09) { k.married = age; markScene("child_wedding", { son: k.gender === "male" });
      lines.push(L(`${k.name} gets married. The ceremony opens with the two mothers in hanbok walking up the aisle together to light the candles at the front.`), L(S.player_gender === "female" ? "Your hands shake a little with the lighter. You cry more at the ceremony than you expected." : "You stand at the side in your hanbok and bow to the guests. You cry more at the ceremony than you expected.", applyEffects({ happiness: 5, money: -2 }))); }
    if (S.player_age >= 65 && age >= 30 && R.random() < 0.08) {
      if ((k.bond || 0) >= 2) lines.push(L(`${k.name} drops by with side dishes and stays for the afternoon, just to talk.`, applyEffects({ happiness: 3, relationships: 1 })));
      else if ((k.bond || 0) <= -2) lines.push(L(`${k.name} calls on your birthday and on holidays. The calls are polite, and short.`, applyEffects({ happiness: -2 })));
    }
    if (k.married && age >= 31 && age <= 42 && (k.kids || 0) < 2 && R.random() < 0.12) {
      k.kids = (k.kids || 0) + 1; S.grandkids = (S.grandkids || 0) + 1;
      lines.push(L(S.grandkids > 1 ? `${k.name} has a baby. You're a grandparent again.` : `${k.name} has a baby. You're a grandparent.`, applyEffects({ happiness: 6, relationships: 2 })));
    }
    return lines;
  }
  function lifeChoice(key, c) {
    S.life_pending = null;
    if (key === "junior_transfer") {
      if (c === "work") return [];
      S.schools.university = "uni_junior";
      const target = transferTarget(c === "national" ? "national" : "private");
      if (!target) return [];
      const lines = tryTransfer(c);
      if (S.schools.university !== "uni_junior") {   // in: back to university as a third-year; the junior college diploma isn't a 4-year degree
        delete S.flags.graduated; delete S.flags.job_seeker; setFlag("junior_graduated");
        S.life_stage = "university"; S.job = null;
      } else S.schools.university = "uni_junior";
      return lines;
    }
    if (key === "pet_adopt") {
      S.pet_lost = null;   // the "another dog?" question comes once after a goodbye
      if (c === "no") return [L("Not now. Long hours and a small flat aren't fair on a dog.")];
      if (c === "adopt_cat") {
        newPet(R.randint(0, 4), "cat"); setFlag("adopted_dog"); setFlag("adopted_cat"); markScene("dog", { cat: true });
        return [L(`${S.pet_name} spends the first three days under the bed. On the fourth, it sleeps on your chest and purrs like an engine.`, applyEffects({ happiness: 5, money: -1, relationships: 1 }))];
      }
      newPet(R.randint(0, 3)); setFlag("adopted_dog"); markScene("dog");
      return [L(`${S.pet_name} comes home from the shelter with a worn-out toy and a lot of opinions. Walks before work, walks after work, and someone always happy to see you.`, applyEffects({ happiness: 5, health: 1, money: -2, relationships: 1 }))];
    }
    if (key.startsWith("child_")) return childChoice(key, c);
    if (key === "grandkid_care") {
      const k = (S.children || []).find((x) => x.kids) || {};
      if (c === "no") { k.bond = (k.bond || 0) - 1; return [L("You say no. Your child finds a daycare place, and doesn't bring it up again.", applyEffects({ happiness: 1 }))]; }
      S.grandkid_care = c; k.bond = (k.bond || 0) + (c === "yes" ? 2 : 1); markScene("grandkids", { steps: R.random() < 0.4, alt: R.random() < 0.5 });
      return [L(c === "yes" ? "Every weekday from eight to seven, you're a full-time grandparent again — tired, and needed." : "Two or three days a week, you take the baby. The other days, you sleep.", applyEffects(c === "yes" ? { happiness: 3, health: -2, relationships: 3 } : { happiness: 2, relationships: 2 }))];
    }
    if (key === "retire_life") {
      S.retire_asked = S.player_age;
      if (c === "keep") return [];
      if (c === "hometown" || c === "farm") return moveToCountry(c);
      S.retire_life = c;
      const pic = { baduk: "baduk", senior_job: "senior_job", hiking: "hiking", gateball: "gateball", garden: "garden", choir: "choir", dance: "dance", classes: "smartphone", walking: "walking" }[c];
      if (pic) markScene(pic);
      return [L(D.RETIRE_DAYS[c][0], applyEffects(D.RETIRE_DAYS[c][1]))];
    }
    if (key === "lonely") return lonelyChoice(c);
    if (key === "pyebaek") {
      const sp = love().partner ? love().partner.name : "";
      if (c === "skip") return [L("You skip the pyebaek. A quick change of clothes, photos with the family, and you're off to the reception.", applyEffects({ money: 1 }))];
      setFlag("pyebaek"); markScene("pyebaek");
      const both = c === "both";
      return [L(both ? `After the ceremony you and ${sp} change into hanbok and bow deeply to both families together, offering jujubes, chestnuts and a cup of rice wine.` : `After the ceremony you and ${sp} change into hanbok and bow deeply to the groom's parents and relatives, offering jujubes, chestnuts and a cup of rice wine.`,
        applyEffects({ relationships: both ? 3 : 2, money: -2, happiness: 2 })),
        L("Then the elders toss jujubes and chestnuts, and the bride tries to catch them in her skirt — the more she catches, the more children, they say. Everyone laughs at how many fall on the floor.", applyEffects({ happiness: 2 }))];
    }
    if (key === "headhunt") {
      if (c === "stay") return [L("You turn the headhunter down. Better the devil you know.")];
      S.job = { small: "mid", mid: "large" }[S.job] || S.job; S.raise = (S.raise || 0) + D.HEADHUNT_RAISE; S.job_years = 0; setFlag("changed_jobs");
      return [L("You take the offer: a bigger title, a bigger salary, and a new commute.", applyEffects({ career: 4, money: 3, happiness: 2 }))];
    }
    if (key === "burnout") {
      S.overwork = 0;
      if (c === "rest") return [L("You take a few months of sick leave. Sleep, walks, a counsellor. You come back slower, but whole.", applyEffects({ health: 6, happiness: 4, career: -2 }))];
      return [L("You push through. Coffee, painkillers, and a body that keeps sending warnings.", applyEffects({ health: -5, happiness: -3, career: 2 }))];
    }
    if (key === "extend") {
      S.extend_asked = true;
      if (c === "yes") { S.retire_at = D.RETIRE_AGE + D.EXTEND_YEARS; return [L("You sign on as a contract worker after retirement age: lower pay, the same desk, a few more years.", applyEffects({ money: 1 }))]; }
      return [];
    }
    if (key === "sibling_loan") {
      const sb = S.family.siblings[S.sib_loan] || { sex: "male", older: true };
      if (c === "no") return [L("You say no as kindly as you can. Things are cool between you for a while.", applyEffects({ relationships: -3 }))];
      const amt = Math.round(D.SIBLING_LOAN * wageLevel()); fin().cash -= amt;
      if (R.random() < 0.5) { fin().cash += Math.round(amt * 1.1); return [L(`The business works out, and you get your ${won(amt)} back with a little extra.`, applyEffects({ relationships: 3, happiness: 2 }))]; }
      return [L(`The business closes within two years. Your ${won(amt)} isn't coming back, and nobody mentions it at dinner.`, applyEffects({ relationships: 1, money: -3, happiness: -2 }))];
    }
    if (key === "parent_care") {
      S.parent_care_asked = true;
      if (c === "home") return [L("Your parents move in with you. Crowded mornings, hospital visits, and long talks you'll be glad you had.", applyEffects({ relationships: 4, happiness: -2, health: -1, money: -1 }))];
      if (c === "facility") { fin().parent_care = D.PARENT_CARE_COST; return [L("You find a good care home near you and visit every weekend. The monthly bill is yours.", applyEffects({ relationships: 1 }))]; }
      if (c === "share") { fin().parent_care = Math.round(D.PARENT_CARE_COST / 2); return [L("You and your siblings take turns and split the bills. It works — mostly.", applyEffects({ relationships: 2 }))]; }
      return [L("You leave it to your siblings. They don't say much, but the family group chat goes quiet.", applyEffects({ relationships: -5, happiness: -1 }))];
    }
    if (key === "holiday") {
      if (c !== "travel") markScene("sebae");
      if (c === "mine") return [L("You go to your parents first. Your partner is polite all day and silent in the car home.", applyEffects({ relationships: -2, happiness: 1 }))];
      if (c === "inlaws") return [L("A long day of cooking and bowing at your in-laws'. Your own parents say they understand.", applyEffects({ relationships: 1, happiness: -2 }))];
      if (c === "split") return [L("Two days, two families, a lot of driving. Everyone is a little tired and nobody is upset.", applyEffects({ relationships: 2, health: -1 }))];
      return [L("You skip the family rounds and fly somewhere warm. Some relatives forgive you faster than others.", applyEffects({ happiness: 4, relationships: -3, money: -2 }))];
    }
    if (key === "care") {
      S.care_asked = true;
      if (c === "home") { fin().care = D.CARE_HOME; return [L("A carer comes to the house every day. It costs, but you're in your own home.", applyEffects({ happiness: 1 }))]; }
      if (c === "facility") { fin().care = D.CARE_FACILITY; markScene("care_home"); return [L("You move into a nursing home. Clean rooms, set meals, and visitors on weekends.", applyEffects({ happiness: -3, relationships: -2, health: 3 }))]; }
      S.lives_with_kids = true;
      return [L("You move in with your children. Cramped, loud, and full of grandchildren.", applyEffects({ happiness: 2, relationships: 3 }))];
    }
    return [];
  }
  const lifeVariant = (key) => (key === "parent_care" ? ((S.family && S.family.siblings || []).length ? "sibs" : "alone") : key === "care" ? ((S.children || []).length ? "kids" : "none") : key === "headhunt" && hasFlag("changed_jobs") ? "again" : "first");

  function repayDebt() {
    if (!(S.debt > 0) || S.life_stage === "business") return [];
    const pay = Math.min(S.debt, D.DEBT_PAYMENT);
    S.debt -= pay;
    applyEffects({ money: -pay, happiness: -1 });
    return S.debt === 0 ? [L("The last loan payment goes through. You owe nobody anything.")] : [];
  }
  function yearIncome() { const a = repayDebt().concat(yearIncomeStage()); return a.concat(financeYear()); }
  function yearIncomeStage() {
    if (S.life_stage === "exam_prep" || S.life_stage === "law_school") return [];
    if (S.life_stage === "jobless") {
      if (S.player_age >= D.RETIRE_AGE) { S.life_stage = "retired"; retirePension(); return []; }
      return [L("Another year between jobs. The applications go out; the replies don't come back.", applyEffects({ money: -3, happiness: -2 }))];
    }
    if (S.life_stage === "working") S.work_years = (S.work_years || 0) + 1;
    if (S.life_stage === "working" && S.player_age >= 30 && S.player_age < D.RETIRE_AGE && !["own", "public", "public_corp"].includes(S.job) && (D.EMPLOYERS[S.job] || [])[1] !== "route" && R.random() < 0.012 * (0.6 + trait("unlucky") / 125)) {
      S.life_stage = "jobless";
      markScene("laid_off");
      return [L("Restructuring at work. By Friday, your desk is in a cardboard box.", applyEffects({ happiness: -6, money: -3, self_efficacy: -2 }))];
    }
    if (S.life_stage === "working") {
      const lines = jobYear();
      if (hasFlag("civil_service_pass")) applyEffects({ happiness: 1 });
      if (S.player_age >= (S.retire_at || D.RETIRE_AGE)) {
        S.life_stage = "retired"; markScene("retire");
        const p = retirePension();
        return lines.concat([L("Your last day at work. A small party, a plant, and a lot of free time."),
          L(fin().public_years >= 10 ? `Your public pension starts: ${won(p)} a month, for life.` : `Your national pension starts: ${won(p)} a month.`)]);
      }
      return lines;
    } else if (S.life_stage === "retired") applyEffects({ money: S.money < 40 ? 1 : 0 });
    return [];
  }
  const chapterYears = () => 5;
  const paceFactor = () => (S && D.PACE_FACTOR[S.life_length]) || 1;
  const yearlyMode = () => ["university", "leave", "military", "dropout", "jobless", "business", "exam_prep", "law_school"].includes(S.life_stage) || S.player_age < (D.YEARLY_UNTIL[S.life_length] || 30);
  // "This year" card: what you're focused on and what's coming up (from your choices so far)
  function briefing() {
    const a = S.player_age, st = S.life_stage, l = love(), ahead = [];
    const band = S.current_band && S.plan[S.current_band] ? S.current_band : null;
    const focus = band ? (S.focus[band] || []).map((k) => LABELS[k]) : [];
    let rel = null;
    const kids = S.children.length ? (S.children.length === 1 ? "1 child" : `${S.children.length} children`) : null;
    if (l.status === "dating" && l.partner) rel = [`Dating ${l.partner.name}`, l.partner.years < 1 ? "just started" : l.partner.years === 1 ? "together 1 year" : `together ${l.partner.years} years`];
    else if (l.status === "married" && l.partner) rel = [`Married to ${l.partner.name}`, kids].filter(Boolean);
    else if (a >= 13) rel = [l.status === "divorced" ? "Divorced" : l.status === "widowed" ? "Widowed" : "Single"];
    if (a < 3) ahead.push("Age 3: kindergarten or daycare");
    else if (a < 7) ahead.push("Age 7: elementary school starts in March");
    else if (a < 10) ahead.push("Age 10: hagwon or the playground after school");
    else if (a < 13) ahead.push("Age 13: middle school, assigned by lottery");
    else if (a < 15) ahead.push("Age 15: applying to high school");
    else if (a < 18) ahead.push("Age 18: the Suneung, in November");
    if (a >= 13 && a < 19 && hasFlag("strict_private_hs") || (a >= 13 && a < 19 && D.DATING_BAN_SCHOOLS.includes(S.schools.high))) ahead.push("School rule: no dating — don't get caught");
    if (st === "university") ahead.push(`${Math.max(0, S.uni_required - S.semesters_done)} semesters to graduation`);
    if (st === "military") ahead.push(`${S.military_left} semesters of service left`);
    else if (militaryPending() && a >= 18) ahead.push(`Military service: due by ${D.DEFER_LIMIT_AGE} at the latest`);
    if (st === "jobless") ahead.push("Job applications this year");
    if (st === "working" && !hasFlag("own_business") && a < 55) {
      const need = (S.career_checked ? D.CAREER_DECISION_EVERY : D.CAREER_FIRST_DECISION) - ((S.work_years || 0) - (S.career_checked || 0));
      ahead.push(need <= 1 ? "Career decision next year" : `Career decision in ${need} years`);
    }
    if (st === "working" && a >= D.RETIRE_AGE - 5 && a < D.RETIRE_AGE) ahead.push(`Retirement at ${D.RETIRE_AGE}`);
    if (l.status === "dating" && l.partner && l.partner.years >= 1 && a >= 26) ahead.push("Marriage could come up");
    if (l.status === "married" && l.kids_plan === "yes") ahead.push(hasFlag("ivf") ? "Trying for a baby · IVF" : "Trying for a baby");
    return { focus, rel, ahead: ahead.slice(0, 4) };
  }
  function deathSummary() {
    const lines = [], uni = S.schools.university;
    if (uni) lines.push(`Education: ${anySchoolName(uni)}${S.uni_major && hasFlag("graduated") ? `, ${majorName(S.uni_major).toLowerCase()}` : ""}.`);
    if (S.military_done && S.player_gender === "male") lines.push("Completed military service.");
    if (hasFlag("soulmate")) lines.push(`Met the love of your life at ${S.soulmate_age}.`);
    lines.push(...loveSummary());
    if ((S.jobs_held || []).length) lines.push(`Work: ${S.jobs_held.map(jobName).join(" · ")}.`);
    if (S.peak_rank_name && S.peak_rank_n) lines.push(`Highest rank: ${S.peak_rank_name}.`);
    if (hasFlag("specialist")) lines.push("Became a medical specialist.");
    if (S.goal) lines.push(hasFlag("goal_met") ? `Your dream at ${S.goal_age}: ${D.GOALS[S.goal][0]}. It came true at ${S.goal_met_age}.` : `Your dream at ${S.goal_age}: ${D.GOALS[S.goal][0]}. It stayed a dream.`);
    const wd = S.worth_by_decade || {};
    if (Object.keys(wd).length) lines.push(`Net worth by age: ${Object.keys(wd).sort((x, y) => x - y).map((k) => `at ${k}, ${won(wd[k])}`).join(" · ")}.`);
    for (const k of S.children || []) {
      if (k.job) lines.push(`Your child ${k.name} works as: ${jobName(k.job)}.`);
      else if (k.uni && k.uni !== "work") lines.push(`Your child ${k.name} studied at: ${anySchoolName(k.uni)}.`);
    }
    if (S.grandkids) lines.push(`Grandchildren: ${S.grandkids}.`);
    const hist = (S.history_seen || []).filter((key) => { const e = D.HISTORY.find((x) => x[1] === key); return e && e[0] - S.birth_year >= 4; });
    if (hist.length) lines.push(`History you lived through: ${hist.map((key) => D.HISTORY.find((x) => x[1] === key)[0]).join(", ")}.`);
    const n = (kind) => S.event_log.filter(([, k]) => HAPS[k] && HAPS[k].kind === kind).length;
    lines.push(`Good turns of fortune: ${n("good")}. Hard knocks: ${n("bad")}. Times a setback made you stronger: ${S.growth_count}.`);
    return lines;
  }
  const lifeStageName = () => (S.life_stage === "working" && S.job ? [jobName(S.job), rankName(), S.job === "doctor" && hasFlag("specialist") ? "Specialist" : null].filter(Boolean).join(" · ") : null) || ({ university: "University", leave: "On leave from university", military: "Military service", working: "Working", jobless: "Between jobs", business: "Running your own business", dropout: "Left university", retired: "Retired", exam_prep: "Preparing for an exam", law_school: "Law school" })[S.life_stage] || null;

  // ================================================================ BIRTHPLACE & FAMILY
  // Birthplace: a 시도 by population, a kind of place by (count x kind weight),
  // then one real 동/읍/면 of that kind (places.js, from the legal-dong code list).
  const P = root.KLS_PLACES;
  function weightedPick(pairs) {
    let roll = R.random() * pairs.reduce((a, [, w]) => a + w, 0);
    for (const [k, w] of pairs) { roll -= w; if (roll < 0) return k; }
    return pairs[pairs.length - 1][0];
  }
  function rollPlace() {
    const sido = weightedPick(P.sido.map((s) => [s, s[2]]));
    const byKind = { d: [], e: [], m: [] };
    for (const [sgg, sggEn, coastal, places] of sido[4]) for (const [emd, emdEn, kind] of places) byKind[kind].push({ sgg, sggEn, coastal, emd, emdEn, kind });
    const kind = weightedPick(Object.entries(byKind).map(([k, list]) => [k, list.length * P.kindWeight[k]]).filter(([, w]) => w > 0));
    const p = R.choice(byKind[kind]);
    return { sido: sido[0], sidoEn: sido[1], metro: !!sido[3], ...p, coastal: !!p.coastal };
  }
  const SURNAMES = [["Kim", "김", 21.5], ["Lee", "이", 14.7], ["Park", "박", 8.4], ["Choi", "최", 4.7], ["Jung", "정", 4.3], ["Kang", "강", 2.4],
    ["Jo", "조", 2.1], ["Yoon", "윤", 2.1], ["Jang", "장", 2.0], ["Lim", "임", 1.7], ["Han", "한", 1.5], ["Oh", "오", 1.5], ["Seo", "서", 1.5],
    ["Shin", "신", 1.4], ["Kwon", "권", 1.4], ["Hwang", "황", 1.4], ["Ahn", "안", 1.3], ["Song", "송", 1.3], ["Yoo", "유", 1.2], ["Hong", "홍", 1.1]];
  const GIVEN = { male: ["Minjun", "Seojun", "Doyun", "Eunwoo", "Siwoo", "Jiho", "Hajun", "Yejun", "Juwon", "Dohyun"],
    female: ["Seoa", "Haeun", "Jiu", "Seoyeon", "Hayun", "Jia", "Suah", "Jiyu", "Yuna", "Chaewon"] };
  const rollSurname = () => weightedPick(SURNAMES.map((s) => [s, s[2]]));
  const suggestName = (g) => R.choice(GIVEN[g] || GIVEN.female);
  const meansForDecile = (d) => (d <= 3 ? "tight" : d <= 7 ? "ordinary" : "comfortable");
  const pickW = (pairs) => weightedPick(pairs);
  const shareOf = (pairs, key) => { const tot = pairs.reduce((a, [, w]) => a + w, 0); const f = pairs.find(([k]) => k === key); return f ? f[1] / tot : 0; };
  function rollFamily(place, means) {
    const mother = Math.max(21, Math.min(45, Math.round(R.gauss(33, 3.8))));
    const father = Math.max(22, Math.min(55, Math.round(mother + R.gauss(2.5, 3))));
    // birth order: the older siblings come first (family.rpy)
    const order = pickW(D.BIRTH_ORDER.map(([o, w]) => [o, w]));
    const sib = [];
    let gap = 0;
    for (let i = 1; i < order; i++) { gap += R.randint(2, 4); sib.push({ older: true, sex: R.random() < 0.5 ? "male" : "female", age: gap }); }
    const household = pickW(D.HOUSEHOLDS.map(([k, , w]) => [k, w]));
    const grandsAtHome = R.random() < D.GRANDPARENTS_AT_HOME[place.kind] + (means === "tight" ? 0.05 : 0);
    const religion = pickW(D.RELIGIONS.map(([k, , w]) => [k, w]));
    const tenure = pickW(D.HOME_TENURE.map(([k], i) => [k, D.TENURE_WEIGHTS[means][i]]));
    const homeType = pickW(Object.entries(D.HOME_TYPE_WEIGHTS[place.kind][means]));
    // parents' jobs: by means; farming townships and the coast have their own work
    const jobsFor = (who) => {
      const list = D.PARENT_JOBS[means].filter((j) => who === "mother" || j !== "Homemaker");
      if (place.kind === "m" && R.random() < 0.55) return R.choice(D.RURAL_JOBS);
      if (place.coastal && R.random() < 0.15) return R.choice(D.COASTAL_JOBS);
      if (who === "mother" && means === "comfortable" && R.random() < 0.3) return "Homemaker";
      return R.choice(list.filter((j) => j !== "Homemaker"));
    };
    return { mother, father: household === "both" ? father : null, siblings: sib, order, household, grandsAtHome, religion,
      home: { tenure: homeType === "farmhouse" && tenure === "monthly" ? "own" : tenure, type: homeType },
      jobs: (() => { const m = jobsFor("mother"); let f = household === "both" ? jobsFor("father") : null; for (let i = 0; i < 5 && f === m; i++) f = jobsFor("father"); return { mother: m, father: f }; })(),
      grandparents: { maternal: [mother + Math.round(R.gauss(29, 3)), mother + Math.round(R.gauss(31, 3))], paternal: [father + Math.round(R.gauss(29, 3)), father + Math.round(R.gauss(31, 3))] } };
  }
  function siblingLabel(s) {
    const me = S.player_gender;
    if (s.older) return s.sex === "male" ? (me === "male" ? "Older brother (hyeong)" : "Older brother (oppa)") : (me === "male" ? "Older sister (nuna)" : "Older sister (eonni)");
    return s.sex === "male" ? "Younger brother" : "Younger sister";
  }
  function rollBirth() {
    const place = rollPlace();
    S.birthplace = place;
    S.surname = S.surname || rollSurname();
    S.income_decile = R.randint(1, 10);
    const area = D.BIRTH_AREAS.find((a) => a[0] === place.kind), means = D.FAMILY_MEANS.find((m) => m[0] === meansForDecile(S.income_decile));
    S.family = rollFamily(place, means[0]);
    const month = R.randint(1, 12), days = new Date(S.birth_year || 2026, month, 0).getDate();
    S.birthday = [month, R.randint(1, days)];

    initStats({ money: means[2] + R.randint(-5, 5), happiness: 50 + R.randint(-8, 8), health: 55 + R.randint(-8, 8),
      relationships: 50 + R.randint(-8, 8), career: 40 + R.randint(-5, 5) });
    rollAttributes();
    rollTraits();
    rollLifespan();
    if (R.random() < D.PLACE_DECLINE[place.kind]) setFlag("declining_area");
    S.birth_area = area[0]; S.family_means = means[0];
    return { area, means };
  }
  // ---------------------------------------------------------------- birth facts (shown, never used in rules)
  const homeTypeInfo = (k) => D.HOME_TYPES.find((h) => h[0] === k);
  const homeTenureLabel = (k) => D.HOME_TENURE.find((h) => h[0] === k)[1];
  const religionLabel = (k) => D.RELIGIONS.find((r) => r[0] === k)[1];
  const householdLabel = (k) => D.HOUSEHOLDS.find((h) => h[0] === k)[1];
  // Share of Korea's babies born in this region, estimated from its population share.
  // The region's share of Korea's births: real 2025 counts when the data has them, else its population share.
  const regionBirthsKnown = () => D.REGION_BIRTHS[S.birthplace.sido] !== undefined;
  function regionShare() {
    const known = D.REGION_BIRTHS, sido = S.birthplace.sido;
    if (known[sido] !== undefined) return known[sido] / D.BIRTHS_PER_YEAR;
    // the births not covered by the table, shared among the other regions by population
    const rest = P.sido.filter((x) => known[x[0]] === undefined);
    const left = 1 - Object.values(known).reduce((a, n) => a + n, 0) / D.BIRTHS_PER_YEAR;
    const s = rest.find((x) => x[0] === sido);
    return s ? left * s[2] / rest.reduce((a, x) => a + x[2], 0) : 0;
  }
  // How many babies a year are born in this region into a start like this one:
  // same kind of place, income decile, birth order, kind of home and family religion.
  function similarBirths() {
    const b = S.birthplace, f = S.family, means = S.family_means;
    const s = P.sido.find((x) => x[0] === b.sido);
    const kinds = { d: 0, e: 0, m: 0 };
    for (const g of s[4]) for (const e of g[3]) kinds[e[2]] += P.kindWeight[e[2]];
    const kindShare = kinds[b.kind] / (kinds.d + kinds.e + kinds.m);
    const region = D.BIRTHS_PER_YEAR * regionShare();
    const p = kindShare * 0.1 * shareOf(D.BIRTH_ORDER, f.order)
      * shareOf(Object.entries(D.HOME_TYPE_WEIGHTS[b.kind][means]), f.home.type)
      * shareOf(D.RELIGIONS.map(([k, , w]) => [k, w]), f.religion);
    return { region, similar: region * p };
  }
  function regionGrdp() {   // 10,000 won per person, or null when the region's figure isn't in the data
    const v = D.REGION_GRDP[S.birthplace.sido];
    return v === undefined ? null : v;
  }
  const lifeExpectancyAtBirth = () => D.LIFE_EXPECTANCY[S.player_gender];
  const ORDINALS = ["First child", "Second child", "Third child", "Fourth child"];
  const birthOrderLabel = (o) => ORDINALS[Math.min(o, 4) - 1];
  function newbornCheck() {
    const c = S.potential.constitution, roll = R.random();
    if (c < 60 && roll < 0.45) return "early";
    if (roll < 0.07) return "murmur";
    if (c >= 82) return "robust";
    return "healthy";
  }
  const areaName = () => {
    const b = S.birthplace;
    if (!b) return "Korea";
    return b.sggEn && b.sggEn !== b.sidoEn ? `${b.sggEn}, ${b.sidoEn}` : b.sidoEn;
  };
  const areaNameKo = () => { const b = S.birthplace; return b ? [b.sido, b.sgg !== b.sido ? b.sgg : "", b.emd].filter(Boolean).join(" ") : ""; };
  // names are shown in the player's language (KLS_T from i18n.js; identity in English)
  const T = (x) => (root.KLS_T ? root.KLS_T(x) : x);
  const fullName = () => (S.surname ? `${T(S.surname[0])} ${T(S.player_name)}` : T(S.player_name));

  // ================================================================ EXPORT
  root.KLS = root.KLS || {};
  root.KLS.engine = {
    D, R, L, fmt, markScene, signed, clamp, normalCdf, LABELS, STAT_KEYS, ATTR_KEYS, ATTR_CAT, TRAIT_KEYS, TRAIT_LABELS, TRAIT_GROUP,
    SCHOOLS, UNIS, ACTS, HABITS, HAPS,
    get S() { return S; }, set S(v) { S = v; }, newState,
    setNotify(fn) { onNotify = fn; },
    has, hasFlag, setFlag, trait, did, isSeen,
    realized, proficiency, projected, recompute, peer, peerThreshold, ageTarget, devFraction,
    potentialStars, potentialRange, potentialNote, tier, overall,
    changeStats, changeTrait, applyEffects, traitSign, revealTraits,
    bandInfo, curriculumLine, focusCost, setFocus, targetRatio, targetStatus, statusCounts, milestoneResults,
    observe, evaluate,
    academicScore, scienceScore, artsScore, athleticScore, bestArts, schoolOptions, schoolBlocked, schoolChance,
    chanceLabel, oddsLabel, costLabel, tryAdmission, enroll, anySchoolName,
    actMain, actLocked, timeBudget, badHabitTime, fatigueCapacity, availableActivities, availableHabits,
    planNumbers, setPlan,
    computeNaesin, naesinFor, sitSuneung, mockGrades, minimumMet, minimumText, stage1Chance, trackMin,
    artsSchoolLines, exchangeSemester, breakTrip, campusYearLines, agePressure, admissionChoices, admissionRoute, goalShorts, goalAttrs, goalState, dreamJobOpen, proReady, leaveUniversity, studyYear, dropOutToWork, auditionOpen, traineeAudition, traineeYears, debutOffer, setGoal, goalNews, uniShort, jobShorts, examShort, eliteShort, shortText, susiTracks, jeongsiChance, jeongsiOptions, suneungTop, suneungRankText, majorFit, majorCut,
    cosmeticNeed, cosmeticAffordable, haveCosmetic, majorAptitude,
    recordScore, uniBlocked, uniOptions, luckLine, enrollUniversity,
    rollLifespan, updateLifespan, hazard, checkMortality, militaryPending, militaryForced, startService, serveSemester,
    majorsFor, majorName, setupUniversity, gpa, semesterOptions, continueSemester, changeMajor, tryTransfer, transferTarget,
    startLeave, leaveSemester, dropOut, socialLevel, soulmateChance, rollSoulmate, yearIncome, yearlyMode, deathSummary,
    briefing, chapterYears, paceFactor, crushChoice, schoolKeep, friendFollowup, decisionVariant, decisionArgs, decisionMenu, careerPrompt, parttimeChoice, cosmeticTrip, love, newLove, partnerWord, romanceAppeal, datingBanned, highSchoolRules, rollSchoolCrush, confessChance, confess, keepSecret, schoolLoveYear, schoolBreakup,
    chooseFriendGroup, suggestPartnerName, loveYear, resolveLove, friendsYear, rollFamilyEvent, petYears, parentsYear, loveSummary, motherAge,
    lifeYear, lifeChoice, fin, budget, monthlyPay, mortgageLeft, priceLevel, wageLevel, calendarYear, inflation, rankName, askRaise, raiseChance, careerTurnDue, residencyChoice, benchChoice, historyCatchUp, retireMoneyChoice, financeYear, moneyDue, homeChoice, insuranceChoice, investChoice, leaveChoice, netWorth, won, isFullTime,
    examName, examBlocked, examsOpen, examYears, examStudyYear, passExam, startExamPrep, lawSchoolOpen, lawSchoolElite, applyLawSchool, lawSchoolYear,
    lifeStageName, currentActs, hasFourYear, jobBlocked, jobReachable, stageChance, takeJob, jobName, isPartTime, careerDecisionDue, jobChangeChance, stayInJob, changeJob, takeTimeOff, startBusiness, businessYear, adultTimeBudget, applyEffectsQuiet: applyEffects,
    rollBirth, newbornCheck, homeTypeInfo, homeTenureLabel, religionLabel, householdLabel, regionShare, regionBirthsKnown, similarBirths, regionGrdp,
    lifeExpectancyAtBirth, meansForDecile, birthOrderLabel, areaName, areaNameKo, fullName, suggestName, siblingLabel, rollFamily,
  };
})(typeof window !== "undefined" ? window : globalThis);
