/* PHILO KIT — logique de l'app. 100 % local : aucune requête réseau hors fichiers de l'app. */
(() => {
"use strict";
const KEY = "philokit.v1";
const $app = document.getElementById("app");
const pad = n => String(n).padStart(2, "0");
const today = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dayDiff = (a, b) => Math.round((new Date(b + "T12:00") - new Date(a + "T12:00")) / 864e5);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ───── état ───── */
const fresh = () => ({ done: [], doneDates: {}, points: 0, streak: 0, best: 0, lastDay: null, perfect: 0,
  journal: {}, favs: [], fauxVus: false, resume: null, theme: "auto", wake: "07:00", voice: true, badges: [], duree: 5 });
let S;
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = fresh(); }
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const applyTheme = () => { if (S.theme === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.dataset.theme = S.theme; };
applyTheme();

// série : cassée si on a sauté un jour
if (S.lastDay && dayDiff(S.lastDay, today()) > 1) { S.streak = 0; save(); }

const toast = msg => { const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 1800); };
const lessonById = id => LECONS.find(l => l.id === id);
const nextLesson = () => LECONS.find(l => !S.done.includes(l.id));
const doneToday = () => S.lastDay === today();
const pName = l => PENSEURS[l.penseur].nom;
const pCode = l => PENSEURS[l.penseur].code + "-" + pad(l.id);

/* ───── audio (synthèse vocale de l'appareil, hors ligne) ───── */
const speak = (text, lang = "fr-FR") => {
  if (!("speechSynthesis" in window)) return toast("AUDIO NON DISPONIBLE");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = 0.95;
  const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(lang.slice(0, 2)));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
};
const stopSpeak = () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); };

/* ───── écran d'accueil ───── */
function home() {
  stopSpeak();
  const nl = nextLesson();
  const r = S.resume && lessonById(S.resume.id);
  const dt = doneToday();
  let main;
  if (r) {
    main = `<div class="box"><span class="label tape">EN PAUSE</span>
      <h2>${esc(r.titre)}</h2><div class="mono muted">${esc(pName(r))} · ${pCode(r)} · ÉTAPE ${S.resume.step + 1}</div>
      <div style="height:14px"></div><button class="btn pri" data-go="resume">Reprendre ▸</button></div>`;
  } else if (!nl) {
    main = `<div class="box"><span class="label acc">KIT COMPLET</span><h2>Les 31 leçons sont faites.</h2>
      <p class="small">Revois-les dans la bibliothèque, relis ton journal, ou recommence le parcours.</p>
      <button class="btn" data-go="restart">Recommencer le parcours</button></div>`;
  } else if (dt) {
    main = `<div class="box"><span class="done-stamp">FAIT AUJOURD'HUI ✓</span>
      <p class="small" style="margin-top:12px">Prochaine leçon demain matin. Une série se construit un jour à la fois.</p>
      <div class="mono muted">À SUIVRE : ${pCode(nl)} · ${esc(PENSEURS[nl.penseur].court)}</div>
      ${dureeChips()}<button class="btn" data-go="start" data-id="${nl.id}">Leçon bonus ▸</button></div>`;
  } else {
    main = `<div class="box"><div class="row between"><span class="label acc">LEÇON DU JOUR</span><span class="mono muted">≈ ${S.duree} MIN</span></div>
      <h2>${esc(nl.titre)}</h2>
      <div class="mono muted">${esc(pName(nl))} · ${esc(THEMES[nl.theme])} · ${pCode(nl)}</div>
      ${dureeChips()}<button class="btn pri" data-go="start" data-id="${nl.id}">Commencer ▸</button></div>`;
  }
  $app.innerHTML = `
    <header class="hdr"><div class="brand">PHILO KIT<small>MODÈLE 002 · PHILOSOPHIE AU RÉVEIL</small></div>
      <button class="iconbtn" data-go="settings" aria-label="Réglages">⚙</button></header>
    <section class="stats">
      <div><span class="mono muted">SÉRIE</span><b>${S.streak}</b></div>
      <div><span class="mono muted">POINTS</span><b>${S.points}</b></div>
      <div><span class="mono muted">LEÇONS</span><b>${S.done.length}<span class="muted" style="font-size:14px">/${LECONS.length}</span></b></div>
    </section>
    ${main}
    <div class="grid2">
      <button class="tile" data-go="library"><span class="mono muted">01</span><b>Bibliothèque</b></button>
      <button class="tile" data-go="faux"><span class="mono muted">02</span><b>Faux amis</b></button>
      <button class="tile" data-go="favs"><span class="mono muted">03</span><b>Favoris (${S.favs.length})</b></button>
      <button class="tile" data-go="journal"><span class="mono muted">04</span><b>Journal (${Object.keys(S.journal).length})</b></button>
      <button class="tile" data-go="badges"><span class="mono muted">05</span><b>Badges (${S.badges.length}/${BADGES.length})</b></button>
      <button class="tile" data-go="sources"><span class="mono muted">06</span><b>Sources & droits</b></button>
    </div>
    <p class="foot mono muted">FONCTIONNE HORS LIGNE · AUCUNE IA · DONNÉES SUR TON TÉLÉPHONE</p>`;
}

function dureeChips() {
  return `<div class="chips" role="group" aria-label="Durée de la leçon">${Object.keys(DUREES).map(k =>
    `<button class="chip ${+k === S.duree ? "on" : ""}" data-duree="${k}">${DUREES[k].label}</button>`).join("")}</div>
    <p class="small muted" style="margin:6px 0 12px">${esc(DUREES[S.duree].desc)}</p>`;
}
/* ───── lecteur de leçon ───── */
let L = null; // { lesson, step, answers:{}, review }
const DEEP_LABELS = { contexte: "CONTEXTE", argument: "L'ARGUMENT", nuances: "NUANCES ET CRITIQUES", resonances: "RÉSONANCES", pratique: "EN PRATIQUE" };
function buildSteps(l, d = S.duree) {
  const st = [], deep = (typeof APPROFONDIR !== "undefined" && APPROFONDIR[l.id]) || {};
  const nCards = d <= 3 ? Math.min(2, l.cartes.length) : l.cartes.length;
  for (let i = 0; i < nCards; i++) st.push({ t: "card", i });
  st.push({ t: "quote" });
  if (d >= 10) ["contexte", "argument", "nuances"].forEach(k => deep[k] && st.push({ t: "deep", k }));
  if (d >= 15) deep.resonances && st.push({ t: "deep", k: "resonances" });
  const nQuiz = d <= 3 ? 1 : l.quiz.length;
  for (let i = 0; i < nQuiz; i++) st.push({ t: "quiz", i });
  if (d >= 15 && deep.pratique) st.push({ t: "deep", k: "pratique" });
  if (d >= 5) st.push({ t: "reflect" });
  st.push({ t: "end" });
  return st;
}
function startLesson(id, step = 0, review = false) {
  const lesson = lessonById(id);
  const d = (S.resume && S.resume.id === id && S.resume.duree) || S.duree;
  L = { lesson, steps: buildSteps(lesson, d), duree: d, step: Math.min(step, buildSteps(lesson, d).length - 1), answers: (S.resume && S.resume.id === id && S.resume.answers) || {}, review };
  renderStep();
}
function pauseLesson() {
  stopSpeak();
  if (!L.review && L.steps[L.step].t !== "end") { S.resume = { id: L.lesson.id, step: L.step, answers: L.answers, duree: L.duree }; save(); toast("EN PAUSE · REPRENDS QUAND TU VEUX"); }
  L = null; home();
}
function go(delta) {
  stopSpeak();
  const s = L.steps[L.step];
  if (delta > 0 && s.t === "quiz" && L.answers[s.i] === undefined) return toast("CHOISIS UNE RÉPONSE");
  const n = L.step + delta;
  if (n < 0 || n >= L.steps.length) return;
  L.step = n;
  if (L.steps[n].t === "end" && !L.review) finishLesson();
  else if (!L.review && !S.done.includes(L.lesson.id)) { S.resume = { id: L.lesson.id, step: n, answers: L.answers, duree: L.duree }; save(); }
  renderStep();
}
function quoteText(c) { return c.fr || c.vo; }
function renderStep() {
  const l = L.lesson, s = L.steps[L.step], c = l.citation;
  const segs = L.steps.map((_, i) => `<i class="${i <= L.step ? "on" : ""}"></i>`).join("");
  let body = "", speakText = "";
  if (s.t === "card") {
    speakText = l.cartes[s.i];
    body = `<div class="card"><span class="label">${esc(PENSEURS[l.penseur].court)}</span><span class="num mono muted">${s.i + 1}/${l.cartes.length}</span>
      ${s.i === 0 ? `<h2 style="font-size:24px;line-height:1.1;margin:14px 0 0;letter-spacing:-.02em">${esc(l.titre)}</h2>` : ""}
      <div class="txt">${esc(l.cartes[s.i])}</div></div>`;
  } else if (s.t === "quote") {
    speakText = quoteText(c);
    const rtl = /Persan/.test(c.langue);
    const fav = S.favs.includes(l.id);
    body = `<div class="card"><span class="label acc">CITATION</span>
      ${c.fr ? `<div class="quote-vo" ${rtl ? 'dir="rtl" lang="fa"' : ""}>${esc(c.vo)}</div><div class="mono muted">VO · ${esc(c.langue)}</div>` : ""}
      <div class="quote-fr">« ${esc(c.fr || c.vo)} »</div>
      <div class="src"><b>${esc(c.auteur)}</b>, <i>${esc(c.oeuvre)}</i>, ${esc(c.passage)}.<br>
        ${esc(c.traduction)}.<br>
        <span class="mono">${c.droits === "DP" ? "DOMAINE PUBLIC" : c.droits === "CC" ? "COURTE CITATION" : "TRADUCTION DE L'APP"}</span> ·
        <a href="${esc(c.lien)}" target="_blank" rel="noopener">texte source ↗</a>${c.lienVO && c.lienVO !== c.lien ? ` · <a href="${esc(c.lienVO)}" target="_blank" rel="noopener">VO ↗</a>` : ""}</div>
      <div class="acts"><button class="btn sm" data-act="fav">${fav ? "★ Favori" : "☆ Favori"}</button>
        <button class="btn sm" data-act="share">↗ Partager</button></div></div>`;
  } else if (s.t === "deep") {
    const txt = APPROFONDIR[l.id][s.k];
    speakText = txt;
    body = `<div class="card"><span class="label ${s.k === "pratique" ? "tape" : ""}">${s.k === "pratique" ? "EN PRATIQUE" : "APPROFONDIR · " + DEEP_LABELS[s.k]}</span>
      <div class="txt deep">${esc(txt)}</div></div>`;
  } else if (s.t === "quiz") {
    const q = l.quiz[s.i], a = L.answers[s.i];
    speakText = q.q;
    body = `<div class="card"><span class="label">QUIZ ${s.i + 1}/${L.steps.filter(x => x.t === "quiz").length}</span>
      <div class="txt" style="margin:18px 0 6px;font-weight:700">${esc(q.q)}</div>
      ${q.options.map((o, i) => `<button class="opt ${a !== undefined ? (i === q.bonne ? "good" : i === a ? "bad" : "") : ""}" data-opt="${i}" ${a !== undefined ? "disabled" : ""}>${esc(o)}</button>`).join("")}
      ${a !== undefined ? `<div class="expl"><b>${a === q.bonne ? "Exact. +5" : "Pas tout à fait."}</b> ${esc(q.explication)}</div>` : ""}</div>`;
  } else if (s.t === "reflect") {
    speakText = l.reflexion;
    body = `<div class="card"><span class="label">RÉFLEXION · JOURNAL</span>
      <div class="txt" style="margin:18px 0 0;font-weight:700">${esc(l.reflexion)}</div>
      <textarea id="jr" placeholder="Écris quelques mots (facultatif). C'est privé et reste sur ton téléphone.">${esc((S.journal[l.id] || {}).texte || "")}</textarea></div>`;
  } else {
    const good = l.quiz.filter((q, i) => L.answers[i] === q.bonne).length;
    body = `<div class="card" style="text-align:center;justify-content:center">
      <div><span class="done-stamp">LEÇON ${pad(l.id)} TERMINÉE</span></div>
      <div style="font-size:54px;font-weight:800;margin:18px 0 4px">${S.streak}</div><div class="mono muted">JOUR${S.streak > 1 ? "S" : ""} DE SÉRIE</div>
      <p class="small">Quiz : ${good}/${l.quiz.length}${L.review ? "" : ` · ${L.gain || 0} points gagnés`}</p>
      <div id="newb"></div>
      <div class="acts" style="justify-content:center"><button class="btn sm" data-act="share">↗ Partager le visuel</button><button class="btn sm" data-act="sources">Sources</button></div></div>`;
  }
  $app.innerHTML = `<div class="player">
    <div class="top"><button class="iconbtn" data-act="pause" aria-label="Pause">❚❚</button>
      <span class="mono muted">${pCode(l)}${L.review ? " · RÉVISION" : ""}</span>
      <button class="iconbtn" data-act="speak" aria-label="Écouter">♪</button></div>
    <div class="segs">${segs}</div>
    <div class="stage">${body}</div>
    <div class="nav">
      <button class="btn" data-act="prev" ${L.step === 0 ? "disabled style='opacity:.3'" : ""} aria-label="Retour">◂</button>
      ${s.t === "end" ? `<button class="btn pri" data-act="close">Terminer</button>` : `<button class="btn pri" data-act="next">Suivant ▸</button>`}
      <button class="btn" data-act="pause" aria-label="Pause">✕</button></div></div>`;
  L.speakText = speakText;
  if (s.t === "reflect") document.getElementById("jr").addEventListener("input", e => {
    const t = e.target.value.trim();
    if (t) S.journal[l.id] = { texte: e.target.value, date: today(), q: l.reflexion }; else delete S.journal[l.id];
    save();
  });
  if (s.t === "end" && L.newBadges && L.newBadges.length) document.getElementById("newb").innerHTML =
    `<div class="mono" style="margin:6px 0 10px">NOUVEAU BADGE : ${L.newBadges.map(b => `<span class="label tape">${esc(b.nom)}</span>`).join(" ")}</div>`;
}
function finishLesson() {
  const l = L.lesson;
  const first = !S.done.includes(l.id);
  let gain = 0;
  if (first) {
    S.done.push(l.id); S.doneDates[l.id] = today();
    gain += 10 + (L.duree >= 15 ? 10 : L.duree >= 10 ? 5 : 0);
    const good = l.quiz.filter((q, i) => L.answers[i] === q.bonne).length;
    gain += good * 5;
    if (good === l.quiz.length) S.perfect++;
    S.points += gain;
  }
  if (S.lastDay !== today()) {
    S.streak = S.lastDay && dayDiff(S.lastDay, today()) === 1 ? S.streak + 1 : 1;
    S.lastDay = today();
    S.best = Math.max(S.best, S.streak);
  }
  S.resume = null;
  L.gain = gain;
  L.newBadges = checkBadges();
  save();
}
function checkBadges() {
  const nb = BADGES.filter(b => !S.badges.includes(b.id) && b.test(S));
  nb.forEach(b => S.badges.push(b.id));
  return nb;
}

/* ───── visuel partageable (canvas 1080×1350, généré localement, sans image tierce) ───── */
function wrap(ctx, text, maxW) {
  const words = text.split(/\s+/), lines = []; let line = "";
  for (const w of words) { const t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line); return lines;
}
function drawVisual(l, style, dark) {
  const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const x = cv.getContext("2d"), bg = dark ? "#0E0E0E" : "#F2F0EB", fg = dark ? "#EDEBE6" : "#111111", acc = "#FF4F00";
  const SANS = '"Helvetica Neue", Helvetica, Inter, Arial, sans-serif', MONO = 'ui-monospace, Menlo, "DejaVu Sans Mono", monospace';
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.strokeStyle = fg; x.lineWidth = 6; x.strokeRect(48, 48, W - 96, H - 96);
  // en-tête façon étiquette
  x.fillStyle = acc; x.fillRect(48, 48, W - 96, 96);
  x.fillStyle = "#fff"; x.font = `700 34px ${MONO}`; x.textBaseline = "middle";
  x.fillText("PHILO KIT", 84, 96);
  x.textAlign = "right"; x.fillText(pCode(l) + " / " + pad(LECONS.length), W - 84, 96); x.textAlign = "left";
  // repères
  x.fillStyle = fg; for (let i = 0; i < 12; i++) x.fillRect(84 + i * 76, H - 150, 3, i % 3 ? 14 : 28);
  const c = l.citation;
  if (style === "quote") {
    let size = 64; const txt = "« " + (c.fr || c.vo) + " »"; let lines;
    do { x.font = `800 ${size}px ${SANS}`; lines = wrap(x, txt, W - 200); size -= 4; } while (lines.length * size * 1.18 > 640 && size > 34);
    size += 4; x.textBaseline = "alphabetic";
    let y = 300; lines.forEach(t => { x.fillText(t, 100, y); y += size * 1.18; });
    if (c.fr && !/voir le lien/.test(c.vo)) {
      x.font = `400 30px ${SANS}`; x.fillStyle = dark ? "#8d8b86" : "#6b6a66";
      const rtl = /Persan/.test(c.langue); if (rtl) { x.direction = "rtl"; x.textAlign = "right"; }
      const vl = wrap(x, c.vo, W - 200).slice(0, 4); y += 20;
      vl.forEach(t => { x.fillText(t, rtl ? W - 100 : 100, y); y += 40; });
      x.direction = "ltr"; x.textAlign = "left"; x.fillStyle = fg;
    }
    x.font = `700 34px ${SANS}`; x.fillText("— " + c.auteur, 100, H - 280);
    x.font = `400 26px ${MONO}`; wrap(x, (c.oeuvre + ", " + c.passage).toUpperCase(), W - 200).slice(0, 2).forEach((t, i) => x.fillText(t, 100, H - 236 + i * 34));
  } else {
    // affiche : grand code + titre
    x.textBaseline = "alphabetic";
    x.font = `800 300px ${SANS}`; x.fillText(PENSEURS[l.penseur].code, 90, 520);
    x.fillStyle = acc; x.fillRect(100, 570, 220, 18); x.fillStyle = fg;
    x.font = `800 72px ${SANS}`; let y = 690; wrap(x, l.titre, W - 200).slice(0, 4).forEach(t => { x.fillText(t, 100, y); y += 82; });
    x.font = `400 30px ${MONO}`; x.fillText((pName(l) + " · " + THEMES[l.theme]).toUpperCase(), 100, H - 236);
  }
  x.font = `400 22px ${MONO}`; x.fillStyle = dark ? "#8d8b86" : "#6b6a66";
  x.fillText("SOURCE VÉRIFIÉE · " + (c.droits === "DP" ? "DOMAINE PUBLIC" : c.droits === "CC" ? "COURTE CITATION" : "TRAD. PHILO KIT"), 100, H - 180);
  return cv;
}
function shareSheet(l) {
  let style = "quote", dark = document.documentElement.dataset.theme === "dark" || (S.theme === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  const el = document.createElement("div"); el.className = "sheet";
  const paint = () => {
    el.innerHTML = `<div class="in"><div class="row between"><span class="label acc">VISUEL À PARTAGER</span><button class="iconbtn" data-x>✕</button></div>
      <div class="row" style="margin-top:10px"><button class="btn sm" data-s="quote" style="${style === "quote" ? "background:var(--fg);color:var(--bg)" : ""}">Citation</button>
      <button class="btn sm" data-s="poster" style="${style === "poster" ? "background:var(--fg);color:var(--bg)" : ""}">Affiche</button>
      <button class="btn sm" data-d>${dark ? "Fond clair" : "Fond sombre"}</button></div>
      <div id="cvh"></div><button class="btn pri" data-sh>Partager / Enregistrer l'image</button>
      <p class="small muted">Format 4:5 (Instagram). Image générée par l'app, sans photo ni illustration protégée.</p></div>`;
    const cv = drawVisual(l, style, dark); el.querySelector("#cvh").appendChild(cv); el._cv = cv;
  };
  paint(); document.body.appendChild(el);
  el.addEventListener("click", async e => {
    const t = e.target.closest("button"); if (e.target === el || (t && t.hasAttribute("data-x"))) return el.remove();
    if (!t) return;
    if (t.dataset.s) { style = t.dataset.s; paint(); }
    if (t.hasAttribute("data-d")) { dark = !dark; paint(); }
    if (t.hasAttribute("data-sh")) {
      const blob = await new Promise(r => el._cv.toBlob(r, "image/png"));
      const file = new File([blob], `philokit-${pCode(l)}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch {} }
      else { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); toast("IMAGE TÉLÉCHARGÉE"); }
    }
  });
}

/* ───── autres écrans ───── */
const back = `<div class="top" style="margin-bottom:14px"><button class="iconbtn" data-go="home" aria-label="Retour">◂</button><span></span><span></span></div>`;
function library() {
  $app.innerHTML = back + `<h2 style="margin:0 0 12px">Bibliothèque</h2><div class="list">` + LECONS.map(l => {
    const d = S.done.includes(l.id), nl = nextLesson();
    return `<div class="item"><div class="row between"><span class="mono muted">${pCode(l)} · ${esc(THEMES[l.theme])}</span>${d ? '<span class="mono" style="color:var(--ok)">✓ FAITE</span>' : ""}</div>
      <h3>${esc(l.titre)}</h3><div class="small muted">${esc(pName(l))}</div>
      ${d || (nl && nl.id === l.id) ? `<button class="btn sm" style="margin-top:8px" data-go="${d ? "review" : "start"}" data-id="${l.id}">${d ? "Revoir" : "Commencer"}</button>` : '<div class="mono muted" style="margin-top:6px">VERROUILLÉE · UNE PAR JOUR</div>'}</div>`;
  }).join("") + `</div>`;
}
function faux() {
  S.fauxVus = true; checkBadges(); save();
  $app.innerHTML = back + `<h2 style="margin:0 0 4px">Faux amis</h2><p class="small muted" style="margin:0 0 12px">Citations célèbres mal attribuées ou déformées, avec la preuve.</p><div class="list">` +
    FAUX.map(f => `<div class="item"><div class="row between"><span class="mono">${esc(f.attribue)}</span><span class="verdict ${f.verdict === "FAUX" ? "" : "d"}">${f.verdict}</span></div>
      <h3>${esc(f.texte)}</h3><p class="small">${esc(f.explication)}</p>
      <a class="small" href="${esc(f.source.url)}" target="_blank" rel="noopener">${esc(f.source.label)} ↗</a></div>`).join("") + `</div>`;
}
function favs() {
  const ls = S.favs.map(lessonById).filter(Boolean);
  $app.innerHTML = back + `<h2 style="margin:0 0 12px">Favoris</h2><div class="list">` + (ls.length ? ls.map(l => `<div class="item">
    <div class="mono muted">${pCode(l)}</div><h3>« ${esc(l.citation.fr || l.citation.vo)} »</h3>
    <div class="small muted">${esc(l.citation.auteur)}, ${esc(l.citation.oeuvre)}, ${esc(l.citation.passage)}</div>
    <div class="acts"><button class="btn sm" data-share="${l.id}">↗ Partager</button><button class="btn sm" data-go="review" data-id="${l.id}">Revoir</button></div></div>`).join("")
    : `<p class="small muted">Touche ☆ sur une citation pour la garder ici.</p>`) + `</div>`;
}
function journal() {
  const ids = Object.keys(S.journal).map(Number).sort((a, b) => (S.journal[b].date || "").localeCompare(S.journal[a].date || ""));
  $app.innerHTML = back + `<h2 style="margin:0 0 12px">Journal</h2><div class="list">` + (ids.length ? ids.map(id => {
    const j = S.journal[id], l = lessonById(id);
    return `<div class="item"><div class="mono muted">${esc(j.date)} · ${l ? pCode(l) : ""}</div><h3>${esc(j.q)}</h3><p class="small" style="white-space:pre-wrap">${esc(j.texte)}</p></div>`;
  }).join("") : `<p class="small muted">Tes réponses aux questions de réflexion apparaîtront ici.</p>`) + `</div>`;
}
function badges() {
  $app.innerHTML = back + `<h2 style="margin:0 0 12px">Badges</h2><div class="grid2">` +
    BADGES.map(b => `<div class="badge ${S.badges.includes(b.id) ? "on" : ""}"><b>${esc(b.nom)}</b><span class="small">${esc(b.desc)}</span></div>`).join("") +
    `</div><p class="small muted" style="margin-top:12px">Meilleure série : ${S.best} jour${S.best > 1 ? "s" : ""}. +10 points par leçon (+5 en 10 min, +10 en 15 min), +5 par bonne réponse.</p>`;
}
function sources() {
  const L2 = L && L.lesson;
  const list = L2 ? [L2] : LECONS;
  $app.innerHTML = back + `<h2 style="margin:0 0 4px">Sources & droits</h2>
    <p class="small">Chaque citation renvoie à une édition précise. Statuts : <b>domaine public</b> (traductions du XIXe–début XXe s. : Guyau 1875, Thurot, Couat, Barthélemy-Saint-Hilaire 1876, Baillard 1861) ; <b>courte citation</b> (Camus, Jung : extraits brefs, sourcés, art. L122-5 du Code de la propriété intellectuelle) ; <b>traduction de l'app</b> (traduite en français à partir de la traduction indiquée, signalée comme telle). Les visuels sont générés par l'app, sans image tierce.</p>
    <div class="list">` + list.map(l => `<div class="item"><div class="mono muted">${pCode(l)}</div><h3>${esc(l.titre)}</h3>
      <p class="small"><b>Citation :</b> ${esc(l.citation.auteur)}, <i>${esc(l.citation.oeuvre)}</i>, ${esc(l.citation.passage)} — ${esc(l.citation.traduction)}. <a href="${esc(l.citation.lien)}" target="_blank" rel="noopener">Lien ↗</a></p>
      <p class="small"><b>Faits :</b> ${l.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(" · ")}</p></div>`).join("") + `</div>`;
  if (L2) { const b = $app.querySelector('[data-go="home"]'); b.removeAttribute("data-go"); b.dataset.act = "backToLesson"; }
}
function settings() {
  $app.innerHTML = back + `<h2 style="margin:0 0 12px">Réglages</h2>
    <div class="box"><span class="label">RAPPEL AU RÉVEIL</span>
      <p class="small">Une app web ne peut pas programmer seule une notification sur iPhone sans serveur. Deux solutions sans dépendance :</p>
      <div class="row"><input type="time" id="wake" value="${esc(S.wake)}"><button class="btn sm" data-act="ics">Ajouter au calendrier</button></div>
      <p class="small muted">Crée un événement quotidien avec alerte, qui ouvre l'app.</p>
      <p class="small"><b>Ou</b>, plus élégant : app Raccourcis › Automatisation › « Alarme » › « Lorsque je l'arrête » › action « Ouvrir les URL » avec l'adresse de l'app. La leçon s'ouvre quand tu coupes ton réveil.</p></div>
    <div class="box"><span class="label">DURÉE DES LEÇONS</span>${dureeChips()}</div>
    <div class="box"><span class="label">AFFICHAGE</span>
      <div class="row" style="margin-top:10px"><select id="theme"><option value="auto">Automatique</option><option value="light">Clair</option><option value="dark">Sombre</option></select></div></div>
    <div class="box"><span class="label">SAUVEGARDE</span>
      <p class="small">Ta progression est stockée sur ce téléphone uniquement. Exporte-la de temps en temps.</p>
      <div class="row"><button class="btn sm" data-act="export">Exporter</button><label class="btn sm">Importer<input type="file" id="imp" accept="application/json" hidden></label></div></div>
    <div class="box"><span class="label">REMISE À ZÉRO</span><p class="small">Efface progression, journal et favoris.</p><button class="btn sm" data-act="reset" style="border-color:var(--ko);color:var(--ko)">Tout effacer</button></div>
    <p class="mono muted foot">PHILO KIT v2 · ${LECONS.length} LEÇONS · ${FAUX.length} FAUX AMIS</p>`;
  const th = document.getElementById("theme"); th.value = S.theme;
  th.onchange = () => { S.theme = th.value; save(); applyTheme(); };
  document.getElementById("wake").onchange = e => { S.wake = e.target.value; save(); };
  document.getElementById("imp").onchange = async e => {
    try { const d = JSON.parse(await e.target.files[0].text()); S = Object.assign(fresh(), d); save(); applyTheme(); toast("PROGRESSION IMPORTÉE"); home(); }
    catch { toast("FICHIER INVALIDE"); }
  };
}
function downloadICS() {
  const [h, m] = (S.wake || "07:00").split(":");
  const d = new Date(); d.setDate(d.getDate() + 1);
  const ds = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${h}${m}00`;
  const url = location.href.split("#")[0];
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//PhiloKit//FR", "BEGIN:VEVENT", `UID:philokit-${Date.now()}@local`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`, `DTSTART:${ds}`, "DURATION:PT5M", "RRULE:FREQ=DAILY",
    "SUMMARY:Philo Kit · leçon du jour (5 min)", `URL:${url}`, `DESCRIPTION:${url}`,
    "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY", "DESCRIPTION:Philo Kit", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "philo-kit-rappel.ics"; a.click();
}

/* ───── événements ───── */
document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]"), a = e.target.closest("[data-act]"), o = e.target.closest("[data-opt]"), sh = e.target.closest("[data-share]");
  if (g) {
    const v = g.dataset.go, id = Number(g.dataset.id);
    if (v === "home") { L = null; home(); }
    else if (v === "start") { if (S.resume && S.resume.id !== id) S.resume = null; startLesson(id); }
    else if (v === "resume") startLesson(S.resume.id, S.resume.step);
    else if (v === "review") startLesson(id, 0, true);
    else if (v === "restart") { if (confirmInline(g)) { S.done = []; S.resume = null; save(); home(); } }
    else ({ library, faux, favs, journal, badges, sources, settings })[v]();
    window.scrollTo(0, 0);
    return;
  }
  const du = e.target.closest("[data-duree]");
  if (du) { S.duree = Number(du.dataset.duree); save(); if ($app.querySelector('[data-go="settings"]')) home(); else settings(); toast("DURÉE : " + S.duree + " MIN"); return; }
  if (sh) return shareSheet(lessonById(Number(sh.dataset.share)));
  if (o && L) {
    const s = L.steps[L.step]; if (L.answers[s.i] !== undefined) return;
    L.answers[s.i] = Number(o.dataset.opt); if (!L.review) { S.resume = { id: L.lesson.id, step: L.step, answers: L.answers, duree: L.duree }; save(); }
    renderStep(); return;
  }
  if (a) {
    const v = a.dataset.act;
    if (v === "next") go(1); else if (v === "prev") go(-1);
    else if (v === "pause") pauseLesson();
    else if (v === "close") { L = null; home(); }
    else if (v === "speak") { if (L && L.speakText) speak(L.speakText); }
    else if (v === "fav") { const id = L.lesson.id; S.favs = S.favs.includes(id) ? S.favs.filter(x => x !== id) : [...S.favs, id]; checkBadges(); save(); renderStep(); }
    else if (v === "share") shareSheet(L.lesson);
    else if (v === "sources") sources();
    else if (v === "backToLesson") renderStep();
    else if (v === "ics") downloadICS();
    else if (v === "export") { const b = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }); const l = document.createElement("a"); l.href = URL.createObjectURL(b); l.download = `philo-kit-${today()}.json`; l.click(); }
    else if (v === "reset") { if (confirmInline(a)) { localStorage.removeItem(KEY); S = fresh(); save(); applyTheme(); home(); } }
  }
});
// confirmation en deux touches (pas de boîte de dialogue bloquante)
function confirmInline(btn) {
  if (btn.dataset.armed) return true;
  btn.dataset.armed = "1"; const t = btn.textContent; btn.textContent = "Touche encore pour confirmer";
  setTimeout(() => { delete btn.dataset.armed; btn.textContent = t; }, 3000); return false;
}
// balayage gauche/droite dans une leçon
let tx = null, ty = null;
document.addEventListener("touchstart", e => { if (!L) return; tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
document.addEventListener("touchend", e => {
  if (!L || tx === null || e.target.closest("textarea")) return;
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
}, { passive: true });
document.addEventListener("keydown", e => { if (!L || e.target.closest("textarea")) return; if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); if (e.key === "Escape") pauseLesson(); });
document.addEventListener("visibilitychange", () => { if (document.hidden) stopSpeak(); });

if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
home();
})();
