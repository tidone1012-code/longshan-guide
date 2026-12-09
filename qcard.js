/* 籤紙 card: front = the poem (image 1 layout), back = the reading (image 2 layout).
   Tap or swipe sideways to turn it over (half-turn, swap face, half-turn; follows the finger while swiping). */
(function () {
  const L = window.LS;
  // glazed tile roof: upturned eaves, barrel tiles (gold → red), round tile-end caps, CIS green beam
  let rid = 0;
  function awning(num) {
    const id = 'qr' + (++rid);
    const W = 360, N = 23, yT = 16, yB = 70;
    const xt = i => 40 + (280 / N) * i, xb = i => 18 + (324 / N) * i;   // tiles fan out toward the eaves
    const roof = `M40 ${yT} L320 ${yT} C330 36 342 52 358 56 C346 66 334 ${yB + 2} 318 ${yB + 2} L42 ${yB + 2} C26 ${yB + 2} 14 66 2 56 C18 52 30 36 40 ${yT}Z`;
    let tiles = '', caps = '';
    for (let i = 0; i < N; i++) {
      const a = xt(i) + 1.4, b = xt(i + 1) - 1.4, c = xb(i + 1) - 1.8, d = xb(i) + 1.8;
      tiles += `<path d="M${a.toFixed(1)} ${yT} L${b.toFixed(1)} ${yT} L${c.toFixed(1)} ${yB} Q${((c + d) / 2).toFixed(1)} ${yB + 3} ${d.toFixed(1)} ${yB}Z" fill="url(#${id}T)"/>`;
      tiles += `<path d="M${(a + 2.2).toFixed(1)} ${yT + 2} L${(d + 2.6).toFixed(1)} ${yB - 4}" stroke="#FFE2A6" stroke-width="1.1" stroke-linecap="round" opacity=".55"/>`;
      const cx = (xb(i) + xb(i + 1)) / 2, lift = Math.pow(Math.abs(cx - W / 2) / (W / 2), 3) * 7;
      caps += `<circle cx="${cx.toFixed(1)}" cy="${(yB + 1 - lift).toFixed(1)}" r="6.2" fill="#B12A1D" stroke="#E7B65A" stroke-width="1.6"/><circle cx="${cx.toFixed(1)}" cy="${(yB + 1 - lift).toFixed(1)}" r="2.4" fill="#E7B65A" opacity=".75"/>`;
    }
    return `<svg class="qc-awn" viewBox="0 0 ${W} 124" aria-hidden="true">
      <defs><linearGradient id="${id}T" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2B24B"/><stop offset=".45" stop-color="#E0782F"/><stop offset="1" stop-color="#B9301F"/></linearGradient>
        <clipPath id="${id}C"><path d="${roof}"/></clipPath></defs>
      <path d="${roof}" fill="#9E2318"/>
      <g clip-path="url(#${id}C)">${tiles}</g>
      <path d="${roof}" fill="none" stroke="#7A180F" stroke-width="1.2" stroke-linejoin="round"/>
      <rect x="36" y="${yT - 9}" width="288" height="10" rx="4" fill="#9E2318" stroke="#E7B65A" stroke-width="1.4"/>
      <rect x="40" y="${yB + 6}" width="280" height="12" fill="#1E5B57"/>
      <path d="M40 ${yB + 7.5} H320 M40 ${yB + 16.5} H320" stroke="#E7B65A" stroke-width="1.2"/>
      ${Array.from({ length: 13 }, (_, i) => `<circle cx="${52 + i * 21.3}" cy="${yB + 12}" r="1.6" fill="#E7B65A"/>`).join('')}
      ${caps}
      ${num != null ? `<g transform="translate(${W / 2} ${yB + 30})"><circle r="17.5" fill="#C8973A" stroke="#9E2318" stroke-width="2.4"/><circle r="13.5" fill="none" stroke="#FFF3D6" stroke-width=".9" opacity=".8"/><text y="6.5" text-anchor="middle" font-size="19" font-weight="900" fill="#FFF8EC" font-family="'Noto Serif TC','Noto Serif',serif">${num}</text></g>` : ''}
    </svg>`;
  }
  // soft white puff clouds, the same look as the clouds on the stamp cards
  let cid = 0;
  const cloud = (cls) => { const id = 'qcl' + (++cid);
    const puffs = [[20, 34, 13], [40, 25, 17], [63, 27, 15], [82, 35, 11]];
    return `<svg class="qc-cloud puff ${cls}" viewBox="0 0 100 50" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3E4C8"/></linearGradient></defs>
      <ellipse cx="51" cy="47" rx="44" ry="3.2" fill="#C9A978" opacity=".18"/>
      ${puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`).join('')}
      <rect x="8" y="34" width="86" height="12" rx="6" fill="url(#${id})"/>
      ${puffs.filter((_, i) => i % 2).map(([x, y, r]) => `<path d="M${x - r * .6} ${y - r * .3} q${r * .6} -${r * .45} ${r * 1.2} 0" fill="none" stroke="#E8CFA6" stroke-width="1.3" stroke-linecap="round"/>`).join('')}
      <path d="M16 31 q4 -3 8 0" fill="none" stroke="#E8CFA6" stroke-width="1.2" stroke-linecap="round"/></svg>`; };
  // 海棠 cartouche drawn at its real size: outer gold line + even cream gap + gold field (concentric concave corners)
  function cartPath(w, h, R, d) {
    const r = R + d, a = Math.sqrt(Math.max(0, r * r - d * d)).toFixed(2), f = n => (+n).toFixed(2);
    return `M${f(a)} ${f(d)} H${f(w - a)} A${f(r)} ${f(r)} 0 0 0 ${f(w - d)} ${f(a)} V${f(h - a)} A${f(r)} ${f(r)} 0 0 0 ${f(w - a)} ${f(h - d)} H${f(a)} A${f(r)} ${f(r)} 0 0 0 ${f(d)} ${f(h - a)} V${f(a)} A${f(r)} ${f(r)} 0 0 0 ${f(a)} ${f(d)}Z`;
  }
  function drawCart(el) {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    const svg = el.querySelector('.qc-cart-bg'); const R = Math.min(30, w * .085);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = `<path d="${cartPath(w, h, R, 1)}" fill="none" stroke="#C8973A" stroke-width="1.8"/><path d="${cartPath(w, h, R, 8)}" fill="#C8973A"/><path d="${cartPath(w, h, R, 12)}" fill="none" stroke="#E9CB8C" stroke-width=".8" opacity=".7"/>`;
  }
  const ro = window.ResizeObserver ? new ResizeObserver(es => es.forEach(e => drawCart(e.target))) : null;
  const T = (k, v) => window.LSApp ? window.LSApp.t(k, v) : k;
  function build(p, n, set, lang, sideBack) {
    const tr = lang === 'zh' ? null : (L.qianTr && L.qianTr[lang] && L.qianTr[lang][set] && L.qianTr[lang][set][n - 1]) || null;
    const lvZh = p.lv.zh, lvTr = lang === 'zh' ? '' : (p.lv[lang] || '');
    const tip = lang === 'zh' ? p.tip : (tr ? tr.tip : (p.m && p.m[lang]) || p.tip);
    const icon = `<img class="qc-ic" src="cis/logo_mark.webp" alt="">`;
    const sec = (title, box, plain) => `<section class="qc-sec"><h4>${icon}${title}</h4><div class="qc-box">${box}</div>${plain ? `<p class="qc-plain">${plain}</p>` : ''}</section>`;
    const asp = (rows) => `<dl class="qc-asp">${rows.map(a => `<div><dt>${a[0]}</dt><dd><b>${a[1]}</b>${a[2] && a[2] !== a[1] ? `<span>${a[2]}</span>` : ''}</dd></div>`).join('')}</dl>`;
    const poemBox = `<span class="qc-pl">${p.text.slice(0, 2).join('，')}</span><span class="qc-pl">${p.text.slice(2).join('，')}</span>`;
    let yiBox, yiPlain;
    if (p.aspects) { yiBox = asp(tr && tr.asp ? tr.asp.map((a, i) => [a[0], a[1], p.aspects[i][1]]) : p.aspects); yiPlain = ''; }
    else { yiBox = p.yi; yiPlain = lang === 'zh' ? p.yiBh : (tr ? tr.yi : ''); }
    const front = `<div class="qc-face qc-front">${awning(n)}${cloud('tl')}${cloud('tr')}${cloud('bl')}${cloud('br')}
        <div class="qc-cart"><svg class="qc-cart-bg" aria-hidden="true"></svg><div class="qc-lines">${p.text.map(l => `<span>${l}</span>`).join('')}</div></div>
        <div class="qc-lv"><b>${lvZh}</b>${lvTr && lvTr !== lvZh ? `<small>${lvTr}</small>` : ''}</div>
</div>`;
    const back = `<div class="qc-face qc-back">${awning(null)}${cloud('tl')}${cloud('tr')}
        <div class="qc-cart sm"><svg class="qc-cart-bg" aria-hidden="true"></svg><div class="qc-tip"><small>${T('rSummary')}</small><p>${tip}</p></div></div>
        ${sec(T('rPoem'), poemBox, lang === 'zh' ? p.textBh : (tr ? tr.text : (p.m && p.m[lang]) || ''))}
        ${sec(T('rYi'), yiBox, yiPlain)}
        ${sec(T('rJie'), p.jie, lang === 'zh' ? p.jieBh : (tr ? tr.jie : ''))}
        <div class="qc-foot">${cloud('bl')}${cloud('br')}</div></div>`;
    return `<div class="qcard ${sideBack ? 'is-back' : ''}" id="qcard" role="button" tabindex="0" aria-label="${T('flipHint')}"><div class="qc-in">${front}${back}</div></div>`;
  }
  // flip behaviour
  function arm(onSide) {
    const card = document.getElementById('qcard'); if (!card) return;
    card.querySelectorAll('.qc-cart').forEach(c => { drawCart(c); ro && ro.observe(c); });
    const inn = card.querySelector('.qc-in');
    let ang = 0, anim = null;
    const show = a => {
      const flipped = Math.abs(a) >= 90;
      card.classList.toggle('swap', flipped);
      const vis = Math.abs(a) < 90 ? a : (a > 0 ? a - 180 : a + 180);
      const k = Math.sin(Math.abs(a) / 180 * Math.PI);
      inn.style.transform = `rotateY(${vis}deg) scale(${1 - k * .05})`;
      card.style.setProperty('--lift', k.toFixed(3));
    };
    const commit = () => {
      card.classList.toggle('is-back'); card.classList.remove('swap'); ang = 0; show(0);
      const back = card.classList.contains('is-back'); onSide && onSide(back);
      const r = card.getBoundingClientRect(); if (r.top < 60) window.scrollBy({ top: r.top - 70, behavior: 'smooth' });
    };
    const animateTo = (target, ms = 620) => {
      cancelAnimationFrame(anim); const from = ang, t0 = performance.now();
      const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
      const step = now => { const k = Math.min(1, (now - t0) / ms); ang = from + (target - from) * ease(k); show(ang);
        if (k < 1) anim = requestAnimationFrame(step); else if (Math.abs(target) === 180) commit(); };
      anim = requestAnimationFrame(step);
    };
    const g = { on: false, drag: false, x0: 0, y0: 0, lx: 0, lt: 0, vx: 0 };
    card.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button !== 0) return; cancelAnimationFrame(anim); Object.assign(g, { on: true, drag: false, x0: e.clientX, y0: e.clientY, lx: e.clientX, lt: performance.now(), vx: 0, a0: ang }); });
    card.addEventListener('pointermove', e => {
      if (!g.on) return;
      const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
      if (!g.drag) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { g.on = false; return; } if (Math.abs(dx) < 8) return; g.drag = true; try { card.setPointerCapture(e.pointerId); } catch (_) {} }
      const now = performance.now(); g.vx = g.vx * .5 + ((e.clientX - g.lx) / Math.max(8, now - g.lt)) * .5; g.lx = e.clientX; g.lt = now;
      const w = card.getBoundingClientRect().width || 320;
      ang = Math.max(-179, Math.min(179, g.a0 + dx / w * 200)); show(ang);
    });
    const up = () => {
      if (!g.on) return; g.on = false;
      if (!g.drag) { flip(1); return; }
      const fast = Math.abs(g.vx) > .45, dir = fast ? Math.sign(g.vx) : Math.sign(ang) || 1;
      if (fast || Math.abs(ang) > 60) animateTo(dir * 180, 460); else animateTo(0, 320);
    };
    card.addEventListener('pointerup', up); card.addEventListener('pointercancel', () => { if (g.on) { g.on = false; animateTo(0, 300); } });
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(1); } });
    const flip = (dir = 1) => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { commit(); return; } animateTo(dir * 180); };
    card._flip = flip;
  }
  window.LSQCard = { build, arm };
})();
