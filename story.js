// story.js — the moments (ported from game/moments/*.rpy) as async functions.
// `ui` is injected: the browser UI (ui.js) or the headless auto-player (tools/websim.js).
(function (root) {
  "use strict";
  const E = root.KLS.engine;
  const { L } = E;

  const NOTES = {
    capital: "Seoul alone is home to almost a fifth of South Koreans, and the capital area — Seoul, Incheon and Gyeonggi — to about half. Ages in this game are counted from birth: since 2023 that is Korea's official way of counting age.",
    busan: "Busan is South Korea's second-largest city and one of the world's major container ports. Ages in this game are counted from birth: since 2023 that is Korea's official way of counting age.",
    rural: "Many rural townships are shrinking: young people leave for the cities, and in some villages grandparents far outnumber children. Ages in this game are counted from birth: since 2023 that is Korea's official way of counting age.",
    region: "Outside the capital area, many cities and provinces are working hard to keep young people from moving to Seoul. Ages in this game are counted from birth: since 2023 that is Korea's official way of counting age.",
    sanhujoriwon: "Many new mothers in Korea spend their first couple of weeks after giving birth at a postpartum care centre (sanhujoriwon), where nurses help look after the baby and meals are planned around recovery.",
    dol: "A baby's first birthday, dol, is traditionally a big family celebration. In doljabi, objects are laid out in front of the baby, and whatever they grab is playfully said to hint at their future. Many families add modern items, and most treat it as a game.",
    kinder: "In Korea, so-called 'English kindergartens' are legally private English academies for young children, not kindergartens. They're popular in some neighbourhoods and often debated, both for their cost and for how early children start structured learning. Public kindergartens are much cheaper, so popular ones often fill by lottery.",
    elementary: "Korean children start elementary school in March of the year they turn seven. Most go to the public school their home address is assigned to; private elementary schools are few and usually pick students by lottery. As the number of children has fallen, many small schools have closed or merged, especially in rural areas and older neighbourhoods.",
    hagwon: "Many Korean students attend private academies called hagwon after school, for subjects like English and math or for music, art and taekwondo. In 2024, 80% of school students took part in private education, and families spent an average of about 474,000 won a month per student (Statistics Korea). How much families spend on it is a long-running public debate. Plenty of kids also spend their afternoons at the playground, the library or at home.",
    middle: "Middle school is compulsory, and most students are assigned to a school near home by lottery — you usually can't choose. That's one reason some families move to neighbourhoods known for good schools and academies, called 'hakgun.' A small number of international and arts middle schools select their own students.",
    high: "Korean high school isn't one track. Besides general high schools, there are special-purpose schools (science, foreign language and international, arts, sports, and 'meister' schools tied to specific industries), autonomous private high schools, and specialized vocational schools. Their future has been debated for years, and the rules have changed more than once. Only a handful of science academies for gifted students exist, each recruiting from across the country.",
    admissions: "Most university places in Korea are filled through early admission ('susi'), based on school records, essays, interviews or auditions, with a limit of six applications; many top programmes also require minimum Suneung grades. Students with an early offer can't apply in regular admission ('jeongsi'), which follows the Suneung and is decided mainly by its scores, with up to three applications. Many students who aren't happy with their results study for another year and try again — common enough to have its own word: 'jaesu.'",
    hyuhak: "Taking a leave of absence (hyuhak) is very common at Korean universities — for military service, working holidays, travel or exam preparation — so many students take five or six years to graduate. Transferring to another university (pyeonip) usually means entering as a third-year through exams heavy on English and major subjects.",
    military: "Most South Korean men are required to do military service — in the army, currently about a year and a half. Students can postpone it for a while, so many enlist during university and take a leave of absence. Women can volunteer but aren't required to serve.",
    cosmetic: "Cosmetic procedures are common in South Korea and talked about openly; double eyelid surgery in the winter after the Suneung is a well-known trend. Plenty of people choose not to, and opinions on it differ.",
    business: "Many people in Korea start small businesses — cafés, restaurants, shops — often after leaving a company job, and many close within a few years. Starting one usually means taking on debt.",
    datingBan: "Many private and science high schools in Korea have rules against dating between students. If you're caught, you can get penalty points, and your parents get a call. Be careful.",
    marriage: "In 2024 the average age at first marriage in Korea was 33.9 for men and 31.6 for women, and mothers were 33.7 on average when they gave birth (Statistics Korea).",
    ivf: "About one in seven babies born in Korea in 2024 — 15.1% — was conceived with infertility treatment, and 5.7% of births were twins or more, partly because IVF makes multiple births more likely. The government covers part of the cost of treatment.",
    housing: "Renting in Korea comes in two main forms. With monthly rent (wolse) you pay a deposit up front and rent every month. With jeonse you hand the landlord one large deposit — often mostly a bank loan — pay no monthly rent, and get the deposit back when you move out. Jeonse fraud, where landlords can't return deposits, has become a serious problem in recent years.",
    parental: "Korean law gives mothers 90 days of maternity leave around the birth (120 days for twins or more), and since 2025 fathers get 20 days of paid leave. Mothers and fathers alike can each take a year of parental leave per child — longer in some cases since 2025 — with a government benefit instead of full pay. More fathers take it than before, though still far fewer than mothers.",
    investing: "Many Koreans invest actively — in domestic and US stocks, leveraged funds and crypto — and big swings, up and down, are common. Higher possible returns come with higher risk of losing much of what you put in.",
    exams: "For many young Koreans, exam prep is a stage of life of its own. Civil service jobs are prized for their stability, and people often spend years studying for the civil service, police, firefighter, teaching and professional licensing exams — at exam academies, in libraries and in tiny rented study rooms called gosiwon. Lawyers now qualify through three-year graduate law schools and the bar exam, which graduates may sit at most five times within five years; doctors take a national licensing exam after medical school.",
    pyebaek: "Pyebaek is a traditional ceremony held after a Korean wedding. In hanbok, the couple bow deeply to the groom's family and offer jujubes and chestnuts; the elders give advice and toss the jujubes and chestnuts back for the bride to catch in her skirt, a wish for many children. Today many couples include the bride's family too, keep it short, or skip it.",
    abroad: "Many Korean university students spend a semester abroad on exchange, take a working holiday — usually open to people aged 18 to 30, depending on the country — or travel in the long breaks. For most men, about a year and a half of military service comes in the middle of university, so they often come back to campus in their mid-twenties, with job hunting close and less room for a year away.",
    womens: "Korea has only a handful of four-year women's universities, and almost all of them are in Seoul. Some go back more than a century, and their alumni networks are strong.",
    gwinong: "Many Koreans move to the countryside around retirement: some to farm (gwinong), many more just to live there (gwichon). In 2024 about 8,200 households moved to the countryside to farm — two-thirds of them headed by people in their 50s and 60s — and about 320,000 households moved to rural areas (Statistics Korea). Children usually stay in the cities for work and for their own children's schooling, so many rural parents see them mostly at Seollal and Chuseok.",
    alone: "South Korea became a 'super-aged' society in 2024, and in 2025 about one household in nine was a person aged 65 or over living alone (Statistics Korea). In a 2023 government survey, 16.1% of older people living alone reported symptoms of depression — about twice the rate among older couples (Ministry of Health and Welfare). Local senior centres (gyeongnodang), community programmes, and a public care programme that visits and phones older people who need help all make a difference — and depression in old age is treatable, though many people never mention it to a doctor.",
    lifespan: "Life expectancy in South Korea is among the highest in the world — in the mid-80s — and women live about six years longer than men on average. Cancer has long been the leading cause of death.",
  };

  function makeStory(ui) {
    const S = () => E.S;
    async function sayAll(lines) { for (const l of lines) await ui.say(l); }

    // ------------------------------------------------------------ shared
    async function chooseSchool(stage) {
      const rejected = [];
      for (;;) {
        const key = await ui.schoolChoice(stage, E.schoolOptions(stage), rejected);
        const s = E.SCHOOLS[key];
        if (E.tryAdmission(key)) {
          const got = E.enroll(stage, key);
          await ui.say(E.SCHOOLS[got].arrive);
          return got;
        }
        rejected.push(key);
        await ui.say(s.admission === "lottery"
          ? `The lottery for ${s.name.toLowerCase()} is drawn. Your name isn't on the list.`
          : `The results for ${s.name.toLowerCase()} come out. You didn't get in.`);
        await ui.say("Time to choose again.");
      }
    }
    // what you want to be: shown in the planner with what's still missing, and in the ending
    // an entertainment agency's open audition, for a teen who dreams of it or sings or dances well above their age
    async function pilotCost() {
      E.markScene("flight_school", { alt: Math.random() < 0.5 }); ui.refresh();
      await ui.say({ text: `Flight training comes first, and you pay for it: ${E.won(E.D.PILOT_TRAINING_COST)}, most of it on a loan you'll be paying off for years.`, summary: "Becoming a pilot is hard, and expensive" });
    }
    async function idolAudition() {
      if (!E.auditionOpen()) return;
      const c = await ui.menu("An entertainment agency is holding open auditions for its trainee program. Do you try out?", [
        { label: "Audition", value: "yes" }, { label: "Not for me", value: "no" }]);
      if (c === "yes") await sayAll(E.traineeAudition());
    }
    async function chooseGoal(again = false) {
      const G = E.D.GOALS, cur = S().goal;
      const opts = Object.keys(G).filter((g) => g !== cur).map((g) => ({ label: G[g][0], value: g }));
      if (cur) opts.unshift({ label: `Keep your dream: ${G[cur][0]}`, value: cur });
      opts.push({ label: cur ? "Let the dream go" : "No idea yet", value: "none" });
      const g = await ui.menu(again && cur ? "Is it still your dream?" : "What do you want to be when you grow up?", opts, { key: "goal" });
      E.setGoal(g);
      if (g !== "none" && g !== cur) await ui.say("You write it on the first page of a new notebook. The planner will show what it takes.");
    }
    async function chooseFocus(band) { E.setFocus(band, await ui.focusPicker(band)); }
    async function planActivities(band) { await sayAll(E.setPlan(band, await ui.planner(band))); }
    async function growthEvaluation(band, age, milestone = null) {
      const { before, events } = E.evaluate(band, age);
      await sayAll(events);
      await ui.growthReport(band, age, before, milestone);
    }

    // ------------------------------------------------------------ moments
    const M = {};

    M.m01 = async () => {
      S().player_age = 0;
      const { area, means } = E.rollBirth();
      const b = S().birthplace;
      ui.refresh();
      await ui.birthCertificate();
      await ui.say(`You are born on a grey morning in ${b.emdEn}, ${E.areaName()}.`);
      const fam = S().family;
      await ui.say(`Home is ${E.homeTypeInfo(fam.home.type)[2]}.`);
      if (fam.household === "mother") await ui.say("It's just you and your mother. She works long hours, and every won is counted.");
      else await ui.say(means[1]);
      if (fam.grandsAtHome) await ui.say("Your grandparents live with you, and they have opinions about everything, starting with your name.");
      // where you stand among this year's babies (estimates from population share)
      const sb = E.similarBirths(), fmtN = (n) => Math.round(n).toLocaleString("en-US");
      const desc = [`income decile ${S().income_decile} of 10`, E.birthOrderLabel(fam.order), E.homeTypeInfo(fam.home.type)[1], E.religionLabel(fam.religion)].join(" · ");
      await ui.say({ text: `About ${(100 * E.regionShare()).toFixed(1)}% of Korea's babies are born in ${b.sidoEn} — roughly ${fmtN(sb.region)} of the ${fmtN(E.D.BIRTHS_PER_YEAR)} born each year.`, summary: E.regionBirthsKnown() ? "Statistics Korea, 2025 birth statistics" : "Estimate from the region's share of the population" });
      await ui.say(sb.similar >= 1
        ? { text: `Of those, about ${fmtN(sb.similar)} a year start life the way you do.`, summary: desc }
        : { text: "Fewer than one baby a year starts life exactly the way you do here.", summary: desc });
      for (const s of S().family.siblings) await ui.say(`Waiting at home: your ${E.siblingLabel(s).toLowerCase().replace(/ \(.*\)/, "")}, ${s.age} years old.`);
      await ui.note(b.kind === "m" ? NOTES.rural : ["서울특별시", "인천광역시", "경기도"].includes(b.sido) ? NOTES.capital : b.sido === "부산광역시" ? NOTES.busan : NOTES.region);
      S().newborn = E.newbornCheck();
      await ui.say(E.D.NEWBORN_TEXT[S().newborn]);
      E.changeStats(E.D.NEWBORN_EFFECTS[S().newborn]);
      E.observe(0);
      if (E.peer("height") >= 65) await ui.say("You're longer than most of the newborns on the ward.");
      else if (E.peer("height") <= 35) await ui.say("You're on the small side — the nurses call you 'the little one.'");
      await ui.note(NOTES.sanhujoriwon);
      await ui.say("This is you. For now, almost everything on your profile is a question mark.");
      await ui.profileHint("Abilities appear as they start to show — talking, numbers, music, friends, grit. Trying something is the fastest way to find out.");

      S().player_age = 1; ui.refresh();
      await ui.say("A year later, the whole family gathers for your first birthday. On a low table in front of you: a pencil, a folded banknote, a skein of thread, a toy microphone.");
      await ui.say("Everyone leans in. You reach out and grab…");
      const item = E.R.choice(E.D.DOLJABI_ITEMS);
      S().doljabi = item[0];
      await ui.say(`…${item[1]}.`);
      await ui.say(item[2]);
      E.changeStats(item[3]);
      await ui.note(NOTES.dol);
    };

    M.m02 = async () => {
      S().player_age = 3; ui.refresh();
      await ui.say("By three, a few things about you are already obvious to everyone around you.");
      E.recompute(3);
      await sayAll(E.observe(3));
      const tr = E.revealTraits(3);
      if (tr.length) await ui.say(tr[0]);
      await ui.say("You're three. At the playground, the other parents have started talking about one thing: where the kids will go next year.");
      if (E.hasFlag("declining_area")) await ui.say("In your neighbourhood there aren't many other kids to talk about. The playground is quiet most afternoons.");
      if (S().family_means === "tight") await ui.say("Your parents compare fees at the kitchen table, late, after everyone else is asleep.");
      else if (S().family_means === "comfortable") await ui.say("Your mother has a spreadsheet. Some of the options on it cost more per month than your father's car payment.");
      await chooseSchool("kinder");
      await ui.say("Your parents also talk about what to encourage most until you start school.");
      await chooseFocus("A");
      await planActivities("A");
      await ui.note(NOTES.kinder);
    };

    M.m03 = async () => {
      S().player_age = 7; ui.refresh();
      await growthEvaluation("A", 7, "before_elementary");
      await ui.say("You're seven. In March, you start elementary school — six years that will set the rhythm of your childhood.");
      if (E.hasFlag("english_kg")) await ui.say("Your parents worry your English will fade at a regular school. They've been reading online forums again.");
      if (E.hasFlag("declining_area")) await ui.say("The elementary school down the street had eight first-graders last year. People say it might not be around much longer.");
      await chooseSchool("elementary");
      S().best_friend = E.suggestPartnerName(S().player_gender);
      await ui.say(`On the first day, ${S().best_friend} shares their snacks with you. Best friends by Friday.`);
      await chooseFocus("B");
      await planActivities("B");
      await ui.note(NOTES.elementary);
    };

    M.m04 = async () => {
      S().player_age = 10; ui.refresh();
      await growthEvaluation("B", 10);
      await sayAll(E.rollFamilyEvent());
      if (E.hasFlag("small_school")) {
        await ui.say("This spring, your school announced it will merge with a bigger school across the hill. There were only six kids in your grade.");
        E.setFlag("school_merged");
        E.changeStats({ relationships: -2, adaptability: 3 });
      }
      await ui.say("You're ten. Elementary school lets out in the early afternoon.");
      await ui.say("Some of your classmates head straight for a yellow academy van. Others drop their bags and run for the playground.");
      if (S().family_means === "tight") await ui.say("Your grandmother asks what you want to do. You notice she glances at the electricity bill on the table.");
      else await ui.say("Your mother has a stack of academy flyers on the kitchen table.");
      const pick = await ui.menu("What do your afternoons look like?", [
        { label: "Hagwon after hagwon — English, math, and more", value: "hagwon" },
        { label: "Play in the neighbourhood until dinner", value: "play" },
        { label: "Just one thing — something you really love", value: "passion" },
      ]);
      if (pick === "hagwon") {
        await ui.say("Your schedule fills up: English on Monday and Wednesday, math every day, essay writing on Saturday.");
        await ui.say("You eat triangle kimbap in the back of the van between classes.");
        if (E.peer("learning") >= 65) {
          await ui.say("You pick things up fast. Teachers start moving you to the advanced class.");
          E.changeStats({ career: 15, happiness: -6, health: -4, memory: 5, math_science: 6, language: 5, learning: 2, willpower: 3 });
        } else {
          await ui.say("Some days it all sticks. Some days you just stare at the board until the bell.");
          E.changeStats({ career: 9, happiness: -9, health: -4, memory: 4, math_science: 4, language: 4, willpower: 3 });
        }
        if (S().family_means === "tight") {
          await ui.say("At home, your parents pick up extra shifts to pay for it all.");
          E.changeStats({ money: -12, relationships: -2 });
        } else E.changeStats({ money: -6, relationships: -2 });
        E.setFlag("hagwon_kid");
      } else if (pick === "play") {
        await ui.say("The playground, the corner store, the alley where someone always has a ball.");
        if (E.peer("athleticism") >= 65) {
          await ui.say("You're the fastest kid on the block. Everyone wants you on their team.");
          E.changeStats({ happiness: 12, relationships: 10, health: 5, career: -5, athleticism: 4, stamina: 5, extraversion: 5, leadership: 4, courage: 3 });
        } else {
          await ui.say("You're never the fastest, but you're always there — and that counts.");
          E.changeStats({ happiness: 10, relationships: 8, health: 5, career: -5, athleticism: 3, stamina: 4, extraversion: 5, communication: 4, adaptability: 3 });
        }
        await ui.say("Your report card is fine. Not great. Fine.");
        E.setFlag("neighbourhood_kid");
      } else {
        const p = await ui.menu("What is it?", [
          { label: "Taekwondo", value: "taekwondo" }, { label: "Piano", value: "piano" }, { label: "Drawing", value: "drawing" },
        ]);
        S().passion = p;
        if (p === "taekwondo") {
          await ui.say("Three evenings a week in a white dobok. You earn your first belt and won't stop talking about it.");
          E.changeStats({ happiness: 8, health: 6, career: 2, money: -4, athleticism: 5, stamina: 5, courage: 4, willpower: 3, physique: 2 });
        } else if (p === "piano") {
          await ui.say("The neighbourhood piano academy smells of old wood. Your fingers slowly learn their way around.");
          E.changeStats({ happiness: 8, career: 4, money: -4, musicality: 8, willpower: 3, memory: 2, expressiveness: 2 });
        } else {
          await ui.say("You fill sketchbook after sketchbook. Your art teacher pins one of yours up in the hallway.");
          E.changeStats({ happiness: 10, career: 2, money: -3, creativity: 8, expressiveness: 3, sensitivity: 3 });
        }
        E.setFlag("has_passion");
      }
      await ui.note(NOTES.hagwon);
      await ui.say("For the next three years, what do you want to get really good at?");
      await chooseFocus("C");
      await planActivities("C");
    };

    M.m05 = async () => {
      S().player_age = 13; ui.refresh();
      await growthEvaluation("C", 13, "before_middle");
      await ui.say("Elementary school is over. Middle school means uniforms, exams, and the first time anyone says the word 'university' to you seriously.");
      if (E.hasFlag("hakgun")) await ui.say("In your neighbourhood, half your classmates already finished the middle school math curriculum at their academies.");
      if (S().passion) await ui.say(`You still love ${S().passion}. Your teacher asks if you've thought about doing it seriously.`);
      await chooseSchool("middle");
      await chooseGoal();
      await chooseFocus("D");
      await planActivities("D");
      if (S().best_friend) await ui.say(`${S().best_friend} ends up at a different school. You promise to meet every weekend, and for a while you do.`);
      await friendGroup();
      await schoolCrush();
      await ui.note(NOTES.middle);
    };

    M.m06 = async () => {
      S().player_age = 15; ui.refresh();
      await growthEvaluation("D", 16, "before_high");
      if (E.hasFlag("early_abroad")) await ui.say("You're back home after three years abroad. Your Korean has an accent now, and your classmates notice.");
      await ui.say("Third year of middle school. In the autumn, everyone applies to high school — and this one, you get to choose.");
      await ui.say("Your homeroom teacher hands out a thick booklet: science schools, language schools, arts schools, private schools, vocational schools, general schools.");
      await chooseSchool("high");
      S().player_age = 16; ui.refresh();
      await chooseGoal(true);
      await idolAudition();
      await ui.say("Three years until university. Where do you put your time?");
      await chooseFocus("E");
      await planActivities("E");
      await sayAll(E.highSchoolRules());
      await sayAll(E.rollFamilyEvent());
      await friendGroup();
      await schoolLove();
      await ui.note(NOTES.high);
    };

    // ------------------------------------------------------------ m07: university admissions
    M.m07 = async () => {
      S().player_age = 18; ui.refresh();
      await growthEvaluation("E", 19, "before_university");
      await ui.say("Go-sam: the final year of high school. Everything has been pointing here.");
      await sayAll(E.traineeYears(2));
      if (E.hasFlag("out_of_school")) await ui.say("You passed the high school equivalency exam last year. You have a diploma, but no school record — so the Suneung is your main way in.");
      else if (E.hasFlag("meister") || E.hasFlag("vocational")) await ui.say("Your school's partner companies are already interviewing seniors. Some of your friends have job offers before they turn nineteen.");
      else if (E.hasFlag("arts_hs") || E.hasFlag("sports_hs")) { await sayAll(E.artsSchoolLines()); await ui.say("For you, the real test is the practical exam. The academic scores just have to be good enough."); }
      else { E.markScene("late_night"); ui.refresh(); await ui.say("Self-study hall until ten. Mock exams every few weeks. Your desk at home is covered in sticky notes."); }
      await schoolLove();
      await admissionsRound();
    };

    const AREA_LABELS = () => E.D.SUNEUNG_AREAS.map((a) => a[1]);
    const gradesText = (g) => AREA_LABELS().map((l, i) => `${l} ${g[i]}`).join(" · ");
    const appName = (a) => `${E.UNIS[a.uni].name} · ${E.majorName(a.major)}`;

    async function eyelidWinter() {
      if (S().player_gender !== "female" || S().eyelid_offered) return;
      S().eyelid_offered = true;
      await ui.say("The winter break after the Suneung. Half your friends are booking double eyelid surgery — it's practically a post-exam tradition.");
      const ok = E.cosmeticAffordable("eyelid"), cost = E.D.COSMETIC_OPTIONS.eyelid[2];
      const pick = await ui.menu("Do you get it done?", [
        { label: ok ? `Get it done (Money −${cost})` : `Get it done — can't afford it (needs Money ${E.cosmeticNeed("eyelid")}+)`, value: "yes", disabled: !ok },
        { label: "Not for me", value: "no" }]);
      if (pick === "yes") { await ui.say(E.haveCosmetic("eyelid")); ui.refresh(); await ui.note(NOTES.cosmetic); }
      else await ui.say("You spend the winter sleeping in, and watching your friends' swollen eyes slowly settle.");
    }


    async function admissionsRound(bansu = false) {
      if (S().naesin === undefined || !S().naesin_done) { E.computeNaesin(); S().naesin_done = true; }
      for (;;) {
        if (S().birth_year + S().player_age < 1993 && !E.hasFlag("hakryeok_note")) { E.setFlag("hakryeok_note"); await ui.say("In your year, university places are decided by the national entrance exam of the time (hakryeokgosa) — the Suneung doesn't exist yet. In this game it plays out like the Suneung."); }
        // ---- what you bring: school record and mock exams
        if (S().naesin === null) await ui.say("You have no school record (naesin), so most school-record and review tracks are closed to you. Essays, practical exams and the Suneung are open.");
        else await ui.say({ text: `Your school record (naesin): ${S().naesin.toFixed(2)} on the five-tier scale, where 1 is the top.`, summary: "Naesin decides the school-record track" });
        await ui.say({ text: `Mock exams put you around: ${gradesText(E.mockGrades())}.`, summary: "Suneung grades run from 1 (top 4%) to 9" });
        // ---- November: the Suneung (early admission applications run alongside it)
        await ui.say("September to November: early applications, essays and interviews — then the Suneung. Planes are grounded during the English listening section, and the whole country goes quiet.");
        if (!bansu && !S().retakes) { E.markScene("suneung_cheer"); ui.refresh(); await ui.say("At the school gate at dawn, younger students hold up signs and press hot packs into your hands. Someone's mother is praying by the fence."); }
        E.markScene("suneung"); ui.refresh();
        const luck = E.sitSuneung();
        await ui.say(E.luckLine(luck));
        await ui.say({ text: `Your Suneung: ${gradesText(S().suneung.grades)}.`, summary: `Overall: ${E.suneungRankText()}` });
        await eyelidWinter();
        // ---- your options: only places your record, scores and abilities reach are open
        const choices = E.admissionChoices();
        const opts = choices.map((c) => c.open
          ? { label: `${E.UNIS[c.uni].name} — ${E.D.ADMISSION_TRACKS[c.route.track][0]}`, value: { uni: c.uni } }
          : { label: c.why || !E.uniShort(c.uni) ? `${E.UNIS[c.uni].name} — out of reach` : `${E.UNIS[c.uni].name} — out of reach: ${E.shortText(E.uniShort(c.uni))}`, value: { uni: c.uni }, disabled: true });
        if (bansu) {   // a second try from a university seat: the seat you have is the safety net
          for (const o of opts) if (o.value && o.value.uni === S().schools.university) { o.disabled = true; o.label = `${E.UNIS[o.value.uni].name} — where you are now`; }
          opts.unshift({ label: `Stay at ${E.UNIS[S().schools.university].name} and carry on into second year`, value: "stay" });
        } else {
          if (S().retakes < 2) opts.push({ label: "Study one more year and try again (jaesu): your scores can still rise — but your confidence and friendships will suffer", value: "retake" });
          opts.push({ label: "Skip university and start working", value: "work" });
          if (E.proReady()) opts.unshift({ label: "Turn pro: a professional team wants to sign you", value: "pro" });
          if (E.debutOffer()) opts.unshift({ label: "Debut: your agency puts you in its new group's lineup", value: "debut" });
          else if (E.hasFlag("trainee") && !E.hasFlag("debut_missed")) { E.setFlag("debut_missed"); await ui.say("The agency announces its new group's lineup. Your name isn't on it. Your contract runs out in the spring."); }
        }
        const pick = await ui.menu(bansu ? "Your second Suneung is in. Where do you go?" : choices.some((c) => c.open) ? "Where do you go?" : "What now?", opts);
        if (pick === "stay") { E.setFlag("bansu_stayed"); await ui.say(E.hasFlag("bansu_leave") ? "You keep your seat and come back from leave a semester behind your classmates. Nobody asks where you went." : "You keep your seat. In March you're a second-year like everyone else, and nobody asks where you spent your weekends."); return; }
        if (pick === "work") return startWork();
        if (pick === "pro") {
          S().player_age += 1; S().schools.university = "work"; E.setFlag("no_university"); E.takeJob("athlete"); E.markScene("first_job"); ui.refresh();
          await ui.say("You sign with a professional team the winter you finish high school. Your first training camp starts before your classmates' first semester.");
          return;
        }
        if (pick === "debut") {
          S().player_age += 1; S().schools.university = "work"; E.setFlag("no_university"); E.takeJob("idol"); E.markScene("debut"); ui.refresh();
          await ui.say("Debut day: a music show stage at seven in the morning, a fan chant you practised for months, and your face on a screen for four minutes.");
          return;
        }
        if (pick === "retake") { await retakeYear(); continue; }
        const c = choices.find((x) => x.uni === pick.uni);
        const majors = c.majors.filter((m) => m.open);
        const dreamMajors = (S().goal && E.D.GOAL_MAJORS[S().goal]) || [];
        const mopts = c.majors.map((m) => ({ label: m.open ? (dreamMajors.includes(m.major) ? `${E.majorName(m.major)} — ${E.majorFit(m.major)} · fits your dream` : `${E.majorName(m.major)} — ${E.majorFit(m.major)}`) : `${E.majorName(m.major)} — out of reach`, value: m.major, disabled: !m.open }));
        const major = majors.length === 1 ? majors[0].major : await ui.menu("Which major?", mopts);
        const route = c.majors.find((m) => m.major === major).route;
        await ui.say({ text: `${E.D.ROUTE_LINES[route.track]}, you get into ${E.UNIS[c.uni].name}: ${E.majorName(major)}.`, summary: "Offer of admission" });
        if (bansu) { E.leaveUniversity(); E.setFlag("bansu_moved"); await ui.say("You withdraw from your old university and start again as a freshman. One year behind your high-school friends — and, you hope, worth it."); }
        await enrolAt({ uni: c.uni, major, track: route.track });
        if (!bansu) await bansuOffer();
        return;
      }
    }

    // bansu: in the first semester, keep your university place and sit the Suneung again in November
    async function bansuOffer() {
      const s = S();
      if (E.hasFlag("bansu") || s.retakes >= 2 || E.hasFlag("military_academy") || E.hasFlag("studied_abroad") || s.player_age > 21) return;
      const c = await ui.menu("Spring of your first year. A few classmates are quietly back at their Suneung books — bansu: keep your place here and sit the Suneung again in November. Do you?", [
        { label: "Settle into university life", value: "no" },
        { label: "Bansu alongside your classes: your seat and your friends stay, but your grades and your study time both suffer", value: "attend" },
        { label: "Bansu on a leave of absence (hyuhak): full-time Suneung study from the second semester — you fall a semester behind if you stay", value: "leave" }]);
      if (c === "no") return;
      E.setFlag("bansu"); E.setFlag("bansu_" + c); E.markScene("late_night"); ui.refresh();
      await ui.say(c === "attend" ? "Lectures in the day, Suneung books at night. You skip the freshman retreat, the club fair and most of the drinking. Your new friends stop inviting you."
        : "You file for a leave of absence after the first semester. Your student card still works; your schedule is the Suneung's now.");
      await studyPlan(c);
      E.recompute(Math.max(19, s.player_age));
      await admissionsRound(true);
    }

    async function retakeYear() {
      S().retakes += 1; S().player_age += 1; E.setFlag("retake"); E.markScene("tears"); ui.refresh();
      await ui.say("Another year. The same textbooks, and friends posting first-semester photos from campus.");
      await studyPlan("jaesu");
      E.recompute(Math.max(19, S().player_age));
    }
    // where a retake (or bansu) year is spent, and whether to pay for online lectures: the money buys structure
    async function studyPlan(mode) {
      const P = E.D.STUDY_PLACES, money = (n) => (n ? ` · Money −${-n}` : " · Free");
      const place = await ui.menu("Where do you study this year?", Object.keys(P).filter((k) => P[k][4].includes(mode))
        .map((k) => ({ label: P[k][0] + money(P[k][1]), value: k, disabled: S().money + P[k][1] < 0 })));
      const ink = await ui.menu("Pay for an online lecture pass (inkang)?", [
        { label: `Yes — the star instructors, at double speed${money(E.D.INKANG[0])}`, value: "yes", disabled: S().money + P[place][1] + E.D.INKANG[0] < 0 },
        { label: "No — the free lectures on public TV will do", value: "no" }]);
      await sayAll(E.studyYear(mode, place, ink === "yes"));
      ui.refresh();
    }

    async function enrolAt(app) {
      S().player_age += 1;
      E.enrollUniversity(app.uni);
      E.setupUniversity(app.major);
      E.markScene("accepted");
      ui.refresh();
      if (E.hasFlag("studied_abroad")) await ui.say("You board a plane with two suitcases and a rice cooker.");
      else if (E.hasFlag("went_to_seoul") || E.hasFlag("capital_area")) await ui.say("You pack two suitcases and take the KTX to Seoul. Your mother cries at the station; your father pretends he isn't.");
      else if (E.hasFlag("military_academy")) await ui.say("Basic cadet training starts in midwinter. Your hair is gone by lunchtime.");
      else if (E.hasFlag("institute")) await ui.say("You move into a dorm on a campus in another city, where the library never closes.");
      else await ui.say("You stay in your home region. Same bus line, new campus, and home cooking every night.");
      await ui.say(`You're starting a degree in ${E.majorName(app.major).toLowerCase()}.`);
      await ui.note(NOTES.admissions);
      if (E.hasFlag("womens_uni")) await ui.note(NOTES.womens);
      await ui.note(NOTES.hyuhak);
    }

    // ------------------------------------------------------------ cosmetic surgery (cosmetic.rpy)
    async function cosmeticOffer() {
      const D = E.D, s = S();
      if (!s.cosmetic_offered && s.player_age >= 19) {
        s.cosmetic_offered = true;
        await ui.say("You're an adult now. Plenty of people your age are getting some work done — in Korea it's common, and talked about openly.");
        const left = D.COSMETIC_ORDER.filter((k) => !(s.cosmetic_done || []).includes(k));
        const opts = left.map((k) => {
          const [name, , cost] = D.COSMETIC_OPTIONS[k];
          return E.cosmeticAffordable(k) ? { label: `${name} (Money −${cost})`, value: k }
            : { label: `${name} — needs Money ${E.cosmeticNeed(k)}+ (you: ${s.money})`, value: k, disabled: true };
        });
        if (left.some((k) => !E.cosmeticAffordable(k))) opts.push({ label: "Save up for it — a part-time job helps", value: "save" });
        opts.push({ label: "Not for me", value: "no" });
        const pick = await ui.menu("Cosmetic surgery?", opts);
        if (pick === "save") {
          const goal = await ui.menu("What are you saving for?", left.filter((k) => !E.cosmeticAffordable(k)).map((k) => ({ label: `${D.COSMETIC_OPTIONS[k][0]} — needs Money ${E.cosmeticNeed(k)}+`, value: k })));
          s.cosmetic_goal = goal;
          await ui.say(`You start saving. A part-time job (alba) in your plan adds money every year.`);
        } else if (pick !== "no") { await ui.say(E.haveCosmetic(pick)); ui.refresh(); await ui.note(NOTES.cosmetic); }
        return;
      }
      if (s.cosmetic_goal && E.cosmeticAffordable(s.cosmetic_goal)) {
        const [name, , cost] = D.COSMETIC_OPTIONS[s.cosmetic_goal];
        await ui.say(`Money: ${S().money} · the procedure costs ${cost}.`);
        const pick = await decide("cosmetic_go", [name]);
        if (pick === "yes") { const k = s.cosmetic_goal; s.cosmetic_goal = null; await ui.say(E.haveCosmetic(k)); ui.refresh(); }
        else if (pick === "trip") { await ui.say(E.cosmeticTrip(s.cosmetic_goal)); ui.refresh(); }
        else if (pick === "wait") s.cosmetic_waits = (s.cosmetic_waits || 0) + 1;
        else if (pick === "drop") s.cosmetic_goal = null;
      }
    }

    // ------------------------------------------------------------ friends, love and family (relationships.rpy)
    // a decision that can come back: its question and options depend on what you chose before
    async function decide(key, args = []) {
      const { prompt, opts } = E.decisionMenu(key, args);
      return ui.menu(prompt, opts, { key });
    }
    async function friendGroup() {
      const D = E.D;
      if (S().friend_group) {   // second time: choices that follow from your first crowd
        const [prompt, opts] = D.FRIEND_FOLLOWUPS[S().friend_group];
        const pick = await ui.menu(prompt, opts.map((o) => ({ label: o[1], value: o[0] })), { key: "friends_again" });
        await sayAll(E.friendFollowup(pick)); ui.refresh();
        return;
      }
      const key = await ui.menu("Who do you spend your breaks with?", Object.keys(D.FRIEND_GROUPS).map((k) => ({ label: `${D.FRIEND_GROUPS[k][0]} · ${D.FRIEND_GROUPS[k][1]}`, value: k })));
      await sayAll(E.chooseFriendGroup(key)); ui.refresh();
    }
    async function schoolCrush() {
      const p = E.rollSchoolCrush();
      if (!p) return;
      await ui.say(E.fmt(E.D.MEET_LINES[p.where], p.name));
      const c = await decide("crush", E.decisionArgs("crush", p));
      await sayAll(E.crushChoice(p, c));
      ui.refresh();
      if (S().love.status === "dating" && E.datingBanned() && !E.hasFlag("ban_note_shown")) { E.setFlag("ban_note_shown"); await ui.note(NOTES.datingBan); }
    }
    async function schoolLove() {
      const { lines, caught } = E.schoolLoveYear();
      await sayAll(lines);
      if (caught) {
        const c = await decide("caught");
        await sayAll(c === "break" ? E.schoolBreakup() : E.schoolKeep());
      } else if (E.love().status === "single") await schoolCrush();
      ui.refresh();
    }
    async function lovePending() {
      const l = E.love(), key = l.pending;
      if (!key) return;
      const c = await decide(key, E.decisionArgs(key));
      const wasMarried = l.status === "married";
      await sayAll(E.resolveLove(key, c));
      if (!wasMarried && E.love().status === "married" && !E.hasFlag("marriage_note_shown")) { E.setFlag("marriage_note_shown"); await ui.note(NOTES.marriage); }
      if (key === "ivf" && c === "ivf" && !E.hasFlag("ivf_note_shown")) { E.setFlag("ivf_note_shown"); await ui.note(NOTES.ivf); }
      ui.refresh();
    }
    async function loveTurn() {
      await sayAll(E.parentsYear());
      await sayAll(E.loveYear());
      await lovePending();
      if (S().player_age >= 20) { await sayAll(E.friendsYear()); await lovePending(); }
      if (S().player_age >= 19) {   // work, your children, old age — and a decision if one comes up
        await sayAll(E.lifeYear());
        const key = S().life_pending;
        if (key) {
          const c = await decide(key, E.decisionArgs(key)); await sayAll(E.lifeChoice(key, c));
          if (key === "lonely" && !E.hasFlag("alone_note_shown")) { E.setFlag("alone_note_shown"); await ui.note(NOTES.alone); }
          if (key === "pyebaek" && c !== "skip" && !E.hasFlag("pyebaek_note_shown")) { E.setFlag("pyebaek_note_shown"); await ui.note(NOTES.pyebaek); }
          if (key === "retire_life" && (c === "hometown" || c === "farm") && !E.hasFlag("gwinong_note_shown")) { E.setFlag("gwinong_note_shown"); await ui.note(NOTES.gwinong); }
        }
        await lovePending();
      }
      ui.refresh();
    }

    async function startWork() {
      S().player_age += 1;
      S().schools.university = "work";
      E.setFlag("no_university");
      if (E.hasFlag("meister")) { E.takeJob("mid"); ui.refresh(); await ui.say("One of your school's partner companies hires you before graduation. You get your first paycheck at nineteen."); E.changeStats({ money: 8, career: 8, execution: 3 }); }
      else if (E.hasFlag("vocational")) { E.takeJob("small"); ui.refresh(); await ui.say("Your certificates get you a job right away. It's hard work, but it's yours."); E.changeStats({ money: 6, career: 5, execution: 3 }); }
      else { S().life_stage = "jobless"; ui.refresh(); await ui.say("You skip university and start looking for work. Without a degree, some doors are closed — but you can start earning while your friends pay tuition."); E.changeStats({ money: 4, career: 1, adaptability: 3 }); }
    }

    // ------------------------------------------------------------ applying for work (jobs.rpy)
    async function jobHunt(companiesOnly = false) {
      // only jobs your record and abilities reach are open; choosing one means you're hired
      const D = E.D;
      const keys = D.APPLY_ORDER.filter((k) => !companiesOnly || D.EMPLOYERS[k][1] === "company");
      const opts = keys.map((k) => {
        const why = E.jobBlocked(k);
        if (why) return { label: `${E.jobName(k)} — not open: ${why}`, value: k, disabled: true };
        if (E.jobReachable(k)) return { label: k === "pilot" ? `${E.jobName(k)} — flight training ${E.won(E.D.PILOT_TRAINING_COST)} on a loan` : E.jobName(k), value: k };
        const short = E.jobShorts(k).slice(0, 2).map(E.shortText).join("; ");
        return { label: short ? `${E.jobName(k)} — out of reach: ${short}` : `${E.jobName(k)} — out of reach`, value: k, disabled: true };
      });
      opts.push({ label: S().life_stage === "working" ? "Stay where you are" : "Don't apply this year", value: "none" });
      const pick = await ui.menu("Where do you apply?", opts);
      if (pick === "none") { if (S().life_stage !== "working") await ui.say("You don't send any applications this year."); return; }
      S().hunt_failed = false;
      if (D.EMPLOYERS[pick][1] !== "parttime") { E.markScene("interview"); ui.refresh(); await ui.say("The interview: three people behind a long table, and one chair in the middle of the room for you."); }
      E.takeJob(pick);
      if (D.EMPLOYERS[pick][1] !== "parttime") E.markScene("first_job");
      ui.refresh();
      await ui.say({ text: `You're hired: ${E.jobName(pick)}.`, summary: D.EMPLOYERS[pick][2].map((st) => D.STAGE_NAMES[st]).join(" → ") });
      if (pick === "pilot") await pilotCost();
      await ui.say(D.EMPLOYERS[pick][1] === "parttime" ? `You start as a part-timer: ${E.jobName(pick)}.` : `First day at your new job: ${E.jobName(pick)}. A lanyard, a desk, a group chat that never sleeps.`);
    }

    // ------------------------------------------------------------ state exams and licenses
    // pick an exam (or law school); -> true if you started down that road
    async function chooseExam() {
      const keys = E.D.EXAM_ORDER.filter((k) => k !== "medical" || !E.examBlocked(k));
      const opts = keys.map((k) => {
        const why = E.examBlocked(k);
        return why ? { label: `${E.examName(k)} — not open: ${why}`, value: k, disabled: true }
          : { label: E.examYears(k) === 1 ? `${E.examName(k)}, to become: ${E.jobName(E.D.EXAMS[k].job)} — about a year of study` : `${E.examName(k)}, to become: ${E.jobName(E.D.EXAMS[k].job)} — about ${E.examYears(k)} years of study`, value: k };
      });
      if (E.lawSchoolOpen()) opts.push(E.lawSchoolElite() ? { label: "Apply to law school: three years, then the bar exam", value: "law" }
        : { label: `Apply to law school — not open: ${E.shortText(E.eliteShort(E.D.LAW_ATTRS))}`, value: "law", disabled: true });
      opts.push({ label: "Not now", value: "none" });
      const k = await ui.menu("Which exam do you prepare for?", opts);
      if (k === "none") return false;
      if (k === "law") { await sayAll(E.applyLawSchool()); ui.refresh(); return S().life_stage === "law_school"; }
      await sayAll(E.startExamPrep(k));
      if (!E.hasFlag("exam_note_shown")) { E.setFlag("exam_note_shown"); await ui.note(NOTES.exams); }
      ui.refresh();
      return true;
    }
    async function examTurn() {
      if (S().life_stage === "law_school") { await sayAll(E.lawSchoolYear()); ui.refresh(); }
      if (S().life_stage !== "exam_prep") return;
      await sayAll(E.examStudyYear());
      ui.refresh();
    }
    // money: where you live, insurance, investments, parental leave — each asked when it comes up
    async function moneyTurn() {
      for (let i = 0; i < 3; i++) {
        const key = E.moneyDue();
        if (!key) return;
        const c = await decide(key, E.decisionArgs(key));
        const fn = { home: E.homeChoice, insurance: E.insuranceChoice, invest: E.investChoice, parental_leave: E.leaveChoice, retire_money: E.retireMoneyChoice }[key];
        await sayAll(fn(c));
        const note = { home: "housing", parental_leave: "parental", invest: "investing" }[key];
        if (note && !E.hasFlag(note + "_note_shown")) { E.setFlag(note + "_note_shown"); await ui.note(NOTES[note]); }
        ui.refresh();
      }
    }
    // one-off turns: a doctor's residency, a lawyer's move to the bench
    async function careerTurn() {
      const key = E.careerTurnDue();
      if (!key) return;
      const c = await decide(key, E.decisionArgs(key));
      await sayAll((key === "residency" ? E.residencyChoice : E.benchChoice)(c));
      ui.refresh();
    }
    // between jobs: look for work, or study for an exam
    async function joblessPlan() {
      if (!E.examsOpen().length && !E.lawSchoolOpen()) return "jobs";
      const c = await ui.menu("You're between jobs. What's the plan this year?", [
        { label: "Look for a job", value: "jobs" },
        { label: "Prepare for a state exam or a license (police, civil service, CPA...)", value: "exam" }]);
      if (c === "exam" && await chooseExam()) return "exam";
      return "jobs";
    }

    // ------------------------------------------------------------ adult life (adult.rpy)
    // at 3 years of work, then every 5: stay, move as an experienced hire, take time off, or start a business
    async function careerDecision() {
      if (!E.careerDecisionDue()) return;
      const pct = Math.round(E.jobChangeChance() * 20) * 5;
      const c = await ui.menu(E.careerPrompt(), [
        { label: "Stay where you are", value: "stay" },
        { label: `Move to another company as an experienced hire (about ${pct}% chance of a better offer)`, value: "move" },
        { label: "Quit and take some time off", value: "off" },
        { label: `Quit and start your own business — a bank loan of ${E.D.BUSINESS_LOAN} money, and most new businesses fail`, value: "business" },
        ...(S().player_age < 45 && (E.examsOpen().length || E.lawSchoolOpen()) ? [{ label: "Quit to prepare for a state exam or a license", value: "exam" }] : []),
        ...(E.dreamJobOpen() ? [{ label: `Apply for your dream job: ${E.jobName(E.D.GOALS[S().goal][2])}`, value: "dream" }] : []),
        ...(E.isFullTime() ? [{ label: `Stay, and ask for a raise (about ${Math.round(E.raiseChance() * 20) * 5}% chance it works)`, value: "raise" }] : [])]);
      if (c === "raise") { await sayAll(E.askRaise()); ui.refresh(); return; }
      if (c === "dream") {
        S().career_checked = S().work_years; const k = E.D.GOALS[S().goal][2];
        E.takeJob(k); E.markScene("first_job"); ui.refresh();
        await ui.say({ text: `You're hired: ${E.jobName(k)}.`, summary: "The job you always wanted" });
        if (k === "pilot") await pilotCost();
        return;
      }
      if (c === "exam") {
        S().career_checked = S().work_years;
        const job = S().job, stage = S().life_stage;
        if (!(await chooseExam())) { S().job = job; S().life_stage = stage; }
        ui.refresh();
        return;
      }
      const fn = { stay: E.stayInJob, move: E.changeJob, off: E.takeTimeOff, business: E.startBusiness }[c];
      await sayAll(fn());
      if (c === "business" && !E.hasFlag("business_note_shown")) { E.setFlag("business_note_shown"); await ui.note(NOTES.business); }
      ui.refresh();
    }

    async function militaryNote() {
      if (E.hasFlag("military_note_shown")) return;
      E.setFlag("military_note_shown");
      await ui.note(NOTES.military);
    }
    async function enlist() { await ui.say(E.startService()); ui.refresh(); await militaryNote(); }
    async function militaryQuestion() {
      if (E.militaryForced()) {
        await ui.say("Your deferral has run out. The enlistment notice arrives.");
        await enlist();
      } else if (E.militaryPending() && S().player_age >= 19 && S().life_stage !== "university") {
        const go = await decide("military", E.decisionArgs("military"));
        if (go === "no") S().military_declines = (S().military_declines || 0) + 1;
        else {
          await enlist();
          if (go === "buddy") { await ui.say(E.L("You enlist together with a friend on the army's buddy program. Same training camp, same bunk row.", E.applyEffectsQuiet({ happiness: 3 }))); ui.refresh(); }
        }
      }
    }
    async function semester() {
      const st = S().life_stage;
      if (st === "military" || st === "university") await sayAll(E.campusYearLines());
      if (st === "military") await sayAll(E.serveSemester());
      else if (st === "university") {
        if (S().semesters_done) await ui.say(`Semester ${S().semesters_done} done. GPA so far: ${E.gpa().toFixed(2)} / 4.5.`);
        const c = await ui.menu("This semester?", E.semesterOptions());
        if (c === "continue") await sayAll(E.continueSemester());
        else if (c === "change_major") {
          const m = await ui.menu("Change to which major?", E.majorsFor(S().schools.university).filter((k) => k !== S().uni_major).map((k) => ({ label: E.majorName(k), value: k })));
          await sayAll(E.changeMajor(m));
        } else if (c.startsWith("transfer")) await sayAll(E.tryTransfer(c.split("_")[1] || "any"));
        else if (c === "exchange" || c === "break_trip") {
          await sayAll(c === "exchange" ? E.exchangeSemester() : E.breakTrip());
          if (!E.hasFlag("abroad_note_shown")) { E.setFlag("abroad_note_shown"); await ui.note(NOTES.abroad); }
        }
        else if (c === "enlist") { await enlist(); await sayAll(E.serveSemester()); }
        else if (c.startsWith("leave_")) await sayAll(E.startLeave(c.slice(6)));
        else if (c === "dropout_work") await sayAll(E.dropOutToWork());
        else await sayAll(E.dropOut());
        await sayAll(E.rollSoulmate(0.012));
      } else if (st === "leave") {
        await sayAll(E.leaveSemester());
        await sayAll(E.rollSoulmate(0.012));
      }
      ui.refresh();
    }
    async function endOfYear() {
      await sayAll(E.historyCatchUp());
      await sayAll(E.yearIncome());
      await sayAll(E.goalNews());
      E.updateLifespan();
      const { lines, cause } = E.checkMortality(S().player_age);
      await sayAll(lines);
      S().dead_cause = cause;
      ui.refresh();
    }
    async function adultYear() {
      S().player_age += 1; ui.refresh();
      const band = `Y${S().player_age}-${S().player_age}`;
      await ui.chapter(`Age ${S().player_age}`);
      await militaryQuestion();
      if (S().life_stage !== "military") await cosmeticOffer();
      if (S().life_stage === "dropout") {
        const c = await ui.menu("You're out of university. What now?", [
          { label: "Retake the Suneung", value: "retake" }, { label: "Look for work", value: "work" }]);
        if (c === "retake") {
          const age = S().player_age;
          S().retakes = Math.min(S().retakes, 1);
          await admissionsRound();
          S().player_age = age; ui.refresh();
        } else { S().life_stage = "jobless"; ui.refresh(); }
      }
      await careerDecision();
      await careerTurn();
      if (S().life_stage === "jobless" && S().player_age < E.D.RETIRE_AGE && (await joblessPlan()) === "jobs") await jobHunt();
      else if (E.isPartTime()) {
        const c = await decide("parttime");
        if (c === "apply") await jobHunt(true); else { await sayAll(E.parttimeChoice(c)); ui.refresh(); }
      }
      await moneyTurn();
      await planActivities(band);
      if (S().life_stage === "business") { await sayAll(E.businessYear()); ui.refresh(); }
      if (["exam_prep", "law_school"].includes(S().life_stage)) await examTurn();
      if (["university", "leave", "military"].includes(S().life_stage)) { await semester(); await semester(); }
      await loveTurn();
      await moneyTurn();
      const { events } = E.evaluate(band, S().player_age);
      await sayAll(events);
      await endOfYear();
    }
    async function adultChapter() {
      const ny = E.chapterYears(), a0 = S().player_age + 1, a1 = S().player_age + ny, band = `Y${a0}-${a1}`;
      await ui.chapter(`Ages ${a0} to ${a1}`);
      await cosmeticOffer();
      await careerDecision();
      await careerTurn();
      await planActivities(band);
      for (let y = 0; y < ny && !S().dead_cause; y++) {
        S().player_age += 1; ui.refresh();
        await loveTurn();
        await moneyTurn();
        await endOfYear();
      }
      if (!S().dead_cause) {
        const { before, events } = E.evaluate(band, S().player_age);
        await sayAll(events);
        await ui.growthReport(band, S().player_age, before, null);
      }
    }

    M.adult = async () => {
      if (!S().adult_started) {
        S().adult_started = true;
        if (!S().life_stage) S().life_stage = "working";
        S().player_age -= 1;   // the year you start university (or work) is your first adult turn
      }
      while (!S().dead_cause) {
        ui.save();   // checkpoint "adult": a reload replays the current year
        if (E.yearlyMode()) await adultYear(); else await adultChapter();
        if (S().player_age > 130) throw new Error("never died");
      }
    };

    M.ending = async () => {
      const c = E.D.CAUSES[S().dead_cause];
      await ui.say(c[1]);
      for (const k of E.TRAIT_KEYS) S().trait_known[k] = true;
      ui.refresh();
      await ui.ending({ cause: c[0], summary: E.deathSummary(), note: NOTES.lifespan });
    };

    const ORDER = ["m01", "m02", "m03", "m04", "m05", "m06", "m07", "adult", "ending"];

    async function run(from = "m01") {
      for (let i = ORDER.indexOf(from); i < ORDER.length; i++) {
        S().checkpoint = ORDER[i];
        ui.save();
        await M[ORDER[i]]();
        if (ORDER[i] !== "ending") await sayAll(E.historyCatchUp());   // history that happened during your childhood
        if (ORDER[i] !== "ending" && ORDER[i] !== "adult") await sayAll(E.petYears());   // the family dog, if there is one
        ui.refresh();
      }
    }

    async function start() {
      E.S = E.newState();
      S().birth_year = new Date().getFullYear();
      const pre = await ui.preBirth();
      S().world = pre.world; S().life_length = pre.length;
      if (pre.year) S().birth_year = pre.year;
      const c = await ui.createCharacter();
      S().player_gender = c.gender; S().player_name = c.name; S().look = c.look;
      await run("m01");
    }

    return { start, run, ORDER, NOTES };
  }

  root.KLS.makeStory = makeStory;
})(typeof window !== "undefined" ? window : globalThis);
