// ui.js — browser screens. Every interaction returns a Promise the story awaits.
(function (root) {
  "use strict";
  const E = root.KLS.engine;
  const D = E.D;
  const $ = (sel, el = document) => el.querySelector(sel);
  const SAVE_KEY = "kls_save_v1";
  const LOG_KEY = "kls_log_v1";      // the life record, saved with each checkpoint
  const PREF_KEY = "kls_prefs_v1";

  // ------------------------------------------------------------ helpers
  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat(Infinity)) if (kid !== null && kid !== undefined && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return el;
  }
  const S = () => E.S;

  // ------------------------------------------------------------ pixel icons
  // Every icon is a little pixel grid ('#' = filled), turned into an SVG mask once,
  // so icons are crisp squares in the current text colour — no font glyphs.
  const PIX = {
    star: [".....#.....", "....###....", "....###....", "###########", ".#########.", "..#######..", "..#######..", ".####.####.", ".###...###.", "##.......##"],
    left: ["...##", "..###", ".####", "#####", ".####", "..###", "...##"],
    right: ["##...", "###..", "####.", "#####", "####.", "###..", "##..."],
    play: ["##....", "####..", "######", "######", "####..", "##...."],
    pause: ["##..##", "##..##", "##..##", "##..##", "##..##", "##..##"],
    ff: ["#...#...", "##..##..", "###.###.", "########", "###.###.", "##..##..", "#...#..."],
    theme: ["..####..", ".#..####", "#...####", "#...####", "#...####", "#...####", ".#..####", "..####.."],
    male: ["....####", ".....###", "....#.##", ".###...#", "#...#...", "#...#...", "#...#...", ".###...."],
    female: [".###.", "#...#", "#...#", "#...#", ".###.", "..#..", "#####", "..#.."],
    check: [".......#", "......##", ".....##.", "#...##..", "##.##...", ".###....", "..#....."],
    cross: ["#.....#", "##...##", ".##.##.", "..###..", ".##.##.", "##...##", "#.....#"],
    tri: ["...#...", "..#.#..", "..#.#..", ".#...#.", ".#...#.", "#######"],
    pencil: ["......##", ".....###", "....###.", "...###..", "..###...", ".###....", "##......", "#......."],
    coin: ["..####..", ".#....#.", "#..##..#", "#.#..#.#", "#.#....#", "#..##..#", ".#....#.", "..####.."],
    thread: [".##..##.", "#..##..#", "#..##..#", ".##..##."],
    note: ["...####", "...#..#", "...#..#", "...#..#", "####.##", "######.", ".###..."],
    arrow: ["....#...", "....##..", "########", "########", "....##..", "....#..."],
  };
  (function pixelIconStyles() {
    if (typeof document === "undefined" || document.getElementById("pix-styles")) return;
    const css = Object.entries(PIX).map(([name, g]) => {
      const w = g[0].length, hgt = g.length; let rects = "";
      g.forEach((row, y) => { for (let x = 0; x < row.length; x++) if (row[x] === "#") rects += `<rect x='${x}' y='${y}' width='1' height='1'/>`; });
      const url = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${hgt}' shape-rendering='crispEdges'>${rects}</svg>`)}")`;
      return `.pix-${name}{--pm:${url};width:calc(${w}px * var(--pu,2));height:calc(${hgt}px * var(--pu,2))}`;
    }).join("\n");
    const st = document.createElement("style"); st.id = "pix-styles";
    st.textContent = `.pix{display:inline-block;vertical-align:middle;background:currentColor;-webkit-mask:var(--pm) center/100% 100% no-repeat;mask:var(--pm) center/100% 100% no-repeat;flex:none}\n${css}`;
    document.head.append(st);
  })();
  const pix = (name, cls = "", label = null) => h("span", { class: `pix pix-${name} ${cls}`.trim(), "aria-hidden": label ? null : "true", role: label ? "img" : null, "aria-label": label });
  // replaceChildren() would insert "null" for skipped optional parts
  const fill = (el, ...kids) => el.replaceChildren(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false));
  function stars(k) {
    const r = E.potentialRange(k);
    const wrap = h("span", { class: "stars", "aria-label": r ? `Potential ${r[0]}–${r[1]} of 5` : "Potential unknown" });
    if (!r) { wrap.append(h("span", { class: "s-off" }, "?????")); return wrap; }
    for (let i = 0; i < 5; i++) wrap.append(pix("star", i < r[0] ? "s-on" : i < r[1] ? "s-maybe" : "s-off"));
    return wrap;
  }
  function prefs() { try { return JSON.parse(localStorage.getItem(PREF_KEY)) || {}; } catch (e) { return {}; } }
  function setPref(k, v) { const p = prefs(); p[k] = v; try { localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch (e) {} }

  // ------------------------------------------------------------ layout refs
  let log, actions, modalRoot, toastRoot;

  function scrollDown() {}

  // Life record: newest entry on top, age in the left column.
  let recordLog = [], restoring = false;
  function addLine(l, kind = "", ageOverride) {
    if (typeof l === "string") l = { text: l };
    const age = ageOverride !== undefined ? ageOverride : S() && S().attrs && Object.keys(S().attrs).length ? S().player_age : "";
    if (!restoring) { recordLog.push({ a: age, t: l.text, s: l.summary || "", k: kind, tr: l.trait || "" }); if (recordLog.length > 400) recordLog.splice(0, recordLog.length - 400); }
    const body = h("div", { class: "r-body" });
    if (l.trait) body.append(h("div", { class: "r-tag gold" }, `Trait revealed · ${l.trait}`));
    body.append(h("div", { class: "r-text" }, l.text));
    if (l.summary) body.append(h("div", { class: "r-sum" }, l.summary));
    const li = h("li", { class: "entry " + (kind || (l.trait ? "trait" : "")) }, h("span", { class: "r-age num" }, age === "" ? "" : `${age}`), body);
    log.prepend(li);
    while (log.children.length > 220) log.lastElementChild.remove();
    return li;
  }
  function clearActions() { actions.replaceChildren(); }

  // ------------------------------------------------------------ pacing
  // Lines advance on their own; speed 1× / 1.5× / 2× (max 2×). A tap on the story,
  // Space or Enter skips ahead. Pause brings back a Continue button per line.
  // The timer holds while any panel is open.
  const SPEEDS = [1, 1.5, 2];
  let skipCurrent = null;
  let toDecision = false;   // "Next decision »": fast-forward until something needs you
  const speed = () => (SPEEDS.includes(prefs().speed) ? prefs().speed : 1);
  const paused = () => !!prefs().paused;
  const lineMs = (text) => 450 + 13 * Math.min(String(text || "").length, 420);
  function pace(ms) {
    if (root.KLS_FAST || toDecision) return new Promise((r) => setTimeout(r, toDecision ? 60 : 0));
    return new Promise((resolve) => {
      const age = S() ? S().player_age : 0, early = age < 7 ? 0.5 : age >= 45 ? 0.6 : age >= 35 ? 0.75 : 1;   // baby years and later life go by faster
      let done = false, left = (ms * E.paceFactor() * early) / speed(), last = performance.now(), timer = null;
      const finish = () => { if (done) return; done = true; clearInterval(timer); skipCurrent = null; clearActions(); resolve(); };
      skipCurrent = finish;
      if (paused()) {
        clearActions();
        const btn = h("button", { class: "btn primary continue" }, "Continue");
        btn.addEventListener("click", finish);
        actions.append(btn);
        btn.focus({ preventScroll: true });
        return;
      }
      clearActions();
      actions.append(h("div", { class: "pacing" }, h("span", { class: "muted" }, "Living… tap the record to skip ahead"),
        h("div", { class: "pacer", "aria-hidden": "true" }, h("span", { class: "pacer-bar", style: `animation-duration:${Math.round(left)}ms` }))));
      timer = setInterval(() => {
        const now = performance.now();
        if (!modalRoot.children.length) left -= now - last;
        last = now;
        if (left <= 0) finish();
      }, 40);
    });
  }
  function skip() { if (skipCurrent && !modalRoot.children.length) skipCurrent(); }

  let lastAge = null;
  function yearDivider(age) {   // remember how each year felt, for the life map
    if (age === lastAge || age === null || age === undefined) return;
    lastAge = age;
    const st = S(); st.year_marks = st.year_marks || {};
    st.year_marks[age] = st.happiness;
  }

  // ------------------------------------------------------------ dashboard
  const MEANS_DOTS = { comfortable: 4, ordinary: 3, tight: 1 };
  function dots(n) { return "●".repeat(n) + "○".repeat(5 - n); }
  // Family income: decile 1-10 shown as 0.5-5 stars (one decile = half a star).
  function incomeStars(decile) {
    const d = Math.max(1, Math.min(10, decile || 5)), full = Math.floor(d / 2), half = d % 2;
    return h("span", { class: "istars", "aria-label": `Income decile ${d} of 10`, title: `Income decile ${d} of 10` },
      [...Array(5)].map((_, i) => pix("star", i < full ? "s-on" : i === full && half ? "s-half" : "s-off")));
  }
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const birthDate = (s) => (s.birthday ? `${MONTHS[s.birthday[0] - 1]} ${s.birthday[1]}, ${s.birth_year}` : `${s.birth_year}`);
  const won = (manwon) => `₩${(manwon / 100).toFixed(1)} million`;
  function stageName() {
    const s = S();
    const ls = E.lifeStageName();
    if (s.life_stage === "university" || s.life_stage === "leave") return `${ls === "University" ? E.anySchoolName(s.schools.university) : ls}${s.uni_major ? " · " + E.majorName(s.uni_major) : ""}`;
    if (ls) return ls;
    for (const st of ["university", "high", "middle", "elementary", "kinder"]) if (s.schools[st]) return E.anySchoolName(s.schools[st]);
    return s.player_age < 3 ? "Not in school yet" : "At home";
  }
  // Life as a metro line: stations are the school stages; the accent colour is
  // the colour of the line you're on now.
  const STOPS = [
    { age: 0, en: "Birth", line: "birth" },
    { age: 3, en: "Kindergarten", line: "kinder", decide: true },
    { age: 7, en: "Elementary", line: "elem", decide: true },
    { age: 13, en: "Middle school", line: "middle", decide: true },
    { age: 16, en: "High school", line: "high", decide: true },
    { age: 19, en: "Suneung", line: "uni", decide: true },
  ];
  function stopIndex(age) { let i = 0; STOPS.forEach((st, j) => { if (age >= st.age) i = j; }); return i; }
  const STAGE_LINE = { military: "army", working: "work", jobless: "work", business: "work", dropout: "work", retired: "late" };
  const lineFor = (s) => STAGE_LINE[s.life_stage] || (s.life_stage ? "uni" : STOPS[stopIndex(s.player_age)].line);

  function refresh() {
    const s = S();
    const ready = s && s.attrs && Object.keys(s.attrs).length;
    document.body.classList.toggle("playing", !!ready);
    if (!ready) return;
    yearDivider(s.player_age);
    const b = s.birthplace || {};
    document.body.dataset.line = lineFor(s);
    const year = (s.birth_year || new Date().getFullYear()) + s.player_age;
    $("#age-num").textContent = s.player_age;
    // "years old" with the right plural in every language ("24 года", "25 лет")
    $("#age-unit").textContent = root.KLS_I18N && root.KLS_I18N.lang !== "en" ? root.KLS_T(`years old · ${s.player_age}`) : s.player_age === 1 ? "year old" : "years old";
    $("#who").textContent = `${E.fullName()} · ${year}`;

    // station sign: your hometown
    fill($("#station"),
      h("div", { class: "sign" },
        h("div", { class: "sign-main" },
          h("span", { class: "sign-no num", title: "Age" }, s.player_age),
          h("div", {}, h("div", { class: "sign-ko" }, b.emdEn || "Korea"), h("div", { class: "sign-en" }, E.areaName())))),
      h("div", { class: "sign-sub" },
        h("span", { class: "chip" }, { d: "City", e: "Small town", m: "Farming township" }[b.kind] || ""),
        b.coastal ? h("span", { class: "chip" }, "By the sea") : null,
        h("span", { class: "chip line-chip" }, stageName())));

    // you
    const photo = avatarEl(s);
    fill($("#you"),
      h("button", { class: "you-btn", onclick: () => profile(false), "aria-label": "Open full profile" },
        h("span", { class: "you-photo" }, photo),
        h("span", { class: "you-id" }, h("strong", {}, E.fullName()),
          h("span", { class: "muted" }, `${s.player_gender === "male" ? "Male" : "Female"} · born ${s.birth_year || ""} · `, incomeStars(s.income_decile))),
        h("span", { class: "you-ov" }, h("b", { class: "num" }, E.overall()), h("small", {}, "overall"))));

    // status
    fill($("#status"), h("div", { class: "card-h" }, h("h2", {}, "Status"), h("span", { class: "muted num small" }, "0–100")),
      D.STAT_INFO.map(([k, label, color]) => h("div", { class: "sbar" }, h("span", {}, label),
        h("span", { class: "s-track" }, h("span", { class: "s-fill", style: `width:${s[k]}%;background:${color}` })), h("span", { class: "num" }, s[k]))),
      s.debt > 0 ? h("div", { class: "sbar debt" }, h("span", {}, "Loan left"), h("span", { class: "s-track" }, h("span", { class: "s-fill", style: `width:${Math.min(100, s.debt * 100 / 30)}%;background:var(--bad)` })), h("span", { class: "num" }, s.debt)) : null,
      s.work_years ? h("p", { class: "muted small" }, `Work experience: ${s.work_years} year${s.work_years > 1 ? "s" : ""}`) : null);

    // money: this month's budget and what you own (from age 19, once adult life starts)
    if (s.adult_started && s.player_age >= 19) {
      const f = E.fin(), b = E.budget(), w = E.won;
      const row = (label, v, cls) => [h("dt", { class: cls || "" }, label), h("dd", { class: "num " + (cls || "") + (v < 0 ? " neg" : "") }, v < 0 ? "−" : null, h("span", {}, w(Math.abs(v))))];
      const HOME = { parents: "With your parents", wolse: "Monthly rent (wolse)", jeonse: "Jeonse lease", own: "Your own home" };
      fill($("#money"), h("div", { class: "card-h" }, h("h2", {}, "Money"), h("span", { class: "muted small" }, "per month")),
        h("dl", { class: "money-rows" },
          b.pay ? row(s.life_stage === "retired" ? "Pension" : "Pay", b.pay) : null,
          b.partner ? row("Partner's pay", b.partner) : null,
          b.housing ? row("Housing", -b.housing) : null,
          b.living ? row("Living costs", -b.living) : null,
          b.children ? row("Children", -b.children) : null,
          b.insurance ? row("Insurance", -b.insurance) : null,
          b.parents ? row("Your parents", -b.parents) : null,
          b.help ? row("Help from your children", b.help) : null,
          row("Left over", b.net, "tot")),
        h("dl", { class: "money-rows" },
          [h("dt", {}, "Home"), h("dd", {}, HOME[f.home])],
          row("Savings", f.cash),
          f.deposit ? row("Deposit", f.deposit) : null,
          f.invested ? row(E.D.INVEST_NAMES[f.invest_mode] || "Investments", f.invested) : null,
          f.home === "own" ? row("Home value", f.home_value) : null,
          f.loan || E.mortgageLeft() ? row("Loans", -(f.loan + E.mortgageLeft())) : null,
          row("Net worth", E.netWorth(), "tot")),
        h("p", { class: "muted small" }, E.wageLevel() < 0.999 ? `Rough game estimates, in won of ${E.calendarYear()}: pay and prices follow that year's levels.` : "Rough game estimates in today's won."));
    } else fill($("#money"));

    // this period: focus, activities, habits
    const band = s.current_band && s.plan[s.current_band] ? s.current_band : null;
    const focusNames = band ? (s.focus[band] || []).map((k) => E.LABELS[k]) : [];
    const acts = band ? (s.plan[band] || []).map((k) => E.ACTS[k].name) : [];
    const goodH = Object.keys(s.habits).filter((k) => E.HABITS[k].good).map((k) => E.HABITS[k].name);
    const badH = Object.keys(s.habits).filter((k) => !E.HABITS[k].good).map((k) => E.HABITS[k].name);
    fill($("#period"), h("div", { class: "card-h" }, h("h2", {}, "This period")),
      s.player_age < 3 ? h("p", { class: "muted small" }, "Still a baby. From age three you choose what to focus on and how to spend your time.")
        : h("div", { class: "tags" },
          focusNames.map((n) => h("span", { class: "tag-pill focus" }, n)),
          acts.map((n) => h("span", { class: "tag-pill" }, n)),
          goodH.map((n) => h("span", { class: "tag-pill good" }, "+ " + n)),
          badH.map((n) => h("span", { class: "tag-pill bad" }, "– " + n)),
          !focusNames.length && !acts.length && !goodH.length && !badH.length ? h("span", { class: "muted small" }, "Nothing planned.") : null));

    // the story scene: your dot character at this age, in this part of life (scene.js)
    drawScene();

    // this year: a short briefing
    const br = E.briefing();
    fill($("#brief"), h("div", { class: "card-h" }, h("h2", {}, "This year"), h("span", { class: "muted small" }, `Age ${s.player_age}`)),
      h("dl", { class: "brief" },
        h("dt", {}, "Now"), h("dd", {}, stageName()),
        br.focus.length ? [h("dt", {}, "Focus"), h("dd", {}, br.focus.join(" · "))] : null,
        br.rel ? [h("dt", {}, "Love"), h("dd", {}, br.rel.map((x, i) => [i ? " · " : null, h("span", {}, x)]))] : null,
        br.ahead.length ? [h("dt", {}, "Coming up"), h("dd", {}, h("ul", { class: "plain" }, br.ahead.map((x) => h("li", {}, x))))] : null));

    // stands out
    const top = E.ATTR_KEYS.filter((k) => s.seen[k]).sort((x, y) => E.peer(y) - E.peer(x)).slice(0, 5);
    fill($("#standouts"), h("div", { class: "card-h" }, h("h2", {}, "Stands out"), h("span", { class: "muted small" }, "vs. others your age")),
      top.length ? top.map((k) => h("button", { class: "arow", onclick: () => profile(false) }, h("span", { class: "a-label" }, E.LABELS[k]), stars(k), h("span", { class: "a-val num tier-" + E.tier(E.peer(k)) }, s.attrs[k])))
        : h("p", { class: "muted small" }, "Too early to tell."));

    // family
    const f = s.family || { siblings: [], grandparents: { maternal: [], paternal: [] } };
    const gone = s.parents_gone || [], lv = s.love || {};
    const parentAge = (who, a0) => (a0 === null || a0 === undefined ? "—" : gone.includes(who) ? "Passed away" : a0 + s.player_age);
    fill($("#family"), h("div", { class: "card-h" }, h("h2", {}, "Family")),
      h("dl", { class: "fam" },
        lv.partner ? [h("dt", {}, { boyfriend: "Boyfriend", girlfriend: "Girlfriend", husband: "Husband", wife: "Wife" }[E.partnerWord(lv.partner)]), h("dd", {}, `${lv.partner.name}, ${lv.partner.gap + s.player_age}`)] : null,
        (s.children || []).map((c) => [h("dt", {}, c.gender === "male" ? "Son" : "Daughter"), h("dd", {}, `${c.name}, ${s.player_age - c.born}`)]),
        h("dt", {}, "Mother"), h("dd", { class: "num" }, parentAge("mother", f.mother)),
        h("dt", {}, "Father"), h("dd", { class: "num" }, parentAge("father", f.father)),
        f.siblings.map((x) => [h("dt", {}, E.siblingLabel(x)), h("dd", { class: "num" }, x.age + s.player_age)]),
        h("dt", {}, "Grandparents"), h("dd", { class: "num" }, [...(f.grandparents.maternal || []), ...(f.grandparents.paternal || [])].map((a) => a + s.player_age).join(" · "))));
  }

  // ------------------------------------------------------------ modal
  function openModal(content, { wide = false, onClose = null, label = "Dialog" } = {}) {
    toDecision = false; drawControls();
    const scrim = h("div", { class: "scrim" });
    const panel = h("div", { class: "panel" + (wide ? " wide" : ""), role: "dialog", "aria-modal": "true", "aria-label": label }, content);
    scrim.append(panel);
    modalRoot.append(scrim);
    document.body.classList.add("modal-open");
    const close = () => { scrim.remove(); if (!modalRoot.children.length) document.body.classList.remove("modal-open"); };
    if (onClose) scrim.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } });
    setTimeout(() => (panel.querySelector("[data-autofocus]") || panel.querySelector("button"))?.focus({ preventScroll: true }), 30);
    return { close, panel };
  }

  // ------------------------------------------------------------ say / menu / input / note
  // the story scene: your dot character at this age, in this part of life — or, for a few
  // lines after something big happens, a picture of that event (scene.js)
  function drawScene() {
    const s = S();
    if (!s || !root.KLS.scene || !$("#scene-cv")) return;
    const sc = root.KLS.scene.draw($("#scene-cv"), s);
    $("#scene-cap").textContent = sc.caption;
    $("#scene-age").textContent = `Age ${s.player_age}`;
    $("#scene").classList.toggle("is-event", !!sc.event);
  }
  function say(l) {
    addLine(l);
    const ev = S() && S().scene_event;
    if (ev) { drawScene(); ev.ttl -= 1; if (ev.ttl <= 0) S().scene_event = null; }
    return pace(lineMs(typeof l === "string" ? l : l.text + (l.summary || "")));
  }
  function menu(prompt, opts) {
    toDecision = false; drawControls();
    return new Promise((resolve) => {
      clearActions();
      const list = h("div", { class: "choices" });
      for (const o of opts) {
        list.append(h("button", { class: "btn choice", disabled: o.disabled, onclick: () => { clearActions(); addLine({ text: `${prompt} → ${o.label}` }, "pick"); resolve(o.value); } }, o.label));
      }
      actions.append(h("div", { class: "decide" }, h("div", { class: "eyebrow accent" }, "Decision"), h("div", { class: "q" }, prompt), list));
      $("#now").scrollIntoView({ block: "nearest" });
      list.querySelector("button")?.focus({ preventScroll: true });
    });
  }
  function input(prompt, def) {
    return new Promise((resolve) => {
      const field = h("input", { id: "name-input", type: "text", maxlength: "14", value: (root.KLS_T || String)(def), autocomplete: "off", "data-autofocus": true });
      const form = h("form", { class: "name-form" }, h("label", { for: "name-input", class: "eyebrow" }, prompt), field,
        h("div", { class: "row" }, h("button", { class: "btn primary", type: "submit" }, "That's me")));
      const m = openModal(form, { label: prompt });
      form.addEventListener("submit", (e) => { e.preventDefault(); m.close(); resolve(field.value); });
      setTimeout(() => field.select(), 40);
    });
  }
  function note(text) {
    if (prefs().notesOff) return Promise.resolve();
    const li = addLine({ text: text }, "note");
    li.querySelector(".r-body").prepend(h("div", { class: "r-tag gold" }, "Real Korea Note"));
    li.querySelector(".r-body").append(h("button", { class: "linkish", onclick: (e) => { e.stopPropagation(); setPref("notesOff", true); e.target.textContent = "Notes turned off — turn them back on in Menu"; } }, "Turn notes off"));
    return pace(lineMs(text) * 0.8);
  }
  function profileHint(text) {
    const li = addLine({ text }, "hint");
    li.querySelector(".r-body").append(h("button", { class: "btn small", onclick: (e) => { e.stopPropagation(); profile(false); } }, "Open profile"));
    return pace(1600);
  }

  // ------------------------------------------------------------ dot portrait
  // The same sprite as the story scenes (scene.js): you at your age now, with the look you chose.
  const avatarEl = (s) => root.KLS.scene.drawPortrait(h("canvas", { class: "avatar", role: "img", "aria-label": "Dot portrait" }), s);

  // ------------------------------------------------------------ create your character
  function createCharacter() {
    return new Promise((resolve) => {
      const SC = root.KLS.scene, LOOK = SC.LOOK;
      let gender = "female", look = SC.defaultLook(gender), nameTouched = false;
      const nameIn = h("input", { type: "text", maxlength: "14", "aria-label": "Name", value: E.suggestName(gender), oninput: () => { nameTouched = true; } });
      const cv = h("canvas", { class: "avatar cc-preview", role: "img", "aria-label": "Your character" });
      const rows = h("div", { class: "cc-rows" });
      const sexBox = h("div", { class: "cc-sex" });
      const ALL_ROWS = [["skin", "Skin"], ["style", "Hair"], ["hair", "Hair colour"], ["top", "Top"], ["pants", "Trousers"], ["acc", "Accessory"]];
      // the drawn sheet characters are used exactly as drawn: no looks to pick, only boy or girl
      const rowsFor = () => (SC.sheetReady() ? [] : ALL_ROWS);
      const valueOf = (k) => {
        const v = LOOK[k][look[k]];
        if (k === "style") return h("span", {}, SC.STYLE_NAMES[v]);
        if (k === "acc") return h("span", {}, SC.ACC_NAMES[v]);
        return [h("i", { class: "cc-chip", style: `background:${v}` }), h("span", { class: "num" }, `${look[k] + 1}`)];
      };
      const draw = () => {
        SC.drawPortrait(cv, { player_gender: gender, player_age: 25 }, { look, age: 25 });
        sexBox.replaceChildren(...[["male", "male", "Boy"], ["female", "female", "Girl"]].map(([g, sym, label]) =>
          h("button", { class: "btn cc-sexbtn" + (g === gender ? " on" : ""), "aria-pressed": g === gender ? "true" : "false", onclick: () => {
            if (g === gender) return;
            gender = g; look = SC.defaultLook(g);
            if (!nameTouched) nameIn.value = E.suggestName(g);
            draw();
          } }, pix(sym), " ", label)));
        rows.replaceChildren(...rowsFor().map(([k, label]) => {
          const step = (d) => { look = { ...look, [k]: (look[k] + d + LOOK[k].length) % LOOK[k].length }; draw(); };
          return h("div", { class: "cc-row" },
            h("button", { class: "cc-arrow", "aria-label": `Previous ${label}`, onclick: () => step(-1) }, pix("left")),
            h("div", { class: "cc-val" }, h("span", { class: "cc-label" }, label), h("span", { class: "cc-v" }, valueOf(k))),
            h("button", { class: "cc-arrow", "aria-label": `Next ${label}`, onclick: () => step(1) }, pix("right")));
        }));
      };
      const shuffle = () => {
        const r = (n) => Math.floor(E.R.random() * n);
        look = { skin: r(LOOK.skin.length), hair: r(LOOK.hair.length), style: r(LOOK.style.length), top: r(LOOK.top.length), pants: r(LOOK.pants.length), acc: r(LOOK.acc.length) };
        if (!nameTouched) nameIn.value = E.suggestName(gender);
        draw();
      };
      draw();
      const onReady = () => { if (cv.isConnected) draw(); };
      root.addEventListener("kls-sprites-ready", onReady);
      const done = () => { root.removeEventListener("kls-sprites-ready", onReady); m.close(); resolve({ gender, name: (nameIn.value || "").trim().slice(0, 14) || E.suggestName(gender), look }); };
      const body = h("div", { class: "create-char" },
        h("div", { class: "eyebrow" }, "Before you're born"), h("h2", {}, "Who will you be?"),
        h("div", { class: "cc-grid" },
          h("div", { class: "cc-left" },
            h("div", { class: "cc-frame" }, cv),
            h("p", { class: "muted small" }, "How you'll look as an adult. You grow up into it, year by year."),
            SC.sheetReady() ? null : h("button", { class: "btn cc-dice", onclick: shuffle }, "Shuffle")),
          h("div", { class: "cc-right" },
            h("label", { class: "cc-name" }, h("span", { class: "cc-label" }, "Name"), nameIn),
            sexBox, rows)),
        h("p", { class: "muted small" }, "Your looks here are just for the pictures. Your Looks ability — like everything else about you — is rolled at birth."),
        h("div", { class: "row end" }, h("button", { class: "btn accent big cc-ok", "data-autofocus": true, onclick: done }, "OK")));
      const m = openModal(body, { wide: true, label: "Create your character" });
    });
  }

  // ------------------------------------------------------------ profile
  function profileView(onDone, called) {
    const s = S();
    let tab = "abilities";
    const root = h("div", { class: "profile" });
    const render = () => {
      root.replaceChildren();
      root.append(characterCard(s, render, onDone, called));
      const tabs = h("div", { class: "tabs", role: "tablist" });
      for (const [id, label] of [["abilities", "Abilities"], ["family", "Family & home"], ["life", "Traits & life"], ["edu", "Education"]]) {
        tabs.append(h("button", { class: "tab" + (tab === id ? " on" : ""), role: "tab", "aria-selected": tab === id ? "true" : "false", onclick: () => { tab = id; render(); } }, label));
      }
      root.append(tabs);
      if (tab === "abilities") root.append(abilitiesGrid(render));
      else if (tab === "life") root.append(lifeView());
      else if (tab === "family") root.append(familyView());
      else root.append(eduView());
      root.append(h("div", { class: "row end" }, h("button", { class: "btn primary", "data-autofocus": true, onclick: onDone }, called ? "Continue" : "Close")));
    };
    render();
    return root;
  }
  // The profile's header: a character card (title bar, quote, dot portrait, fields, tags).
  function characterCard(s, rerender, onDone, called) {
    const b = s.birthplace || {}, f = s.family || {};
    const seen = E.ATTR_KEYS.filter((k) => s.seen[k]).sort((x, y) => E.peer(y) - E.peer(x));
    const best = seen.find((k) => k !== "height" && k !== "extraversion");
    const epithet = best && E.peer(best) >= 55 ? D.ATTR_EPITHET[best] : D.EPITHET_NEWBORN;
    const portrait = h("div", { class: "pc-portrait" }, avatarEl(s));
    const item = (D.DOLJABI_ITEMS || []).find((x) => x[0] === s.doljabi);
    if (item) portrait.append(h("span", { class: "pc-badge", title: item[1], "aria-hidden": "true" }, pix({ pencil: "pencil", money: "coin", thread: "thread", mic: "note" }[item[0]] || "star")));
    const row = (dt, ...dd) => h("div", {}, h("dt", {}, dt), h("dd", {}, ...dd));
    const tag = (t) => "#" + String(t).toLowerCase().replace(/\s+/g, "_").replace(/[^\p{L}\p{N}_]/gu, "");
    const tags = [b.emdEn, b.sidoEn, f.order ? E.birthOrderLabel(f.order) : null, f.religion ? E.religionLabel(f.religion) : null, s.passion, item ? item[1].replace(/^an? /, "") : null].filter(Boolean);
    return h("section", { class: "pcard" },
      h("div", { class: "pc-bar" },
        h("div", { class: "eyebrow" }, s.dead_cause ? "Life record · final" : s.player_age < 19 ? "Student record" : "Life record"),
        h("div", { class: "pc-overall" }, h("span", { class: "muted small" }, "Overall"), h("b", { class: "num" }, E.overall())),
        h("button", { class: "pc-close", type: "button", "aria-label": called ? "Continue" : "Close", onclick: onDone }, "×")),
      h("div", { class: "pc-quote" }, `“${epithet}, ${E.fullName()}”`),
      h("div", { class: "pc-main" },
        h("div", {}, portrait),
        h("dl", { class: "pc-fields" },
          row("Affiliation", stageName()),
          row("Date of birth", birthDate(s)),
          row("Hometown", `${b.emdEn || "Korea"}, ${E.areaName()}`),
          row("Age", `${s.player_age} · ${s.player_gender === "male" ? "Male" : "Female"}`),
          s.income_decile ? row("Family income", incomeStars(s.income_decile)) : null,
          item ? row("Item", item[1].replace(/^an? /, "").replace(/^./, (c) => c.toUpperCase())) : null,
          row("Remarks", seen.length ? seen.slice(0, 3).map((k) => E.LABELS[k]).join(" · ") : "Too early to tell."))),
      h("div", { class: "pc-tags" }, tags.map((t) => h("span", {}, tag(T(t))))));
  }
  const T = (x) => (root.KLS_T ? root.KLS_T(x) : x);
  function lifeMeters() {
    const s = S();
    return h("div", { class: "life-meters" }, D.STAT_INFO.map(([k, label, color]) =>
      h("div", { class: "lm" }, h("span", {}, label), h("span", { class: "m-track" }, h("span", { class: "m-fill", style: `width:${s[k]}%;background:${color}` })), h("span", { class: "num" }, s[k]))));
  }
  function abilitiesGrid(rerender) {
    const s = S();
    const wrap = h("div", { class: "abilities" });
    wrap.append(h("div", { class: "row spread" }, h("p", { class: "hint" }, "Numbers are current ability; their colour shows how you compare with others your age. Stars are potential (three is average) — uncertain until it shows. Tap a row for details."), starsBtn()));
    const grid = h("div", { class: "cat-grid" });
    for (const [cat, catLabel, items] of D.ATTR_CATEGORIES) {
      const box = h("section", { class: "cat" }, h("h3", {}, catLabel));
      for (const [k, label] of items) {
        const seen = s.seen[k];
        box.append(h("button", { class: "arow" + (seen ? "" : " unseen"), onclick: () => attrDetail(k) },
          h("span", { class: "a-label" }, label), seen ? stars(k) : h("span"),
          h("span", { class: "a-val num tier-" + (seen ? E.tier(E.peer(k)) : "none") }, seen ? s.attrs[k] : "?")));
      }
      grid.append(box);
    }
    wrap.append(lifeMeters(), grid);
    return wrap;
  }
  function attrDetail(k) {
    const s = S();
    const seen = s.seen[k];
    const body = h("div", { class: "detail" }, h("h2", {}, E.LABELS[k]), h("p", { class: "muted" }, D.CURRICULUM[k][0]),
      h("h3", {}, "What it changes in the game"), h("p", {}, D.ATTR_HELP[k]));
    if (!seen) {
      body.append(h("p", {}, `Not noticed yet. This usually starts to show around age ${D.OBSERVE_AGE[k]} — or sooner, if you make it a focus and try it.`));
    } else {
      const st = E.targetStatus(k);
      const band = s.eval_age < 19 ? (["A", "B", "C", "D", "E"].find((b) => s.eval_age < D.BAND_INFO[b][2]) || "E") : "E";
      body.append(h("dl", { class: "facts" },
        h("div", {}, h("dt", {}, "Current"), h("dd", { class: "num tier-" + E.tier(E.peer(k)) }, s.attrs[k])),
        h("div", {}, h("dt", {}, `Target at ${s.eval_age}`), h("dd", { class: "num" }, Math.round(E.ageTarget(k, s.eval_age)))),
        h("div", {}, h("dt", {}, "Status"), h("dd", { class: "status-" + st }, D.STATUS_LABELS[st])),
        h("div", {}, h("dt", {}, "Training"), h("dd", { class: "num" }, E.proficiency(k) + "%")),
        h("div", {}, h("dt", {}, "Potential"), h("dd", {}, stars(k), h("small", { class: "muted" }, " " + E.potentialNote(k))))),
        h("p", { class: "muted" }, `Compared with others your age: ${E.peer(k)} (50 = typical).`),
        h("div", { class: "eyebrow gold" }, `Curriculum · ${E.bandInfo(band)[3]}`), h("p", {}, E.curriculumLine(k, band)));
    }
    const m = openModal(h("div", {}, body, h("div", { class: "row end" }, h("button", { class: "btn primary", "data-autofocus": true, onclick: () => m.close() }, "Back"))), { label: E.LABELS[k], onClose: () => m.close() });
  }
  function lifeView() {
    const s = S();
    const known = E.TRAIT_KEYS.filter((k) => s.trait_known[k]);
    const traits = h("section", {}, h("h3", {}, "Traits"),
      known.length ? h("div", { class: "trait-list" }, known.map((k) => h("button", { class: "lm lm-btn", title: "What this trait does", onclick: () => traitHelp(k) }, h("span", {}, E.TRAIT_LABELS[k], h("span", { class: "i-dot", "aria-hidden": "true" }, "i")), h("span", { class: "m-track" }, h("span", { class: "m-fill trait-fill", style: `width:${s.traits[k]}%` })), h("span", { class: "num" }, s.traits[k]))))
        : h("p", { class: "muted" }, "Nothing about your temperament or luck is clear yet."),
      h("p", { class: "hint" }, `${E.TRAIT_KEYS.length - known.length} traits still hidden. Some show themselves only when they tip events — luck may stay a mystery. Tap a trait to see what it does.`),
      h("button", { class: "btn small ghost", onclick: () => { const mm = openModal(h("div", { class: "help" }, h("div", { class: "eyebrow" }, "How it works"), h("h2", {}, "Hidden traits"), h("p", {}, D.TRAITS_GENERAL_HELP),
        h("ul", { class: "help-list" }, E.TRAIT_KEYS.filter((k) => s.trait_known[k]).map((k) => h("li", {}, h("b", {}, E.TRAIT_LABELS[k] + ": "), D.TRAIT_HELP[k]))),
        h("div", { class: "row end" }, h("button", { class: "btn primary", "data-autofocus": true, onclick: () => mm.close() }, "Got it"))), { label: "Hidden traits", onClose: () => mm.close() }); } }, "? How traits work"));
    const habits = Object.keys(s.habits).sort();
    const acts = Object.entries(s.act_count).sort((a, b) => b[1] - a[1]);
    const hab = h("section", {}, h("h3", {}, "Habits"),
      habits.length ? h("ul", { class: "plain" }, habits.map((k) => h("li", { class: E.HABITS[k].good ? "good" : "bad" }, (E.HABITS[k].good ? "+ " : "– ") + E.HABITS[k].name))) : h("p", { class: "muted" }, "No habits to speak of."),
      h("h3", {}, "Activities"),
      acts.length ? h("ul", { class: "plain" }, acts.map(([k, c]) => h("li", {}, `${E.ACTS[k].name} × ${c}`))) : h("p", { class: "muted" }, "Nothing yet."));
    const ev = s.event_log.slice().reverse().slice(0, 14);
    const events = h("section", {}, h("h3", {}, "Life events"),
      ev.length ? h("ul", { class: "plain" }, ev.map(([age, key]) => h("li", { class: "ev-" + (E.HAPS[key]?.kind || "x") }, `Age ${age} — ${E.HAPS[key]?.title || key}`))) : h("p", { class: "muted" }, "A quiet life so far."));
    return h("div", { class: "three" }, traits, hab, events);
  }
  function eduView() {
    const s = S();
    const row = (label, val) => h("div", { class: "edu-row" }, h("div", { class: "edu-stage" }, label), h("div", { class: val ? "" : "muted" }, val || "—"));
    const extra = [];
    if (s.uni_major) extra.push(row("Major", E.majorName(s.uni_major) + (E.hasFlag("graduated") ? " · graduated" : E.hasFlag("dropped_out") ? " · left" : "")));
    if (s.semesters_done) extra.push(row("GPA", `${E.gpa().toFixed(2)} / 4.5 · ${s.semesters_done} semesters`));
    if ((s.uni_history || []).length) extra.push(row("Transferred from", s.uni_history.map(E.anySchoolName).join(", ")));
    if (s.player_gender === "male" && s.player_age >= 18) extra.push(row("Military service", s.military_done ? (s.military_kind === "social" ? "Completed · alternative service" : "Completed") : s.military_left ? "Serving now" : "Not yet"));
    if (s.player_age >= 18) extra.push(row("Now", E.lifeStageName() || "—"));
    return h("div", { class: "edu" }, D.STAGES.map((st) => row(D.STAGE_LABELS[st], s.schools[st] ? E.anySchoolName(s.schools[st]) : null)), extra);
  }

  function profile(called) {
    return new Promise((resolve) => {
      let m;
      const done = () => { m.close(); resolve(); };
      m = openModal(profileView(done, called), { wide: true, label: "Profile", onClose: called ? null : done });
    });
  }

  // ------------------------------------------------------------ school choice
  function schoolChoice(stage, keys, rejected) {
    return new Promise((resolve) => {
      const list = h("div", { class: "cards" });
      for (const k of keys) {
        const s = E.SCHOOLS[k];
        const why = E.schoolBlocked(s), was = rejected.includes(k), ok = !why && !was;
        list.append(h("button", { class: "card" + (ok ? "" : " off"), disabled: !ok, onclick: () => { m.close(); resolve(k); } },
          h("div", { class: "c-top" }, h("strong", {}, s.name), h("span", { class: "tag" }, s.kind)),
          h("p", {}, s.desc),
          h("div", { class: "c-meta" }, h("span", { class: "gold" }, `${D.ADMISSION_LABELS[s.admission]} · ${E.chanceLabel(k)}`), h("span", {}, E.costLabel(s.cost))),
          was ? h("div", { class: "bad" }, "Not admitted.") : why ? h("div", { class: "bad" }, why) : null));
      }
      const m = openModal(h("div", {}, h("div", { class: "row spread" }, h("div", { class: "eyebrow" }, D.STAGE_LABELS[stage]), helpBtn("school")), h("h2", {}, D.STAGE_TITLES[stage]), list), { wide: true, label: D.STAGE_TITLES[stage] });
    });
  }

  // ------------------------------------------------------------ focus picker
  function focusPicker(band) {
    return new Promise((resolve) => {
      const s = S();
      const picked = new Set();
      const info = E.bandInfo(band);
      const side = h("aside", { class: "inspect" });
      const counter = h("span", { class: "num" });
      const showInspect = (k) => {
        fill(side, h("h3", {}, E.LABELS[k]), h("p", { class: "muted" }, D.CURRICULUM[k][0]), h("p", { class: "small" }, D.ATTR_HELP[k]),
          h("div", { class: "eyebrow gold" }, "This band"), h("p", {}, E.curriculumLine(k, band)),
          h("p", { class: "muted" }, `Now ${s.seen[k] ? s.attrs[k] : "?"} · target by ${info[2]}: ${Math.round(E.ageTarget(k, info[2]))}`),
          h("p", { class: "muted" }, "Potential ", stars(k), ` · training ${E.proficiency(k)}%`),
          s.seen[k] ? null : h("p", { class: "muted" }, "Not noticed yet. Making it a focus is how you find out."),
          E.focusCost(k) ? h("p", { class: "warn" }, "Needs paid lessons: −2 Money") : null);
      };
      side.append(h("p", { class: "muted" }, "Choose up to 3 areas to put extra effort into. Tap (i) to see what an ability changes in the game."));
      const grid = h("div", { class: "cat-grid" });
      const btns = {};
      const update = () => {
        counter.textContent = `${picked.size} / ${D.FOCUS_SLOTS}`;
        for (const [k, b] of Object.entries(btns)) { b.classList.toggle("on", picked.has(k)); b.disabled = !picked.has(k) && picked.size >= D.FOCUS_SLOTS; b.setAttribute("aria-pressed", picked.has(k) ? "true" : "false"); }
      };
      for (const [cat, catLabel, items] of D.ATTR_CATEGORIES) {
        const box = h("section", { class: "cat" }, h("h3", {}, catLabel));
        for (const [k, label] of items) {
          const b = h("button", { class: "arow toggle", "aria-pressed": "false", onclick: () => { picked.has(k) ? picked.delete(k) : picked.add(k); showInspect(k); update(); } },
            h("span", { class: "a-label" }, label), stars(k), h("span", { class: "a-val num" }, s.seen[k] ? s.attrs[k] : "?"));
          b.addEventListener("mouseenter", () => showInspect(k));
          btns[k] = b; box.append(h("div", { class: "arow-wrap" }, b, infoBtn(() => attrHelp(k), label)));
        }
        grid.append(box);
      }
      const body = h("div", {},
        h("div", { class: "row spread" }, h("div", { class: "eyebrow" }, "Focus"), h("div", { class: "row" }, starsBtn(), helpBtn("focus"))), h("h2", {}, info[3]),
        h("p", { class: "muted" }, "Everyone gets the common curriculum. Your focus areas get extra training — and show their potential sooner. Chosen: ", counter),
        h("p", { class: "star-key small" }, h("span", { class: "stars" }, pix("star", "s-on"), pix("star", "s-on"), pix("star", "s-on"), pix("star", "s-off"), pix("star", "s-off")), " = average potential · each star ≈ 14 points · ", h("span", { class: "s-off" }, "?????"), " = not known yet · faded ★ = maybe"),
        h("div", { class: "split focus" }, grid, side),
        h("div", { class: "row end" },
          h("button", { class: "btn ghost", onclick: () => { m.close(); resolve([]); } }, "No special focus"),
          h("button", { class: "btn primary", onclick: () => { m.close(); resolve([...picked]); } }, "Confirm focus")));
      const m = openModal(body, { wide: true, label: "Focus" });
      update();
    });
  }

  // ------------------------------------------------------------ planner
  // your dream, and what still stands between you and it
  function goalBox() {
    const s = S();
    if (!s.goal) return null;
    const st = E.goalState();
    const head = h("div", {}, h("div", { class: "goal-head" }, h("span", { class: "eyebrow" }, "Your dream"), h("strong", {}, D.GOALS[s.goal][0])),
      st !== "met" && D.GOAL_PATHS[s.goal] ? h("p", { class: "muted small" }, D.GOAL_PATHS[s.goal]) : null);
    if (st === "met") return h("div", { class: "plan-goal good" }, head, h("p", {}, "You made it."));
    if (st === "on_way") return h("div", { class: "plan-goal good" }, head, h("p", {}, "You're on your way."));
    if (st === "ready") return h("div", { class: "plan-goal good" }, head, h("p", {}, "Your abilities are there. Keep them up."));
    return h("div", { class: "plan-goal" }, head, h("p", { class: "muted" }, "Still short:"), h("ul", { class: "plain" }, E.goalShorts().slice(0, 3).map((x) => h("li", { class: "warn" }, E.shortText(x)))));
  }
  function planner(band) {
    return new Promise((resolve) => {
      const s = S();
      const acts = new Set(), habs = new Set(), quits = new Set();
      const info = E.bandInfo(band), budget = E.timeBudget(band);
      // habits aren't planned any more (2026-12-02): the good ones you have are simply kept
      for (const k of Object.keys(s.habits)) if (E.HABITS[k].good) habs.add(k);
      // every period starts empty, from a fresh handful of activities: a few per kind, picked anew each time (one that helps your dream comes first)
      const dreamAttrs = s.goal && E.goalState() !== "met" ? E.goalAttrs() : [];
      const shuffle = (xs) => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      const offered = new Set();
      for (const [cat] of D.ACT_CATS) {
        const keys = E.availableActivities(band).filter((k) => E.ACTS[k].cat === cat);
        const open = shuffle(keys.filter((k) => !E.actLocked(E.ACTS[k]))), shut = shuffle(keys.filter((k) => E.actLocked(E.ACTS[k])));
        const helps = open.filter((k) => Object.entries(E.ACTS[k].train).some(([kk, v]) => v > 0 && dreamAttrs.includes(kk)));
        [...new Set([...helps.slice(0, 1), ...open, ...shut])].slice(0, D.PLAN_PER_CAT).forEach((k) => offered.add(k));
      }
      const summary = h("div", { class: "plan-summary" });
      const actList = h("div", { class: "plan-acts" });
      const confirm = h("button", { class: "btn primary", onclick: () => { m.close(); resolve({ acts: [...acts], habits: [...habs], quit: [...quits] }); } }, "Confirm plan");
      const dream = s.goal && E.goalState() !== "met" ? E.goalAttrs() : [];
      const render = () => {
        const n = E.planNumbers(band, [...acts], []);
        const cap = E.fatigueCapacity();
        const fat = n.fatigue <= cap * 0.7 ? ["light", "good"] : n.fatigue <= cap ? ["manageable", "warn"] : ["too much — expect to be worn down", "bad"];
        fill(summary,
          h("div", { class: "pill " + (n.time <= budget ? "" : "bad") }, h("span", {}, "Time"), h("b", { class: "num" }, `${n.time} / ${budget}`)),
          h("div", { class: "pill " + fat[1] }, h("span", {}, "Fatigue"), h("b", {}, fat[0])),
          h("div", { class: "pill " + (n.stress >= 5 ? "bad" : "") }, h("span", {}, "Stress"), h("b", { class: "num" }, n.stress)),
          h("div", { class: "pill" }, h("span", {}, "Money"), h("b", { class: "num" }, E.signed(n.money))),
          null);
        // bad habits alone can overrun a tight year (military service): an empty plan is always allowed
        confirm.disabled = n.time > budget && acts.size > 0;
        actList.replaceChildren();
        for (const [cat, catLabel] of D.ACT_CATS) {
          const keys = E.availableActivities(band).filter((k) => E.ACTS[k].cat === cat && offered.has(k));
          if (!keys.length) continue;
          actList.append(h("h3", {}, catLabel));
          for (const k of keys) {
            const a = E.ACTS[k], why = E.actLocked(a), on = acts.has(k);
            const fits = E.planNumbers(band, [...acts, k], []).time <= budget;
            const builds = Object.entries(a.train).filter(([, v]) => v > 0).sort((x, y) => y[1] - x[1]).map(([kk]) => E.LABELS[kk]).join(", ");
            const helps = dream.length && Object.entries(a.train).some(([kk, v]) => v > 0 && dream.includes(kk));
            actList.append(h("button", { class: "card act" + (on ? " on" : "") + (why ? " off" : ""), "aria-pressed": on ? "true" : "false", disabled: !on && (why || !fits),
              onclick: () => { on ? acts.delete(k) : acts.add(k); render(); } },
              h("div", { class: "c-top" }, h("strong", {}, a.name), h("span", { class: "tag num" }, `Time ${a.time} · Money ${E.signed(a.cost)} · Fatigue ${a.fatigue} · Stress ${a.stress}`)),
              h("p", {}, a.desc),
              why ? h("div", { class: "bad" }, why) : builds ? h("div", { class: "good" }, "Builds: " + builds) : null,
              !why && helps ? h("div", { class: "dream-tag" }, "Helps your dream") : null));
          }
        }
      };
      const body = h("div", {},
        h("div", { class: "row spread" }, h("div", { class: "eyebrow" }, "Your time"), helpBtn("planner")), h("h2", {}, `How you spend ${info[3].replace(/ ·.*/, "").toLowerCase()}`),
        s.life_stage === "jobless" ? h("p", { class: "plan-note" }, "You're between jobs: more free time than you've had in years (time budget 7). Build a routine — exercise, a course, a certificate — while you look. Certificates, internships and online courses help the job hunt; money runs low.") : null,
        goalBox(), summary, h("div", { class: "plan-one" }, actList), h("div", { class: "row end sticky-actions" }, confirm));
      const m = openModal(body, { wide: true, label: "Plan your time" });
      render();
    });
  }

  // ------------------------------------------------------------ growth report
  function growthReport(band, age, before, milestone) {
    const s = S();
    const c = E.statusCounts(age);
    const gains = E.ATTR_KEYS.filter((k) => s.seen[k]).sort((a, b) => (s.attrs[b] - (before[b] || 0)) - (s.attrs[a] - (before[a] || 0))).slice(0, 3);
    let msLine = null;
    if (milestone) {
      const r = E.milestoneResults(milestone, age);
      const n = (m) => r.filter(([, x]) => x === m).length;
      msLine = h("div", { class: "rc-ms" }, `Milestone check: `, h("b", { class: "good" }, `${n("met")} met`), " · ", h("b", { class: "warn" }, `${n("partial")} partly`), " · ", h("b", { class: "bad" }, `${n("missed")} missed`));
    }
    const card = h("aside", { class: "report-card" },
      h("div", { class: "rc-head" }, h("span", { class: "eyebrow" }, "Growth report"), h("strong", {}, E.bandInfo(band)[3])),
      h("div", { class: "rc-counts" }, [["exceeds", "Exceeds"], ["on_track", "On track"], ["developing", "Developing"], ["behind", "Needs work"]].map(([k, l]) => h("span", { class: "status-" + k }, h("b", { class: "num" }, c[k]), " " + l))),
      h("div", { class: "rc-gains" }, "Biggest gains: ", gains.map((k, i) => h("span", {}, (i ? " · " : "") + `${E.LABELS[k]} ${before[k] || 0}→${s.attrs[k]}`))),
      msLine,
      h("button", { class: "btn small", onclick: (e) => { e.stopPropagation(); fullReport(band, age, before, milestone); } }, "Full report"));
    const li = h("li", { class: "entry report" }, h("span", { class: "r-age num" }, `${S().player_age}`), card);
    recordLog.push({ a: S().player_age, t: E.bandInfo(band)[3], k: "report" });
    log.prepend(li);
    return pace(3200);
  }
  function fullReport(band, age, before, milestone) {
    return new Promise((resolve) => {
      const s = S();
      const gains = E.ATTR_KEYS.filter((k) => s.seen[k]).sort((a, b) => (s.attrs[b] - (before[b] || 0)) - (s.attrs[a] - (before[a] || 0))).slice(0, 8);
      const c = E.statusCounts(age);
      const stand = E.ATTR_KEYS.filter((k) => s.seen[k] && E.targetStatus(k, age) === "exceeds").sort((a, b) => E.targetRatio(b, age) - E.targetRatio(a, age)).slice(0, 6);
      const table = h("table", { class: "gains" }, h("thead", {}, h("tr", {}, h("th", {}, "Ability"), h("th", { class: "num" }, "Before"), h("th", { class: "num" }, "Now"), h("th", { class: "num" }, "Target"), h("th", {}, "Status"))),
        h("tbody", {}, gains.map((k) => { const st = E.targetStatus(k, age); return h("tr", {}, h("td", {}, E.LABELS[k]), h("td", { class: "num" }, before[k] || 0), h("td", { class: "num strong" }, s.attrs[k]), h("td", { class: "num muted" }, Math.round(E.ageTarget(k, age))), h("td", { class: "status-" + st }, D.STATUS_LABELS[st])); })));
      const counts = h("div", { class: "counts" }, [["exceeds", "Exceeds"], ["on_track", "On track"], ["developing", "Developing"], ["behind", "Needs work"]].map(([k, l]) => h("div", { class: "count status-" + k }, h("b", { class: "num" }, c[k]), h("span", {}, l))));
      const right = h("div", {}, h("h3", {}, "Against this age's targets"), counts,
        h("p", { class: "hint" }, `Visible abilities: ${Object.keys(s.seen).length} / 30. Height and extraversion aren't graded.`),
        stand.length ? h("div", {}, h("h3", {}, "Standout areas"), h("ul", { class: "plain gold" }, stand.map((k) => h("li", {}, E.LABELS[k])))) : null,
        s.last_revealed.length ? h("div", {}, h("h3", {}, "Potential now clear"), h("ul", { class: "plain" }, s.last_revealed.slice(0, 6).map((k) => h("li", {}, stars(k), " ", E.LABELS[k])))) : null);
      let ms = null;
      if (milestone) {
        const res = E.milestoneResults(milestone, age);
        ms = h("section", { class: "milestones" }, h("h3", {}, "Milestone check · " + D.MILESTONES[milestone][0]),
          h("ul", { class: "plain" }, res.map(([label, mark]) => h("li", { class: "ms-" + mark }, h("span", { class: "mark" }, pix({ met: "check", partial: "tri", missed: "cross" }[mark])), " ", label))));
      }
      const body = h("div", {}, h("div", { class: "eyebrow" }, "Growth report"), h("h2", {}, E.bandInfo(band)[3]),
        h("div", { class: "split report" }, h("div", { class: "table-wrap" }, table), right), ms,
        h("div", { class: "row end" }, h("button", { class: "btn primary", "data-autofocus": true, onclick: () => { m.close(); resolve(); } }, "Continue")));
      const m = openModal(body, { wide: true, label: "Growth report" });
    });
  }

  // ------------------------------------------------------------ birth registration
  function birthCertificate() {
    return new Promise((resolve) => {
      const s = S(), b = s.birthplace, f = s.family;
      const no = `KR-${s.birth_year}-${String(Math.floor(E.R.random() * 1e7)).padStart(7, "0")}`;
      const sibs = f.siblings.map((x) => `${E.siblingLabel(x)}, age ${x.age}`);
      const members = [f.household === "both" ? "Mother and father" : "Mother only", ...sibs, f.grandsAtHome ? "Grandparents" : null].filter(Boolean);
      const le = E.lifeExpectancyAtBirth();
      const row = (dt, ...dd) => h("div", {}, h("dt", {}, dt), h("dd", {}, ...dd));
      const body = h("div", { class: "cert" },
        h("div", { class: "cert-head" }, h("strong", {}, "Birth registration"), h("span", { class: "num" }, `No. ${no}`)),
        h("div", { class: "eyebrow" }, "Name"), h("div", { class: "cert-name" }, E.fullName()),
        h("dl", { class: "cert-grid" },
          row("Date of birth", birthDate(s)),
          row("Sex", s.player_gender === "male" ? "Male" : "Female"),
          row("Birthplace", `${b.emdEn}, ${b.sggEn}`),
          row("Region", b.sidoEn),
          row("Family income", incomeStars(s.income_decile), h("small", { class: "muted" }, ` decile ${s.income_decile} of 10`)),
          row("Birth order", E.birthOrderLabel(f.order)),
          row("Family religion", E.religionLabel(f.religion)),
          row("Living at home", members.join(" · "))),
        h("div", { class: "cert-note" },
          h("p", {}, h("span", {}, s.player_gender === "male" ? `Life expectancy for boys born in Korea: ${le} years.` : `Life expectancy for girls born in Korea: ${le} years.`), " ",
            h("span", {}, { 60: "This life is set to about 1 hour of play.", 90: "This life is set to about 1½ hours of play." }[s.life_length] || "This life is set to about 30–40 minutes of play.")),
          h("p", { class: "muted small" }, "You can close this page at any time. The game saves itself in this browser — come back in the same browser and press Continue to pick up where you left off.")),
        h("p", { class: "muted small" }, "Where you're born, and into which family, was rolled at random — weighted by where people in Korea actually live."),
        h("div", { class: "row end" }, h("button", { class: "btn accent big", "data-autofocus": true, onclick: () => { m.close(); resolve(); } }, "Start life")));
      const m = openModal(body, { label: "Birth registration" });
      m.panel.classList.add("cert-panel");
    });
  }

  // ------------------------------------------------------------ profile: family & home
  function familyView() {
    const s = S(), b = s.birthplace || {}, f = s.family;
    if (!f || !f.home) return h("p", { class: "muted" }, "No family details for this life.");
    const row = (label, ...val) => h("div", { class: "edu-row" }, h("div", { class: "edu-stage" }, label), h("div", {}, ...val));
    const parent = (who, age, job) => (age === null || age === undefined ? row(who, h("span", { class: "muted" }, "—"))
      : row(who, `${age + s.player_age} · ${job}`));
    const grdp = E.regionGrdp();
    return h("div", { class: "edu family" },
      row("Sex", s.player_gender === "male" ? "Male" : "Female"),
      row("Date and place of birth", `${birthDate(s)} · ${b.emdEn}, ${E.areaName()}`),
      row("Family income", incomeStars(s.income_decile), h("small", { class: "muted" }, ` decile ${s.income_decile} of 10`)),
      parent("Mother", f.mother, f.jobs.mother),
      parent("Father", f.father, f.jobs.father),
      f.siblings.length ? row("Siblings", f.siblings.map((x) => `${E.siblingLabel(x)}, age ${x.age + s.player_age}`).join(" · ")) : row("Siblings", h("span", { class: "muted" }, "None")),
      row("Birth order", E.birthOrderLabel(f.order)),
      row("Home", `${E.homeTenureLabel(f.home.tenure)} · ${E.homeTypeInfo(f.home.type)[1]}`),
      row("Religion", E.religionLabel(f.religion)),
      row("Life expectancy at birth", `${E.lifeExpectancyAtBirth()} years`, h("small", { class: "muted" }, ` (Korea, ${s.player_gender === "male" ? "men" : "women"}, ${D.LIFE_TABLE_YEAR} life tables — an average, not your fate)`)),
      row(`GDP per person, ${b.sidoEn}`, grdp !== null ? `${won(grdp)} (2024)` : h("span", { class: "muted" }, "Regional figure not in the data yet"),
        h("small", { class: "muted" }, ` · Korea ${won(D.GRDP_NATIONAL)}`)));
  }

  // ------------------------------------------------------------ toasts
  function toast(lines) {
    const t = h("div", { class: "toast", role: "status" }, lines.map((l) => h("div", {}, l)));
    toastRoot.append(t);
    while (toastRoot.children.length > 2) toastRoot.firstElementChild.remove();
    setTimeout(() => t.classList.add("out"), 2200);
    setTimeout(() => t.remove(), 2800);
  }

  // ------------------------------------------------------------ saving
  // Called only at checkpoints (start of each moment / adult year): the saved state and
  // the saved record both describe that moment, so Continue never repeats or skips anything.
  function save() {
    if (!S()) return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(S()));
      localStorage.setItem(LOG_KEY, JSON.stringify(recordLog.slice(-150)));
    } catch (e) {}
  }
  function restoreLog() {
    let list = [];
    try { list = JSON.parse(localStorage.getItem(LOG_KEY)) || []; } catch (e) {}
    recordLog = list.slice();
    restoring = true;
    for (const e of list) {
      if (e.k === "chapter") chapter(e.t);
      else if (e.k === "report") addLine({ text: e.t, summary: "Growth report" }, "report-line", e.a);
      else addLine({ text: e.t, summary: e.s, trait: e.tr || undefined }, e.k === "note" ? "note" : e.k, e.a);
    }
    restoring = false;
    return list.length;
  }
  function loadSaved() {
    try { const raw = localStorage.getItem(SAVE_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function clearSave() { try { localStorage.removeItem(SAVE_KEY); localStorage.removeItem(LOG_KEY); } catch (e) {} }

  // ------------------------------------------------------------ help panels
  function howTo(key) {
    const [title, items] = D.HOWTO[key];
    const m = openModal(h("div", { class: "help" }, h("div", { class: "eyebrow" }, "How it works"), h("h2", {}, title),
      h("ul", { class: "help-list" }, items.map((t) => h("li", {}, t))),
      h("div", { class: "row end" }, h("button", { class: "btn primary", "data-autofocus": true, onclick: () => m.close() }, "Got it"))),
      { label: title, onClose: () => m.close() });
  }
  const starsBtn = () => h("button", { class: "btn small ghost help-btn", type: "button", onclick: (e) => { e.stopPropagation(); howTo("stars"); } }, pix("star", "s-on"), " What do the stars mean?");
  const helpBtn = (key) => h("button", { class: "btn small ghost help-btn", type: "button", onclick: (e) => { e.stopPropagation(); howTo(key); } }, "? How it works");
  function attrHelp(k) {
    const s = S(), seen = s.seen[k];
    const m = openModal(h("div", { class: "detail" }, h("div", { class: "eyebrow" }, "Ability"), h("h2", {}, E.LABELS[k]),
      h("p", { class: "muted" }, D.CURRICULUM[k][0]),
      h("h3", {}, "What it changes in the game"), h("p", {}, D.ATTR_HELP[k]),
      h("p", { class: "muted small" }, seen ? `You now: ${s.attrs[k]} · compared with others your age: ${E.peer(k)} (50 = typical) · potential ` : "Not noticed in you yet.", seen ? stars(k) : null),
      h("div", { class: "row end" }, h("button", { class: "btn primary", "data-autofocus": true, onclick: () => m.close() }, "Back"))),
      { label: E.LABELS[k], onClose: () => m.close() });
  }
  function traitHelp(k) {
    const s = S(), known = s.trait_known[k];
    const m = openModal(h("div", { class: "detail" }, h("div", { class: "eyebrow" }, E.TRAIT_GROUP[k] === "fate" ? "Hidden trait · fate" : "Hidden trait · mind"),
      h("h2", {}, E.TRAIT_LABELS[k]), h("p", {}, D.TRAIT_HELP[k]),
      known ? h("p", { class: "muted small" }, `Yours: ${s.traits[k]} of 100 (50 = typical).`) : null,
      h("p", { class: "muted small" }, D.TRAITS_GENERAL_HELP),
      h("div", { class: "row end" }, h("button", { class: "btn primary", "data-autofocus": true, onclick: () => m.close() }, "Back"))),
      { label: E.TRAIT_LABELS[k], onClose: () => m.close() });
  }
  const infoBtn = (onclick, label) => h("button", { class: "info-btn", type: "button", "aria-label": `About ${label}`, title: `What ${label} does`, onclick: (e) => { e.stopPropagation(); onclick(); } }, "i");


  // ------------------------------------------------------------ before you're born
  function preBirth() {
    return new Promise((resolve) => {
      let length = 30;
      const lengths = h("div", { class: "cards" });
      const OPTS = [[30, "About 30–40 minutes", "Yearly turns until 30, then five years at a time."],
        [60, "About 1 hour", "Yearly turns until 60. More decisions, more of your love life and career."],
        [90, "About 1½ hours", "Every year of your life, one at a time, with slower lines."]];
      const draw = () => lengths.replaceChildren(...OPTS.map(([v, t, d]) => h("button", { class: "card" + (v === length ? " on" : ""), "aria-pressed": v === length ? "true" : "false",
        onclick: () => { length = v; draw(); } }, h("div", { class: "c-top" }, h("strong", {}, t)), h("p", {}, d))));
      draw();
      // the world: today, or a past birth year with the big events of its time (the rest of the game stays today's)
      let year = null;
      const worlds = h("div", { class: "cards" });
      const drawWorlds = () => worlds.replaceChildren(
        h("button", { class: "card world-card" + (year === null ? " on" : ""), "aria-pressed": year === null ? "true" : "false", onclick: () => { year = null; drawWorlds(); } },
          h("div", { class: "c-top" }, h("strong", {}, "This world"), h("span", { class: "tag" }, "Korea today")),
          h("p", {}, "Born this year, into today's Korea: today's schools, jobs, prices and statistics.")),
        ...D.PAST_YEARS.map((y) => h("button", { class: "card world-card" + (year === y ? " on" : ""), "aria-pressed": year === y ? "true" : "false", onclick: () => { year = y; drawWorlds(); } },
          h("div", { class: "c-top" }, h("strong", {}, `Birth year: ${y}`), h("span", { class: "tag" }, "A past world")),
          h("p", {}, D.HISTORY.filter(([yr]) => yr - y >= 4).map(([yr]) => String(yr)).join(" · ") || "—"),
          h("p", { class: "muted small" }, "Live through the big events of your time. Pay, prices and interest rates follow each year's levels; schools and jobs stay as they are today."))),
);
      drawWorlds();
      const body = h("div", { class: "prebirth" },
        h("div", { class: "eyebrow" }, "Before you're born"),
        ...(D.PAST_WORLDS_OPEN ? [h("h2", {}, "Choose your world"), worlds] : []),   // past birth years are closed for now (2026-12-02): only today's Korea
        h("h3", {}, "How long is this life?"),
        h("p", { class: "muted small" }, "Play time to Korea's life expectancy, at 1× speed. You can always speed up or skip ahead."),
        lengths,
        h("div", { class: "row end" }, h("button", { class: "btn accent big", "data-autofocus": true, onclick: () => { m.close(); resolve({ world: year ? "past" : "now", year, length }); } }, "Continue")));
      const m = openModal(body, { wide: true, label: "Before you're born" });
    });
  }


  // a heading in the life record for each adult year / five-year chapter
  function chapter(label) {
    if (!restoring) recordLog.push({ a: "", t: label, k: "chapter" });
    const li = h("li", { class: "entry chapter" }, h("span", { class: "r-age num" }, ""), h("div", { class: "r-body" }, h("div", { class: "chap" }, label)));
    log.prepend(li);
    return pace(500);
  }

  // ------------------------------------------------------------ the end
  // the life album: your birth, your wedding, and the first time each big moment happened, drawn again at that age (up to 12)
  function albumEl(s) {
    const SC = root.KLS.scene;
    if (!SC) return null;
    let pages = [{ age: 0 }].concat((s.album || []).map((e) => ({ age: e.age, ev: e })));
    if (s.love && s.love.married_age != null) pages.push({ age: s.love.married_age });
    pages.sort((x, y) => x.age - y.age);
    if (pages.length > 12) { const step = (pages.length - 1) / 11; pages = Array.from({ length: 12 }, (_, i) => pages[Math.round(i * step)]); }
    return h("section", { class: "album" }, h("h3", {}, "Life album"),
      h("div", { class: "album-grid" }, pages.map((pg) => {
        const st = { ...s, player_age: pg.age, scene_event: pg.ev ? { ...pg.ev, ttl: 3 } : null, life_stage: pg.age < 19 ? null : s.life_stage };
        const cv = h("canvas", { role: "img" });
        let cap = "";
        try { cap = SC.draw(cv, st).caption; } catch (e) { return null; }
        cv.setAttribute("aria-label", cap);
        return h("figure", {}, cv, h("figcaption", {}, h("span", { class: "num" }, String(pg.age)), " ", h("span", {}, cap)));
      })));
  }
  function ending({ cause, summary, note: noteText }) {
    return new Promise(() => {
      toDecision = false; drawControls();
      const s = S(), b = s.birthplace || {};
      const year0 = s.birth_year || new Date().getFullYear();
      const traits = E.TRAIT_KEYS.slice().sort((x, y) => Math.abs(s.traits[y] - 50) - Math.abs(s.traits[x] - 50)).slice(0, 6);
      const top = E.ATTR_KEYS.slice().sort((x, y) => s.potential[y] - s.potential[x]).slice(0, 3);
      const body = h("div", { class: "obit" },
        h("div", { class: "obit-head" }, h("span", {}, "In memory"), h("span", { class: "num" }, `${year0} – ${year0 + s.player_age}`)),
        h("div", { class: "obit-name" }, E.fullName()),
        h("p", { class: "lede" }, `Born in ${b.emdEn ? b.emdEn + ", " : ""}${E.areaName()}. Died at ${s.player_age}, of ${cause}.`),
        h("ul", { class: "plain obit-list" }, summary.map((l) => h("li", {}, l))),
        albumEl(s),
        h("div", { class: "obit-grid" },
          h("section", {}, h("h3", {}, "Strongest gifts"), h("ul", { class: "plain" }, top.map((k) => h("li", {}, stars(k), " ", E.LABELS[k])))),
          h("section", {}, h("h3", {}, "What was hidden"), h("div", { class: "trait-list" }, traits.map((k) => h("button", { class: "lm lm-btn", title: "What this trait does", onclick: () => traitHelp(k) }, h("span", {}, E.TRAIT_LABELS[k], h("span", { class: "i-dot", "aria-hidden": "true" }, "i")), h("span", { class: "m-track" }, h("span", { class: "m-fill trait-fill", style: `width:${s.traits[k]}%` })), h("span", { class: "num" }, s.traits[k])))))),
        h("p", { class: "muted small" }, "Every hidden trait — luck included — is now shown on your profile."),
        root.KLS.community ? root.KLS.community.reviewForm({ name: E.fullName(), sex: s.player_gender, born: year0, died: year0 + s.player_age, age: s.player_age,
          region: b.sidoEn || "", place: b.emdEn || "", cause, facts: summary.filter((l) => !/^Good turns/.test(l)).slice(0, 5) }) : null,
        h("div", { class: "row end" },
          h("button", { class: "btn ghost", onclick: () => profile(false) }, "Full profile"),
          h("button", { class: "btn accent big", "data-autofocus": true, onclick: () => { clearSave(); location.reload(); } }, "Start a new life")));
      const m = openModal(body, { label: "In memory" });
      m.panel.classList.add("cert-panel");
      if (noteText && !prefs().notesOff) addLine({ text: noteText }, "note");
      addLine({ text: `${E.fullName()}, ${year0} – ${year0 + s.player_age}. The End.` }, "pick");
      clearActions();
      actions.append(h("div", { class: "row" },
        h("button", { class: "btn primary", onclick: () => { clearSave(); location.reload(); } }, "Start a new life"),
        h("button", { class: "btn ghost", onclick: () => profile(false) }, "Open profile")));
    });
  }

  function gameMenu() {
    const notesOff = !!prefs().notesOff;
    const ta = h("textarea", { id: "save-text", rows: "4", spellcheck: "false", placeholder: "Paste a save code here to load it" });
    const msg = h("p", { class: "muted", role: "status" });
    const body = h("div", { class: "menu-panel" },
      h("h2", {}, "Game"),
      h("p", { class: "muted" }, "The game saves itself at the start of every chapter, in this browser."),
      h("div", { class: "row" },
        h("button", { class: "btn", onclick: () => { setPref("notesOff", !notesOff); m.close(); gameMenu(); } }, notesOff ? "Turn Real Korea Notes on" : "Turn Real Korea Notes off"),
        root.KLS_I18N ? root.KLS_I18N.LANGS.map(([l, name]) => h("button", { class: "btn" + (root.KLS_I18N.lang === l ? " primary" : ""), lang: l, translate: "no", onclick: () => root.KLS_I18N.setLang(l) }, name)) : null,
        h("button", { class: "btn", onclick: () => { ta.value = btoa(unescape(encodeURIComponent(JSON.stringify(S() || {})))); ta.select(); try { navigator.clipboard.writeText(ta.value).then(() => { msg.textContent = "Save code copied."; }, () => { msg.textContent = "Save code selected — copy it to keep it."; }); } catch (e) { msg.textContent = "Save code selected — copy it to keep it."; } } }, "Show save code")),
      h("label", { for: "save-text", class: "eyebrow" }, "Save code"), ta, msg,
      h("div", { class: "row" },
        h("button", { class: "btn", onclick: () => { try { const st = JSON.parse(decodeURIComponent(escape(atob(ta.value.trim())))); if (!st.checkpoint) throw 0; localStorage.setItem(SAVE_KEY, JSON.stringify(st)); location.reload(); } catch (e) { msg.textContent = "That save code didn't work. Check that you copied all of it."; } } }, "Load this save code"),
        h("button", { class: "btn danger", onclick: () => { clearSave(); location.reload(); } }, "Start a new life")),
      root.KLS.community ? h("div", { class: "row" },
        h("button", { class: "btn", onclick: () => { m.close(); root.KLS.community.memorialHall(); } }, "Memorial hall"),
        h("button", { class: "btn", onclick: () => { m.close(); root.KLS.community.suggestions(); } }, "Suggestions board")) : null,
      h("div", { class: "row end" }, h("button", { class: "btn primary", onclick: () => m.close() }, "Close")));
    const m = openModal(body, { label: "Game menu", onClose: () => m.close() });
  }

  // ------------------------------------------------------------ boot
  function init() {
    log = $("#record"); actions = $("#now-actions"); modalRoot = $("#modals"); toastRoot = $("#toasts");
    E.setNotify(toast);
    $("#profile-btn").addEventListener("click", () => { if (S()) profile(false); });
    $("#menu-btn").addEventListener("click", gameMenu);
    const I = root.KLS_I18N;
    if (I) {   // language switch: shows the other language's name
      const other = I.LANGS.find(([l]) => l !== I.lang);
      const lb = $("#lang-btn");
      lb.replaceChildren(h("span", { class: "full" }, other[1]), h("span", { class: "short" }, other[0].toUpperCase()));
      lb.setAttribute("lang", other[0]); lb.setAttribute("translate", "no"); lb.setAttribute("aria-label", other[1]);
      lb.addEventListener("click", () => I.setLang(other[0]));   // the game continues from its last checkpoint
    }
    drawControls();
    root.addEventListener("kls-sprites-ready", () => { try { refresh(); } catch (e) { /* not started yet */ } });   // the sheet sprites decode after the first draw
    $("main").addEventListener("click", (e) => { if (e.target.closest("#record, #now") && !e.target.closest("button, a, input, textarea, label")) skip(); });
    document.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !modalRoot.children.length && !["INPUT", "TEXTAREA", "BUTTON"].includes(document.activeElement?.tagName)) { e.preventDefault(); skip(); } });
    applyTheme();
    document.addEventListener("keydown", (e) => { if ((e.key === "p" || e.key === "P") && !modalRoot.children.length && S() && S().attrs && Object.keys(S().attrs).length && document.activeElement?.tagName !== "INPUT") profile(false); });
  }
  function applyTheme() {
    const t = prefs().theme;
    if (t) document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme");
  }
  function drawControls() {
    const speedBox = $("#speed");
    if (!speedBox) return;
    const drawSpeed = () => {
      fill(speedBox,
        h("button", { class: "sp" + (paused() ? " on" : ""), "aria-pressed": paused() ? "true" : "false", title: "Pause: tap Continue for each line", onclick: () => { setPref("paused", !paused()); drawSpeed(); if (skipCurrent) skipCurrent(); } }, pix(paused() ? "play" : "pause")),
        SPEEDS.map((v) => h("button", { class: "sp" + (!paused() && speed() === v ? " on" : ""), "aria-pressed": !paused() && speed() === v ? "true" : "false", title: `Speed ${v}×`,
          onclick: () => { setPref("speed", v); setPref("paused", false); drawSpeed(); } }, `${v}×`)),
        h("button", { class: "sp wide" + (toDecision ? " on" : ""), title: "Fast-forward to the next decision", onclick: () => { toDecision = true; setPref("paused", false); drawSpeed(); if (skipCurrent) skipCurrent(); } }, h("span", { class: "full" }, "Next decision"), h("span", { class: "short" }, "Next"), " ", pix("ff")),
        h("button", { class: "sp", title: "Light / dark", "aria-label": "Switch theme", onclick: () => { const cur = prefs().theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"); setPref("theme", cur === "dark" ? "light" : "dark"); applyTheme(); } }, pix("theme")));
    };
    drawSpeed();
  }

  root.KLS.ui = { init, preBirth, createCharacter, openModal, say, menu, input, note, profile, profileHint, birthCertificate, schoolChoice, focusPicker, planner, growthReport, refresh, save, loadSaved, clearSave, restoreLog, chapter, ending, addLine, h, resetYear: () => { lastAge = null; } };
})(window);
