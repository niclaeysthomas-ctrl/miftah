/* ============================================================
   MIFTAH — LE QUOTIDIEN : moteur
   Objectif du module : pas « connaître » une expression, la
   PLACER. Donc trois choses, et rien d'autre :
     1. le déclencheur est affiché autant que le sens ;
     2. une mission par jour — une seule expression à sortir ;
     3. on compte ce qui est sorti pour de vrai, pas ce qui est révisé.

   ⚠️ Règle de code tenue ici : aucun texte français n'entre dans
   un attribut onclick (esc() n'échappe pas l'apostrophe). Tout
   passe par des index.
   ============================================================ */
'use strict';

/* ---------- état ---------- */
function QS() {
  if (!S.quot) S.quot = { m: null, placed: {}, journal: [], vu: {} };
  const q = S.quot;
  if (!q.placed) q.placed = {};
  if (!Array.isArray(q.journal)) q.journal = [];
  if (!q.vu) q.vu = {};
  return q;
}
function Qshuf(a) { return a.slice().sort(() => Math.random() - .5); }
function Qbidi(s) { return (typeof bidi === 'function') ? bidi(s) : s; }
function Qplacedtotal() { let n = 0; const p = QS().placed; for (const k in p) n += p[k]; return n; }
function QexprPlacees() { return Object.keys(QS().placed).length; }

/* ---------- la mission du jour ---------- */
function QmissionTirer(force) {
  const q = QS(), t = todayStr(), corpus = QUOT.corpus();
  if (!force && q.m && q.m.date === t && corpus.some(c => c.id === q.m.id)) return q.m;
  const jamais = corpus.filter(c => !q.placed[c.id]);
  const pool = jamais.length ? jamais : corpus;
  let cand = Qshuf(pool);
  if (q.m && cand.length > 1) cand = cand.filter(c => c.id !== q.m.id);
  q.m = { date: t, id: cand[0].id, done: false };
  save();
  return q.m;
}
function QmissionItem() {
  const m = QmissionTirer(false);
  return QUOT.corpus().find(c => c.id === m.id) || null;
}
function QmissionAutre() { QmissionTirer(true); render(); }
function QmissionPlacee() {
  const q = QS(), m = q.m;
  if (!m || m.done) return;
  m.done = true;
  q.placed[m.id] = (q.placed[m.id] || 0) + 1;
  q.journal.unshift({ id: m.id, date: todayStr() });
  q.journal = q.journal.slice(0, 40);
  save(); addXp(20);
  toast('🎯 Placée pour de vrai · +20 XP');
  render();
}

/* ---------- la vue ---------- */
function renderQuot() {
  const c = QmissionItem();
  const q = QS();
  const done = q.m && q.m.done;
  app.innerHTML = `
    <div class="card" style="border-color:var(--accent)">
      <h2>🗣️ Le quotidien — la darija qu’on parle</h2>
      <div class="sub mt">Duolingo t’apprend l’arabe des journaux. Ici c’est l’autre langue : celle du café,
      du taxi et des messages. <b style="color:var(--txt)">Une expression figée ne se place jamais sans son déclencheur</b> —
      alors chacune porte la situation exacte qui l’appelle.</div>
    </div>

    ${c ? `
    <div class="card" style="border-color:${done ? '#4ec97e55' : 'var(--accent)'}">
      <div class="qmeta"><span style="font-weight:800;color:var(--txt)">🎯 À placer aujourd’hui</span><span>${c.scIc} ${esc(c.scT)}</span></div>
      <div class="center" style="margin:10px 0 4px">
        <div class="ar" style="font-size:30px">${c.it.ar}</div>
        <div style="font-size:19px;font-weight:800;color:var(--accent);margin-top:5px">${esc(c.it.az)}</div>
        <div class="sub" style="font-size:12.5px">${esc(c.it.pr)}</div>
        <div style="font-size:15px;font-weight:700;margin-top:7px">${esc(c.it.fr)}</div>
      </div>
      <div class="expl">${Qbidi(c.it.quand)}</div>
      ${c.it.rep ? `<div class="sub mt">↩︎ On te répondra <b style="color:var(--txt)">${esc(c.it.rep.az)}</b> <span class="ar">${c.it.rep.ar}</span> — ${esc(c.it.rep.fr)}</div>` : ''}
      <div class="center"><button class="spk" onclick="Qspeak('m')">🔊</button></div>
      ${Qdec(c.it.az) ? `<button class="btn sec" id="decbM" style="font-size:13px;padding:9px" onclick="QtoggleDec('M')">🔍 Décomposer</button>
        <div id="decM" hidden>${QdecHtml(c.it.az)}</div>` : ''}
      ${done
        ? `<div class="expl center" style="border-color:var(--good)">✅ Sortie dans la vraie vie aujourd’hui.</div>
           <button class="btn ghost mt" onclick="QmissionAutre()">Tirer une autre expression</button>`
        : `<button class="btn" onclick="QmissionPlacee()">✅ Je l’ai placée pour de vrai</button>
           <button class="btn ghost mt" onclick="QmissionAutre()">Pas l’occasion aujourd’hui — une autre</button>`}
      <div class="sub center mt" style="font-size:11.5px">Hors séance : ça ne compte pas dans ton Jour, ça compte dans ta vie.</div>
    </div>` : ''}

    <div class="card">
      <div class="row2">
        <div><div class="logo" style="font-size:22px">${QexprPlacees()}</div><div class="sub">expressions placées</div></div>
        <div><div class="logo" style="font-size:22px">${Qplacedtotal()}</div><div class="sub">fois dans la vraie vie</div></div>
      </div>
      ${q.journal.length ? `<button class="btn ghost mt" onclick="QopenJournal()">Voir le journal</button>` : `<div class="sub mt">Le compteur ne bouge qu’en sortant une phrase à quelqu’un. C’est le seul chiffre honnête de l’app.</div>`}
    </div>

    <div class="card"><h2 style="font-size:14px">🎬 Les scènes</h2>
      <div class="sub">Chaque scène = ce qu’on dit vraiment, dans l’ordre où ça arrive.</div></div>
    ${QUOT.scenes.map((sc, i) => `<button class="tile" onclick="QopenScene(${i})">
      <div class="ic">${sc.ic}</div>
      <div class="body"><div class="t">${esc(sc.t)}</div><div class="d">${esc(sc.sous)} · ${sc.items.length} expressions</div></div>
      <div class="badge ${QsceneVue(i) ? '' : 'zero'}">${QsceneVue(i)}/${sc.items.length}</div></button>`).join('')}

    <button class="tile" onclick="QopenMots()">
      <div class="ic">🔩</div>
      <div class="body"><div class="t">Les petits mots</div><div class="d">Les ${QUOT.mots.length} outils qui tiennent les phrases</div></div>
      <div class="badge zero">${QUOT.mots.length}</div></button>

    <button class="tile" onclick="QopenRacines()">
      <div class="ic">🌱</div>
      <div class="body"><div class="t">Les racines</div><div class="d">Trois consonnes = une idée, et dix mots d’un coup</div></div>
      <div class="badge zero">${window.ATELIER ? ATELIER.racines.length : 0}</div></button>

    <button class="tile" onclick="QopenEmprunts()">
      <div class="ic">🎁</div>
      <div class="body"><div class="t">Déjà dans ta bouche</div><div class="d">Les mots français qui viennent de l’arabe</div></div>
      <div class="badge zero">${window.ATELIER ? ATELIER.emprunts.length : 0}</div></button>

    <button class="tile" onclick="QopenCles()">
      <div class="ic">🔑</div>
      <div class="body"><div class="t">Lire la prononciation</div><div class="d">Ce que valent 3, 7, 9, kh et gh</div></div>
      <div class="badge zero">5</div></button>

    ${TTS_NOTE}`;
}
function QsceneVue(i) {
  const q = QS(), sc = QUOT.scenes[i];
  let n = 0; sc.items.forEach((it, k) => { if (q.vu[sc.id + ':' + k]) n++; });
  return n;
}

/* ---------- la voix : on ne met jamais de texte dans un attribut ---------- */
let QSPK = { m: null, s: null };
function Qspeak(kind, k) {
  if (kind === 'm') { const c = QmissionItem(); if (c) speak(c.it.ar); return; }
  if (kind === 's' && QSC) { const it = QUOT.scenes[QSC].items[k]; if (it) speak(it.ar); return; }
  if (kind === 'w') { const m = QUOT.mots[k]; if (m) speak(m.ar); return; }
  if (kind === 'r' && QSC) { const it = QUOT.scenes[QSC].items[k]; if (it && it.rep) speak(it.rep.ar); return; }
  if (kind === 'rac' && QRAC != null) { const m = ATELIER.racines[QRAC].mots[k]; if (m) speak(m.ar); return; }
}

/* ---------- une scène ---------- */
let QSC = null, QRAC = null;
function QopenScene(i) {
  QSC = i; const sc = QUOT.scenes[i], q = QS();
  sc.items.forEach((it, k) => { q.vu[sc.id + ':' + k] = 1;
    if (typeof bqAdd === 'function') bqAdd('q:' + sc.id + ':' + k, true); });
  save();
  window.scrollTo(0, 0);
  app.innerHTML = `
    <div class="qmeta"><span>${sc.ic} ${esc(sc.t)}</span><span>${sc.items.length} expressions</span></div>
    <div class="card" style="border-color:var(--accent)">
      <h2 style="font-size:16px">${esc(sc.sous)}</h2>
      <div class="sub mt">${Qbidi(sc.pourquoi)}</div>
    </div>
    ${sc.items.map((it, k) => `
      <div class="fex" style="border-color:var(--line)">
        <div class="fa ar">${it.ar}</div>
        <div class="ft" style="color:var(--accent)">${esc(it.az)}
          <button class="spk sm" onclick="Qspeak('s',${k})">🔊</button></div>
        <div class="ff" style="font-size:12.5px;color:var(--dim)">prononce : ${esc(it.pr)}</div>
        <div style="font-weight:700;font-size:14.5px;margin-top:3px">${esc(it.fr)}</div>
        <div class="fn"><b style="color:var(--accent)">Quand :</b> ${Qbidi(it.quand)}</div>
        ${it.rep ? `<div class="fn" style="border-top:none;padding-top:2px">↩︎ <b style="color:var(--txt)">On te répond :</b>
          <span class="ar">${it.rep.ar}</span> · ${esc(it.rep.az)} — ${esc(it.rep.fr)}
          <button class="spk sm" onclick="Qspeak('r',${k})">🔊</button></div>` : ''}
        ${it.note ? `<div class="fn" style="border-top:none;padding-top:2px">💡 ${Qbidi(it.note)}</div>` : ''}
        ${Qdec(it.az) ? `<button class="btn sec" id="decb${k}" style="font-size:13px;padding:9px" onclick="QtoggleDec(${k})">🔍 Décomposer</button>
          <div id="dec${k}" hidden>${QdecHtml(it.az)}</div>` : ''}
      </div>`).join('')}
    <button class="btn" onclick="QstartDrill(${i})">M’entraîner sur cette scène</button>
    <button class="btn sec" onclick="QmissionDepuis(${i})">🎯 Prendre une de ces phrases en mission</button>
    <button class="btn ghost mt" onclick="setView('quotidien')">← Retour</button>`;
}
function QmissionDepuis(i) {
  const sc = QUOT.scenes[i], q = QS();
  const cand = Qshuf(sc.items.map((it, k) => sc.id + ':' + k).filter(id => !q.placed[id]));
  const id = cand.length ? cand[0] : sc.id + ':0';
  q.m = { date: todayStr(), id, done: false };
  save(); toast('🎯 Mission du jour changée');
  setView('quotidien');
}

/* ---------- les petits mots ---------- */
function QopenMots() {
  window.scrollTo(0, 0);
  app.innerHTML = `
    <div class="qmeta"><span>🔩 Les petits mots</span><span>${QUOT.mots.length}</span></div>
    <div class="card" style="border-color:var(--accent)">
      <h2 style="font-size:16px">Les outils, pas le vocabulaire</h2>
      <div class="sub mt">Ces mots-là ne se traduisent pas tout seuls : ils tiennent la phrase autour d’eux.
      Chacun vient donc avec un exemple — <b style="color:var(--txt)">un mot-outil sans exemple ne sert à rien</b>.</div>
    </div>
    ${QUOT.mots.map((m, k) => `
      <div class="fex">
        <div style="display:flex;align-items:baseline;gap:9px">
          <span class="ar" style="font-size:24px">${m.ar}</span>
          <b style="color:var(--accent);font-size:15px">${esc(m.az)}</b>
          <span class="sub" style="font-size:12px">${esc(m.pr)}</span>
          <button class="spk sm" onclick="Qspeak('w',${k})" style="margin-left:auto">🔊</button>
        </div>
        <div style="font-weight:700;font-size:14.5px;margin-top:4px">${esc(m.fr)}</div>
        <div class="ff" style="margin-top:3px">${Qbidi(m.role)}</div>
        <div class="fn"><span class="ar">${m.ex.ar}</span> · <b style="color:var(--accent)">${esc(m.ex.az)}</b> — ${esc(m.ex.fr)}</div>
      </div>`).join('')}
    <button class="btn ghost mt" onclick="setView('quotidien')">← Retour</button>`;
}

/* ---------- la légende de prononciation ---------- */
function QopenCles() {
  window.scrollTo(0, 0);
  app.innerHTML = `
    <div class="qmeta"><span>🔑 Lire la prononciation</span><span>5 symboles</span></div>
    <div class="card" style="border-color:var(--accent)">
      <h2 style="font-size:16px">Cinq symboles, et tu lis tout le module</h2>
      <div class="sub mt">La colonne « prononce » s’écrit à la française : <i>ou</i> se lit ou, <i>ch</i> se lit ch.
      Restent cinq sons que le français n’écrit pas — les voici, avec ce que tu sais déjà faire.</div>
    </div>
    ${QUOT.cles.map(c => `<div class="ztab">
      <div class="num">${esc(c.s)}</div>
      <div class="g ar">${c.ar}</div>
      <div class="d"><b>${esc(c.t)}</b><small>${Qbidi(c.d)}</small></div>
    </div>`).join('')}
    <div class="card mt sub">Une majuscule dans l’arabizi (S, T, D) marque une consonne <b style="color:var(--txt)">emphatique</b> :
    la langue se creuse et les voyelles autour s’assombrissent. <b style="color:var(--accent)">Sif</b> صيف (l’été) n’est pas
    <b style="color:var(--accent)">sif</b> سيف (l’épée).</div>
    <button class="btn ghost mt" onclick="setView('quotidien')">← Retour</button>`;
}

/* ---------- le journal ---------- */
function QopenJournal() {
  const q = QS(), corpus = QUOT.corpus();
  window.scrollTo(0, 0);
  app.innerHTML = `
    <div class="qmeta"><span>📔 Journal</span><span>${Qplacedtotal()} sorties</span></div>
    <div class="card" style="border-color:var(--accent)">
      <h2 style="font-size:16px">Ce que tu as vraiment dit</h2>
      <div class="sub mt">Pas ce que tu as révisé : ce que tu as sorti à quelqu’un. C’est la seule liste qui prédit
      si la darija va entrer dans ta vie.</div>
    </div>
    ${q.journal.map(j => {
      const c = corpus.find(x => x.id === j.id);
      if (!c) return '';
      return `<div class="vrow"><span class="vg ar">${c.it.ar}</span>
        <span class="vfr">${esc(c.it.az)}<div class="sub" style="font-weight:600">${esc(c.it.fr)}</div></span>
        <span class="vb" style="font-size:11px;color:var(--muted)">${esc(j.date.slice(5))}</span></div>`;
    }).join('') || '<div class="card sub">Rien encore.</div>'}
    <button class="btn ghost mt" onclick="setView('quotidien')">← Retour</button>`;
}

/* ============================================================
   LE DRILL — quatre types de question, pas un seul
   Un quiz qui ne demande que « que veut dire X ? » entraîne la
   reconnaissance et rien d'autre. Les types tournent donc, et le
   plus important est le type 3 : on donne la SITUATION, il faut
   trouver la phrase. C'est exactement le geste de la vraie vie.
   ============================================================ */
/* ============================================================
   L'ATELIER — décomposer une expression (modèle Hanly)
   Une expression figée n'est pas un bloc : c'est un assemblage.
   On montre les pièces dans l'ORDRE DE LECTURE ARABE (de droite
   à gauche), numérotées — en colonne, parce qu'une rangée aurait
   rejoué le bug bidi de l'Atelier d'écriture : la ligne s'affiche
   de gauche à droite et le numéro 1 se retrouve du mauvais côté.
   ============================================================ */
function Qdec(az, ar) { return (window.ATELIER && ATELIER.find(az, ar)) || null; }
function QracIdx(r) { return (window.ATELIER ? ATELIER.racines.findIndex(x => x.r === r) : -1); }

function QdecHtml(az, ar) {
  const d = Qdec(az, ar); if (!d) return '';
  const pieces = d.m.map((p, i) => `
    <div class="piece">
      <span class="pn">${i + 1}</span>
      <span class="pa ar">${p.ar}</span>
      <span class="pb"><b>${esc(p.pr)}</b><small>${esc(p.fr)}</small></span>
      ${p.r ? `<span class="rac ar">${p.r}</span>` : ''}
    </div>`).join('');
  /* une racine sans fiche reste affichée — elle informe même sans
     famille à ouvrir ; seule la version cliquable change. */
  const racs = (d.r || []).map(r => { const i = QracIdx(r);
    return i < 0 ? `<span class="rac ar">${r}</span>`
                 : `<button class="rac ar" onclick="QopenRacine(${i})">${r}</button>`; }).join(' ');
  return `<div class="dec">
    <div class="declab">Les pièces, dans l’ordre de lecture (droite → gauche)</div>
    ${pieces}
    ${d.lit && d.lit !== '—' ? `<div class="lit">Mot à mot : <b>${esc(d.lit)}</b></div>` : ''}
    ${racs ? `<div class="mt" style="font-size:12.5px;color:var(--muted)">Racines : ${racs} <span style="font-size:11px">— touche pour voir la famille</span></div>` : ''}
    ${d.mnemo ? `<div class="expl" style="border-color:var(--blue)">🧠 ${Qbidi(d.mnemo)}</div>` : ''}
    ${d.pont ? `<div class="expl" style="border-color:var(--good)">🇫🇷 ${Qbidi(d.pont)}</div>` : ''}
    ${d.sur === false ? `<div class="fn" style="color:var(--accent)">⚠︎ Étymologie discutée : ce qui précède est l’hypothèse la plus courante, pas un fait établi.</div>` : ''}
  </div>`;
}
function QtoggleDec(k) {
  const el = document.getElementById('dec' + k), b = document.getElementById('decb' + k);
  if (!el) return;
  el.hidden = !el.hidden;
  if (b) b.textContent = el.hidden ? '🔍 Décomposer' : '▲ Replier';
}

/* ---------- les racines ---------- */
function QopenRacines() {
  window.scrollTo(0, 0);
  app.innerHTML = `
    <div class="qmeta"><span>🌱 Les racines</span><span>${ATELIER.racines.length}</span></div>
    <div class="card" style="border-color:var(--accent)">
      <h2 style="font-size:16px">Trois consonnes = une idée</h2>
      <div class="sub mt">C’est l’économie de l’arabe, et elle n’a pas d’équivalent en français.
      Prends <b class="ar" style="color:var(--blue)">ك ت ب</b> (k-t-b), l’idée d’écrire. Coulée dans des moules,
      elle donne <b>ktab</b> كتاب (livre), <b>katib</b> كاتب (écrivain), <b>mektab</b> مكتب (bureau),
      <b>mektaba</b> مكتبة (bibliothèque), <b>mektub</b> مكتوب (ce qui est écrit → le destin).
      <b style="color:var(--txt)">Une racine apprise, c’est dix mots désamorcés.</b></div>
      <div class="sub mt">Le module 📜 Fuṣḥā va plus loin sur les moules eux-mêmes (salle ⚙️ La machine).
      Ici, on reste sur les racines que tu croises déjà en parlant.</div>
    </div>
    ${ATELIER.racines.map((x, i) => `<button class="tile" onclick="QopenRacine(${i})">
      <div class="ic ar" style="font-size:17px;letter-spacing:1px">${x.r}</div>
      <div class="body"><div class="t">${esc(x.idee)}</div><div class="d">${esc(x.pr)} · ${x.mots.length} mots</div></div>
      <div class="badge zero">${x.mots.length}</div></button>`).join('')}
    <button class="btn ghost mt" onclick="setView('quotidien')">← Retour</button>`;
}
function QopenRacine(i) {
  QRAC = i;
  const x = ATELIER.racines[i];
  window.scrollTo(0, 0);
  app.innerHTML = `
    <div class="qmeta"><span>🌱 Racine</span><span>${esc(x.pr)}</span></div>
    <div class="card" style="border-color:var(--blue)">
      <div class="center"><div class="ar" style="font-size:46px;color:var(--blue);letter-spacing:6px">${x.r}</div>
      <div style="font-size:17px;font-weight:800;margin-top:4px">${esc(x.idee)}</div></div>
    </div>
    ${x.mots.map((m, k) => `<div class="vrow">
      <span class="vg ar">${m.ar}</span>
      <span class="vfr">${esc(m.az)}<div class="sub" style="font-weight:600">${esc(m.fr)}</div></span>
      <button class="spk sm" onclick="Qspeak('rac',${k})">🔊</button></div>`).join('')}
    ${x.pont ? `<div class="expl" style="border-color:var(--good)">🇫🇷 ${Qbidi(x.pont)}</div>` : ''}
    ${x.note ? `<div class="expl" style="border-color:var(--blue)">🧠 ${Qbidi(x.note)}</div>` : ''}
    <button class="btn ghost mt" onclick="QopenRacines()">← Toutes les racines</button>`;
}

/* ---------- l'arabe déjà dans sa bouche ---------- */
function QopenEmprunts() {
  window.scrollTo(0, 0);
  app.innerHTML = `
    <div class="qmeta"><span>🎁 Déjà dans ta bouche</span><span>${ATELIER.emprunts.length}</span></div>
    <div class="card" style="border-color:var(--accent)">
      <h2 style="font-size:16px">Tu parles arabe depuis l’enfance</h2>
      <div class="sub mt">Le français a emprunté des centaines de mots à l’arabe, surtout par l’Espagne, l’Italie
      et les sciences médiévales. Ce ne sont pas des curiosités : ce sont des mots que tu possèdes déjà,
      avec leur forme arabe à deux doigts de la tienne.</div>
    </div>
    ${ATELIER.emprunts.map(e => `<div class="fex">
      <div style="display:flex;align-items:baseline;gap:9px">
        <b style="font-size:16px">${esc(e.fr)}</b>
        <span style="color:var(--muted)">←</span>
        <span class="ar" style="font-size:22px;color:var(--accent)">${e.ar}</span>
        <b style="color:var(--accent);font-size:13px">${esc(e.az)}</b>
      </div>
      <div class="ff" style="margin-top:3px">${esc(e.via)}</div>
    </div>`).join('')}
    <button class="btn ghost mt" onclick="setView('quotidien')">← Retour</button>`;
}

let QD = null;
function QcorpusAutres(scId) {
  return QUOT.corpus().filter(c => c.sc !== scId);
}
function QstartDrill(i) {
  const sc = QUOT.scenes[i];
  const pool = sc.items.map((it, k) => ({ id: sc.id + ':' + k, it }));
  const dehors = QcorpusAutres(sc.id);
  const avecRep = pool.filter(p => p.it.rep);
  const n = Math.min(8, pool.length + avecRep.length);
  const base = Qshuf(pool);
  const qs = [];
  base.forEach((p, k) => {
    if (qs.length >= n) return;
    /* rotation des types : produire · reconnaître · situation · situation */
    const t = ['fr2ar', 'ar2fr', 'quand', 'quand'][k % 4];
    qs.push(QmakeQ(t, p, pool, dehors));
  });
  /* les répliques rituelles ferment la série : savoir répondre vaut
     autant que savoir dire. */
  Qshuf(avecRep).slice(0, 2).forEach(p => { if (qs.length < n + 2) qs.push(QmakeQ('rep', p, pool, dehors)); });
  QD = { sc: i, qs, k: 0, correct: 0, answered: false };
  window.scrollTo(0, 0);
  QrenderDrill();
}
function QmakeQ(type, p, pool, dehors) {
  const voisins = Qshuf(pool.filter(x => x.id !== p.id)).slice(0, 2).map(x => x.it);
  const intrus = Qshuf(dehors).slice(0, 3 - voisins.length).map(x => x.it);
  let wrong = voisins.concat(intrus);
  if (wrong.length < 3) wrong = wrong.concat(Qshuf(pool.filter(x => x.id !== p.id)).slice(0, 3 - wrong.length).map(x => x.it));
  if (type === 'rep') {
    const reps = Qshuf(QUOT.corpus().filter(c => c.it.rep && c.it.rep.az !== p.it.rep.az)).slice(0, 3).map(c => c.it.rep);
    const opts = Qshuf([p.it.rep].concat(reps));
    return { type, it: p.it, opts, correct: opts.indexOf(p.it.rep) };
  }
  const opts = Qshuf([p.it].concat(wrong));
  return { type, it: p.it, opts, correct: opts.indexOf(p.it) };
}
const QLAB = {
  fr2ar: ['Comment on le dit ?', 'produire'],
  ar2fr: ['Ça veut dire quoi ?', 'reconnaître'],
  quand: ['Dans cette situation, tu dis quoi ?', 'placer'],
  rep: ['On te répond quoi ?', 'répliquer']
};
/* ⚠️ Le type « placer » montre le déclencheur et demande la phrase.
   Or plusieurs déclencheurs CITENT l'expression pour l'expliquer
   (« Doublé — wakha wakha — il veut dire… »). La question donnait
   donc sa propre réponse. On masque, dans l'énoncé seulement, la
   bonne réponse : son arabizi, son script arabe, et chacun de leurs
   mots d'au moins trois signes. */
function QmaskQuand(txt, it) {
  const cibles = [];
  const az = (it.az || '').replace(/[?!.…\s]+$/, '').trim();
  if (az) cibles.push(az);
  az.split(/\s+/).forEach(w => { const c = w.replace(/[^\w\u00C0-\u017F]/g, ''); if (c.length >= 3) cibles.push(c); });
  if (it.ar) cibles.push(it.ar);
  (it.ar || '').split(/\s+/).forEach(w => { if (w.length >= 3) cibles.push(w); });
  let out = txt;
  cibles.sort((a, b) => b.length - a.length).forEach(c => {
    const esq = c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const lat = /^[\w]/.test(c) && /[\w]$/.test(c);
    /* 4 signes ou plus : on mange aussi les affixes (n3ayet, meskina,
       zwina) — c'est là que la réponse fuyait. En dessous, frontière
       de mot stricte, sinon « men » effacerait « Extrêmement ». */
    const pat = !lat ? esq : (c.length >= 4 ? '[\\w]*' + esq + '[\\w]*' : '\\b' + esq + '\\b');
    out = out.replace(new RegExp(pat, 'gi'), '___');
  });
  return out.replace(/(?:___[\s,.;:·—-]*){2,}/g, '___ ');
}
function QrenderDrill() {
  if (QD.k >= QD.qs.length) return QfinishDrill();
  const q = QD.qs[QD.k], sc = QUOT.scenes[QD.sc];
  QD.answered = false;
  let prompt = '';
  if (q.type === 'fr2ar') prompt = `<div style="font-size:21px;font-weight:800">${esc(q.it.fr)}</div>`;
  else if (q.type === 'ar2fr') prompt = `<div class="ar" style="font-size:28px">${q.it.ar}</div>
    <div style="font-size:17px;font-weight:800;color:var(--accent);margin-top:3px">${esc(q.it.az)}</div>`;
  else if (q.type === 'quand') prompt = `<div class="expl" style="text-align:left">${Qbidi(QmaskQuand(q.it.quand, q.it))}</div>`;
  else prompt = `<div class="ar" style="font-size:26px">${q.it.ar}</div>
    <div style="font-size:16px;font-weight:800;color:var(--accent)">${esc(q.it.az)}</div>
    <div class="sub">${esc(q.it.fr)}</div>`;

  const optHtml = q.opts.map((o, k) => {
    const body = (q.type === 'ar2fr')
      ? esc(o.fr)
      : `<b style="color:var(--accent)">${esc(o.az)}</b> <span class="ar" style="color:var(--muted)">${o.ar}</span>`;
    return `<button class="opt" onclick="QanswerDrill(${k})">${body}</button>`;
  }).join('');

  app.innerHTML = `
    <div class="qmeta"><span>${sc.ic} ${esc(sc.t)} · ${QLAB[q.type][1]}</span><span>${QD.k + 1}/${QD.qs.length}</span></div>
    <div class="pbar mb"><i style="width:${QD.k / QD.qs.length * 100}%"></i></div>
    <div class="theme" style="text-align:center;font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.09em;font-weight:800">${esc(QLAB[q.type][0])}</div>
    <div class="center" style="margin:8px 0 16px">${prompt}</div>
    <div id="qopts">${optHtml}</div>
    <div id="qafter"></div>
    <div class="mt"><button class="btn ghost" onclick="QquitDrill()">Quitter</button></div>`;
}
function QanswerDrill(k) {
  if (QD.answered) return;
  QD.answered = true;
  const q = QD.qs[QD.k], ok = k === q.correct;
  document.querySelectorAll('#qopts .opt').forEach((b, i) => {
    b.setAttribute('disabled', '');
    if (i === q.correct) b.classList.add('good'); else if (i === k) b.classList.add('bad'); else b.classList.add('dim');
  });
  if (ok) QD.correct++;
  const bon = q.opts[q.correct];
  speak(bon.ar);
  const last = QD.k === QD.qs.length - 1;
  document.getElementById('qafter').innerHTML = `
    <div class="expl ${ok ? '' : 'warn'}">${ok ? '✅ ' : '❌ '}<b>${esc(bon.az)}</b> <span class="ar">${bon.ar}</span> — ${esc(bon.fr)}
    ${q.type !== 'quand' && q.it.quand ? `<div class="sub mt" style="font-size:12.5px">${Qbidi(q.it.quand)}</div>` : ''}</div>
    <button class="btn mt" onclick="${last ? 'QfinishDrill()' : 'QnextDrill()'}">${last ? 'Résultat' : 'Suivant'}</button>`;
}
function QnextDrill() { QD.k++; QrenderDrill(); }
function QquitDrill() { setView('quotidien'); }
function QfinishDrill() {
  const pct = QD.qs.length ? Math.round(QD.correct / QD.qs.length * 100) : 100;
  const i = QD.sc, sc = QUOT.scenes[i];
  if (QD.correct >= Math.ceil(QD.qs.length * 0.6)) addXp(15);
  app.innerHTML = `<div class="card big"><div class="em">${sc.ic}</div>
    <div class="score" style="color:${pct >= 60 ? 'var(--good)' : 'var(--accent)'}">${pct}%</div>
    <div class="lab">${QD.correct}/${QD.qs.length}</div>
    <div class="mt sub">Savoir la phrase et la sortir au bon moment sont deux choses.
    La deuxième se travaille dehors : prends-en une en <b style="color:var(--txt)">mission du jour</b>.</div></div>
    <button class="btn" onclick="QmissionDepuis(${i})">🎯 En prendre une en mission</button>
    <button class="btn sec" onclick="QstartDrill(${i})">Refaire</button>
    <button class="btn ghost mt" onclick="setView('quotidien')">← Retour</button>`;
}
