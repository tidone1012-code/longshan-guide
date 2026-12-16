/* 龍山寺參拜導覽 — 介面與流程（山門 → 3D 地圖 → 路線 → 參拜集章 → 求籤 → 平安符） */
(function () {
  const L = window.LS;
  const KEY = 'ls-guide-v4';
  const freshF = () => ({ set: null, step: 0, stick: null, last: null, streak: 0, taken: false, askFails: 0, cFails: 0, shakes: 0, cPlan: null, failAt: null });
  /* day or night from the local clock, with a rough Taipei sunrise/sunset for the season */
  const autoLight = (d = new Date()) => {
    const doy = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5), c = Math.cos(2 * Math.PI * (doy - 172) / 365);
    const rise = 5.75 - 0.7 * c, set = 17.95 + 0.85 * c, h = d.getHours() + d.getMinutes() / 60;
    return h >= rise && h < set ? 'day' : 'night';
  };
  const fresh = () => ({ light: autoLight(), lang: 'zh', route: null, stamps: [], f: freshF(), cart: {}, order: null, date: null, finished: false, sound: true, amuletOk: false, guolu: false });
  let S = fresh();
  try { const saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved) S = Object.assign(fresh(), saved, { f: Object.assign(freshF(), saved.f || {}) }); } catch (e) {}
  if (S.route && !L.routes[S.route]) { S.route = null; S.stamps = []; }
  if (S.route) S.stamps = S.stamps.filter(id => L.routes[S.route].stops.includes(id));
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  const $ = (s, r = document) => r.querySelector(s);
  const panel = $('#panel');
  const t = (k, v) => { let s = (L.t[S.lang] && L.t[S.lang][k]) ?? L.t.zh[k] ?? k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
  window.LSApp = { t };
  const tx = o => (o && (o[S.lang] ?? o.zh)) || '';
  const R = () => S.route && L.routes[S.route];
  const stops = () => (R() ? R().stops : []);
  const nextStop = () => stops().find(id => !S.stamps.includes(id)) || null;
  const routeDone = () => !!R() && stops().every(id => S.stamps.includes(id));
  /* v28: every route = its stamped stops + the shared ending 求籤 → 解籤 → 平安符 → 觀音爐過爐 */
  const TAIL = () => L.tail || [];
  const planOf = r => r.stops.concat(TAIL().filter(k => k !== 'guolu' || (r === R() && !!S.order)));   // 過爐 only appears after an amulet is bought
  const vBlob = {};   // howto film + music downloaded as blobs (see warmHowto)
  const plan = () => (R() ? planOf(R()) : []);
  // the route chooser always shows the shared 7-stop plan; 過爐 is only an extra step after buying an amulet
  const basePlan = r => r.stops.concat(TAIL().filter(k => k !== 'guolu'));

  /* ---------- keepsake card that grows with every stamp (art: v/card/*.jpg) ----------
     1 = the card you take (logo only) → 川 silhouette → 觀 ink temple → 天 觀音・龍・艋舺 → the route's deity.
     整體 (its own art set): after 天, 媽祖 → 文昌 → 關聖帝君 → 月老 are added at their halls. */
  const LC_AT = { c2: [0.501, 0.563], c3: [0.502, 0.563], c4: [0.506, 0.507], money5: [0.394, 0.345], love5: [0.234, 0.227], study5: [0.658, 0.338], all5: [0.498, 0.247], all6: [0.716, 0.167], all7: [0.297, 0.159], all4: [0.525, 0.514], all8: [0.196, 0.29] };   // centre of each new layer
  const lcSrc = k => `v/card/${k}.jpg`;
  const lcKey = (rid = S.route, list = S.stamps) => {
    const r = rid && L.routes[rid]; if (!r) return 'c1';
    const base = ['sanchuan', 'guanyin', 'tiangong'].filter(k => list.includes(k)).length;
    if (base < 3) return 'c' + (base + 1);
    if (rid === 'all') { const n = ['mazu', 'wenchang', 'guansheng', 'yuelao'].filter(k => list.includes(k)).length; return 'all' + (4 + n); }   // own set (Tổng_mới): 媽祖 → 文昌 → 關公 → 月老, each at its own hall
    return list.includes(r.stops[3]) ? rid + '5' : 'c4';
  };
  const lcLast = (rid = S.route) => (rid === 'all' ? 'all8' : rid ? rid + '5' : 'c1');
  const lcKeys = (rid = S.route) => (rid === 'all' ? ['c1', 'c2', 'c3', 'all4', 'all5', 'all6', 'all7', 'all8'] : ['c1', 'c2', 'c3', 'c4', lcLast(rid)]);
  const lcLine = () => { const r = R(), d = (S.date || new Date().toISOString().slice(0, 10)).replace(/-/g, '.'); return [t('keepTitle'), r ? `${d} · ${tx(r.name)}` : d]; };
  const lcCard = (k, id = 'lcard') => { const [l1, l2] = lcLine(); return `<div class="lc" id="${id}" role="button" tabindex="0" data-act="lcflip" aria-label="${t('lcFlip')}"><div class="lc-in"><div class="lc-face lc-front"><div class="lc-art"><img src="${lcSrc(k)}" alt="${t('keepTitle')}" width="1080" height="1522" decoding="async" data-k="${k}"></div><div class="lc-on"><b>${l1}</b><small>${l2}</small></div></div><div class="lc-face lc-back"><img src="v/card/back.jpg" alt="" width="1080" height="1522" decoding="async"></div></div></div>`; };
  const hasProgress = () => !!(S.stamps.length || (S.f && S.f.step > 0) || S.order || S.guolu);
  function startRoute(rid) {   // fresh start on a route (also used for "start over")
    S.route = rid; S.stamps = []; S.f = freshF(); S.finished = false; S.cart = {}; S.order = null; S.amuletOk = false; S.guolu = false; S.guided = null; S.tips = {}; justArrived = null; current = null;
    S.date = new Date().toISOString().slice(0, 10); save();
    if (location.hash === '#overview') render(); else location.hash = '#overview';
    openHowto();
  }
  /* 小龍 steps in from the right, big, over a softly blurred screen, and tells you where to go next */
  /* 小龍 has many looks and many ways to jump out — a different one at each stop */
  const GD_POSES = ['show', 'wave', 'proud', 'cheer', 'fist', 'smart', 'love', 'laugh', 'party', 'surprise', 'wink', 'wow'];
  const GD_MOVES = ['hop', 'spin', 'bounce', 'zip', 'flip'];
  const GD_IDLE = ['bob', 'sway', 'breathe', 'hopidle'];
  function gdFrames(kind, dx, dy, sc) {
    const S0 = `translate(${dx}px,${dy}px) scale(${sc})`, mid = (sc + 1) / 2, up = Math.min(dy, 0) * .5 - 110;
    if (kind === 'spin') return [{ transform: S0, opacity: 1 }, { transform: `translate(${dx}px,${dy + 6}px) scale(${sc * 1.3}) rotate(0deg)`, offset: .14 }, { transform: `translate(${dx * .5}px,${up}px) scale(${mid}) rotate(200deg)`, offset: .5 }, { transform: 'translate(0,10px) scale(1.05,.92) rotate(360deg)', offset: .8 }, { transform: 'rotate(360deg)' }];
    if (kind === 'bounce') return [{ transform: S0, opacity: 1 }, { transform: `translate(${dx * .6}px,${up}px) scale(${mid})`, offset: .32 }, { transform: 'translate(0,12px) scale(1.06,.9)', offset: .55 }, { transform: 'translate(0,-46px) scale(.97,1.04)', offset: .7 }, { transform: 'translate(0,8px) scale(1.04,.94)', offset: .85 }, { transform: 'none' }];
    if (kind === 'zip') return [{ transform: S0, opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(${sc * 1.3}) rotate(-12deg)`, offset: .16 }, { transform: 'translate(-26px,0) scale(1) rotate(8deg)', offset: .55 }, { transform: 'translate(12px,0) rotate(-5deg)', offset: .72 }, { transform: 'translate(-5px,0) rotate(2deg)', offset: .86 }, { transform: 'none' }];
    if (kind === 'flip') return [{ transform: S0, opacity: 1 }, { transform: `translate(${dx}px,${dy + 6}px) scale(${sc * 1.3})`, offset: .14 }, { transform: `translate(${dx * .5}px,${up}px) scale(${mid}) rotateY(180deg)`, offset: .5 }, { transform: 'translate(0,10px) scale(1.05,.92) rotateY(360deg)', offset: .8 }, { transform: 'rotateY(360deg)' }];
    return [{ transform: S0, opacity: 1 }, { transform: `translate(${dx}px,${dy + 6}px) scale(${sc * 1.35})`, offset: .16 }, { transform: `translate(${dx * .5}px,${up}px) scale(${mid}) rotate(-10deg)`, offset: .52 }, { transform: 'translate(0,12px) scale(1.05,.92)', offset: .8 }, { transform: 'translate(0,-5px) scale(.98,1.03)', offset: .9 }, { transform: 'none' }];
  }
  function guideTalk(html, k = 0) {
    document.querySelectorAll('.gd-modal').forEach(x => x.remove());
    const pose = GD_POSES[k % GD_POSES.length], move = GD_MOVES[k % GD_MOVES.length], idle = GD_IDLE[k % GD_IDLE.length];
    const fab = $('#gdFab'), fabOn = !!(fab && !fab.hidden && fab.getClientRects().length && getComputedStyle(fab).display !== 'none');
    const anim = !reduced() && !!Element.prototype.animate;
    const m = document.createElement('div'); m.className = 'gd-modal from-fab'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-live', 'polite');
    m.innerHTML = `<div class="gd-wrap"><div class="gd-bubble">${html}<small>${t('dlgTap')}</small></div><img class="gd-mas" src="m/${pose}.webp" alt="" draggable="false"></div>`;
    document.body.appendChild(m);
    const mas = m.querySelector('.gd-mas');
    let path = null;
    const go = () => {
      m.classList.add('on');
      if (!anim) return;
      const r2 = mas.getBoundingClientRect();
      // jump out of 小龍's button; where there is no button, from just outside the right edge
      const r1 = fabOn ? fab.getBoundingClientRect() : { left: innerWidth + 10, top: r2.top + r2.height * .35, width: 60, height: 60 };
      const dx = (r1.left + r1.width / 2) - (r2.left + r2.width / 2), dy = (r1.top + r1.height / 2) - (r2.top + r2.height / 2), sc = Math.max(.12, r1.height / (r2.height || 300));
      path = { dx, dy, sc };
      if (fabOn) fab.classList.add('gd-out');
      const a = mas.animate(gdFrames(move, dx, dy, sc), { duration: 1100, easing: 'cubic-bezier(.35,.7,.35,1)', fill: 'both' });
      a.onfinish = () => { a.cancel(); mas.style.transform = ''; mas.classList.add('idle-' + idle); };
    };
    const ready = mas.decode ? mas.decode().catch(() => {}) : Promise.resolve();
    ready.then(() => requestAnimationFrame(go));
    if (S.sound) { const snd = ['drg_rawrup', 'drg_rara', 'drg_rawr'][k % 3]; try { play(snd, .8); } catch (_) {} }
    let shut = false;
    const close = () => {
      if (shut) return; shut = true;
      m.classList.remove('on'); m.classList.add('off'); mas.className = 'gd-mas';
      if (path && anim) mas.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${path.dx}px,${path.dy}px) scale(${path.sc})`, opacity: .3 }], { duration: 340, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'both' });
      setTimeout(() => { m.remove(); if (fab) fab.classList.remove('gd-out'); }, 340);
    };
    m.addEventListener('click', close);
    window.addEventListener('hashchange', close, { once: true });   // leaving the page closes it
  }
  const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  /* what to do right now, as 小龍 would say it */
  function guideHtml(v = view()) {
    if (!R()) return '';
    const last = S.stamps.filter(id => stops().includes(id)).slice(-1)[0];
    const n = (v === 'deity' && current) || nextStop();
    if (n) {
      const d = L.deities[n], i = stops().indexOf(n);
      return `<p class="gd-h">${last ? t('gdDone', { p: stNo(last) }) : t('gdStart')}</p>
      <p class="gd-k">${t('gdNext', { n: i + 1 })}</p>
      <p class="gd-d">${tx(d.name)}</p>
      <p class="gd-pl">${PIN}<span>${tx(d.hall)}</span></p>
      <p class="gd-how">${last ? t('gdHow') : t('gdHowFirst')}</p>`;
    }
    const q = QS();   // all deity stops done → go and draw a fortune
    return `<p class="gd-h">${t('gdDone', { p: stops().length })}</p>
      <p class="gd-k">${t('gdNext', { n: stNo('qian') })}</p>
      <p class="gd-d">${tx(q.name)}</p>
      <p class="gd-pl">${PIN}<span>${tx(q.where)}</span></p>
      <p class="gd-how">${t('gdHowQian')}</p>`;
  }
  function mapGuide() {
    if (view() !== 'map' || !R()) return;
    const n = nextStop(); if (!n || S.guided === n) return;
    S.guided = n; save();
    guideTalk(guideHtml('map'), S.stamps.filter(id => stops().includes(id)).length);
  }
  /* fortune steps: 小龍 pops out once to say you can just shake the phone (or use a finger / the mouse) */
  function fortuneTip() {   // once for the whole fortune process (擲筊 → 搖籤 → 擲筊)
    if (view() !== 'fortune' || !R()) return;
    if (![1, 2, 3].includes(S.f.step)) return;
    // iPhone: every time you reach this step without motion access yet, 小龍 says it again — the tap that closes it brings up iPhone's "Allow" box
    const iosAsk = motionState === 'need' && !framed;
    if (iosAsk) motionAsked = false;
    S.tips = S.tips || {}; if (S.tips.fortune && !iosAsk) return;
    if (iosAsk && document.querySelector('.gd-modal')) return;
    S.tips.fortune = 1; save();
    const phone = matchMedia('(pointer: coarse)').matches;
    const msg = phone
      ? `<div class="gd-one"><i>📱</i><b>${t('tipShakeT')}</b></div>`
      : `<div class="gd-one"><i class="mo">🖱️</i><b>${t('mouseBlocks')}</b></div>`;
    guideTalk(msg, 9);
  }
  /* 小龍 button (right side): tap to hear again what to do at this step */
  const GD_VIEWS = ['map', 'scan', 'deity', 'done', 'toqian'];
  function syncFab(v) {
    let f = $('#gdFab');
    if (!f) {
      f = document.createElement('button'); f.type = 'button'; f.id = 'gdFab'; f.className = 'gd-fab';
      f.innerHTML = '<img src="m/show.webp" alt="" draggable="false"><i>?</i>';
      f.addEventListener('click', e => { e.stopPropagation(); audio(); guideTalk(guideHtml(), (f._n = (f._n || 0) + 1) + 3); });
      document.body.appendChild(f);
    }
    f.setAttribute('aria-label', t('gdHelp')); f.title = t('gdHelp');
    f.hidden = !(R() && GD_VIEWS.includes(v));
    const slot = !f.hidden && document.querySelector('#panel .gd-slot');
    if (slot) { slot.appendChild(f); f.classList.add('docked'); }
    else if (f.parentNode !== document.body) { document.body.appendChild(f); f.classList.remove('docked'); }
    else f.classList.remove('docked');
  }
  /* a small in-page question (no browser pop-ups) */
  function askModal({ title, text, ok, alt, onOk, onAlt, danger }) {
    const m = document.createElement('div'); m.className = 'lc-modal ask-modal';
    m.innerHTML = `<div class="ask-box" role="dialog" aria-modal="true"><p class="ask-t">${title}</p><p class="ask-p">${text}</p><div class="ask-b"><button type="button" class="btn ${danger ? '' : 'gold'} block ask-ok">${ok}</button><button type="button" class="btn ghost block ask-alt">${alt}</button></div></div>`;
    document.body.appendChild(m); requestAnimationFrame(() => m.classList.add('on'));
    const close = fn => { m.classList.remove('on'); setTimeout(() => m.remove(), 220); if (fn) fn(); };
    m.querySelector('.ask-ok').addEventListener('click', () => close(onOk), { once: true });
    m.querySelector('.ask-alt').addEventListener('click', () => close(onAlt), { once: true });
    m.addEventListener('click', e => { if (e.target === m) close(); });
  }
  const lcPre = {};
  const lcDelta = k => `v/card/d/${k}.webp`;   // only the new pattern of that stage, on a transparent ground
  const lcPreload = (rid = S.route) => { if (!rid) return; const u = ['v/card/back.jpg']; lcKeys(rid).forEach(k => { u.push(lcSrc(k)); if (k !== 'c1') u.push(lcDelta(k)); }); u.forEach(x => { if (!lcPre[x]) { lcPre[x] = new Image(); lcPre[x].src = x; } }); };
  const isTail = k => TAIL().includes(k);
  const tailDone = k => k === 'qian' ? S.f.step >= 4 && !!S.f.stick : k === 'jieqian' ? !!S.f.taken : k === 'amulet' ? !!(S.order || S.amuletOk) : k === 'guolu' ? !!S.guolu : false;
  const stDone = k => (isTail(k) ? tailDone(k) : S.stamps.includes(k));
  const stSeal = k => (isTail(k) ? L.tailInfo[k].seal : L.deities[k].seal);
  const stName = k => (isTail(k) ? tx(L.tailInfo[k].name) : tx(L.deities[k].name));
  const stHall = k => (k === 'qian' ? `${tx(QS().name)}・${tx(QS().where)}` : isTail(k) ? tx(L.tailInfo[k].hall) : tx(L.deities[k].hall));
  const stNo = k => plan().indexOf(k) + 1;
  const stLabel = k => `${t('stopNo', { n: stNo(k) })} · ${stName(k)}`;
  const money = n => 'NT$' + n.toLocaleString('en-US');
  const short = s => s.replace(/（.*?）|\s*\(.*?\)/g, '').replace(/,.*$/, '');
  const qsetId = () => S.f.set || (R() && R().qian) || 'guanyin';
  const QS = () => L.qianSets[qsetId()];
  const poem = () => (S.f.stick ? L.qianData[qsetId()][S.f.stick - 1] : null);
  const cjk = () => ['zh', 'ja'].includes(S.lang);
  const colon = () => (cjk() ? '：' : ': ');
  const altName = o => (S.lang === 'zh' ? o.en : o.zh);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- icons ---------- */
  const ICON = {
    home: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 10.5 12 4l9.5 6.5"/><path d="M4 9.5c2 .2 3.4-.5 4-1.5M20 9.5c-2 .2-3.4-.5-4-1.5"/><path d="M5.5 10.5V20h13v-9.5"/><path d="M10 20v-5h4v5"/></svg>',
    trash: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 12.5h9l1-12.5M10 11v5.5M14 11v5.5"/></svg>',
    seal: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="9" r="5.5"/><path d="M9 14.5v2.5h6v-2.5M6 21h12"/></svg>',
    scan: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M4 12h16"/></svg>',
    map: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m3 6.5 5.5-2 7 2.5 5.5-2v13l-5.5 2-7-2.5-5.5 2z"/><path d="M8.5 4.5v13M15.5 7v13"/></svg>',
    check: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    flip: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/></svg>',
    gift: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9c2 0 6 .9 6-1.5S14 5 12 9"/></svg>',
    phone: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M10.5 18.5h3"/><path d="M3 9c-.8 1.9-.8 4.1 0 6M21 9c.8 1.9.8 4.1 0 6" stroke-width="1.5"/></svg>',
    sound: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
    hand: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v7.5c0 4-2.5 7-6.5 7-2.6 0-4.2-1.3-5.4-3.4L3.4 13.6a1.5 1.5 0 0 1 2.5-1.6L8 14"/><path d="M2 6.5 4 5M20 4.5l1.8-1"/></svg>',
    mute: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/></svg>'
  };

  /* ---------- small drawings ---------- */
  const qrInto = (el, text) => {
    if (!el) return; el.innerHTML = '';
    try { new QRCode(el, { text, width: 200, height: 200, colorDark: '#2B1D16', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M }); el.removeAttribute('title'); }
    catch (e) { el.textContent = text; }
  };
  /* moon blocks seen from above: round (lacquered, convex) face and flat (bare wood) face */
  /* 筊杯 — rosewood crescents: the round (凸) face is dark and glossy, the flat (平) face is lighter with open wood grain */
  const CRES = 'M5 58 C6 24 32 6 60 6 C88 6 114 24 115 58 C115 61 112 62 110 60 C94 45 79 39 60 39 C41 39 26 45 10 60 C8 62 5 61 5 58 Z';
  let bfN = 0;
  // rosewood figure: wobbly concentric rings around a knot near the thick part + long streaks along the arc
  const rings = (cx, cy, n, sx, sy, k, op, seed) => Array.from({ length: n }, (_, i) => {
    const r = (i + 1) / n, pts = [];
    for (let j = 0; j <= 24; j++) { const a = j / 24 * Math.PI * 2, wob = 1 + .09 * Math.sin(a * 3 + seed + i * .7) + .05 * Math.sin(a * 5 - seed);
      pts.push(`${(cx + Math.cos(a) * sx * r * wob).toFixed(1)} ${(cy + Math.sin(a) * sy * r * wob).toFixed(1)}`); }
    return `<path d="M${pts.join(' L')}Z" fill="none" stroke="#2E0904" stroke-width="${k}" opacity="${op * (0.55 + r * .45)}"/>`; }).join('');
  const streaks = (n, k, op) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / (n + 1), y = 10 + t * 30;
    return `<path d="M${8 + t * 8} ${58 - t * 6} C${14 + t * 6} ${y + 6} ${40} ${y - 2} 60 ${y} S${106 - t * 6} ${y + 6} ${112 - t * 8} ${58 - t * 6}" fill="none" stroke="#2E0904" stroke-width="${k}" opacity="${op}"/>`; }).join('');
  const faceSVG = round => {
    const id = 'bf' + (++bfN);
    const defs = `<defs><clipPath id="${id}c"><path d="${CRES}"/></clipPath>
      <radialGradient id="${id}r" cx="40%" cy="28%" r="85%"><stop offset="0" stop-color="#C4613A"/><stop offset=".3" stop-color="#9E3A1E"/><stop offset=".68" stop-color="#7A2512"/><stop offset="1" stop-color="#4C120A"/></radialGradient>
      <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D88A60"/><stop offset=".5" stop-color="#C06A42"/><stop offset="1" stop-color="#9A4628"/></linearGradient>
      <linearGradient id="${id}e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2A0603" stop-opacity=".45"/></linearGradient></defs>`;
    return round
      ? `<svg viewBox="0 0 120 70" class="bf round">${defs}<path d="${CRES}" fill="url(#${id}r)"/>
          <g clip-path="url(#${id}c)">${rings(42, 22, 7, 22, 10, .75, .32, 1.3)}${rings(86, 30, 4, 12, 6, .6, .25, 2.2)}${streaks(5, .6, .18)}
          <path d="M5 58 C6 24 32 6 60 6 C88 6 114 24 115 58" fill="none" stroke="url(#${id}e)" stroke-width="10" opacity=".0"/>
          <path d="M14 44 C20 22 44 12 66 12" fill="none" stroke="#FFE6D2" stroke-width="5" stroke-linecap="round" opacity=".32"/>
          <path d="M22 36 C28 24 42 17 56 16" fill="none" stroke="#FFF6EE" stroke-width="2" stroke-linecap="round" opacity=".7"/>
          <path d="M10 60 C26 45 41 39 60 39 C79 39 94 45 110 60" fill="none" stroke="#2A0603" stroke-width="3" opacity=".35"/></g>
          <path d="${CRES}" fill="none" stroke="#2A0603" stroke-width="1.3" stroke-linejoin="round" opacity=".85"/></svg>`
      : `<svg viewBox="0 0 120 70" class="bf flat">${defs}<path d="${CRES}" fill="url(#${id}f)"/>
          <g clip-path="url(#${id}c)">${streaks(9, .8, .32)}${rings(70, 26, 5, 20, 8, .7, .3, 4.1)}
          <path d="M8 56 C10 26 34 10 60 10 C86 10 110 26 112 56" fill="none" stroke="#E9A27C" stroke-width="1.6" opacity=".45"/>
          <path d="M26 30 C36 20 50 16 62 16" fill="none" stroke="#FFE3CC" stroke-width="2.4" stroke-linecap="round" opacity=".3"/></g>
          <path d="${CRES}" fill="none" stroke="#3A0C06" stroke-width="1.3" stroke-linejoin="round" opacity=".85"/></svg>`;
  };
  /* the pair held together, seen edge-on (flat faces pressed together): each block is a half-lens, rounded back outward */
  const sideSVG = right => {
    const id = 'bs' + (++bfN);
    const P = 'M47 3 C22 24 5 56 5 85 C5 114 22 146 47 167 L47 3 Z';
    return `<svg viewBox="0 0 48 170" class="bs" style="${right ? 'transform:scaleX(-1)' : ''}"><defs>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5A1A0B"/><stop offset=".22" stop-color="#8E3418"/><stop offset=".55" stop-color="#C0582E"/><stop offset=".86" stop-color="#D9784A"/><stop offset="1" stop-color="#B95A33"/></linearGradient>
      <linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
      <clipPath id="${id}c"><path d="${P}"/></clipPath></defs>
      <path d="${P}" fill="url(#${id}g)"/>
      <g clip-path="url(#${id}c)">
        ${[0, 1, 2, 3, 4].map(k => `<path d="M${44 - k * 7} 2 C${22 - k * 5} 30 ${12 - k * 2} 58 ${12 - k * 2 + 3} 86 S${24 - k * 4} 140 ${44 - k * 7} 168" fill="none" stroke="#3A0D05" stroke-width="${.6 + (k % 2) * .4}" opacity="${.22 + (k % 3) * .06}"/>`).join('')}
        <path d="M30 26 C20 44 16 64 16 86 C16 104 19 120 26 136" fill="none" stroke="#FFE2C8" stroke-width="5" stroke-linecap="round" opacity=".28"/>
        <path d="M33 34 C26 50 23 66 23 84" fill="none" stroke="#FFF4EA" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>
        <rect x="0" y="0" width="48" height="170" fill="url(#${id}v)"/>
        <path d="M46.2 3 V167" stroke="#3A0D05" stroke-width="1.6" opacity=".7"/></g>
      <path d="${P}" fill="none" stroke="#3A0C06" stroke-width="1.2" stroke-linejoin="round" opacity=".8"/></svg>`;
  };
  const blockEl = (i, round) => `<div class="blk" id="blk${i}"><span class="bshadow"></span><span class="bside">${sideSVG(i === 1)}</span><span class="bface">${faceSVG(round)}</span></div>`;
  const ringsSVG = `<svg class="rings" viewBox="0 0 200 200" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<circle cx="100" cy="100" r="${20 + i * 9}" fill="none" stroke="#C8973A" stroke-width=".7" opacity="${0.55 - i * 0.05}"/>`).join('')}</svg>`;
  const tubeSVG = no => `<svg class="tube" viewBox="0 0 140 220" aria-hidden="true">
      <g class="sticks">${[30, 41, 52, 63, 74, 85, 96, 107].map((x, i) => `<g><rect x="${x}" y="${34 + (i % 3) * 7}" width="8" height="100" rx="4" fill="#EBD8AE" stroke="#C8973A" stroke-width=".7"/><rect x="${x}" y="${34 + (i % 3) * 7}" width="8" height="10" rx="4" fill="#C24A2C"/></g>`).join('')}</g>
      ${no ? `<g class="pop"><rect x="61" y="-6" width="18" height="110" rx="9" fill="#F4E2B8" stroke="#9A6F22" stroke-width="1"/><rect x="61" y="-6" width="18" height="13" rx="6.5" fill="#A3261B"/><text x="70" y="52" font-size="14" text-anchor="middle" fill="#7A140F" font-weight="900" font-family="serif">${no}</text></g>` : ''}
      <path d="M22 96 h96 v96 q0 18 -18 18 h-60 q-18 0 -18 -18z" fill="#A3261B" stroke="#6E1C14" stroke-width="1.6"/>
      <rect x="16" y="88" width="108" height="16" rx="8" fill="#C9A45A" stroke="#9A6F22" stroke-width="1"/>
      <rect x="28" y="186" width="84" height="8" rx="4" fill="#C9A45A" opacity=".85"/>
      <rect x="46" y="116" width="48" height="58" rx="10" fill="none" stroke="#F0D08A" stroke-width="1.2"/>
      <text x="70" y="155" font-size="28" text-anchor="middle" fill="#F6E2B0" font-family="serif" font-weight="900">籤</text></svg>`;
  const prodSVG = p => `<svg viewBox="0 0 100 120"><path d="M24 24 h52 l8 84 q0 6 -6 6 h-56 q-6 0 -6 -6z" fill="${p.color}"/><circle cx="50" cy="70" r="20" fill="#E2A72E"/><text x="50" y="79" font-size="24" text-anchor="middle" font-family="serif" font-weight="900" fill="${p.color}">${p.glyph}</text></svg>`;

  const actions = (...btns) => `<div class="actions">${btns.filter(Boolean).join('')}</div>`;
  const subLink = (href, label, icon = ICON.home) => `<a class="act-sub" href="${href}">${icon}<span>${label}</span></a>`;
  const routeChip = () => R() ? `<span class="rchip" style="--rc:${R().color}"><i>${R().glyph}</i>${tx(R().name)}</span>` : '';
  const offersLine = r => `<div class="offers"><b>${t('offersLbl')}</b><ul>${tx(r.offers).map(o => `<li>${o}</li>`).join('')}</ul></div>`;

  /* postage-stamp card */
  const stampHTML = ({ rc, title, sub, seal, sealSub, art, val, unit, cap, cls = '' }) => `
    <div class="stampbg ${cls}" style="--rc:${rc}">
      <figure class="stamp"><div class="st-in">
        <div class="st-t"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>
        <div class="st-seal"><span>${seal}</span>${sealSub ? `<i>${sealSub}</i>` : ''}</div>
        <div class="st-art">${art}</div>
        <div class="st-val"><b>${val}</b>${unit ? `<small>${unit}</small>` : ''}</div>
        ${cap ? `<div class="st-cap">${cap}</div>` : ''}
      </div></figure>
    </div>`;
  const deityArt = id => {
    const g = L.godInfo[id] || {};
    if (g.img) return `<div class="st-win"><img src="${g.img}" alt="${tx(L.deities[id].name)}"></div>${window.LSArt.cloudStrip()}`;
    if (g.art === 'hall') return window.LSArt.temple('hall');
    return window.LSArt.censer(g.label || '天公');
  };
  const sheet = (rc, body) => `<div class="view sheet" style="--rc:${rc}"><div class="grip" aria-hidden="true"><span></span></div><div class="peek">${body}</div></div>`;
  const pdots = (cur, slam) => { const n = plan().filter(stDone).length; return `<div class="pdots${slam ? ' slamming' : ''}${plan().length > 9 ? ' many' : ''}" style="--rc:${R().color}">${plan().map(id => `<i class="${stDone(id) ? 'on' : ''} ${id === cur ? 'cur' : ''} ${id === slam ? 'slam' : ''} ${isTail(id) ? 'tail' : ''}">${stDone(id) ? `<span>${stSeal(id)}</span>` : ''}</i>`).join('<b></b>')}<small>${n}/${plan().length}</small></div>`; };

  /* ---------- views ---------- */
  const V = {};
  const phaseOf = { routes: 1, overview: 1, map: 2, scan: 2, deity: 2, done: 2, toqian: 3, fortune: 3, reading: 3, shop: 4, shopall: 4, pay: 4, order: 4, guolu: 4, card: 4 };
  const MODE = { lang: 'gate', gate: 'gate', home: 'home', overview: 'map', map: 'map', toqian: 'map' };
  const FAB = { fortune: 1, reading: 1, order: 1 };
  const PARENT = { gate: 'lang', home: 'gate', routes: 'home', overview: 'routes', map: 'overview', scan: 'map', deity: 'map', done: 'map', toqian: 'done', fortune: 'toqian', reading: 'fortune', shop: 'reading', shopall: 'shop', pay: 'shopall', order: 'pay', guolu: 'shop', card: 'home' };

  /* mascot — the group's dragon character in several poses (m/*.webp) */
  const mas = (pose, text, cls = '') => `<div class="mas ${cls}" data-pose="${pose}"><button type="button" class="mas-tap" data-mas aria-label="♪"><img src="m/${pose}.webp" alt="" draggable="false"></button>${text ? `<p class="mas-b">${text}</p>` : ''}</div>`;

  /* after the gate → 3D flight: a short game-style dialogue with the mascot (tap = next line, 跳過 = skip) */
  let mapIntroT = null;
  function mapIntroMas() {
    clearTimeout(mapIntroT);
    mapIntroT = setTimeout(() => {
      if (view() !== 'home' || document.querySelector('.dlg')) { document.body.classList.remove('intro-wait'); return; }
      const lines = ['masMap1', 'masMap2', 'masMap3'].map(k => t(k));
      const el = document.createElement('div');
      el.className = 'dlg'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-live', 'polite');
      el.innerHTML = `<div class="dlg-stage"><img class="dlg-chr" src="m/show.webp" alt="" draggable="false">
          <div class="dlg-box"><span class="dlg-name">${t('masName')}</span><p class="dlg-text"></p><span class="dlg-dots">${lines.map(() => '<i></i>').join('')}</span><span class="dlg-next" aria-hidden="true"></span></div>
          <div class="dlg-foot"><span class="dlg-hint">${t('dlgTap')}</span><button type="button" class="dlg-skip">${t('dlgSkip')}<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 5l8 7-8 7zM12 5l8 7-8 7z"/></svg></button></div></div>`;
      document.body.appendChild(el); document.body.classList.add('intro-mas');
      const txt = el.querySelector('.dlg-text'), chr = el.querySelector('.dlg-chr'), dots = el.querySelectorAll('.dlg-dots i');
      const poses = ['show', 'smart', 'cheer'];
      let i = -1, typing = null, full = '';
      const close = () => { if (el.classList.contains('out')) return; clearInterval(typing); el.classList.add('out'); document.body.classList.remove('intro-mas', 'intro-wait'); setTimeout(() => el.remove(), 380); window.removeEventListener('hashchange', close); };
      const show = n => {
        i = n; full = lines[i]; let k = 0; txt.textContent = ''; el.classList.remove('ready');
        dots.forEach((d, j) => d.classList.toggle('on', j === i));
        if (chr.getAttribute('src') !== `m/${poses[i]}.webp`) { chr.classList.remove('pop'); void chr.offsetWidth; chr.src = `m/${poses[i]}.webp`; chr.classList.add('pop'); }
        clearInterval(typing);
        if (reduced()) { txt.textContent = full; el.classList.add('ready'); return; }
        const t0 = performance.now(), per = /[\u3000-\u9fff]/.test(full) ? 45 : 18;  // time-based, so a busy frame never slows the reading pace
        typing = setInterval(() => { k = Math.min(full.length, Math.floor((performance.now() - t0) / per)); txt.textContent = full.slice(0, k); if (k >= full.length) { clearInterval(typing); typing = null; el.classList.add('ready'); } }, 30);
        if (i) play('tick', .35, 1.4);
      };
      el.addEventListener('click', e => {
        if (e.target.closest('.dlg-skip')) { close(); return; }
        if (typing) { clearInterval(typing); typing = null; txt.textContent = full; el.classList.add('ready'); return; }
        if (i < lines.length - 1) show(i + 1); else close();
      });
      window.addEventListener('hashchange', close);
      play(['drg_rawrup', 'drg_rara'][Math.floor(Math.random() * 2)], .8);
      show(0);
    }, reduced() ? 400 : 1700);
  }

  /* first screen: pick a language, then the gate */
  const LANG_FULL = { zh: ['繁體中文', '歡迎'], en: ['English', 'Welcome'], ja: ['日本語', 'ようこそ'], ko: ['한국어', '환영합니다'], vi: ['Tiếng Việt', 'Xin chào'], th: ['ภาษาไทย', 'ยินดีต้อนรับ'] };
  V.lang = () => `
    <div class="view langv">
      <div class="lv-head">
        <h1 class="lv-logo"><img src="cis/logo_stack.webp" alt="龍山寺 Lungshan Temple" width="207" height="210"></h1>
        <p class="lv-q">請選擇語言 · Choose your language</p>
      </div>
      <div class="lv-grid">${L.langs.map(l => `<button type="button" class="lv-btn ${S.lang === l.id ? 'on' : ''}" data-pick-lang="${l.id}" lang="${l.id}"><b>${(LANG_FULL[l.id] || [l.label])[0]}</b><small>${(LANG_FULL[l.id] || ['', ''])[1]}</small></button>`).join('')}</div>
    </div>`;
  V.gate = () => `
    <div class="view gatev ${S.light === 'night' ? 'night' : ''}">
      <div class="g-sky" aria-hidden="true"><span class="g-sun"></span></div>
      <div class="g-head"><h1 class="g-logo"><img src="cis/${S.light === 'night' ? 'logo_stack_w' : 'logo_stack'}.webp" alt="${t('gateKick')}" width="207" height="210"></h1><p class="g-sub">${t('gateSub')}</p></div>
      <button type="button" class="g-door" data-act="enter" aria-label="${t('gateTap')}">${window.LSArt.gate()}<span class="g-ring" aria-hidden="true"></span></button>
      <p class="g-tap">${t('gateTap')}</p>
    </div>`;
  V.home = () => '';

  let rcIdx = 0;
  V.routes = () => {
    const ids = Object.keys(L.routes);
    if (S.route) rcIdx = Math.max(0, ids.indexOf(S.route));
    return `
    <div class="view routesv">
      <div class="rc-head"><div><div class="eyebrow">${t('routeLabel')}</div><h2>${t('routesTitle')}</h2></div><span class="rc-count"><b id="rcNow">${String(rcIdx + 1).padStart(2, '0')}</b> / ${String(ids.length).padStart(2, '0')}</span></div>
      ${mas('show', t('masRoutes'), 'mas-say mas-compact')}
      <div class="rc-wrap"><button type="button" class="rc-arrow prev${rcIdx === 0 ? ' off' : ''}" data-rcgo="-1" aria-label="prev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
      <div class="rc" id="rc">${ids.map(id => { const r = L.routes[id]; return `
        <article class="rcard" style="--rc:${r.color}" data-rid="${id}">
          ${stampHTML({ rc: r.color, title: tx(r.name), sub: S.lang === 'en' ? r.name.zh : r.en, seal: r.glyph, sealSub: '龍山寺', art: window.LSArt.temple(L.routeArt[id]), val: basePlan(r).length, unit: t('stopsUnit'), cap: tx(r.tag || r.desc) })}
          <p class="rc-desc">${tx(r.desc)}</p>
          <div class="rc-foot">
            <div class="chain">${basePlan(r).map(s => `<i class="${s === r.focus ? 'f' : ''} ${isTail(s) ? 'tl' : ''}" title="${isTail(s) ? tx(L.tailInfo[s].name) : tx(L.deities[s].name)}">${isTail(s) ? L.tailInfo[s].seal : L.deities[s].seal}</i>`).join('')}</div>
            <button type="button" class="seal-btn" data-route="${id}" aria-label="${t('choose')} ${tx(r.name)}">${t('chooseSeal')}</button>
            ${offersLine(r)}
          </div>
        </article>`; }).join('')}</div>
      <button type="button" class="rc-arrow next${rcIdx === ids.length - 1 ? ' off' : ''}" data-rcgo="1" aria-label="next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button></div>
      <div class="rc-nav"><span class="rc-dots">${ids.map((_, k) => `<i class="${k === rcIdx ? 'on' : ''}"></i>`).join('')}</span></div>
    </div>`;
  };

  V.overview = () => {
    if (!R()) return go('routes');
    const r = R();
    return sheet(r.color, `
      <header class="ov-head" style="--rink:${r.ink || '#fff'}">
        <span class="stamp" aria-hidden="true">${r.glyph}</span>
        <div><span class="lbl">${t('routeLabel')}</span><h2>${tx(r.name)}</h2>
        <div class="meta"><span>${plan().length} ${t('stopsUnit')}</span><span>${t('startHere')}</span></div></div>
      </header>
      <ol class="ov-plan" style="--rc:${r.color}">${plan().map((k, i) => `<li class="${isTail(k) ? 'tail' : ''} ${k === r.focus ? 'f' : ''}"><i>${i + 1}</i><b>${short(stName(k))}</b></li>`).join('')}</ol>
      ${offersLine(r)}
      <div class="peek-acts"><button type="button" class="btn block" data-act="takeCard">${t('gotCard')}</button><button type="button" class="act-sub vwatch" data-act="howto">▶ <span>${t('vWatch')}</span></button></div>`);
  };

  let justArrived = null;
  V.map = () => {
    if (!R()) return go('routes');
    const n = nextStop();
    if (!n) return go('done');
    const d = L.deities[n], i = stops().indexOf(n);
    const toast = justArrived ? `<div class="toast">${ICON.check}<span>${t('posUpdated', { d: short(tx(L.deities[justArrived].name)) })}</span></div>` : '';
    return sheet(R().color, `
      ${toast}
      <div class="nx">
        <span class="nx-num">${i + 1}</span>
        <div class="nx-t"><small>${t('nextShort')} · ${i + 1}${t('of')}${plan().length}</small><b>${tx(d.name)}</b><span>${tx(d.hall)}</span></div>
        <span class="gd-slot" aria-hidden="false"></span>
      </div>
      ${pdots(n, justArrived)}
      <p class="scan-where">${PIN}<span>${t('scanWhere')}</span></p>
      <div class="peek-acts"><a class="btn block" href="#scan">${ICON.scan}${t('arrivedAt', { d: short(tx(d.name)) })}</a></div>
      ${wideExtra(n)}`);
  };
  /* tablet / desktop only: the rest of the route beside the map (hidden on phones, where the map needs the room) */
  const wideExtra = (cur, guided) => `<div class="wide-extra">
      ${guided ? '' : mas('smart', cur ? t('masScan') : t('masQian'), 'mas-say mas-sm')}
      <ol class="wx-list">${plan().map((id, i) => { const on = stDone(id); return `<li class="${on ? 'on' : ''} ${id === cur ? 'cur' : ''} ${isTail(id) ? 'tail' : ''}"><i>${on ? stSeal(id) : i + 1}</i><span><b>${stName(id)}</b><small>${stHall(id)}</small></span></li>`; }).join('')}</ol>
      ${offersLine(R())}
    </div>`;

  V.scan = () => {
    const n = nextStop(); if (!R() || !n) return go('map');
    const d = L.deities[n], i = stops().indexOf(n);
    return `
    <div class="view scanv">
      <div class="sc-top"><div class="eyebrow">${routeChip()}<span>${t('stopNo', { n: i + 1 })}</span></div>
        <h2>${t('scanTitle')}</h2><p>${t('scanLead', { d: tx(d.name) })}</p></div>
      <div class="viewfinder" id="vf"><div class="qr" id="fakeQr"></div>
        <div class="vf-ok"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="20" stroke-width="3"/><path d="m14 25 7 7 13-15"/></svg><b>${t('scanOk')}</b><span>${tx(d.name)}</span></div></div>
      <p class="sc-status"><span class="spin"></span>${t('scanning')}</p>
      <p class="sc-note">${t('scanNote')}</p>

    </div>`;
  };

  let current = null;
  V.deity = () => {
    const id = current || nextStop();
    if (!R() || !id) return go('map');
    current = id;
    const d = L.deities[id], g = L.godInfo[id] || {}, k = stops().indexOf(id);
    const isPlace = id === 'sanchuan' || id === 'censer';
    const note = L.routeNotes[S.route] && L.routeNotes[S.route][id];
    const frontArt = deityArt(id);
    return `
    <div class="view deityv" style="--rc:${R().color}">
      <div class="eyebrow">${routeChip()}<span>${t('stopNo', { n: k + 1 })} · ${k + 1}${t('of')}${plan().length}</span></div>
      <div class="flip ${reduced() ? '' : 'hinting'}" id="flip" role="button" tabindex="0" aria-label="${t('flipHint')}" data-act="flip">
        <div class="flip-in">
          <section class="face front stampbg" style="--rc:${R().color}"><div class="stamp"><div class="fc-in">
            <div class="fc-top"><div class="st-t"><b>${short(tx(d.name))}</b><small>${altName(d.name)}</small></div><div class="st-seal"><span>${d.seal}</span><i>${L.hallShort[id] || ''}</i></div></div>
            <div class="fc-art ${g.img ? 'photo' : ''}">${frontArt}</div>
            <div class="fc-who"><h3>${isPlace ? t('whatPlace') : t('who')}</h3><p>${tx(g.fact) || tx(d.role)}</p>${g.fact && !isPlace ? `<p class="fc-role">${tx(d.role)}</p>` : ''}</div>
            <span class="fc-corner" aria-hidden="true">${ICON.flip}</span>
          </div></div></section>
          <section class="face back stampbg" style="--rc:${R().color}"><div class="stamp"><div class="fc-in">
            <div class="fc-top"><div class="st-t"><b>${t('sectionHow')}</b><small>${short(tx(d.name))}</small></div><div class="st-seal"><span>${d.seal}</span></div></div>
            <ol class="steps">${tx(d.how).map(s => `<li>${s}</li>`).join('')}</ol>
            <p class="fc-offer"><b>${t('offer')}${colon()}</b>${tx(d.offer)}</p>
            ${note ? `<div class="fc-note"><b>${t('routeTip')}</b><p>${tx(note)}</p></div>` : ''}
            ${g.url ? `<a class="si-link" href="${g.url}" target="_blank" rel="noopener" data-noflip="1">${t('officialSite')} ↗</a>` : ''}
            <span class="fc-corner back" aria-hidden="true">${ICON.flip}</span>
          </div></div></section>
        </div>
      </div>
      <button type="button" class="fliphint" data-act="flip">${ICON.flip}<span class="o">${t('flipHint')}</span><span class="c">${t('flipBack')}</span></button>
      ${actions(`<button type="button" class="btn gold block" data-act="stamp">${ICON.seal}${t('stampIt')}</button>`)}
    </div>`;
  };

  V.done = () => {
    if (!routeDone()) return go('map');
    const q = QS();
    return `
    <div class="view donev" style="--rc:${R().color}">
      <div class="burst" aria-hidden="true"><span>${R().glyph}</span></div>
      <h2>${t('stageDone', { n: stops().length })}</h2>
      <div class="dn-seals">${plan().map(id => `<i class="${stDone(id) ? '' : 'todo'}">${stDone(id) ? stSeal(id) : stNo(id)}</i>`).join('')}</div>
      ${mas('party', t('masAsk', { n: stops().length, k: stNo('qian'), p: tx(q.where) }), 'mas-say mas-big')}
      ${actions(`<a class="btn block" href="#toqian">${t('yesQian')} →</a>`, subLink('#shop', t('noQian'), ICON.gift))}
    </div>`;
  };

  V.toqian = () => {
    if (!routeDone()) return go('map');
    const q = QS();
    return sheet(R().color, `
      <div class="nx slim"><span class="nx-num">${stNo('qian')}</span><div class="nx-t"><small>${t('stopNo', { n: stNo('qian') })} · ${t('toQianTitle')}</small><b>${tx(q.name)}</b><span>${tx(q.where)}</span></div></div>
      <div class="peek-acts"><a class="btn block" href="#fortune">${t('atQian')}</a></div>`);
  };

  /* ---------- fortune: 1 擲筊請示 → 2 搖籤 → 3 擲筊確認（三聖筊）→ 4 籤詩 ---------- */
  V.fortune = () => {
    if (!routeDone()) return go('map');
    const f = S.f;
    if (!f.set || f.step < 1) { f.set = qsetId(); f.step = 1; save(); }
    const names = ['f2', 'f3', 'f4', 'f5'];
    const bar = `<div class="fsteps">${names.map((k, i) => `<span class="${i + 1 < f.step ? 'done' : i + 1 === f.step ? 'on' : ''}"></span>`).join('')}</div>`;
    const head = f.step >= 4 ? `<div class="eyebrow">${routeChip()}<span>${stLabel('jieqian')}</span></div>` : `<div class="eyebrow">${routeChip()}<span>${t('stopNo', { n: stNo('qian') })} · ${tx(QS().name)} · ${f.step}/4</span></div>`;
    const verdict = (r) => r ? `<div class="verdict ${r}" id="verdict"><b>${t(r)}</b></div>` : `<div class="verdict-ph" id="verdict"></div>`;
    const faces = r => r === 'sheng' ? [1, 0] : r === 'xiao' ? [0, 0] : r === 'yin' ? [1, 1] : null;
    // the status (籤號, 聖筊 streak, result) sits INSIDE the altar box so it is always on screen with the blocks
    const altar = (r, top = '', bot = '') => { const fc = faces(r); return `<div class="altar throwzone ${fc ? 'landed' : 'held'}" id="altar">${ringsSVG}${top ? `<div class="alt-hud alt-top">${top}</div>` : ''}<div class="blocks" id="blocks">${blockEl(0, fc ? fc[0] : 1)}${blockEl(1, fc ? fc[1] : 1)}</div>${bot ? `<div class="alt-hud alt-bot">${bot}</div>` : ''}</div>`; };
    const shakeUI = (kind) => {
      const phone = motionLive, tube = kind === 'tube';
      const hint = tube ? 'fingerTube' : (matchMedia('(pointer: coarse)').matches ? 'fingerBlocks' : 'mouseBlocks');
      return `<div class="shake">
        <p class="sh-l">${ICON.hand}<span>${t(hint)}</span></p>
        <button type="button" class="sh-sound" data-act="sound" aria-pressed="${S.sound}" aria-label="${t('soundOn')}">${S.sound ? ICON.sound : ICON.mute}</button>
      </div>`;
    };
    const stickTag = f.stick ? `<div class="stickno"><small>${t('stickNo')}</small><b>${f.stick}</b></div>` : '';
    let body = '', act = '';
    if (f.step === 1) {
      body = altar(f.last, '', f.last ? verdict(f.last) : '');
      act = f.last === 'sheng' ? `<button class="btn green block" data-act="f-next">${t('f3')} →</button>` : shakeUI('blocks');
    }
    if (f.step === 2) {
      body = `<div class="altar tubezone" id="altar">${ringsSVG}${tubeSVG(f.stick)}${stickTag}<div class="alt-hud alt-bot"><div class="shakes" id="shakes">${[0, 1, 2].map(i => `<span class="${i < (f.stick ? 3 : f.shakes) ? 'on' : ''}"></span>`).join('')}<small>${t('shakeN', { n: f.stick ? 3 : f.shakes })}</small></div></div></div>`;
      act = f.stick ? `<button class="btn block" data-act="f-next">${t('f4')} →</button>` : shakeUI('tube');
    }
    if (f.step === 3) {
      const dots = `<div class="streak" aria-label="${t('streak', { n: f.streak })}">${[0, 1, 2].map(i => `<span class="${i < f.streak ? 'on' : ''} ${i === f.streak - 1 && f.last === 'sheng' ? 'new' : ''}">${i < f.streak ? '聖' : i + 1}</span>`).join('<b></b>')}</div>`;
      body = altar(f.last, `${stickTag}${dots}`, f.last ? verdict(f.last) : '');
      act = f.streak >= 3 ? `<button class="btn gold block" data-act="take">${t('takeIt')} →</button>`
        : (f.last && f.last !== 'sheng') ? `<button class="btn block" data-act="redraw">${t('redraw')}</button>`
        : shakeUI('blocks');
    }
    if (f.step === 4) {
      const p = poem();
      body = window.LSQCard.build(p, f.stick, qsetId(), S.lang, false);
      act = `<button type="button" class="btn block only-front" data-act="qflip">${t('readBtn')} →</button><button type="button" class="btn gold block only-back" data-act="readDone">${t('readDone')}</button>`;
    }
    // what the mascot says (and how it looks) for this step / last result
    const say = (() => {
      const r = f.last;
      if (f.step === 1) return r === 'sheng' ? ['cheer', t('masSheng1')] : r === 'xiao' ? ['wink', t('masXiao')] : r === 'yin' ? ['wow', t('masYin1')] : ['ponder', t('masF1')];
      if (f.step === 2) return f.stick ? ['love', t('masF2done', { n: f.stick })] : ['show', t('masF2')];
      if (f.step === 3) return f.streak >= 3 ? ['party', t('masTake')] : r === 'sheng' ? ['cheer', t('masStreak', { n: 3 - f.streak })] : r ? ['wow', t('masRedraw')] : ['smart', t('masF3')];
      return ['laugh', t('masF4')];
    })();
    if (f.step === 4) return `<div class="view fortunev qview">${head}<h2>${t('poemTitle', { n: f.stick })}</h2>${mas('laugh', t('masF4'), 'mas-say mas-compact only-front')}${mas('dream', t('masJie'), 'mas-say mas-compact only-back')}${body}${actions(act)}</div>`;
    return `<div class="view fortunev">${head}<h2>${t(names[f.step - 1])}</h2>${bar}${mas(say[0], say[1], 'mas-say')}${body}${actions(act)}</div>`;
  };

  V.reading = () => {
    const p = poem(); if (!p || S.f.step < 4) return go('fortune');
    return `
    <div class="view readv qview side-back">
      <div class="eyebrow">${routeChip()}<span>${stLabel('jieqian')}</span></div>
      <h2>${t('poemTitle', { n: S.f.stick })}</h2>
      ${mas('laugh', t('masF4'), 'mas-say mas-compact only-front')}${mas('dream', t('masJie'), 'mas-say mas-compact only-back')}
      ${window.LSQCard.build(p, S.f.stick, qsetId(), S.lang, true)}
      ${actions(`<button type="button" class="btn block only-front" data-act="qflip">${t('readBtn')} →</button><button type="button" class="btn gold block only-back" data-act="readDone">${t('readDone')}</button>`)}
    </div>`;
  };

  /* ---------- amulets ---------- */
  const recItems = () => (R() ? R().items : L.routes.all.items).slice(0, 4);
  const couponOn = () => S.f.taken;
  const priceOf = p => (couponOn() && recItems().slice(0, 2).includes(p.code) ? Math.round(p.price * 0.9) : p.price);
  const cartLines = () => Object.entries(S.cart).filter(([, q]) => q > 0).map(([c, q]) => { const p = L.products.find(x => x.code === c); return p ? { p, q, sum: priceOf(p) * q } : null; }).filter(Boolean);
  const cartCount = () => cartLines().reduce((a, l) => a + l.q, 0);
  const cartTotal = () => cartLines().reduce((a, l) => a + l.sum, 0);
  const qtyCtl = (p) => { const q = S.cart[p.code] || 0; return q ? `<div class="qty"><button type="button" data-dec="${p.code}" aria-label="−">−</button><input class="qin" type="number" inputmode="numeric" pattern="[0-9]*" min="0" max="999" value="${q}" data-qty="${p.code}" aria-label="${p.code} qty"><button type="button" data-inc="${p.code}" aria-label="+">+</button></div>` : `<button type="button" class="btn ghost addb" data-inc="${p.code}">+ ${t('add')}</button>`; };
  const prodCard = (p) => `
        <div class="prod">
          ${priceOf(p) !== p.price ? `<span class="badge">${t('off')}</span>` : ''}
          <div class="art" data-code="${p.code}">${p.img ? `<img src="${p.img}" alt="${tx(p.name)}" loading="lazy" decoding="async">` : prodSVG(p)}</div>
          <div class="code" style="color:${p.color}">${p.code}</div>
          <div class="nm">${tx(p.name)}</div>
          <div class="pr">${money(priceOf(p))}${priceOf(p) !== p.price ? ` <s>${money(p.price)}</s>` : ''}</div>
          ${qtyCtl(p)}
        </div>`;
  const cartBar = () => { const n = cartCount(); return `<div class="cartbar"><span>${n ? `${t('mCart')} · ${n}` : t('cartEmpty')}<br><b>${money(cartTotal())}</b></span><a class="btn gold" href="#pay">${t('mCart')} →</a></div>`; };

  V.shop = () => {
    const r = R() || L.routes.all, items = recItems().map(c => L.products.find(p => p.code === c)).filter(Boolean);
    return `
    <div class="view shopv">
      ${R() ? `<div class="eyebrow st-eb">${routeChip()}<span>${stLabel('amulet')}</span></div>` : ''}
      ${mas('love', t('masShop', { r: tx(r.name) }), 'mas-say mas-shop')}
      <div class="voucher" role="dialog" aria-modal="true" aria-label="${t('voucherTitle')}">
        <a class="v-x" href="#card" data-amulet="1" aria-label="${t('close')}">×</a>
        <div class="v-head"><span class="v-pct">${t('off')}</span><div><h2>${t('voucherTitle')}</h2></div></div>
        <div class="v-cut" aria-hidden="true"></div>
        <div class="v-items">${items.map(p => `
          <div class="v-item">
            <div class="art" data-code="${p.code}">${p.img ? `<img src="${p.img}" alt="${tx(p.name)}">` : prodSVG(p)}</div>
            <div class="v-t"><span class="code" style="color:${p.color}">${p.code}</span><b>${tx(p.name)}</b><span class="pr">${money(priceOf(p))}${priceOf(p) !== p.price ? ` <s>${money(p.price)}</s>` : ''}</span></div>
            ${qtyCtl(p)}
          </div>`).join('')}</div>
        <div class="v-foot">${cartCount() ? `<a class="btn gold block" href="#pay">${t('mCart')} · ${cartCount()} · ${money(cartTotal())} →</a>` : ''}<div class="v-row one"><a class="btn ghost v-more2" href="#shopall" data-amulet="1">${t('seeMore')} →</a></div></div>
      </div>
    </div>`;
  };

  let shopFilter = 'all';
  V.shopall = () => {
    const list = L.products.filter(p => shopFilter === 'all' || (shopFilter === 'A') === !p.gift);
    return `
    <div class="view">
      <h2>${t('allTitle')}</h2>
      <div class="tabs">${[['all', 'fAll'], ['A', 'fAmulet'], ['B', 'fGift']].map(([k, l]) => `<button type="button" data-sf="${k}" aria-pressed="${shopFilter === k}">${t(l)}</button>`).join('')}</div>
      <div class="grid">${list.map(p => prodCard(p)).join('')}</div>
      <p class="note">${t('guoLu')}</p>
      <p class="small">${t('shopSrc')}</p>
      ${cartBar()}
    </div>`;
  };

  const PAYS = [
    { id: 'apple', name: 'payApple', logos: ['pay/applepay.svg'] },
    { id: 'line', name: 'payLine', logos: ['pay/linepay.svg'] },
    { id: 'google', name: 'payGoogle', logos: ['pay/googlepay.svg'] },
    { id: 'card', name: 'payCardNm', logos: ['pay/visa.svg', 'pay/mastercard.svg', 'pay/jcb.svg'] },
    { id: 'cash', name: 'payCashNm', sub: 'payCashSub' }
  ];
  let payChoice = 'apple';
  V.pay = () => {
    const lines = cartLines();
    return `
    <div class="view payv">
      <h2>${t('payTitle')}</h2>
      ${lines.length ? `<section class="box"><ul class="cartlist">${lines.map(l => `<li>
          <span class="ci-img">${l.p.img ? `<img src="${l.p.img}" alt="">` : ''}</span>
          <span class="ci-t"><b>${l.p.code}</b> ${tx(l.p.name)}<small>${money(priceOf(l.p))}</small></span>
          <span class="ci-q"><button type="button" data-dec="${l.p.code}" aria-label="−">−</button><input class="qin" type="number" inputmode="numeric" pattern="[0-9]*" min="0" max="999" value="${l.q}" data-qty="${l.p.code}" aria-label="${l.p.code} qty"><button type="button" data-inc="${l.p.code}" aria-label="+">+</button></span>
          <button type="button" class="ci-x" data-rm="${l.p.code}" aria-label="${t('remove')}">${ICON.trash}</button>
        </li>`).join('')}</ul>
        <div class="ci-total"><span>${t('total')}</span><b>${money(cartTotal())}</b></div></section>
      <section class="box"><h3>${t('payMethod')}</h3><div class="paylist" role="radiogroup">${PAYS.map(m => `
        <button type="button" role="radio" data-pay="${m.id}" aria-checked="${payChoice === m.id}">
          <span class="pl-logo ${m.id}">${m.logos ? m.logos.map(s => `<img src="${s}" alt="">`).join('') : `<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="4" fill="none" stroke="#9E1B16" stroke-width="3"/><path d="M12 12h9v9h-9zM27 27h9v9h-9zM27 12h9v5M12 31h7M31 21h5" stroke="#9E1B16" stroke-width="3" fill="none"/></svg>`}</span>
          <span class="pl-t"><b>${t(m.name)}</b>${m.sub ? `<small>${t(m.sub)}</small>` : ''}</span><span class="pl-r" aria-hidden="true"></span></button>`).join('')}</div>
        <p class="note">${t('payDemo')}</p></section>
      ${actions(`<button type="button" class="btn block" data-act="placeOrder">${payChoice === 'cash' ? t('payCashNm') : t('payNow')} · ${money(cartTotal())}</button>`, subLink('#shopall', t('seeMore'), ICON.gift))}`
      : `<div class="empty">${mas('dream', '', 'mas-empty')}<b>${t('cartEmpty')}</b><p class="muted">${t('cartEmptyLead')}</p><a class="btn" href="#shopall">${t('mShop')} →</a></div>${actions(subLink('#card', t('cardTitle'), ICON.seal))}`}
    </div>`;
  };

  V.order = () => {
    const o = S.order; if (!o) return go('pay');
    return `
    <div class="view">
      <h2>${o.paid ? t('orderPaid') : t('orderCash')}</h2>
      <div class="qrbox" id="orderQr"></div>
      <section class="box"><table class="lines-tbl"><tbody>
        <tr><td>${t('orderNo')}</td><td><b>${o.no}</b></td></tr>
        ${o.lines.map(l => `<tr><td>${l.code} × ${l.q}</td><td>${money(l.sum)}</td></tr>`).join('')}
        <tr class="tot"><td>${t('amount')}</td><td>${money(o.amount)}</td></tr></tbody></table></section>
      <p class="note">${t('pickupAt')}</p>
      <p class="note">${t('guoLu')}</p>
      ${actions(R() && S.order && !S.guolu ? `<a class="btn gold block" href="#guolu">${t('toGuolu', { n: stNo('guolu') })} →</a>` : `<a class="btn gold block" href="#card">${t('toCard')} →</a>`)}
    </div>`;
  };

  /* ---------- 第 8 站：觀音爐過爐 ---------- */
  let guoluN = 0;
  V.guolu = () => {
    if (!R() || !S.order) return go('card');
    const love = S.route === 'love', n = S.guolu ? 3 : guoluN;
    return `
    <div class="view guoluv" style="--rc:${R().color}">
      <div class="eyebrow">${routeChip()}<span>${stLabel('guolu')}</span></div>
      <h2>${t('guoluTitle')}</h2>
      ${mas(S.guolu ? 'cheer' : 'smart', S.guolu ? t('guoluDone') : t(love ? 'masGuoluLove' : 'masGuolu'), 'mas-say')}
      <div class="gl-stage ${S.guolu ? 'done' : ''}" id="glStage" tabindex="0" aria-label="${t('guoluDrag')}">
        <svg class="gl-ring gl-back" viewBox="0 0 400 300" aria-hidden="true">
          <ellipse cx="200" cy="144" rx="144" ry="44" class="gl-track"/>
          <path class="gl-prog" d="M200 188 A144 44 0 1 1 200.01 188" pathLength="100"/>
          <path class="gl-arr" d="M-7 -6 L5 0 L-7 6" transform="translate(200 100)"/>
        </svg>
        <div class="gl-censer">${window.LSArt.censer('觀音')}</div>
        <span class="gl-smoke" aria-hidden="true"><i></i><i></i><i></i></span>
        <svg class="gl-ring gl-front" viewBox="0 0 400 300" aria-hidden="true">
          <defs><clipPath id="glNear"><rect x="0" y="144" width="400" height="156"/></clipPath></defs>
          <g clip-path="url(#glNear)"><ellipse cx="200" cy="144" rx="144" ry="44" class="gl-track"/><path class="gl-prog" d="M200 188 A144 44 0 1 1 200.01 188" pathLength="100"/></g>
          <path class="gl-arr" d="M7 -6 L-5 0 L7 6" transform="translate(200 188)"/>
          <path class="gl-arr" d="M-6 7 L0 -5 L6 7" transform="translate(56 144)"/>
          <path class="gl-arr" d="M-6 -7 L0 5 L6 -7" transform="translate(344 144)"/>
        </svg>
        ${S.guolu ? `<span class="gl-seal">爐</span>` : `<span class="gl-item" id="glItem">${love ? '<i class="gl-thread"></i>' : ''}<i class="gl-fu">符</i></span>`}
      </div>
      <div class="shakes gl-count" id="glCount">${[0, 1, 2].map(i => `<span class="${i < n ? 'on' : ''}"></span>`).join('')}<small>${S.guolu ? t('guoluN', { n: 3 }) : n ? t('guoluN', { n }) : t('guoluDrag')}</small></div>
      <ol class="steps gl-steps">${[].concat(t('guoluSteps')).map(s => `<li>${s}</li>`).join('')}</ol>
      ${S.guolu ? actions(`<a class="btn gold block" href="#card">${t('toCard')} →</a>`) : ''}
    </div>`;
  };

  V.card = () => {
    const r = R() || L.routes.all, st = R() ? plan() : [];
    const date = S.date || new Date().toISOString().slice(0, 10);
    const n = st.filter(stDone).length, k = lcKey(), d = date.replace(/-/g, '.');
    return `
    <div class="view cardv lcv" style="--rc:${r.color}">
      <h2>${t('cardTitle')}</h2>
      <div class="lc-wrap">
        ${lcCard(k)}
      </div>
      ${st.length ? `<div class="k-stamps${st.length > 9 ? ' many' : ''}" style="--rc:${r.color}">${st.map(id => `<span class="rseal ${stDone(id) ? 'on' : ''}">${stDone(id) ? `<i>${stSeal(id)}</i>` : ''}</span>`).join('')}</div>` : ''}
      ${mas('cheer', t('masCard'), 'mas-say')}
      <section class="box redeem"><h3>${t('cardRedeem')}</h3><div class="qrbox" id="cardQr"></div><p class="note">${t('exitTiger')}</p></section>
      <div class="kp-home">${subLink('#home', t('backHome'), ICON.home)}</div>
      ${actions(`<button type="button" class="btn gold block kp-save" data-act="saveKeep">${ICON.gift}${t('keepSave')}</button>`)}
    </div>`;
  };

  /* ---------- map context per view ---------- */
  function mapCtx(view) {
    const r = R(), color = r ? r.color : '#B8471F';
    const ctx = { color, markers: [], path: null, focus: null, spin: view === 'home', lang: S.lang, halls: true, goal: t('goal') };
    const dm = (id, i, state) => ({ id, pos: L.deities[id].pos, num: i + 1, seal: L.deities[id].seal, label: state === 'next' ? tx(L.deities[id].name) : short(tx(L.deities[id].name)), state });
    const pm = (id, state) => ({ id, pos: L.places[id].pos, num: '●', label: tx(L.places[id].name), state: 'place ' + state });
    const qm = state => { const q = QS(); return { id: 'q:' + qsetId(), pos: L.places[q.at].pos, num: q.glyph, label: tx(q.name), state: 'place ' + state }; };
    if (view === 'home' || view === 'gate' || view === 'lang' || view === 'routes') return ctx;
    if (!r) { ctx.markers = [pm('shop', 'next')]; return ctx; }
    const visited = S.stamps.filter(id => stops().includes(id)), lastV = visited[visited.length - 1];
    const here = { pos: lastV ? L.deities[lastV].pos : L.places.gate.pos, label: t('youAreHere'), flash: !!justArrived && justArrived === lastV };
    if (view === 'overview' || view === 'card') {
      ctx.markers = [pm('gate', ''), ...stops().map((id, i) => dm(id, i, S.stamps.includes(id) ? 'done' : 'preview'))];
      ctx.path = ['gate', stops()[0]];
      return ctx;
    }
    if (['map', 'scan', 'deity'].includes(view)) {
      ctx.here = here; ctx.stampAnim = justArrived;
      const target = view === 'deity' && current ? current : nextStop();
      ctx.markers = stops().map((id, i) => dm(id, i, id === target ? 'next' : S.stamps.includes(id) ? 'done' : 'dim'));
      if (target) { const done = visited.filter(id => id !== target); ctx.path = [done.length ? done[done.length - 1] : 'gate', target]; }
      return ctx;
    }
    if (['done', 'toqian', 'fortune', 'reading'].includes(view)) {
      ctx.here = here; ctx.markers = [...stops().map((id, i) => dm(id, i, 'done')), qm('next')]; ctx.path = [lastV || 'gate', QS().at]; return ctx;
    }
    if (view === 'guolu') { ctx.markers = [pm('shop', 'done'), dm('censer', stNo('guolu') - 1, 'next')]; ctx.path = ['shop', 'censer']; return ctx; }
    ctx.markers = [pm('shop', 'next')]; ctx.path = [QS().at, 'shop'];
    return ctx;
  }

  /* ---------- router ---------- */
  let redirected = null;
  function go(v) { redirected = v; return ''; }
  function view() { const h = location.hash.slice(1); return V[h] ? h : 'lang'; }

  function phases(v) {
    const p = phaseOf[v] || 0;
    const target = [S.route ? '#overview' : '#routes', S.route ? (routeDone() ? '#done' : '#map') : '#routes', '#toqian', '#shop'];
    const unlocked = [true, !!S.route, routeDone(), true];
    $('#phases').innerHTML = ['ph1', 'ph2', 'ph3', 'ph4'].map((k, i) => {
      const cls = p === i + 1 ? 'on' : (p > i + 1 ? 'done' : '');
      return `<button type="button" class="phase ${cls}" data-go="${target[i]}" ${unlocked[i] ? '' : 'disabled'}><i>${p > i + 1 ? '✓' : i + 1}</i><span>${t(k)}</span></button>`;
    }).join('');
  }

  let lastView = null, introPending = false, scanT = null;
  /* fit-to-screen: shrink (or grow) the one flexible picture of a game screen so the important status
     under/inside it is visible without scrolling — measured, so it works on every phone/tablet/desktop */
  const FIT = [
    // [flexible element, element that must stay on screen, min px, max px, mode]
    ['.fortunev:not(.qview) .altar', null, 190, 520, 'h'],
    ['.guoluv .gl-stage', '#glCount', 170, 400, 'w43'],
    ['.fortunev.qview .qcard', null, 250, 440, 'qc'],
    ['.lcv .lc-wrap', null, 230, 420, 'qc'],
    ['.deityv .front .fc-art', '.deityv .fliphint', 220, 400, 'h'],   // the deity picture stays big and clear
  ];
  function fitView() {
    if (!panel) return;
    for (const [sel, anSel, mn, mx, mode] of FIT) {
      const el = panel.querySelector(sel); if (!el) continue;
      const an = (anSel && panel.querySelector(anSel)) || el;
      const set = h => { if (mode === 'h') { el.style.setProperty('min-height', '0', 'important'); el.style.setProperty('height', h + 'px', 'important'); el.style.setProperty('--fs', Math.min(1, Math.max(.62, (h - 70) / 330)).toFixed(3)); } else { el.style.setProperty('max-width', Math.round(h * 4 / 3) + 'px', 'important'); } };
      if (mode === 'qc') {   // the poem card keeps its proportions: scale its width so the whole front fits
        el.style.transition = 'none'; el.style.setProperty('--qcw', mx + 'px');
        setTimeout(() => { el.style.transition = ''; }, 60);
        const act = panel.querySelector('.actions'), ah = act && getComputedStyle(act).position === 'sticky' ? act.getBoundingClientRect().height : 0;
        const r = el.getBoundingClientRect(), over = r.bottom + scrollY - (innerHeight - ah - 8);
        if (over > 0 && r.height > 0) {
          el.style.setProperty('--qcw', Math.round(Math.max(mn, r.width * (r.height - over) / r.height)) + 'px');
          for (let k = 0; k < 3; k++) {   // text under a picture can wrap when narrower: settle in a few steps
            const r2 = el.getBoundingClientRect(), o2 = r2.bottom + scrollY - (innerHeight - ah - 8);
            if (o2 <= 1 || r2.width <= mn) break;
            el.style.setProperty('--qcw', Math.round(Math.max(mn, r2.width * (r2.height - o2) / r2.height)) + 'px');
          }
        }
        continue;
      }
      set(mx);
      const act = panel.querySelector('.actions');
      const ah = act && getComputedStyle(act).position === 'sticky' ? act.getBoundingClientRect().height : 0;
      const limit = innerHeight - ah - 8;
      const bottom = an.getBoundingClientRect().bottom + scrollY;
      const cur = el.getBoundingClientRect().height;
      set(Math.round(Math.max(mn, Math.min(mx, cur - (bottom - limit)))));
    }
  }
  let fitT = null;
  window.addEventListener('resize', () => { clearTimeout(fitT); fitT = setTimeout(fitView, 120); });

  function render(scroll = true) {
    const v = view();
    redirected = null;
    const html = V[v]();
    if (redirected) { location.replace('#' + redirected); return; }
    document.documentElement.lang = { zh: 'zh-Hant', en: 'en', ja: 'ja', ko: 'ko', vi: 'vi', th: 'th' }[S.lang];
    const mode = MODE[v] || 'screen';
    document.body.dataset.view = v;
    document.body.dataset.mode = mode;
    document.body.dataset.map = { gate: 'off', home: 'home', map: 'full', screen: 'off' }[mode];
    if (scroll) document.body.classList.remove('mapopen');
    $('#mapFab').hidden = !FAB[v];
    $('#mapClose span').textContent = t('closeMap');
    panel.innerHTML = html;
    document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
    document.title = t('brand');
    phases(v);
    $('#hTitle').innerHTML = v === 'home' ? `<img class="ht-logo" src="cis/logo_mark_w.webp" alt="">${t('mapTitle')}` : '';
    $('#homeLink').hidden = v === 'home' || v === 'gate' || v === 'lang';
    $('#backBtn').hidden = v === 'lang';
    const cb = $('#cartBtn'); cb.hidden = !['shop', 'shopall', 'pay'].includes(v); $('#cartN').textContent = cartCount() || ''; $('#cartN').hidden = !cartCount();
    const rs = $('#shResume');
    if (rs) { const show = v === 'home' && R() && !S.finished; rs.hidden = !show; if (show) { rs.textContent = t('resume', { r: tx(R().name) }) + ' →'; rs.href = routeDone() ? (S.f.step >= 4 ? '#reading' : '#toqian') : (S.stamps.length ? '#map' : '#overview'); } }
    drawLightBtn();
    if (v === 'order' && S.order) qrInto($('#orderQr'), `LONGSHAN|${S.order.no}|${S.order.lines.map(l => l.code + 'x' + l.q).join(',')}|NT${S.order.amount}|${S.order.paid ? 'PAID' : 'CASH'}`);
    if (v === 'card') { S.finished = !!R(); save(); qrInto($('#cardQr'), `LONGSHAN-CARD|${S.route || 'none'}|${S.stamps.join(',')}|${S.f.set || '-'}:${S.f.stick || '-'}|${S.date || ''}`); }
    clearTimeout(scanT);
    if (v === 'scan') { qrInto($('#fakeQr'), 'LONGSHAN-STAMP|' + nextStop()); scanT = setTimeout(scanOk, 800 + Math.random() * 400); }
    if (v === 'routes') initCarousel();
    fitView(); requestAnimationFrame(fitView); setTimeout(fitView, 350);
    syncFab(v);
    if (v === 'map') setTimeout(mapGuide, 450);
    if (v === 'fortune') setTimeout(fortuneTip, 500);
    if (v === 'fortune') armFortune();
    if (v === 'guolu') armGuolu();
    if (v === 'routes' || v === 'overview') setTimeout(preloadHowto, 250);
    else if (!vBlob.started) setTimeout(warmHowto, 2500);
    if (R() && ['overview', 'map', 'scan', 'deity', 'card'].includes(v)) lcPreload();   // card art is downloaded early so each new picture appears at once
    if (v === 'deity') armFlip();
    if (v !== 'home') document.body.classList.remove('intro-wait');
    bgmApply(); drawMusicBtn();
    if ((v === 'fortune' && S.f.step === 4) || v === 'reading') window.LSQCard.arm(back => { const vw = $('.qview'); if (vw) vw.classList.toggle('side-back', back); });
    panel.querySelectorAll('.art img').forEach(img => img.addEventListener('error', () => { const box = img.parentElement, p = L.products.find(x => x.code === box.dataset.code); if (p) box.innerHTML = prodSVG(p); }, { once: true }));
    hideInfo();
    const enteringHome = v === 'home' && lastView !== 'home';
    if (enteringHome) { S.light = autoLight(); save(); applyLight(); drawLightBtn(); }
    window.__lsCtx = mapCtx(v);
    window.__lsCtx.topFit = v !== 'home';
    applyDim(v);
    if (window.LSMap) window.LSMap.set(window.__lsCtx);
    if (window.LSMap2D) window.LSMap2D.set(window.__lsCtx);
    if (enteringHome && window.LSMap) { window.LSMap.setSpin(true); if (introPending) { introPending = false; window.LSMap.intro(); mapIntroMas(); } else window.LSMap.overview(); }
    if (scroll) { window.scrollTo({ top: 0 }); panel.scrollTop = 0; }
    if (v === 'map' && justArrived && $('.pdots i.slam')) setTimeout(() => { play('land1', 1, 0.62) || synthClack(0.9, 0.5); play('tick', 0.6, 0.7, 0.04); try { navigator.vibrate && navigator.vibrate([18, 40, 12]); } catch (_) {} }, 520);
    if (v === 'map') justArrived = null;
    lastView = v;
    requestAnimationFrame(measurePeek);
  }
  /* phone: the map fills the space above the bottom sheet */
  function measurePeek() { if (document.body.dataset.mode !== 'map') return; document.documentElement.style.setProperty('--peekH', panel.offsetHeight + 'px'); }
  new ResizeObserver(measurePeek).observe(panel);
  const openMap = on => {
    document.body.classList.toggle('mapopen', on);
    if (on) { hideInfo(); requestAnimationFrame(() => { window.LSMap2D && window.LSMap2D.fit(); }); }
  };
  $('#mapFab').addEventListener('click', () => openMap(true));
  $('#mapClose').addEventListener('click', () => openMap(false));
  $('#backBtn').addEventListener('click', () => {
    const v = view();
    if (document.body.classList.contains('mapopen')) { openMap(false); return; }
    if (v === 'fortune' && S.f.step > 1 && S.f.step < 4) { S.f.step--; S.f.last = null; S.f.streak = 0; save(); render(false); return; }
    location.hash = '#' + (PARENT[v] || 'home');
  });

  function initCarousel() {
    const rc = $('#rc'); if (!rc) return;
    const sync = () => {
      const mid = rc.scrollLeft + rc.clientWidth / 2; let best = 0, bd = 1e9;
      [...rc.children].forEach((c, k) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = k; } });
      rcIdx = best; const now = $('#rcNow'); if (now) now.textContent = String(best + 1).padStart(2, '0');
      document.querySelectorAll('.rc-dots i').forEach((d, k) => d.classList.toggle('on', k === best));
      // no arrow pointing past the first / last route
      const pv = $('.rc-arrow.prev'), nx = $('.rc-arrow.next');
      if (pv) pv.classList.toggle('off', best === 0);
      if (nx) nx.classList.toggle('off', best === rc.children.length - 1);
    };
    requestAnimationFrame(() => { const c = rc.children[rcIdx]; if (c) rc.scrollLeft = c.offsetLeft - (rc.clientWidth - c.offsetWidth) / 2; sync(); });
    rc.addEventListener('scroll', () => { clearTimeout(rc._t); rc._t = setTimeout(sync, 60); }, { passive: true });
  }

  /* ---------- stage: 3D on the home page, 2D plan on route pages ---------- */
  const is2d = v => v !== 'home';
  function applyDim(v = view()) {
    const st = $('#stage'), two = is2d(v);
    st.classList.toggle('is2d', two);
    if (window.LSMap) window.LSMap.pause(two);
  }
  function applyLight() { $('#stage').classList.toggle('night', S.light === 'night'); if (window.LSMap) window.LSMap.setLight(S.light); }
  function drawLightBtn() {
    const b = $('#lightBtn'); if (!b) return;
    const night = S.light === 'night';
    b.classList.toggle('night', night); b.setAttribute('aria-pressed', String(night));
    b.setAttribute('aria-label', night ? t('nightMode') : t('dayMode')); b.title = night ? t('nightMode') : t('dayMode');
  }
  function drawMusicBtn() { const b = $('#musicBtn'); if (!b) return; const on = S.music !== false; b.setAttribute('aria-pressed', String(on)); b.classList.toggle('off', !on); b.title = on ? '♪' : '♪ ×'; }
  $('#musicBtn').addEventListener('click', () => { S.music = S.music === false; save(); ensureAC(); drawMusicBtn(); bgmApply(); });
  $('#lightBtn').addEventListener('click', () => { S.light = S.light === 'night' ? 'day' : 'night'; save(); applyLight(); drawLightBtn(); });
  document.querySelector('.zoomer').addEventListener('click', e => {
    const b = e.target.closest('[data-zoom]'); if (!b) return;
    if (b.dataset.zoom === 'fit') { hideInfo(); if (is2d(view())) window.LSMap2D && window.LSMap2D.fit(); else window.LSMap && window.LSMap.fit(); return; }
    const f = b.dataset.zoom === '1' ? 1.3 : 1 / 1.3;
    if (is2d(view())) window.LSMap2D && window.LSMap2D.zoom(f); else window.LSMap && window.LSMap.zoom(f);
  });

  /* ---------- tap a hall, area or marker on the map ---------- */
  const info = $('#stageInfo');
  function hideInfo() { if (info) info.hidden = true; }
  const godCard = (id, extraTag) => {
    const d = L.deities[id], g = L.godInfo[id] || {}; const k = stops().indexOf(id);
    const tag = extraTag || (k >= 0 ? t('inRoute', { n: k + 1 }) : '');
    return `<div class="si-rich">
      <div class="si-pic">${g.img ? `<img src="${g.img}" alt="${tx(d.name)}">` : `<div class="si-noimg"><span>${d.seal}</span></div>`}</div>
      <div class="si-body"><b>${tx(d.name)}</b><span class="si-hall">${tx(d.hall)}</span>${tag ? `<span class="si-tag">${tag}</span>` : ''}
        <p>${tx(g.fact) || tx(d.role)}</p>
        ${g.url ? `<a class="si-link" href="${g.url}" target="_blank" rel="noopener">${t('officialSite')} ↗</a><small class="si-src">${t('imgSrc')}</small>` : ''}</div>
      <button type="button" class="si-x" aria-label="${t('close')}">×</button></div>`;
  };
  const simple = (glyph, title, body) => `<span class="si-seal">${glyph}</span><div><b>${title}</b>${body ? `<p>${body}</p>` : ''}</div><button type="button" class="si-x" aria-label="${t('close')}">×</button>`;
  window.addEventListener('ls-pick', e => {
    const { kind, id } = e.detail; const v = view(), rich = v !== 'home';
    let html = '';
    if (kind === 'hall') {
      const h = L.halls[id], gid = L.hallGod[id];
      if (rich && gid) html = godCard(gid, t('insideHall') + ' · ' + tx(h.name));
      else if (id === 0 && rich) html = godCard('sanchuan');
      else html = simple(tx(h.name).replace(/\s.*$/, '').slice(0, 1), tx(h.name), tx(h.desc));
    } else if (kind === 'area') {
      const a = L.areas[id]; if (!a) return;
      html = simple(tx(a).slice(0, 1), tx(a), tx(L.areaDesc[id]));
    } else if (String(id).startsWith('q:')) { const q = L.qianSets[id.slice(2)]; html = simple(q.glyph, tx(q.name), tx(q.where)); }
    else if (L.deities[id]) html = godCard(id);
    else if (L.places[id]) html = simple('●', tx(L.places[id].name), '');
    else return;
    info.innerHTML = html;
    info.classList.toggle('rich', html.includes('si-rich'));
    info.hidden = false;
  });
  if (info) info.addEventListener('click', e => { if (e.target.closest('.si-x')) hideInfo(); });

  /* ---------- sound: recorded CC0 samples (sounds.js), Web Audio; synth fallback ---------- */
  let ac = null; const BUF = {}; let decoding = false;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  const audio = () => {
    if (!S.sound) return null;
    try {
      if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); }
      if (ac.state === 'suspended') ac.resume();
      if (!decoding && window.LS_SND) {
        decoding = true;
        Object.entries(window.LS_SND).forEach(([k, b64]) => {
          const bin = atob(b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
          try { const pr = ac.decodeAudioData(u8.buffer, b => { BUF[k] = b; }, () => {}); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {}
        });
      }
    } catch (e) { ac = null; }
    return ac;
  };
  // unlock audio on the first touch anywhere (iOS needs a gesture + a played buffer)
  const unlock = () => { const a = audio(); if (!a) return; try { const b = a.createBuffer(1, 1, 22050), n = a.createBufferSource(); n.buffer = b; n.connect(a.destination); n.start(0); } catch (e) {} };
  ['pointerdown', 'touchend', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, { once: true, passive: true }));
  /* background music on the opening 3D map — synthesized for this project, loaded lazily (bgm.js) */
  const bgm = { buf: null, src: null, gain: null, loading: false };
  function ensureAC() { try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} return ac; }
  function bgmLoad(done) {
    if (bgm.buf) return done();
    if (bgm.loading) return; bgm.loading = true;
    const go = () => { const a = ensureAC(); if (!a || !window.LS_BGM) { bgm.loading = false; return; }
      const bin = atob(window.LS_BGM), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      const ok = b => { bgm.buf = b; bgm.loading = false; done(); };
      try { const pr = a.decodeAudioData(u8.buffer, ok, () => { bgm.loading = false; }); if (pr && pr.catch) pr.catch(() => {}); } catch (e) { bgm.loading = false; } };
    if (window.LS_BGM) return go();
    const sc = document.createElement('script'); sc.src = 'bgm.js'; sc.onload = go; sc.onerror = () => { bgm.loading = false; }; document.head.appendChild(sc);
  }
  function bgmApply() {
    const want = view() === 'home' && S.music !== false && !document.hidden;
    const a = ac;
    if (want) {
      if (bgm.src) return;
      if (!bgm.buf) return bgmLoad(bgmApply);
      const c = ensureAC(); if (!c || c.state !== 'running') return;
      const src = c.createBufferSource(), g = c.createGain(); src.buffer = bgm.buf; src.loop = true;
      g.gain.setValueAtTime(0, c.currentTime); g.gain.linearRampToValueAtTime(.3, c.currentTime + 2.5);
      src.connect(g).connect(c.destination); src.start(); bgm.src = src; bgm.gain = g;
    } else if (bgm.src && a) {
      const src = bgm.src, g = bgm.gain; bgm.src = null;
      g.gain.cancelScheduledValues(a.currentTime); g.gain.setValueAtTime(g.gain.value, a.currentTime); g.gain.linearRampToValueAtTime(0, a.currentTime + .9);
      setTimeout(() => { try { src.stop(); } catch (e) {} }, 1000);
    }
  }
  document.addEventListener('visibilitychange', bgmApply);
  document.addEventListener('pointerdown', () => { if (view() === 'home' && !bgm.src) { ensureAC(); setTimeout(bgmApply, 60); } }, { passive: true });

  function play(name, gain = 1, rate = 1, when = 0) {
    const a = audio(); if (!a || !BUF[name]) return false;
    const n = a.createBufferSource(); n.buffer = BUF[name]; n.playbackRate.value = rate;
    const g = a.createGain(); g.gain.value = gain; n.connect(g).connect(a.destination); n.start(a.currentTime + when); return true;
  }
  const any = (pre, n) => pre + (1 + Math.floor(Math.random() * n));
  function synthClack(gain, pitch) {
    const a = audio(); if (!a) return; const t0 = a.currentTime;
    const len = Math.floor(a.sampleRate * 0.09), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 6);
    const n = a.createBufferSource(); n.buffer = buf;
    const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1800 * pitch; bp.Q.value = 3;
    const g = a.createGain(); g.gain.value = gain; n.connect(bp).connect(g).connect(a.destination); n.start(t0);
  }
  // blocks knocking together in the hand
  function clack(gain = 0.8, pitch = 1) { if (!play(Math.random() < .5 ? 'tick' : 'tick2', Math.min(1, gain * 2.2), pitch * (0.92 + Math.random() * .16))) synthClack(gain, pitch); }
  // two blocks hitting the floor (each sample already carries its own bounces)
  function landSound() {
    const a = any('land', 4); let b = any('land', 4); if (b === a) b = a === 'land1' ? 'land2' : 'land1';
    if (!play(a, 1, 0.95 + Math.random() * .1)) { synthClack(0.9, 1); setTimeout(() => synthClack(0.5, 1.15), 70); return; }
    play(b, 0.8, 0.95 + Math.random() * .1, 0.05 + Math.random() * 0.06);
  }
  function rattle() { if (!play(any('rat', 3), 1, 0.95 + Math.random() * .12)) synthRattle(); }
  function stickOut() { if (!play('stick', 1)) synthClack(0.5, 1.4); }
  function synthRattle(dur = 0.5) {
    const a = audio(); if (!a) return; const t0 = a.currentTime;
    for (let i = 0; i < 22; i++) {
      const at = t0 + Math.random() * dur, len = Math.floor(a.sampleRate * 0.02), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
      for (let j = 0; j < len; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / len, 3);
      const n = a.createBufferSource(); n.buffer = buf; const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400 + Math.random() * 1800; bp.Q.value = 6;
      const g = a.createGain(); g.gain.value = 0.3; n.connect(bp).connect(g).connect(a.destination); n.start(at);
    }
  }

  /* ---------- shake detection ---------- */
  let motionState = 'none';   // none | need (iOS permission) | on
  let motionLive = false;      // true once real motion data arrives
  const touchy = matchMedia('(pointer: coarse)').matches;
  let framed = true; try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (touchy && 'DeviceMotionEvent' in window) motionState = typeof DeviceMotionEvent.requestPermission === 'function' ? 'need' : 'on';
  /* shaking works by default: iPhone only lets a page read motion after a tap, so the first tap on the
     fortune steps (or on the way there) asks for it silently — no extra "shake your phone" button */
  /* iPhone: the page may only read motion after the visitor allows it, and only from a tap.
     Every tap on the way into / during 擲筊・搖籤 asks again until it is allowed (iPhone shows its box only when it still needs an answer). */
  let motionAsked = false;   // a request is in flight
  const askMotion = () => {
    if (motionState === 'on' || motionAsked || framed) return;
    if (typeof DeviceMotionEvent === 'undefined' || typeof DeviceMotionEvent.requestPermission !== 'function') return;
    if (!['done', 'toqian', 'fortune'].includes(view())) return;
    motionAsked = true;
    let p; try { p = DeviceMotionEvent.requestPermission(); } catch (_) { motionAsked = false; return; }
    Promise.resolve(p).then(r => { motionState = r === 'granted' ? 'on' : 'need'; motionAsked = false; }).catch(() => { motionAsked = false; });
  };
  ['click', 'touchend'].forEach(ev => document.addEventListener(ev, askMotion, true));
  let lastShake = 0, tilt = { x: 0, y: 0 }, prevG = null;
  window.addEventListener('devicemotion', e => {
    const g = e.accelerationIncludingGravity, lin = e.acceleration && e.acceleration.x != null ? e.acceleration : null;
    if ((!g || g.x == null) && !lin) return;
    if (!motionLive) { motionLive = true; if (view() === 'fortune') render(false); }
    // a shake/flick = strong linear acceleration OR a sudden jump in the raw reading (works on phones that only give one of them)
    let mag = lin ? Math.hypot(lin.x || 0, lin.y || 0, lin.z || 0) : 0, jump = 0;
    if (g && g.x != null) { if (prevG) jump = Math.hypot(g.x - prevG.x, g.y - prevG.y, (g.z || 0) - (prevG.z || 0)); prevG = { x: g.x, y: g.y, z: g.z || 0 }; if (!lin) mag = Math.abs(Math.hypot(g.x, g.y, g.z || 0) - 9.81); }
    tilt.x = tilt.x * 0.8 + (lin ? lin.x : 0) * 0.2; tilt.y = tilt.y * 0.8 + (lin ? lin.y : 0) * 0.2;
    if (view() !== 'fortune') return;
    if ((mag > 10 || jump > 9) && performance.now() - lastShake > 500) { lastShake = performance.now(); onShake(); }
  });
  function onShake() {
    if (document.querySelector('.gd-modal, .lc-modal')) return;   // 小龍 is still talking
    const f = S.f;
    if (f.step === 2 && !f.stick) shakeTube();
    else if (canThrow()) throwBlocks();
  }

  /* blocks: held together (edge-on, like in the hand) → swipe up → they fly apart, flip and land on the result */
  let tossing = false, heldRAF = null;
  const canThrow = () => { const f = S.f; return (f.step === 1 && f.last !== 'sheng') || (f.step === 3 && f.streak < 3 && (!f.last || f.last === 'sheng')); };
  let regatherT = null;
  const HALF = 21;  // half the pair's width: the flat faces meet in the middle
  const heldPose = { gap: HALF, dx: 0, dy: 0 };
  function armFortune() {
    cancelAnimationFrame(heldRAF); clearTimeout(regatherT);
    armTube();
    const zone = $('#altar.throwzone'); if (!zone || !canThrow()) return;
    const b0 = $('#blk0'), b1 = $('#blk1');
    const g = { on: false, id: null, x0: 0, y0: 0, dx: 0, dy: 0, vy: 0, ly: 0, lt: 0 };
    Object.assign(heldPose, { gap: HALF, dx: 0, dy: 0 });
    const loop = now => {
      if (!document.body.contains(b0) || tossing || !zone.classList.contains('held')) return;
      if (!g.on) { g.dx *= .8; g.dy *= .8; }
      const bob = g.on ? 0 : Math.sin(now / 520) * 3, sway = g.on ? g.dx * .12 : Math.sin(now / 900) * 1.5;
      const ox = g.dx + tilt.x * 3, oy = g.dy + bob - tilt.y * 3;
      Object.assign(heldPose, { gap: HALF, dx: ox, dy: oy });
      b0.style.transform = `translate(${-HALF + ox}px, ${oy}px) rotate(${sway}deg)`;
      b1.style.transform = `translate(${HALF + ox}px, ${oy}px) rotate(${sway}deg)`;
      heldRAF = requestAnimationFrame(loop);
    };
    const regather = (instant) => {
      clearTimeout(regatherT);
      if (!zone.classList.contains('landed') || tossing) return;
      zone.classList.add('regather'); zone.classList.remove('landed'); zone.classList.add('held');
      [b0, b1].forEach(b => { b.style.transform = ''; });
      setTimeout(() => {
        [b0, b1].forEach(b => { const fc = b.querySelector('.bface'); if (fc) { fc.innerHTML = faceSVG(true); fc.style.transform = ''; fc.style.filter = ''; } });
        clack(.45, 1.1);
      }, instant ? 0 : 160);
      setTimeout(() => { zone.classList.remove('regather'); cancelAnimationFrame(heldRAF); heldRAF = requestAnimationFrame(loop); }, instant ? 30 : 420);
    };
    zone._regather = regather;
    zone.tabIndex = 0; zone.setAttribute('role', 'button'); zone.setAttribute('aria-label', t('fingerBlocks'));
    zone.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !tossing && canThrow()) { e.preventDefault(); if (zone.classList.contains('landed')) regather(true); setTimeout(() => throwBlocks(), 40); } });
    if (zone.classList.contains('landed')) regatherT = setTimeout(() => regather(false), 1600);
    else heldRAF = requestAnimationFrame(loop);
    const toss = () => { g.on = false; zone.classList.remove('grab'); throwBlocks(true); };
    zone.addEventListener('pointerdown', e => {
      if (tossing || g.on || e.target.closest('button')) return;
      if (zone.classList.contains('landed')) regather(true);
      Object.assign(g, { on: true, id: e.pointerId, x0: e.clientX - g.dx, y0: e.clientY - g.dy, vy: 0, ly: e.clientY, lt: performance.now() });
      try { zone.setPointerCapture(e.pointerId); } catch (_) {}
      zone.classList.add('grab'); audio();
    });
    zone.addEventListener('pointermove', e => {
      if (!g.on || e.pointerId !== g.id || tossing) return;
      const now = performance.now();
      g.dx = Math.max(-40, Math.min(40, (e.clientX - g.x0) * .35));
      g.dy = Math.max(-70, Math.min(30, (e.clientY - g.y0) * .6));
      g.vy = g.vy * .5 + ((e.clientY - g.ly) / Math.max(8, now - g.lt)) * .5; g.ly = e.clientY; g.lt = now;
      if (e.clientY - g.y0 < -120) toss();   // swiped far enough: off they go
    });
    const up = e => {
      if (!g.on || e.pointerId !== g.id) return;
      g.on = false; zone.classList.remove('grab');
      if (!tossing && (g.dy < -22 || g.vy < -.45)) throwBlocks(true);
    };
    zone.addEventListener('pointerup', up); zone.addEventListener('pointercancel', up);
    ['gesturestart', 'gesturechange'].forEach(ev => zone.addEventListener(ev, e => e.preventDefault()));
  }
  function armTube() {
    const zone = $('#altar.tubezone'), tb = zone && zone.querySelector('.tube'); if (!zone || S.f.stick) return;
    const g = { on: false, x0: 0, ext: 0, dir: 0, last: 0 };
    zone.tabIndex = 0; zone.setAttribute('role', 'button'); zone.setAttribute('aria-label', t('fingerTube'));
    zone.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !S.f.stick) { e.preventDefault(); shakeTube(true); } });
    zone.addEventListener('pointerdown', e => { Object.assign(g, { on: true, x0: e.clientX, ext: e.clientX, dir: 0 }); try { zone.setPointerCapture(e.pointerId); } catch (_) {} zone.classList.add('grab'); audio(); });
    zone.addEventListener('pointermove', e => {
      if (!g.on || S.f.stick) return;
      const x = e.clientX; tb.style.transform = `rotate(${Math.max(-18, Math.min(18, (x - g.x0) * 0.25))}deg)`;
      const d = Math.sign(x - g.ext);
      if (d === g.dir || !g.dir) { if (!g.dir || (d === 1 ? x > g.ext : x < g.ext)) g.ext = x; if (!g.dir && Math.abs(x - g.x0) > 12) g.dir = Math.sign(x - g.x0); return; }
      if (Math.abs(x - g.ext) > 26 && performance.now() - g.last > 220) { g.last = performance.now(); g.dir = d; g.ext = x; shakeTube(true); }
    });
    const up = () => { g.on = false; zone.classList.remove('grab'); if (tb) tb.style.transform = ''; };
    zone.addEventListener('pointerup', up); zone.addEventListener('pointercancel', up);
  }
  const pick = (r, fails, cap, pSheng) => fails >= cap ? 'sheng' : (Math.random() < pSheng ? 'sheng' : (r < 0.6 ? 'xiao' : 'yin'));
  function throwBlocks(shook) {
    if (tossing) return;
    const f = S.f, zone = $('#altar'); if (!zone) return;
    clearTimeout(regatherT);
    if (zone.classList.contains('landed')) ['#blk0', '#blk1'].forEach((sel, i) => { const fc = $(sel + ' .bface'); if (fc) { fc.innerHTML = faceSVG(true); fc.style.transform = ''; } });
    let res;
    if (f.step === 1) res = pick(Math.random(), f.askFails, 2, 0.5);
    else {
      // how many full tries the 3-holy confirmation needs: 1st 38% · 2nd 42% · 3rd 15% · 4th 5%
      if (f.cPlan == null) { const r = Math.random(); f.cPlan = r < .38 ? 0 : r < .80 ? 1 : r < .95 ? 2 : 3; }
      if ((f.cFails || 0) < f.cPlan) { if (f.failAt == null) f.failAt = Math.floor(Math.random() * 3); res = f.streak === f.failAt ? (Math.random() < .6 ? 'xiao' : 'yin') : 'sheng'; }
      else res = 'sheng';
    }
    const hp = Object.assign({}, heldPose);
    const finalRound = res === 'sheng' ? [true, false] : res === 'xiao' ? [false, false] : [true, true];
    const finish = () => {
      tossing = false; f.last = res;
      if (f.step === 1 && res !== 'sheng') f.askFails++;
      if (f.step === 3) { if (res === 'sheng') f.streak++; else f.cFails++; }
      save(); render(false);
    };
    if (reduced()) { landSound(); finish(); return; }
    tossing = true; cancelAnimationFrame(heldRAF);
    zone.classList.remove('held', 'landed'); zone.classList.add('tossing');
    const v = $('#verdict'); if (v) v.classList.add('fade');
    const blks = [$('#blk0'), $('#blk1')];
    const conf = blks.map((b, i) => {
      const startRound = true, endRound = finalRound[i];
      let n = 3 + Math.floor(Math.random() * 2); if ((n % 2 === 0) !== (startRound === endRound)) n++;
      return { b, startRound, n, dx: (i ? 1 : -1) * (58 + Math.random() * 22), dy: (Math.random() - .5) * 26, rot: (i ? 1 : -1) * (25 + Math.random() * 60) + (Math.random() - .5) * 40, spin: (Math.random() < .5 ? -1 : 1) * 180 * (1 + Math.random()), face: b.querySelector('.bface'), side: b.querySelector('.bside'), sh: b.querySelector('.bshadow'), cur: startRound, sideOn: true };
    });
    conf.forEach(c => { c.face.style.opacity = '0'; c.side.style.opacity = '1'; });
    const setFace = (c, round) => { if (c.cur === round) return; c.cur = round; c.face.innerHTML = faceSVG(round); };
    const RISE = Math.max(-70, Math.min(hp.dy, 0) - 42);
    const T1 = 230, T2 = T1 + 820, T3 = T2 + 450; let hit = false; const t0 = performance.now();
    const ease = x => 1 - Math.pow(1 - x, 3);
    const step = now => {
      const el = now - t0;
      conf.forEach((c, i) => {
        const sx = (i ? hp.gap : -hp.gap) + hp.dx;
        let x, y, s, r, th = 0;
        if (el < T1) { // still together: shoot up out of the hand
          const k = el / T1, e = ease(k);
          x = sx; y = hp.dy + (RISE - hp.dy) * e; s = 1 + .1 * e; r = 0;
        } else if (el < T2) { // apart: tumble and fall onto the floor
          const k = (el - T1) / (T2 - T1), e = ease(k);
          x = sx * (1 - e) + c.dx * e; y = RISE * (1 - k) + c.dy * k - Math.sin(Math.PI * k) * 22; s = 1.1 - .1 * k + Math.sin(Math.PI * k) * .08;
          r = c.rot * e + c.spin * k; th = c.n * Math.PI * k;
        } else { // land, small bounce
          const k = Math.min(1, (el - T2) / (T3 - T2));
          if (!hit) { hit = true; landSound(); }
          x = c.dx; y = c.dy - Math.abs(Math.sin(k * Math.PI * 2)) * 8 * (1 - k); s = 1 + Math.abs(Math.sin(k * Math.PI * 2)) * .05 * (1 - k); r = c.rot + c.spin; th = c.n * Math.PI;
        }
        const cos = Math.cos(th);
        if (th < Math.PI / 2) { // edge-on half turning away
          c.side.style.transform = `scaleX(${Math.max(.06, Math.abs(cos))})`; c.side.style.filter = `brightness(${.8 + .2 * Math.abs(cos)})`;
        } else {
          if (c.sideOn) { c.sideOn = false; c.side.style.opacity = '0'; c.face.style.opacity = '1'; }
          const visRound = (Math.floor((th + Math.PI / 2) / Math.PI) % 2 === 0) ? c.startRound : !c.startRound;
          setFace(c, visRound);
          c.face.style.transform = `scaleY(${Math.max(.07, Math.abs(cos))})`;
          c.face.style.filter = `brightness(${.75 + .25 * Math.abs(cos)})`;
        }
        c.b.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`;
        const h = el < T2 ? Math.min(1, Math.max(0, (y - c.dy) / (RISE - c.dy))) : 0;
        c.sh.style.transform = `translate(${h * 6}px, ${10 - y * .0 + 46 * h}px) scale(${1 - h * .45})`; c.sh.style.opacity = String(Math.max(0, .34 - h * .34));
      });
      if (el < T3) requestAnimationFrame(step); else setTimeout(finish, 420);
    };
    requestAnimationFrame(step);
  }
  function shakeTube(byHand) {
    const f = S.f; if (f.stick || tossing) return;
    const tb = $('.tube'); if (tb && !byHand) { tb.classList.remove('shake'); void tb.getBBox(); tb.classList.add('shake'); }
    if (tb && byHand) { const st = tb.querySelector('.sticks'); if (st) { st.style.transform = 'translateY(-7px)'; setTimeout(() => { st.style.transform = ''; }, 120); } }
    rattle();
    f.shakes = Math.min(3, (f.shakes || 0) + 1);
    const sh = $('#shakes'); if (sh) { sh.querySelectorAll('span').forEach((s, i) => s.classList.toggle('on', i < f.shakes)); sh.querySelector('small').textContent = t('shakeN', { n: f.shakes }); }
    if (f.shakes >= 3) { tossing = true; setTimeout(() => { tossing = false; f.stick = 1 + Math.floor(Math.random() * L.qianData[f.set].length); save(); render(false); stickOut(); }, 650); }
    save();
  }

  /* deity card: tap OR swipe sideways to turn it over; while swiping the card follows the finger */
  function flipTo(fl, ang, animate = true) {
    const inn = fl.querySelector('.flip-in'); if (!inn) return;
    fl.classList.remove('hinting'); fl.dataset.ang = ang;
    inn.style.transition = animate ? 'transform .7s cubic-bezier(.3,.7,.25,1)' : 'none';
    inn.style.transform = `rotateY(${ang}deg)`;
    const back = Math.round(((ang % 360) + 360) % 360 / 180) % 2 === 1;
    fl.classList.toggle('flipped', back);
    const h = $('.fliphint'); if (h) h.classList.toggle('flipped', back);
  }
  function armFlip() {
    const fl = $('#flip'); if (!fl) return;
    fl.dataset.ang = 0;
    const g = { on: false, drag: false, x0: 0, y0: 0, base: 0, lx: 0, lt: 0, vx: 0, id: null };
    fl.addEventListener('pointerdown', e => {
      if (e.target.closest('[data-noflip]') || (e.pointerType === 'mouse' && e.button !== 0)) return;
      Object.assign(g, { on: true, drag: false, x0: e.clientX, y0: e.clientY, base: +fl.dataset.ang || 0, lx: e.clientX, lt: performance.now(), vx: 0, id: e.pointerId });
    });
    fl.addEventListener('pointermove', e => {
      if (!g.on || e.pointerId !== g.id) return;
      const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
      if (!g.drag) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { g.on = false; return; } // vertical: let the page scroll
        if (Math.abs(dx) < 8) return;
        g.drag = true; try { fl.setPointerCapture(e.pointerId); } catch (_) {}
      }
      const now = performance.now(); g.vx = g.vx * .5 + ((e.clientX - g.lx) / Math.max(8, now - g.lt)) * .5; g.lx = e.clientX; g.lt = now;
      const w = fl.getBoundingClientRect().width || 320;
      flipTo(fl, g.base + Math.max(-200, Math.min(200, dx / w * 220)), false);
    });
    const up = e => {
      if (!g.on) return; g.on = false;
      if (!g.drag) return;
      fl.dataset.dragged = '1'; setTimeout(() => { fl.dataset.dragged = ''; }, 350);
      const dx = e.clientX - g.x0, w = fl.getBoundingClientRect().width || 320;
      const turn = Math.abs(dx) > w * .22 || Math.abs(g.vx) > .45;
      const dir = (Math.abs(g.vx) > .45 ? Math.sign(g.vx) : Math.sign(dx)) || 1;
      flipTo(fl, turn ? g.base + dir * 180 : g.base, true);
    };
    fl.addEventListener('pointerup', up); fl.addEventListener('pointercancel', up);
  }

  /* QR scan: finishes on its own after 2–4 s (demo), then opens the deity card */
  function scanOk() {
    clearTimeout(scanT);
    if (view() !== 'scan') return;
    const vf = $('#vf'); if (!vf || vf.classList.contains('ok')) return;
    vf.classList.add('ok');
    const st = $('.sc-status'); if (st) st.classList.add('done');
    setTimeout(() => { if (view() !== 'scan') return; current = nextStop(); location.hash = '#deity'; }, reduced() ? 200 : 650);
  }

  /* ---------- actions ---------- */
  const rand = n => Math.floor(Math.random() * n);
  document.addEventListener('click', e => {
    const mt = e.target.closest('[data-mas]');
    if (mt) { const snd = ['drg_rawr', 'drg_rawrup', 'drg_puff', 'drg_rara'][Math.floor(Math.random() * 4)]; play(snd, .95, .96 + Math.random() * .1); mt.classList.remove('boop'); void mt.offsetWidth; mt.classList.add('boop'); return; }
    const pl = e.target.closest('[data-pick-lang]');
    if (pl) { S.lang = pl.dataset.pickLang; save(); audio(); document.querySelectorAll('.lv-btn').forEach(x => x.classList.toggle('on', x === pl)); setTimeout(() => { location.hash = '#gate'; }, 260); return; }
    const am = e.target.closest('[data-amulet]');
    if (am && R()) { S.amuletOk = true; save(); }
    const b = e.target.closest('[data-rm],[data-rcgo],[data-route],[data-act],[data-inc],[data-dec],[data-pay],[data-go],[data-sf],[data-lang]');
    if (!b) return;
    if (b.dataset.rcgo) { const rc = $('#rc'); if (rc) { const n = rc.children.length; rcIdx = Math.min(n - 1, Math.max(0, rcIdx + +b.dataset.rcgo)); $('.rc-arrow.prev').classList.toggle('off', rcIdx === 0); $('.rc-arrow.next').classList.toggle('off', rcIdx === n - 1); rc.children[rcIdx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } return; }
    if (b.dataset.go) { location.hash = b.dataset.go; return; }
    if (b.dataset.lang) { S.lang = b.dataset.lang; save(); drawMenu(); render(false); return; }
    if (b.dataset.sf) { shopFilter = b.dataset.sf; render(false); return; }
    if (b.dataset.route) {
      const rid = b.dataset.route, busy = S.route && !S.finished && hasProgress();
      if (busy && S.route === rid) {
        askModal({ title: t('askSameT', { r: tx(R().name) }), text: t('askSameP'), ok: t('btnCont'), alt: t('btnRestart'),
          onOk: () => { location.hash = routeDone() ? '#done' : '#map'; },
          onAlt: () => { startRoute(rid); } });
      } else if (busy) {
        askModal({ title: t('askSwitchT', { r: tx(L.routes[rid].name) }), text: t('askSwitchP', { c: tx(R().name), n: S.stamps.length }), ok: t('btnSwitch'), alt: t('btnCancel'), danger: true,
          onOk: () => { startRoute(rid); } });
      } else startRoute(rid);
      return;
    }
    if (b.dataset.act === 'restartRoute' && S.route) {
      askModal({ title: t('mRestart'), text: t('askSwitchP', { c: tx(R().name), n: S.stamps.length }), ok: t('btnRestart'), alt: t('btnCancel'), danger: true, onOk: () => { startRoute(S.route); } });
      return;
    }
    if (b.dataset.rm) { delete S.cart[b.dataset.rm]; save(); render(false); return; }
    if (b.dataset.inc) { S.cart[b.dataset.inc] = Math.min(999, (S.cart[b.dataset.inc] || 0) + 1); save(); render(false); return; }
    if (b.dataset.dec) { S.cart[b.dataset.dec] = Math.max(0, (S.cart[b.dataset.dec] || 0) - 1); save(); render(false); return; }
    if (b.dataset.pay) { payChoice = b.dataset.pay; render(false); return; }
    const a = b.dataset.act;
    if (a === 'enter') {
      introPending = true; audio(); play('gate', 0.9); ensureAC(); document.body.classList.add('intro-wait');
      const g = $('.gatev');
      if (!g || reduced()) { location.hash = '#home'; return; }
      // keep a copy of the gate on top, switch to the 3D map underneath, then zoom into the doorway and dissolve
      const fx = g.cloneNode(true); fx.classList.add('gatefx'); fx.setAttribute('aria-hidden', 'true');
      document.querySelectorAll('.gatefx').forEach(n => n.remove());
      document.body.appendChild(fx);
      location.hash = '#home';
      void fx.offsetWidth; fx.classList.add('go');
      setTimeout(() => fx.remove(), 2200);
    }
    if (a === 'flip') {
      if (e.target.closest('[data-noflip]')) return;
      const fl = $('#flip'); if (!fl) return;
      if (fl.dataset.dragged) { fl.dataset.dragged = ''; return; }
      flipTo(fl, (+fl.dataset.ang || 0) + 180);
    }
    if (a === 'scanned') scanOk();
    if (a === 'stamp') {
      const id = current || nextStop(), k0 = lcKey();
      if (id && !S.stamps.includes(id)) S.stamps.push(id);
      save(); justArrived = id; current = null;
      const k1 = lcKey(), dest = routeDone() ? '#done' : '#map';
      if (R() && k1 !== k0) lcModal({ from: k0, to: k1, seal: stSeal(id), title: t('lcStamped', { n: stNo(id), p: short(stName(id)) }), sub: t('lcNew'), btn: t('lcGoOn'), then: () => { location.hash = dest; } });
      else location.hash = dest;
    }
    if (a === 'takeCard') {
      lcPreload();
      if (R() && !S.stamps.some(k => stops().includes(k))) lcModal({ from: 'c1', intro: true, title: t('lcTake'), sub: t('lcTakeSub'), btn: t('lcGo'), then: () => { location.hash = '#map'; } });
      else location.hash = '#map';
    }
    if (a === 'lcflip') { b.classList.toggle('flipped'); return; }
    if (a === 'lcflipc') { const c = $('#lcard'); if (c) c.classList.toggle('flipped'); return; }
    if (a === 'motion') {
      DeviceMotionEvent.requestPermission().then(r => { motionState = r === 'granted' ? 'on' : 'none'; render(false); }).catch(() => { motionState = 'none'; render(false); });
    }
    if (a === 'sound') { S.sound = !S.sound; save(); render(false); }
    if (a === 'f-next') { S.f.step++; S.f.last = null; S.f.streak = 0; S.f.shakes = 0; save(); render(false); }
    if (a === 'throw') { audio(); throwBlocks(); }
    if (a === 'shakeTube') { audio(); shakeTube(); }
    if (a === 'redraw') { Object.assign(S.f, { step: 2, stick: null, last: null, streak: 0, shakes: 0, failAt: null }); save(); render(false); }
    if (a === 'take') { S.f.step = 4; save(); render(false); }
    if (a === 'qflip') { const c = $('#qcard'); if (c && c._flip) c._flip(1); return; }
    if (a === 'readDone') { S.f.taken = true; save(); location.hash = '#shop'; }
    if (a === 'howto') openHowto();
    if (a === 'saveKeep') saveKeep(b);
    if (a === 'placeOrder') {
      const lines = cartLines(); if (!lines.length) return;
      S.order = { no: 'LS' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + '-' + String(1000 + rand(9000)), amount: cartTotal(), paid: payChoice !== 'cash', method: payChoice, lines: lines.map(l => ({ code: l.p.code, q: l.q, sum: l.sum })) };
      S.cart = {}; save(); location.hash = '#order';
    }
  });
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'flip') { e.preventDefault(); e.target.click(); } });

  /* typed quantities (bulk orders): commit on change, keep 0–999 */
  document.addEventListener('change', e => {
    const q = e.target.closest && e.target.closest('input.qin'); if (!q) return;
    let n = parseInt(q.value, 10); if (!Number.isFinite(n) || n < 0) n = 0; n = Math.min(999, n);
    S.cart[q.dataset.qty] = n; if (!n) delete S.cart[q.dataset.qty]; save(); render(false);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('input.qin')) e.target.blur(); });
  document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('input.qin')) setTimeout(() => { try { e.target.select(); } catch (_) {} }, 0); });

  /* ---------- 第 8 站：過爐 — hold the amulet and circle it clockwise above the burner three times.
     The burner is drawn from the front, slightly from above, so the circle is a flat ellipse over the bowl:
     the far half passes behind the incense (smaller, dimmer), the near half in front (bigger). ---------- */
  function armGuolu() {
    const st = $('#glStage'), it = $('#glItem'); if (!st || !it || S.guolu) return;
    const progs = st.querySelectorAll('.gl-prog'), cnt = $('#glCount');
    const E = { cx: .5, cy: .48, rx: .36, ry: .1467 };   // ellipse in stage fractions (matches the SVG: 200,144 / 144×44 in 400×300)
    let lap = 0, acc = 0, last = null, drag = false, pid = null, ang = Math.PI / 2;   // start at the near point
    const put = a => {
      const r = st.getBoundingClientRect(), x = (E.cx + E.rx * Math.cos(a)) * r.width, y = (E.cy + E.ry * Math.sin(a)) * r.height;
      const near = Math.sin(a);                       // -1 far … +1 near
      const sc = .78 + .3 * (near + 1) / 2;           // perspective size
      const tilt = -Math.cos(a) * 10;                 // leans with the direction of travel
      it.style.left = x + 'px'; it.style.top = y + 'px';
      it.style.transform = `translate(-50%,-72%) scale(${sc.toFixed(3)}) rotate(${tilt.toFixed(1)}deg)`;
      it.style.zIndex = near < -0.05 ? '2' : '6';     // behind the burner on the far side
      it.style.filter = near < 0 ? `brightness(${(.86 + .14 * (1 + near)).toFixed(3)}) saturate(.9)` : '';
    };
    put(ang);
    const setProg = () => progs.forEach(p => { p.style.strokeDashoffset = String(100 - Math.max(0, Math.min(1, acc / (2 * Math.PI))) * 100); });
    setProg();
    const countUI = () => { if (!cnt) return; cnt.querySelectorAll('span').forEach((x, i) => x.classList.toggle('on', i < lap)); cnt.querySelector('small').textContent = t('guoluN', { n: lap }); };
    const finish = () => {
      drag = false; S.guolu = true; S.amuletOk = true; guoluN = 3; save();
      st.classList.add('glow'); play('land1', 1, 0.62) || synthClack(0.9, 0.5);
      try { navigator.vibrate && navigator.vibrate([18, 40, 12]); } catch (_) {}
      setTimeout(() => render(false), 700);
    };
    const angleAt = (cx, cy) => {   // finger → angle on the ellipse (project into circle space)
      const r = st.getBoundingClientRect();
      const u = ((cx - r.left) / r.width - E.cx) / E.rx, v = ((cy - r.top) / r.height - E.cy) / E.ry;
      return Math.hypot(u, v) < .3 ? null : Math.atan2(v, u);
    };
    const step = a => {
      let d = a - ang; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
      d = Math.max(-.9, Math.min(.9, d));                // no teleporting across the burner
      ang += d; put(ang);
      acc = Math.max(0, acc + d);                        // clockwise (far side moving right) counts; going back undoes it
      if (acc >= 2 * Math.PI) {
        acc -= 2 * Math.PI; lap++; countUI(); play('tick2', .6, 1.4); vChimeSoft();
        st.classList.remove('lap'); void st.offsetWidth; st.classList.add('lap');
        if (lap >= 3) { acc = 2 * Math.PI; setProg(); finish(); return; }
      }
      setProg();
    };
    st.addEventListener('pointerdown', e => {
      if (S.guolu) return;
      drag = true; pid = e.pointerId; audio(); try { st.setPointerCapture(pid); } catch (_) {}
      st.classList.add('holding'); last = angleAt(e.clientX, e.clientY);
      e.preventDefault();
    });
    st.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== pid) return;
      const a = angleAt(e.clientX, e.clientY); if (a == null) return;
      if (last != null) { let d = a - last; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; if (Math.abs(d) < 1.2) step(ang + d); }
      last = a;
    });
    const up = e => { if (!drag || e.pointerId !== pid) return; drag = false; st.classList.remove('holding'); };
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    st.addEventListener('keydown', e => {   // keyboard: each Enter = one lap
      if ((e.key === 'Enter' || e.key === ' ') && !S.guolu) { e.preventDefault(); let k = 0; const tm = setInterval(() => { step(ang + Math.PI / 18); if (++k >= 36 || S.guolu) clearInterval(tm); }, 16); }
    });
    window.addEventListener('resize', () => { if (document.body.contains(it)) put(ang); });
  }
  function vChimeSoft() { const c = ensureAC(); if (!c || c.state !== 'running') return; const t0 = c.currentTime + .01, o = c.createOscillator(), g = c.createGain(); o.frequency.value = 1318.5; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.12, t0 + .008); g.gain.exponentialRampToValueAtTime(.0005, t0 + 1.2); o.connect(g).connect(c.destination); o.start(t0); o.stop(t0 + 1.3); }

  /* a soft temple-bell ding when the film moves to the next step (synthesised) */
  function vChime() {
    const c = ensureAC(); if (!c || c.state !== 'running') return;
    const t0 = c.currentTime + .01, out = c.createGain(); out.gain.value = .16; out.connect(c.destination);
    [[1, 1, 1.8], [2.76, .45, 1.1], [5.4, .22, .6]].forEach(([r, a, d]) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 1046.5 * r; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(a, t0 + .006); g.gain.exponentialRampToValueAtTime(.0005, t0 + d); o.connect(g).connect(out); o.start(t0); o.stop(t0 + d + .05); });
  }
  /* ---------- how-to-pray video (after choosing a route): the English captions are covered with the visitor's language + route tips ---------- */
  let vEl = null, vPre = null, mPre = null;
  /* warm the film and its music while the visitor is still choosing a route, so it starts at once after 選 */
  /* the film (≈1.6 MB) and its music are downloaded whole, early and quietly, and played from memory —
     phones (iOS especially) ignore preload, so streaming made the film stall for a few seconds after 選 */
  function warmHowto() {
    const H = L.howto; if (!H || vBlob.started) return; vBlob.started = true;
    const get = (u, k) => fetch(u).then(r => r.ok ? r.blob() : Promise.reject()).then(b => { vBlob[k] = URL.createObjectURL(b); return vBlob[k]; }).catch(() => null);
    vBlob.v = get(H.src, 'vu').then(u => { if (u && vPre && !vPre._inUse) { vPre.src = u; try { vPre.load(); } catch (_) {} } return u; });
    vBlob.m = get(H.music, 'mu').then(u => { if (u && mPre && !mPre._inUse) { mPre.src = u; try { mPre.load(); } catch (_) {} } return u; });
    const img = new Image(); img.src = H.poster;
  }
  function preloadHowto() {
    const H = L.howto; if (!H || vPre) return;
    warmHowto();
    vPre = document.createElement('video');
    Object.assign(vPre, { muted: true, playsInline: true, preload: 'auto', src: vBlob.vu || H.src, poster: H.poster });
    vPre.setAttribute('playsinline', ''); vPre.setAttribute('webkit-playsinline', ''); vPre.setAttribute('muted', '');
    vPre.id = 'vVid'; vPre.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0;pointer-events:none';
    document.body.appendChild(vPre); try { vPre.load(); } catch (_) {}
    mPre = new Audio(vBlob.mu || H.music); mPre.preload = 'auto';
  }
  /* a stamp thud (synthesised): low knock + short paper slap */
  function stampThud() {
    const c = ensureAC(); if (!c || c.state !== 'running') return;
    const t0 = c.currentTime + .005, out = c.createGain(); out.gain.value = .55; out.connect(c.destination);
    const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(150, t0); o.frequency.exponentialRampToValueAtTime(52, t0 + .16);
    g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.9, t0 + .006); g.gain.exponentialRampToValueAtTime(.0001, t0 + .22); o.connect(g).connect(out); o.start(t0); o.stop(t0 + .25);
    const n = Math.floor(c.sampleRate * .09), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g2 = c.createGain(); src.buffer = buf; f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = .8; g2.gain.value = .35;
    src.connect(f).connect(g2).connect(out); src.start(t0);
  }
  /* stamping: the new pattern itself comes down onto the card like a stamp and is pressed in */
  function lcStamp(card, toKey) {
    const front = card.querySelector('.lc-front .lc-art'), base = front && front.querySelector('img');
    if (!base || base.dataset.k === toKey) return;
    const [ax, ay] = LC_AT[toKey] || [.5, .5];
    const full = new Image(), dl = new Image(); full.decoding = 'async'; dl.className = 'lc-dl'; dl.alt = ''; dl.decoding = 'async';
    const swap = () => { base.src = full.src; base.dataset.k = toKey; };
    if (reduced()) { full.onload = swap; full.src = lcSrc(toKey); return; }
    let ready = 0;
    const run = () => {
      if (++ready < 2) return;
      dl.style.setProperty('--ox', ax * 100 + '%'); dl.style.setProperty('--oy', ay * 100 + '%');
      front.appendChild(dl);
      setTimeout(() => {   // impact
        if (S.sound) stampThud();
        card.classList.remove('lc-hit'); void card.offsetWidth; card.classList.add('lc-hit');
        const ring = document.createElement('i'); ring.className = 'lc-ink'; ring.style.left = ax * 100 + '%'; ring.style.top = ay * 100 + '%'; front.appendChild(ring);
        setTimeout(() => ring.remove(), 1100);
      }, 480);
      setTimeout(() => { swap(); const done = () => dl.remove(); base.decode ? base.decode().then(done, done) : setTimeout(done, 60); }, 760);
    };
    full.onload = run; dl.onload = run; full.onerror = swap; dl.onerror = () => { ready = 1; run(); };
    full.src = lcSrc(toKey); dl.src = lcDelta(toKey);
  }
  /* full-screen moment: take the card (it turns from its back to the front), or watch the new picture appear after a stamp */
  function lcModal({ from, to, seal, title, sub, btn, intro, then }) {
    audio();
    const m = document.createElement('div'); m.className = 'lc-modal';
    m.innerHTML = `<div class="lc-box"><p class="lc-t">${title}</p>${lcCard(from, 'lcm')}<p class="lc-s">${sub}</p><button type="button" class="btn gold block lc-ok">${btn}</button></div>`;
    document.body.appendChild(m); requestAnimationFrame(() => m.classList.add('on'));
    const card = m.querySelector('#lcm');
    if (intro) {
      card.classList.add('flipped', 'no-tr', 'lc-pop');
      setTimeout(() => { card.classList.remove('no-tr'); card.classList.remove('flipped'); if (S.sound) vChime(); }, 650);
    } else setTimeout(() => lcStamp(card, to), 450);
    const ok = m.querySelector('.lc-ok');
    ok.addEventListener('click', () => { m.classList.remove('on'); setTimeout(() => m.remove(), 260); if (then) then(); }, { once: true });
    setTimeout(() => ok.focus({ preventScroll: true }), 50);
  }

  /* keepsake card → one picture (poster + date strip) the visitor can keep */
  async function saveKeep(btn) {
    const img = $('#lcard .lc-art img'); if (!img) return;
    if (btn) btn.disabled = true;
    try { if (!img.complete) await img.decode(); } catch (_) {}
    try { await document.fonts.ready; } catch (_) {}
    const W = img.naturalWidth || 1080, H = img.naturalHeight || 1522, A = .94;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'), cs = getComputedStyle(document.body);
    const serif = cs.getPropertyValue('--serif') || 'serif', sans = cs.getPropertyValue('--sans') || 'sans-serif';
    const [l1, l2] = lcLine();
    try { await Promise.all([document.fonts.load(`700 ${Math.round(W * .036)}px ${serif}`, l1), document.fonts.load(`600 ${Math.round(W * .029)}px ${sans}`, l2)]); } catch (_) {}
    g.fillStyle = '#FEFAEF'; g.fillRect(0, 0, W, H);
    g.drawImage(img, W * (1 - A) / 2, 0, W * A, H * A);
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.fillStyle = '#8E2A1C'; g.font = `700 ${Math.round(W * .036)}px ${serif}`; g.fillText(l1, W / 2, H * .962);
    g.fillStyle = '#6B5A4C'; g.font = `600 ${Math.round(W * .029)}px ${sans}`; g.fillText(l2, W / 2, H * .985);
    const name = `longshan-keepsake-${(S.date || new Date().toISOString().slice(0, 10)).replace(/-/g, '')}.jpg`;
    const blob = await new Promise(res => c.toBlob(res, 'image/jpeg', .9));
    if (btn) btn.disabled = false;
    if (!blob) return;
    const file = new File([blob], name, { type: 'image/jpeg' });
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: t('keepTitle') }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    const url = URL.createObjectURL(blob);
    if (matchMedia('(pointer:coarse)').matches) {   // phones without share: show it big, press-and-hold saves it
      const m = document.createElement('div'); m.className = 'kp-modal';
      m.innerHTML = `<img src="${url}" alt="${t('keepTitle')}"><p>${t('keepHold')}</p><button type="button" class="hbtn" aria-label="${t('close')}">×</button>`;
      m.addEventListener('click', e => { if (e.target.tagName !== 'IMG') m.remove(); });
      document.body.appendChild(m); return;
    }
    const a2 = document.createElement('a'); a2.href = url; a2.download = name; document.body.appendChild(a2); a2.click(); a2.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function openHowto() {
    const H = L.howto; if (!H) return;
    closeHowto(true); audio();
    const r = R(), rid = S.route || 'all';
    const tr = o => (o ? (o[S.lang] ?? o.en) : '');
    const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
    const extra = key => {
      if (!key) return '';
      if (key === 'offers') return r ? tx(r.offers).join('・') : '';
      const ex = H.extra[key]; return ex ? tr(ex[rid]) : '';
    };
    const chip = r ? `<span class="vo-chip" style="--rc:${r.color}"><i>${r.glyph}</i>${fill(tr(H.route), { r: tx(r.name) })}</span>` : '';
    /* pacing: the film plays in about a minute — faster where the picture just moves, never so fast that a caption shows for less than ~2.3 s */
    const segs = [[0, H.cues[0][0], 2.4]].concat(H.cues.map(c => [c[0], c[1], null]), [[H.cues[H.cues.length - 1][1], (H.dur || 112.1) + .1, 3]]);
    const realOf = (d, k, fix) => fix != null ? fix : Math.max(d / k, Math.min(d, 2.3), d / 2.5);
    let lo = 1, hi = 4; for (let i = 0; i < 40; i++) { const k = (lo + hi) / 2, tot = segs.reduce((a, g) => a + realOf(g[1] - g[0], k, g[2]), 0); if (tot > (H.target || 60)) lo = k; else hi = k; }
    segs.forEach(g => { g[3] = realOf(g[1] - g[0], hi, g[2]); g[4] = Math.min(2.5, (g[1] - g[0]) / g[3]); });
    const segAt = tm => segs.find(g => tm >= g[0] && tm < g[1]) || segs[segs.length - 1];
    const realAt = tm => segs.reduce((a, g) => a + (tm >= g[1] ? g[3] : tm > g[0] ? (tm - g[0]) / g[4] : 0), 0);
    const realTotal = segs.reduce((a, g) => a + g[3], 0);
    preloadHowto();
    const music = mPre || new Audio(vBlob.mu || H.music); mPre = null; music._inUse = true; music.preload = 'auto'; music.volume = 0.6; try { music.currentTime = 0; } catch (_) {}
    const musicOn = () => S.music !== false;
    const wrap = document.createElement('div');
    wrap.className = 'vmodal'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-label', tr(H.title));
    wrap.innerHTML = `
      <div class="vbox">
        <div class="vframe" id="vFrame">
          <i class="vslot"></i>
          <div class="vload" aria-live="polite"><span class="spin"></span></div>
          <div class="vo vo-intro"><small>${tr(H.temple)}</small><b>${tr(H.title)}</b><span class="vo-pill">${tr(H.steps)}</span>${chip}</div>
          <div class="vo vo-top"><span class="vo-pill" id="voPill"></span><b id="voTitle"></b>${chip}</div>
          <div class="vo vo-cap"><p id="voCap"></p><small id="voEx"></small></div>
          <div class="vo vo-outro"><b>${tr(H.thanks)}</b><small>${tr(H.temple)}${r ? ' · ' + fill(tr(H.route), { r: tx(r.name) }) : ''}</small></div>
          <button type="button" class="vtap" id="vTap" aria-label="${t('vPause')}"></button>
          <div class="vend" id="vEnd" hidden><button type="button" class="btn ghost" data-v="replay">↺ ${t('vReplay')}</button><button type="button" class="btn" data-v="close">${t('vGo')} →</button></div>
        </div>
        <div class="vbar"><button type="button" class="vpp" data-v="pp" aria-label="${t('vPause')}"><svg viewBox="0 0 24 24" class="i-pause"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg><svg viewBox="0 0 24 24" class="i-play"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg></button>
          <div class="vprog" id="vProg"><i id="vFill"></i></div>
          <button type="button" class="vpp vsnd ${S.music !== false ? '' : 'off'}" data-v="snd" aria-label="♪"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path class="w" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="x" d="m16 9.5 5 5M21 9.5l-5 5"/></svg></button>
          <button type="button" class="vskip" data-v="close">${t('vSkip')} ›</button></div>
      </div>`;
    document.body.appendChild(wrap); document.body.classList.add('vopen'); vEl = wrap;
    const vid = vPre; vPre = null; vid._inUse = true;   // reuse the element that has been buffering since the route list opened
    vid.removeAttribute('style'); vid.autoplay = true; vid.poster = H.poster;
    wrap.querySelector('.vslot').replaceWith(vid);
    const fillEl = wrap.querySelector('#vFill');
    const started = () => { wrap.classList.add('started'); };
    if (vid.readyState >= 3 && vid.currentTime > 0) started();
    vid.addEventListener('playing', started);
    vid.addEventListener('waiting', () => wrap.classList.add('buffering'));
    vid.addEventListener('playing', () => wrap.classList.remove('buffering'));
    let last = '';
    const sync = () => {
      const tm = vid.currentTime || 0;
      fillEl.style.width = (realAt(tm) / realTotal * 100).toFixed(2) + '%';
      const sg = segAt(tm); if (Math.abs(vid.playbackRate - sg[4]) > .01) vid.playbackRate = sg[4];
      const phase = tm < (H.introEnd ?? 4.5) ? 'intro' : tm >= (H.outroStart ?? 107.2) ? 'outro' : 'mid';
      const cue = H.cues.find(c => tm >= c[0] && tm < c[1]) || H.cues.filter(c => c[0] <= tm).pop() || H.cues[0];
      const key = phase + '|' + cue[0];
      if (key !== last) {
        const stepChanged = last && last.split('|')[0] !== phase || (wrap._step && wrap._step !== cue[2]);
        if (last && !vid.paused) { if (stepChanged) vChime(); else play('tick', 0.28, 1.35); }
        wrap._step = cue[2];
        last = key; wrap.dataset.phase = phase;
        wrap.querySelector('#voPill').textContent = fill(tr(H.pill), { n: cue[2] });
        wrap.querySelector('#voTitle').textContent = tr(H.stepTitles[cue[2] - 1]);
        const cap = wrap.querySelector('#voCap'), ex = wrap.querySelector('#voEx');
        cap.textContent = tr(cue[3]); const e2 = extra(cue[4]); ex.textContent = e2; ex.hidden = !e2;
        const box = wrap.querySelector('.vo-cap'); box.classList.remove('in'); void box.offsetWidth; box.classList.add('in');
      }
    };
    let raf = 0; const loop = () => { sync(); raf = requestAnimationFrame(loop); };
    const musicSync = () => { if (!musicOn()) { music.pause(); return; } const want = Math.min(realAt(vid.currentTime), (music.duration || 61) - .2); if (Math.abs(music.currentTime - want) > .35) { try { music.currentTime = want; } catch (_) {} } if (music.paused && !vid.paused) music.play().catch(() => {}); };
    vid.addEventListener('play', () => { wrap.classList.remove('paused'); wrap.querySelector('#vEnd').hidden = true; cancelAnimationFrame(raf); loop(); });
    vid.addEventListener('playing', musicSync);
    vid.addEventListener('waiting', () => music.pause());
    vid.addEventListener('pause', () => { wrap.classList.add('paused'); cancelAnimationFrame(raf); sync(); if (!vid.ended) music.pause(); });
    vid.addEventListener('seeked', () => { if (!vid.paused) musicSync(); else { try { music.currentTime = Math.min(realAt(vid.currentTime), (music.duration || 61) - .2); } catch (_) {} } });
    vid.addEventListener('ended', () => { wrap.querySelector('#vEnd').hidden = false; });
    vid.addEventListener('loadedmetadata', sync);
    wrap._stop = () => { cancelAnimationFrame(raf); try { vid.pause(); } catch (_) {} const v0 = music.volume; let k = 0; const fd = setInterval(() => { k++; music.volume = Math.max(0, v0 * (1 - k / 8)); if (k >= 8) { clearInterval(fd); music.pause(); } }, 40); };
    const pp = () => { if (vid.paused || vid.ended) { if (vid.ended) vid.currentTime = 0; vid.play().catch(() => {}); } else vid.pause(); };
    wrap.addEventListener('click', e => {
      const b = e.target.closest('[data-v]');
      if (e.target.closest('#vTap')) { pp(); return; }
      if (!b) return;
      if (b.dataset.v === 'pp') pp();
      if (b.dataset.v === 'snd') { S.music = S.music === false; save(); b.classList.toggle('off', S.music === false); drawMusicBtn(); if (S.music === false) music.pause(); else if (!vid.paused) musicSync(); }
      if (b.dataset.v === 'replay') { vid.currentTime = 0; try { music.currentTime = 0; } catch (_) {} vid.play().catch(() => {}); }
      if (b.dataset.v === 'close') closeHowto();
    });
    const prog = wrap.querySelector('#vProg');
    const seek = e => { const rc = prog.getBoundingClientRect(); const k = Math.min(1, Math.max(0, (e.clientX - rc.left) / rc.width)); if (vid.duration) { vid.currentTime = k * vid.duration; sync(); } };
    prog.addEventListener('pointerdown', e => { seek(e); try { prog.setPointerCapture(e.pointerId); } catch (_) {} prog._on = true; });
    prog.addEventListener('pointermove', e => { if (prog._on) seek(e); });
    prog.addEventListener('pointerup', () => { prog._on = false; });
    wrap._key = e => { if (e.key === 'Escape') closeHowto(); if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); pp(); } };
    document.addEventListener('keydown', wrap._key);
    sync();
    vid.playbackRate = segs[0][4];
    try { vid.currentTime = 0; } catch (_) {}
    if (musicOn()) { const mp = music.play(); if (mp && mp.then) mp.then(() => { if (vid.paused || vid.readyState < 3 || !wrap.classList.contains('started')) music.pause(); }).catch(() => {}); }   // played inside the tap → sound is unlocked; it waits for the film
    const p = vid.play(); if (p && p.catch) p.catch(() => { wrap.classList.add('paused'); music.pause(); });
    requestAnimationFrame(() => wrap.classList.add('show'));
    setTimeout(() => { const sk = wrap.querySelector('.vskip'); if (sk) sk.focus({ preventScroll: true }); }, 50);
  }
  function closeHowto(instant) {
    const w = vEl; if (!w) return; vEl = null;
    if (w._stop) w._stop(); document.removeEventListener('keydown', w._key);
    document.body.classList.remove('vopen');
    if (instant || reduced()) { w.remove(); return; }
    w.classList.remove('show'); setTimeout(() => w.remove(), 280);
  }
  window.addEventListener('hashchange', () => { if (vEl && view() !== 'overview') closeHowto(true); });

  /* ---------- hamburger menu ---------- */
  const drawer = $('#drawer'), menuBtn = $('#menuBtn');
  function drawMenu() {
    $('#drawerBody').innerHTML = `
      <p class="dm-h">${t('mLang')}</p>
      <div class="dm-langs">${L.langs.map(l => `<button type="button" data-lang="${l.id}" aria-pressed="${S.lang === l.id}">${l.label}</button>`).join('')}</div>
      <nav class="dm-links">
        <a href="#home" data-close="1">${ICON.home}<span>${t('mHome')}</span></a>
        <a href="#routes" data-close="1">${ICON.flip}<span>${t('changeRoute')}</span></a>
        ${S.route ? `<button type="button" class="dm-a" data-act="restartRoute" data-close="1">${ICON.seal}<span>${t('mRestart')}</span></button>` : ''}
        <a href="#shopall" data-close="1">${ICON.gift}<span>${t('mShop')}</span></a>
        <a href="#pay" data-close="1">${ICON.seal}<span>${t('mCart')}</span>${cartCount() ? `<em>${cartCount()}</em>` : ''}</a>
        <a href="https://www.lungshan.org.tw/" target="_blank" rel="noopener">${ICON.home}<span>${t('mSite')}</span><small>↗</small></a>
      </nav>
      <details class="dm-sec"><summary>${t('mContact')}</summary>
        <p><b>${t('templeName')}</b><br>${t('cAddr')}<br>${t('cTel')} <a href="tel:+886223025162">02-2302-5162</a><br>${t('cHours')}</p>
        <a class="textlink" href="https://www.google.com/maps/search/?api=1&query=Lungshan+Temple+Taipei" target="_blank" rel="noopener">${t('cMap')} ↗</a></details>
      <details class="dm-sec"><summary>${t('mAbout')}</summary>
        ${mas('wink', t('masAbout'), 'mas-say mas-sm')}<p>${t('aboutLead')}</p><p class="dm-team"><b>${t('aboutMembers')}</b><br>${L.team.join('・')}</p><p class="small">${t('aboutNote')}</p></details>`;
    $('#drawerTitle').innerHTML = `<img class="dr-logo" src="cis/logo_word.webp" alt="龍山寺 LUNGSHAN TEMPLE"><span class="sr">${t('menu')}</span>`;
  }
  const setDrawer = on => { drawer.hidden = !on; document.body.classList.toggle('drawer-open', on); menuBtn.setAttribute('aria-expanded', String(on)); if (on) { drawMenu(); $('#drawerClose').focus(); } };
  menuBtn.addEventListener('click', () => setDrawer(drawer.hidden));
  drawer.addEventListener('click', e => { if (e.target === drawer || e.target.closest('#drawerClose') || e.target.closest('[data-close]')) setDrawer(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) { setDrawer(false); menuBtn.focus(); } });

  // header height → css var
  const top = $('.top');
  const setHH = () => document.documentElement.style.setProperty('--hh', top.offsetHeight + 'px');
  new ResizeObserver(setHH).observe(top); setHH();

  window.addEventListener('hashchange', () => { if (view() !== 'deity') current = null; tossing = false; render(); });
  window.addEventListener('ls-map-ready', () => { applyLight(); window.LSMap.set(window.__lsCtx); if (view() === 'home') { window.LSMap.setSpin(true); if (introPending) { introPending = false; window.LSMap.intro(); mapIntroMas(); } } });
  applyLight();
  window.__lsT = t;
  render();
})();
