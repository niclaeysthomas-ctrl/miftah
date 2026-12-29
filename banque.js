/* ============================================================
   MIFTAH — LA BANQUE
   Sa demande (2026-12-27), après avoir fait le Jour 1 :
   « il y a trop de mots, autant les mettre dans une banque dans
   laquelle je fais des séries où ils reviennent, mais à MON
   rythme ».

   Donc trois règles, et elles priment sur tout le reste :
     1. AUCUN quota imposé. La banque n'affiche jamais « il te
        reste X » ni « en retard ». Elle dit ce qui est prêt, et
        c'est lui qui décide s'il y va.
     2. Elle se construit toute seule : tout ce qu'une séance ou
        une scène lui a présenté y tombe. Il peut aussi déposer
        à la main.
     3. Chaque carte se décompose (l'Atelier) : salam 3likum
        n'est pas un bloc, c'est salam + 3la + kum.

   L'ancien moteur SRS des MOTS reste intact dessous — la banque
   ne le remplace pas, elle l'englobe et lui ajoute les phrases.
   ============================================================ */
'use strict';

function BQ() {
  if (!S.bq) S.bq = { c: {}, seeded: false, taille: 10, rythme: 3, blocs: {} };
  const b = S.bq;
  if (!b.c) b.c = {};
  if (!b.blocs) b.blocs = {};
  if (!b.taille) b.taille = 10;
  if (!b.rythme) b.rythme = 3;
  return b;
}
/* Le rythme pilote AUSSI le reste de l'app : nouvelles cartes du
   jour et taille d'un passage de découverte dans Parler. */
function newPerDay() { return BQ().rythme; }

/* ---------- le stock possible, toutes sources confondues ---------- */
let BQ_ALL = null;
function bqAll() {
  if (BQ_ALL) return BQ_ALL;
  const out = [], vu = {};
  const push = o => {
    const k = (window.ATELIER ? ATELIER.norm(o.az) : (o.az || '').toLowerCase());
    if (!k || vu[k]) return; vu[k] = 1; out.push(o);
  };
  /* Le Quotidien d'abord : ses entrées portent la prononciation. */
  if (window.QUOT) QUOT.scenes.forEach(sc => sc.items.forEach((it, k) =>
    push({ id: 'q:' + sc.id + ':' + k, az: it.az, fr: it.fr, ar: it.ar, pr: it.pr, th: sc.t, src: 'Quotidien' })));
  /* Les blocs ont été scindés : on adresse chaque item par son bloc
     D'ORIGINE (src) et son décalage (off), pour qu'une révision déjà
     faite ne soit pas perdue par le découpage. */
  if (window.BLOCS) BLOCS.forEach(b => {
    const base = b.src || b.id, off = b.off || 0;
    (b.items || []).forEach((x, k) => push({ id: 'b:' + base + ':' + (off + k), az: x.az, fr: x.fr, ar: x.ar, th: b.t, src: 'Parler' }));
    (b.slots || []).forEach((sl, k) => sl.full && push({ id: 'bs:' + base + ':' + (off + k), az: sl.full.az, fr: sl.fr, ar: sl.full.ar, th: b.t, src: 'Parler' }));
    if (b.neg) push({ id: 'bn:' + base, az: b.neg.az, fr: b.neg.fr, ar: b.neg.ar, th: b.t, src: 'Parler' });
  });
  if (window.MOTS) MOTS.forEach((m, i) =>
    push({ id: 'm:' + i, az: m[0], fr: m[1], ar: m[2], th: m[3], src: 'Socle', mi: i }));
  BQ_ALL = out;
  return out;
}
function bqById(id) { return bqAll().find(x => x.id === id) || null; }
function bqIn(id) { return !!BQ().c[id]; }
function bqCount() { return Object.keys(BQ().c).length; }
/* Combien d'items d'un bloc sont déjà passés en banque — sert à
   montrer, dans Parler, ce qui reste à ouvrir. */
function bqBlocVu(b) {
  const base = b.src || b.id, off = b.off || 0, n = (b.items || b.slots || []).length;
  let v = 0;
  for (let k = 0; k < n; k++) if (bqIn('b:' + base + ':' + (off + k)) || bqIn('bs:' + base + ':' + (off + k))) v++;
  if (b.neg && bqIn('bn:' + base)) v++;
  return v;
}

/* ---------- dépôt ---------- */
function bqAdd(id, silent) {
  const b = BQ(); if (b.c[id]) return false;
  b.c[id] = { e: 2.5, i: 0, d: 0, r: 0, n: Date.now() };
  if (!silent) save();
  return true;
}
/* Rétro-remplissage : il ne part pas de zéro. Tout ce qu'il a déjà
   vu ailleurs dans l'app entre dans la banque au premier passage. */
function bqSeed() {
  const b = BQ(); if (b.seeded) return;
  let n = 0;
  bqAll().forEach(o => {
    let deja = false;
    if (o.src === 'Socle' && S.cards[o.mi] && S.cards[o.mi].introduced) deja = true;
    if (o.src === 'Quotidien' && S.quot && S.quot.vu && S.quot.vu[o.id.slice(2)]) deja = true;
    if (deja && bqAdd(o.id, true)) n++;
  });
  b.seeded = true; save();
  if (n) toast('🏦 ' + n + ' déjà en banque');
}
/* Appelé par les autres modules quand ils présentent quelque chose. */
function bqDepose(az, ar) {
  const k = window.ATELIER ? ATELIER.norm(az) : (az || '').toLowerCase();
  const o = bqAll().find(x => (window.ATELIER ? ATELIER.norm(x.az) : x.az.toLowerCase()) === k);
  if (o) return bqAdd(o.id);
  return false;
}

/* ---------- l'état d'une carte ---------- */
function bqReady() { const now = Date.now(), b = BQ(), o = []; for (const id in b.c) if (b.c[id].r > 0 && b.c[id].d <= now) o.push(id); return o; }
function bqFresh() { const b = BQ(), o = []; for (const id in b.c) if (!b.c[id].r) o.push(id); return o; }
function bqRate(id, q) {
  const b = BQ(), c = b.c[id] || { e: 2.5, i: 0, d: 0, r: 0, n: Date.now() };
  if (q === 0) { c.e = Math.max(1.3, c.e - .2); c.i = 0; c.d = Date.now() + 60000; }
  else {
    c.i = c.i < 1 ? (q === 3 ? 4 : 1) : Math.round(c.i * (q === 1 ? 1.2 : q === 2 ? c.e : c.e * 1.3));
    if (q === 1) c.e = Math.max(1.3, c.e - .15);
    if (q === 3) c.e += .15;
    c.d = Date.now() + Math.max(1, c.i) * DAY;
  }
  c.r++; b.c[id] = c; addXp(q === 0 ? 1 : 3); save();
}
function bqNextLbl(id, q) {
  const c = BQ().c[id] || { e: 2.5, i: 0 };
  if (q === 0) return '<1 j';
  const i = c.i < 1 ? (q === 3 ? 4 : 1) : Math.round(c.i * (q === 1 ? 1.2 : q === 2 ? c.e : c.e * 1.3));
  return Math.max(1, i) + ' j';
}

/* ---------- la vue ---------- */
function renderBanque() {
  bqSeed();
  const b = BQ(), n = bqCount(), ready = bqReady().length, fresh = bqFresh().length;
  const dispo = bqAll().length - n;
  const T = [5, 10, 20, 0];
  app.innerHTML = `
    <div class="card" style="border-color:var(--accent)">
      <h2>🏦 Ta banque</h2>
      <div class="sub mt">Pas de quota, pas de retard : <b style="color:var(--txt)">tu choisis la taille de la série
      et tu la lances quand tu veux</b>. Ce qui est dedans revient tout seul, à l’espacement qui convient à chaque mot.</div>
    </div>

    <div class="card">
      <div class="row2">
        <div><div class="logo" style="font-size:26px">${n}</div><div class="sub">mots et phrases en banque</div></div>
        <div><div class="logo" style="font-size:26px;color:var(--blue)">${ready}</div><div class="sub">prêts à revenir</div></div>
      </div>
      ${n ? `<div class="pbar mt"><i style="width:${Math.round(n / bqAll().length * 100)}%"></i></div>
      <div class="sub center" style="font-size:11.5px;margin-top:5px">${n} sur ${bqAll().length} disponibles dans l’app</div>` : ''}
    </div>

    <div class="card">
      <h2 style="font-size:14px">Ta série</h2>
      <div class="sub">Combien de cartes, maintenant ?</div>
      <div class="room2 mt" style="grid-template-columns:repeat(4,1fr)">
        ${T.map(t => `<button class="roomb ${b.taille === t ? 'on' : ''}" onclick="bqTaille(${t})">
          <span style="font-size:17px;font-weight:900">${t || '∞'}</span><span>${t ? 'cartes' : 'tout'}</span></button>`).join('')}
      </div>
      <!-- le bouton plein est celui qui a quelque chose à proposer : un
           bouton doré mais inactif se lit comme l'action principale. -->
      <button class="btn ${ready ? '' : 'sec'} mt" onclick="bqStart('revient')" ${ready ? '' : 'disabled'}>🔁 Ce qui revient${ready ? ` · ${ready}` : ' — rien pour l’instant'}</button>
      <button class="btn ${ready ? 'sec' : ''}" onclick="bqStart('neuf')" ${fresh ? '' : 'disabled'}>🆕 Du neuf en banque${fresh ? ` · ${fresh}` : ' — rien en attente'}</button>
      <button class="btn sec" onclick="bqStart('hasard')" ${n ? '' : 'disabled'}>🎲 Au hasard dans la banque</button>
      ${!ready && !fresh && n ? `<div class="sub center mt" style="font-size:12px">Rien n’est dû — et ce n’est pas un problème.
      Tu peux quand même tirer au hasard, ou déposer de nouveaux mots.</div>` : ''}
    </div>

    <button class="tile" onclick="bqPioche(0)">
      <div class="ic">➕</div>
      <div class="body"><div class="t">Déposer des mots</div><div class="d">${dispo} disponibles, à toi de choisir lesquels</div></div>
      <div class="badge zero">${dispo}</div></button>

    <div class="card">
      <h2 style="font-size:14px">Ton rythme</h2>
      <div class="sub">Nouveaux mots qu’une séance a le droit de t’imposer par jour.
      <b style="color:var(--txt)">C’est ce réglage qui a rendu le Jour 1 trop lourd</b> : il était à 12.</div>
      <div class="room2 mt" style="grid-template-columns:repeat(4,1fr)">
        ${[3, 5, 8, 12].map(r => `<button class="roomb ${b.rythme === r ? 'on' : ''}" onclick="bqRythme(${r})">
          <span style="font-size:17px;font-weight:900">${r}</span><span>par jour</span></button>`).join('')}
      </div>
    </div>

    <button class="tile" onclick="renderMots()">
      <div class="ic">🃏</div>
      <div class="body"><div class="t">Session classique</div><div class="d">L’ancien paquet des ${MOTS.length} mots du socle, inchangé</div></div>
      <div class="badge zero">${learned()}</div></button>
    ${TTS_NOTE}`;
}
function bqTaille(t) { BQ().taille = t; save(); renderBanque(); }
function bqRythme(r) { BQ().rythme = r; save(); toast('⚙️ ' + r + ' nouveaux par jour'); renderBanque(); }

/* ---------- déposer ---------- */
let BQP = 0;
function bqPioche(th) {
  BQP = th;
  const themes = [];
  bqAll().forEach(o => { if (!themes.includes(o.th)) themes.push(o.th); });
  const liste = bqAll().filter(o => o.th === themes[th] && !bqIn(o.id));
  const dedans = bqAll().filter(o => o.th === themes[th] && bqIn(o.id)).length;
  window.scrollTo(0, 0);
  app.innerHTML = `
    <div class="qmeta"><span>➕ Déposer</span><span>${bqCount()} en banque</span></div>
    <div class="card" style="border-color:var(--accent)">
      <h2 style="font-size:16px">${esc(themes[th])}</h2>
      <div class="sub mt">${dedans} déjà en banque · ${liste.length} à déposer.
      Dépose ce que tu veux travailler — rien ne t’y oblige, et rien n’expire.</div>
      ${liste.length ? `<button class="btn mt" onclick="bqAddTheme(${th})">Tout déposer (${liste.length})</button>` : ''}
    </div>
    <div class="card"><div class="sub">Changer de thème</div>
      <div class="mt">${themes.map((t, i) => `<button class="pill ${i === th ? 'warn' : ''}" style="margin:3px 4px 3px 0;border:none"
        onclick="bqPioche(${i})">${esc(t)}</button>`).join('')}</div></div>
    ${liste.map(o => `<button class="vrow" onclick="bqAddOne(${bqAll().indexOf(o)})" style="width:100%;text-align:left">
      <span class="vg ar">${o.ar}</span>
      <span class="vfr">${esc(o.az)}<div class="sub" style="font-weight:600">${esc(o.fr)}</div></span>
      <span class="vb" style="color:var(--accent)">+</span></button>`).join('') || '<div class="card sub">Tout ce thème est déjà en banque.</div>'}
    <button class="btn ghost mt" onclick="setView('mots')">← Retour à la banque</button>`;
}
function bqAddOne(i) { const o = bqAll()[i]; if (o && bqAdd(o.id)) { addXp(1); toast('🏦 ' + o.az); } bqPioche(BQP); }
function bqAddTheme(th) {
  const themes = []; bqAll().forEach(o => { if (!themes.includes(o.th)) themes.push(o.th); });
  let n = 0; bqAll().forEach(o => { if (o.th === themes[th] && bqAdd(o.id, true)) n++; });
  save(); toast('🏦 +' + n); bqPioche(th);
}

/* ---------- la série ---------- */
let B = null;
function bqStart(kind) {
  const b = BQ();
  let ids = kind === 'revient' ? bqReady() : kind === 'neuf' ? bqFresh() : Object.keys(b.c);
  if (!ids.length) { toast('Rien dans cette pile'); return; }
  if (kind === 'revient') ids.sort((x, y) => b.c[x].d - b.c[y].d);   // les plus anciens d'abord
  else ids = ids.sort(() => Math.random() - .5);
  if (b.taille) ids = ids.slice(0, b.taille);
  B = { ids, i: 0, shown: false, dir: 'fr2ar', kind, bons: 0 };
  window.scrollTo(0, 0);
  bqCard();
}
function bqCard() {
  if (B.i >= B.ids.length) return bqEnd();
  const o = bqById(B.ids[B.i]); if (!o) { B.i++; return bqCard(); }
  const neuf = !BQ().c[B.ids[B.i]].r;
  B.dir = Math.random() < .5 ? 'ar2fr' : 'fr2ar';
  B.shown = false;
  const recto = B.dir === 'ar2fr'
    ? `<div class="front" style="font-size:24px">${esc(o.az)}</div><div class="arw ar">${o.ar}</div>`
    : `<div class="front" style="font-size:24px">${esc(o.fr)}</div>`;
  const verso = B.dir === 'ar2fr'
    ? `<div class="back">${esc(o.fr)}</div>`
    : `<div class="back">${esc(o.az)}</div><div class="arw ar" style="margin-top:4px">${o.ar}</div>`;
  app.innerHTML = `
    <div class="qmeta"><span>${neuf ? '🆕' : '🔁'} ${esc(o.th || o.src)}</span><span>${B.i + 1}/${B.ids.length}</span></div>
    <div class="pbar mb"><i style="width:${B.i / B.ids.length * 100}%"></i></div>
    <div class="flash" onclick="bqFlip()">
      <div class="theme">${B.dir === 'ar2fr' ? '🇲🇦 → 🇫🇷' : '🇫🇷 → 🇲🇦'}</div>
      ${recto}
      <div id="bqback" class="hidden">${verso}${o.pr ? `<div class="sub" style="font-size:12.5px;margin-top:4px">${esc(o.pr)}</div>` : ''}</div>
      <div id="bqhint" class="tap">${B.dir === 'ar2fr' ? 'Traduis' : 'Dis-le en darija'} · touche pour révéler</div>
    </div>
    <div id="bqafter"></div>
    <div class="mt"><button class="btn ghost" onclick="setView('mots')">Quitter — la série s’arrête ici, sans pénalité</button></div>`;
}
function bqFlip() {
  if (B.shown) return; B.shown = true;
  const id = B.ids[B.i], o = bqById(id);
  document.getElementById('bqback').classList.remove('hidden');
  document.getElementById('bqhint').classList.add('hidden');
  speak(o.ar);
  const dec = window.ATELIER && ATELIER.find(o.az, o.ar);
  document.getElementById('bqafter').innerHTML = `
    <div class="center"><button class="spk" onclick="bqSpeak()">🔊</button></div>
    ${dec ? `<button class="btn sec" id="decbB" style="font-size:13px;padding:9px" onclick="QtoggleDec('B')">🔍 Décomposer</button>
      <div id="decB" hidden>${QdecHtml(o.az, o.ar)}</div>` : ''}
    <div class="srsrow">
      <button class="again" onclick="bqDo(0)">Encore<small>${bqNextLbl(id, 0)}</small></button>
      <button class="hard" onclick="bqDo(1)">Dur<small>${bqNextLbl(id, 1)}</small></button>
      <button class="good" onclick="bqDo(2)">Bien<small>${bqNextLbl(id, 2)}</small></button>
      <button class="easy" onclick="bqDo(3)">Facile<small>${bqNextLbl(id, 3)}</small></button>
    </div>`;
}
function bqSpeak() { const o = bqById(B.ids[B.i]); if (o) speak(o.ar); }
function bqDo(q) {
  const id = B.ids[B.i];
  bqRate(id, q);
  if (q === 0) B.ids.push(id); else B.bons++;
  S.daily.cards++; save();
  B.i++; bqCard();
}
function bqEncore() { bqStart(B && B.kind ? B.kind : 'hasard'); }
function bqEnd() {
  const n = B.ids.length;
  if (B.bons >= Math.ceil(n * .6)) addXp(10);
  markActDone();
  app.innerHTML = `<div class="card big"><div class="em">🏦</div>
    <div class="score" style="color:var(--good)">${B.bons}</div>
    <div class="lab">cartes passées sur ${n}</div>
    <div class="mt sub">Série finie. <b style="color:var(--txt)">Tu n’as rien en retard</b> — ce qui doit revenir
    reviendra, à son espacement. Tu peux t’arrêter là.</div></div>
    <button class="btn" onclick="bqEncore()">Encore une série</button>
    <button class="btn ghost mt" onclick="setView('mots')">← La banque</button>`;
}
