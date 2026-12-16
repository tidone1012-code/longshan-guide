/* 2D 平面導覽圖 — 配置依龍山寺導覽地圖（三川殿・西廂太歲廳・東廂油香處／解籤處・鐘鼓樓・開山廳・後殿三殿），
   尺寸依 3D 模型座標（公尺；X 東西、Y 南北，北朝上）。window.LSMap2D = { set(ctx), zoom(f), fit() } */
(function () {
  const L = window.LS;
  const host = document.getElementById('map2d');
  if (!host) return;
  const NS = 'http://www.w3.org/2000/svg';
  const R2 = (x0, y0, x1, y1) => ({ x: x0, y: -y1, w: x1 - x0, h: y1 - y0 });
  const P = p => [p[0], -p[1]];
  const HOME = { x: -33, y: -76, w: 66, h: 99 };
  let vb = Object.assign({}, HOME), lang = 'zh';

  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const svg = el('svg', { class: 'plan', role: 'img', 'aria-label': 'Longshan Temple plan' }, host);
  const defs = el('defs', {}, svg);
  defs.innerHTML = `
    <pattern id="pv" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><path d="M0 0h2.4v2.4" fill="none" stroke="#E2D8C6" stroke-width=".07"/></pattern>
    <pattern id="tile" width="1.6" height="1.6" patternUnits="userSpaceOnUse"><path d="M0 0h1.6v1.6" fill="none" stroke="#D8CBB4" stroke-width=".06"/></pattern>
    <linearGradient id="pw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CCFC6"/><stop offset="1" stop-color="#6FAFA7"/></linearGradient>
    <marker id="ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--route,#A3261B)"/></marker>`;
  const gBase = el('g', {}, svg), gLab = el('g', { class: 'p-labels' }, svg), gRoute = el('g', {}, svg), gMk = el('g', {}, svg);

  const cjkLang = () => ['zh', 'ja'].includes(lang);
  const nm = o => (o && (o[lang] || o.zh)) || '';
  /* label: vertical CJK in narrow blocks, otherwise horizontal (or rotated for tall narrow blocks) */
  function label(x, y, str, size, o = {}) {
    const g = el('g', { class: 'p-name ' + (o.cls || '') }, gLab);
    const cls = o.cls || ''; if (/\bxs\b/.test(cls)) size = Math.max(size, 1.45); else if (/\bsm\b/.test(cls)) size = Math.max(size, 1.6);
    if (o.area) g.dataset.area = o.area; if (o.hall != null) g.dataset.hall = o.hall; if (o.deity) g.dataset.deity = o.deity;
    const isCjk = /^[぀-ヿ㐀-鿿가-힯]+$/.test(str);
    if (!isCjk && /\b(xs|sm|tag-l|tag-r)\b/.test(cls)) g.classList.add('fine');
    if (isCjk && o.v !== false && str.length <= 6 && (o.v || str.length > 1)) {
      const n = str.length, y0 = y - (n - 1) * size * 0.55;
      [...str].forEach((c, i) => { const t = el('text', { x, y: y0 + i * size * 1.1, 'font-size': size, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g); t.textContent = c; });
    } else if (o.rot && !isCjk) {
      const t = el('text', { transform: `translate(${x} ${y}) rotate(-90)`, 'font-size': size * 0.72, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g); t.textContent = str;
    } else {
      const t = el('text', { x, y, 'font-size': isCjk ? size : size * 0.74, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g); t.textContent = str;
    }
    return g;
  }
  const block = (r, cls, data = {}) => { const q = R2(...r); const g = el('g', Object.assign({ class: 'p-b ' + cls }, data), gBase); el('rect', { x: q.x, y: q.y, width: q.w, height: q.h, rx: .35 }, g); const d = Math.min(.6, Math.min(q.w, q.h) * .12); if (q.w > 2.2 && q.h > 2.2 && !/corr|steps/.test(cls)) el('rect', { x: q.x + d, y: q.y + d, width: q.w - 2 * d, height: q.h - 2 * d, rx: .2, class: 'inner' }, g); return g; };
  const hex = (cx, cy, r, cls, data) => { const g = el('g', Object.assign({ class: 'p-b ' + cls }, data || {}), gBase); const pts = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${cx + r * Math.cos(a)},${-cy + r * Math.sin(a)}`; }).join(' '); el('polygon', { points: pts }, g); const pi = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${cx + (r - .6) * Math.cos(a)},${-cy + (r - .6) * Math.sin(a)}`; }).join(' '); el('polygon', { points: pi, class: 'inner' }, g); return g; };
  const censer = (x, y, big, area) => { const q = P([x, y]); const g = el('g', { class: 'p-censer' + (big ? ' big' : ''), transform: `translate(${q[0]} ${q[1]})` }, gBase); if (area) g.dataset.area = area; el('circle', { r: big ? 1.5 : .8 }, g); el('circle', { r: big ? .7 : .35, class: 'in' }, g); return g; };
  const dot = (x, y, area) => { const q = P([x, y]); const g = el('g', { class: 'p-dot', transform: `translate(${q[0]} ${q[1]})`, 'data-area': area }, gBase); el('circle', { r: .75 }, g); return g; };
  const hallNm = i => nm(L.halls[i].name).replace(/\s*·.*$/, '').replace(/\s+(入|出|in|out)$/i, '');
  const godHall = { yuelao: { zh: '月老廳', en: 'Yue Lao', ja: '月老庁', ko: '월로청', vi: 'Nguyệt Lão', th: 'เยวี่ยเหลา' }, huatuo: { zh: '華佗廳', en: 'Hua Tuo', ja: '華佗庁', ko: '화타청', vi: 'Hoa Đà', th: 'ฮัวโต๋' }, guansheng: { zh: '關聖帝君殿', en: 'Guan Gong Hall', ja: '関聖帝君殿', ko: '관성제군전', vi: 'Điện Quan Thánh', th: 'วิหารกวนอู' }, mazu: { zh: '天上聖母殿', en: 'Mazu Hall', ja: '天上聖母殿', ko: '천상성모전', vi: 'Điện Thánh Mẫu', th: 'วิหารมาจู่' }, wenchang: { zh: '文昌帝君殿', en: 'Wenchang Hall', ja: '文昌帝君殿', ko: '문창제군전', vi: 'Điện Văn Xương', th: 'วิหารเหวินชาง' } };
  const A = k => nm(L.areas && L.areas[k]);

  /* fish pond outline (organic) */
  const pondPts = (() => { const c = [-19.4, -10.6], out = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; const r = 1 + .1 * Math.sin(3 * a + .6) + .05 * Math.cos(5 * a); out.push([c[0] + Math.cos(a) * 4.3 * r, c[1] + Math.sin(a) * 4.7 * r]); } return out; })();
  L.pondOutline = pondPts;

  function drawBase() {
    gBase.innerHTML = ''; gLab.innerHTML = '';
    el('rect', { x: -40, y: -82, width: 80, height: 112, fill: 'url(#pv)' }, gBase);
    // forecourt + pond + waterfall + main gate
    const pz = R2(-31.4, -21.4, 31.4, 0); el('rect', { x: pz.x, y: pz.y, width: pz.w, height: pz.h, class: 'p-plaza' }, gBase); el('rect', { x: pz.x, y: pz.y, width: pz.w, height: pz.h, fill: 'url(#tile)' }, gBase);
    const pg = el('g', { class: 'p-pond', 'data-area': 'pond' }, gBase);
    el('path', { d: 'M' + pondPts.map(p => P(p).join(' ')).join(' L') + 'Z', class: 'rim' }, pg);
    el('path', { d: 'M' + pondPts.map(p => P([-19.4 + (p[0] + 19.4) * .86, -10.6 + (p[1] + 10.6) * .86]).join(' ')).join(' L') + 'Z', class: 'water' }, pg);
    [[-20.6, -9], [-18, -12.4], [-21, -12.6], [-17.8, -8.6]].forEach(([x, y], i) => { const q = P([x, y]); el('ellipse', { cx: q[0], cy: q[1], rx: .75, ry: .32, class: 'koi' + (i % 2 ? ' w' : ''), transform: `rotate(${i * 47} ${q[0]} ${q[1]})` }, pg); });
    [[-16.9, -11.2], [-21.9, -8.4]].forEach(([x, y]) => { const q = P([x, y]); el('circle', { cx: q[0], cy: q[1], r: .9, class: 'pad' }, pg); });
    const wf = R2(18.8, -19, 29, -2); const wg = el('g', { 'data-hall': 7, class: 'p-water' }, gBase); el('rect', { x: wf.x, y: wf.y, width: wf.w, height: wf.h, rx: 1.2 }, wg);
    for (let i = 0; i < 4; i++) el('path', { d: `M${wf.x + 1.5} ${wf.y + 3 + i * 3.6} q2 -1 4 0 t4 0`, class: 'p-wave' }, wg);
    block([-7.9, -21.4, 7.9, -17.6], 'gate', { 'data-hall': 8 });
    // temple compound
    const ct = R2(-23.6, -0.2, 23.6, 73.4); el('rect', { x: ct.x, y: ct.y, width: ct.w, height: ct.h, class: 'p-court' }, gBase);
    // front row: service | tiger gate | front hall | dragon gate | candles
    block([-23.5, 0, -19.5, 13.1], 'svc', { 'data-area': 'service' });
    block([-19.5, 0, -8.8, 13.1], 'front', { 'data-hall': 2 });
    block([-8.8, 0, 8.8, 13.1], 'front main3', { 'data-hall': 0 });
    block([8.8, 0, 19.5, 13.1], 'front', { 'data-hall': 1 });
    block([19.5, 0, 23.5, 13.1], 'svc', { 'data-area': 'candles' });
    [[-3.4, -.9], [3.4, -.9]].forEach(([x, y]) => { const q = P([x, y]); el('circle', { cx: q[0], cy: q[1], r: .55, class: 'p-pillar' }, gBase); });
    // wings + rooms
    block([-23, 13.1, -16.6, 49.1], 'wing', { 'data-area': 'westWing' });
    block([16.6, 13.1, 23, 49.1], 'wing', { 'data-area': 'eastWing' });
    block([-23, 34.5, -16.6, 47.6], 'room', { 'data-area': 'taisui' });
    block([16.6, 41.2, 23, 47.6], 'room', { 'data-area': 'youxiang' });
    block([16.6, 33.4, 23, 40.2], 'room', { 'data-area': 'jieqian' });
    block([-14.5, 13.6, -12.5, 19.6], 'room', { 'data-area': 'kaishan' });
    block([-16.6, 37.2, -9.75, 40.8], 'corr', {}); block([9.75, 37.2, 16.6, 40.8], 'corr', {});
    hex(-18.8, 20, 4.2, 'tower', { 'data-hall': 6 }); hex(18.8, 20, 4.2, 'tower', { 'data-hall': 5 });
    // main hall
    block([-11.7, 24.9, 11.7, 31.2], 'steps', {});
    block([-9.75, 31.2, 9.75, 51.5], 'mainhall', { 'data-hall': 3 });
    // rear
    block([-22.9, 49.1, -15.5, 58.8], 'yuelao', { 'data-deity': 'yuelao' });
    block([15.5, 49.1, 22.9, 58.8], 'huatuo', { 'data-deity': 'huatuo' });
    block([-22, 58.8, -9.5, 71.85], 'rear r-gs', { 'data-deity': 'guansheng' });
    block([-9.5, 58.8, 9.5, 71.85], 'rear r-mz', { 'data-deity': 'mazu' });
    block([9.5, 58.8, 22, 71.85], 'rear r-wc', { 'data-deity': 'wenchang' });
    // censers + fortune-stick tables
    censer(0, 21.5, true, 'gyCenser'); censer(0, 27, false, 'tgCenser');
    [-11, -5.5, 0, 5.5, 11].forEach(x => censer(x, 56.6, false));
    dot(-10.5, 9.6, 'gyQian'); dot(-14, 57.4, 'gdQian');

    // labels
    const big = cjkLang() ? 1 : 0;
    label(0, -6.6, hallNm(0), 2.6, { hall: 0, v: cjkLang() });
    label(-14.2, -6.6, hallNm(2), 2.1, { hall: 2, v: cjkLang() }); label(14.2, -6.6, hallNm(1), 2.1, { hall: 1, v: cjkLang() });
    label(-21.5, -6.6, A('service'), 1.35, { area: 'service', rot: true, cls: 'sm' }); label(21.5, -6.6, A('candles'), 1.35, { area: 'candles', rot: true, cls: 'sm' });
    label(-18.8, -20, hallNm(6), 1.9, { hall: 6, cls: 'light', v: cjkLang() }); label(18.8, -20, hallNm(5), 1.9, { hall: 5, cls: 'light', v: cjkLang() });
    label(-19.8, -29.5, A('westWing'), 1.9, { area: 'westWing', rot: true }); label(19.8, -29.5, A('eastWing'), 1.9, { area: 'eastWing', rot: true });
    label(-19.8, -41, A('taisui'), 1.7, { area: 'taisui', rot: true }); label(19.8, -44.4, A('youxiang'), 1.5, { area: 'youxiang', rot: true, cls: 'sm' }); label(19.8, -36.8, A('jieqian'), 1.5, { area: 'jieqian', rot: true, cls: 'sm' });
    label(-13.5, -16.6, A('kaishan'), 1.05, { area: 'kaishan', rot: true, cls: 'xs' });
    label(0, -41.5, hallNm(3), 3.4, { hall: 3, cls: 'light big', v: cjkLang() });
    label(-19.2, -54, nm(godHall.yuelao), 1.8, { deity: 'yuelao', rot: true }); label(19.2, -54, nm(godHall.huatuo), 1.8, { deity: 'huatuo', rot: true, cls: 'light' });
    label(-15.7, -65.3, nm(godHall.guansheng), 1.95, { deity: 'guansheng', cls: 'dark' }); label(0, -65.3, nm(godHall.mazu), 2.05, { deity: 'mazu', cls: 'light' }); label(15.7, -65.3, nm(godHall.wenchang), 1.95, { deity: 'wenchang', cls: 'light' });
    label(5.6, -21.5, A('gyCenser'), 1.3, { area: 'gyCenser', v: false, cls: 'tag-l' }); label(-5.6, -26.2, A('tgCenser'), 1.3, { area: 'tgCenser', v: false, cls: 'tag-r' });
    label(-10.5, -11.3, A('gyQian'), 1.15, { area: 'gyQian', v: false, cls: 'xs' }); label(-12.4, -53.1, A('gdQian'), 1.15, { area: 'gdQian', v: cjkLang(), cls: 'xs' });
    label(-19.4, 16.4, A('pond'), 1.5, { area: 'pond', v: false, cls: 'sm' });
    label(0, 19.5, hallNm(8), 1.8, { hall: 8, v: false });
    label(23.9, 10.5, hallNm(7), 1.6, { hall: 7, rot: true, v: cjkLang() });
    // entrance / exit tags
    const tag = (x, y, txt, cls) => { const g = el('g', { class: 'p-tag ' + cls }, gLab); const w = Math.max(5, txt.length * (/[㐀-鿿]/.test(txt) ? 1.7 : .95) + 1.8); el('rect', { x: x - w / 2, y: y - 1.3, width: w, height: 2.6, rx: 1.3 }, g); const t = el('text', { x, y, 'font-size': 1.45, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g); t.textContent = txt; };
    tag(14.2, 2.6, A('entrance') + ' ↑', 'in'); tag(-14.2, 2.6, A('exit') + ' ↓', 'out');
    const n = el('g', { class: 'p-north', transform: 'translate(-29.5 -70)' }, gLab);
    el('circle', { r: 2.3 }, n); el('path', { d: 'M0 -1.9 1 1 0 .4 -1 1z' }, n); const nt = el('text', { y: -3.3, 'font-size': 1.4, 'text-anchor': 'middle' }, n); nt.textContent = (window.__lsT ? window.__lsT('north') : '北');
  }

  /* walking graph (shared with 3D) */
  function route(a, b) {
    const adj = {}; for (const [x, y] of L.edges) { (adj[x] ||= []).push(y); (adj[y] ||= []).push(x); }
    const dist = (u, v) => Math.hypot(L.nodes[u][0] - L.nodes[v][0], L.nodes[u][1] - L.nodes[v][1]);
    const d = { [a]: 0 }, prev = {}, todo = new Set(Object.keys(L.nodes));
    while (todo.size) { let u = null; for (const n of todo) if (d[n] !== undefined && (u === null || d[n] < d[u])) u = n; if (u === null || u === b) break; todo.delete(u);
      for (const v of adj[u] || []) { const nd = d[u] + dist(u, v); if (d[v] === undefined || nd < d[v]) { d[v] = nd; prev[v] = u; } } }
    const out = [b]; let c = b; while (c !== a && prev[c]) { c = prev[c]; out.unshift(c); }
    return out[0] === a ? out : [a, b];
  }

  function set(ctx) {
    if (!ctx) return;
    if (ctx.lang !== lang) { lang = ctx.lang; drawBase(); }
    host.style.setProperty('--route', ctx.color);
    gRoute.innerHTML = ''; gMk.innerHTML = ''; let walker = null;
    if (ctx.path && ctx.path.length > 1) {
      let ids = [ctx.path[0]];
      for (let i = 1; i < ctx.path.length; i++) ids = ids.concat(route(ctx.path[i - 1], ctx.path[i]).slice(1));
      ids = ids.filter((id, i) => i === 0 || id !== ids[i - 1]);
      if (ids.length > 1) {
        const pts = ids.map(id => P(L.nodes[id]));
        const d = 'M' + pts.map(p => p.join(' ')).join(' L');
        el('path', { d, class: 'p-route-bg' }, gRoute);
        el('path', { d, class: 'p-route', 'marker-end': 'url(#ar)' }, gRoute);
        el('path', { d, class: 'p-route-flow' }, gRoute);
        // a little guide dot walks the way to the destination, again and again
        const len = pts.reduce((a, p, i) => i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);
        // 小龍 walks the way to the destination (walks, waits there a moment, starts again)
        const wk = el('g', { class: 'p-walker' }, gRoute); walker = wk;
        const bob = el('g', { class: 'w-bob' }, wk);
        el('ellipse', { cx: 0, cy: .2, rx: 2.2, ry: .7, class: 'w-shadow' }, bob);
        el('image', { href: 'm/cheer.webp', x: -3.4, y: -7.6, width: 6.8, height: 7.8, class: 'w-mas', preserveAspectRatio: 'xMidYMax meet' }, bob);
        el('animateMotion', { dur: Math.max(3, Math.min(7.5, len / 11)).toFixed(2) + 's', repeatCount: 'indefinite', path: d, calcMode: 'linear', keyPoints: '0;1;1', keyTimes: '0;.82;1' }, wk);
        for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i]; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 6) el('path', { d: `M${a[0]} ${a[1]} L${mx} ${my}`, class: 'p-mid', 'marker-end': 'url(#ar)' }, gRoute); }
      }
    }
    if (ctx.here) {
      const q = P(ctx.here.pos);
      const g = el('g', { class: 'p-here' + (ctx.here.flash ? ' flash' : ''), transform: `translate(${q[0]} ${q[1]})` }, gMk);
      el('circle', { r: 4.6, class: 'h-glow' }, g); el('circle', { r: 3, class: 'h-ring' }, g); el('circle', { r: 3, class: 'h-ring r2' }, g);
    }
    for (const m of ctx.markers) {
      const q = P(m.pos), st = m.state;
      const g = el('g', { class: 'p-mk ' + st + (ctx.stampAnim === m.id ? ' stamping' : ''), transform: `translate(${q[0]} ${q[1]})`, 'data-mid': m.id }, gMk);
      const inner = el('g', { class: 'mk-in' }, g);
      if (st.includes('next')) {   // the destination is what glows (not where you stand)
        el('circle', { r: 5.4, class: 't-glow' }, inner); el('circle', { r: 3.4, class: 't-ring' }, inner); el('circle', { r: 3.4, class: 't-ring r2' }, inner);
        el('circle', { r: 3.6, class: 'pulse' }, inner);
      }
      if (st.includes('done')) {
        el('circle', { r: 2.25, class: 'seal' }, inner); el('circle', { r: 1.75, class: 'seal-ring' }, inner);
        const t = el('text', { 'font-size': 1.85, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'sealt' }, inner); t.textContent = m.seal;
      } else { el('circle', { r: st.includes('next') ? 2.3 : 1.9, class: 'dot' }, inner); const t = el('text', { 'font-size': st.includes('next') ? 2.1 : 1.8, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'num' }, inner); t.textContent = m.num; }
      if (st.includes('next') && !st.includes('place') && ctx.goal) {
        const lbl = `${ctx.goal} · ${m.label}`; const w = Math.max(8, [...lbl].reduce((a, ch) => a + (/[㐀-鿿]/.test(ch) ? 2.05 : 1.05), 0) + 2.4);
        const lg = el('g', { class: 'p-goal', transform: 'translate(0 -6.4)' }, g);
        el('rect', { x: -w / 2, y: -1.85, width: w, height: 3.7, rx: 1.85 }, lg); el('path', { d: 'M-1 1.8 L0 3 L1 1.8 Z' }, lg);
        const t = el('text', { 'font-size': 2.05, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, lg); t.textContent = lbl;
      }
      if (st.includes('place')) {
        const lbl = m.label; const w = Math.max(5, lbl.length * (/[㐀-鿿]/.test(lbl) ? 2.05 : 1.1) + 1.8);
        const lg = el('g', { class: 'p-mlabel', transform: 'translate(0 4.6)' }, g);
        el('rect', { x: -w / 2, y: -1.6, width: w, height: 3.2, rx: .5 }, lg); const t = el('text', { 'font-size': 1.9, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, lg); t.textContent = lbl;
      }
    }
    if (walker) gMk.appendChild(walker);   // 小龍 walks on top of the markers
    if (!userMoved) apply(HOME);
  }

  /* view box: zoom / pan */
  let userMoved = false;
  function apply(v) { vb = Object.assign({}, v); svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`); svg.classList.toggle('zin', vb.w < HOME.w * 0.72); }
  function zoom(f, cx, cy) {
    const w = Math.min(90, Math.max(14, vb.w / f)), h = w * HOME.h / HOME.w;
    cx = cx ?? vb.x + vb.w / 2; cy = cy ?? vb.y + vb.h / 2;
    const rx = (cx - vb.x) / vb.w, ry = (cy - vb.y) / vb.h;
    apply({ x: cx - rx * w, y: cy - ry * h, w, h }); userMoved = true;
  }
  function reset() { userMoved = false; apply(HOME); }
  const toSvg = (e) => { const r = svg.getBoundingClientRect(); const s = Math.max(vb.w / r.width, vb.h / r.height); const ox = (r.width * s - vb.w) / 2, oy = (r.height * s - vb.h) / 2; return [vb.x - ox + (e.clientX - r.left) * s, vb.y - oy + (e.clientY - r.top) * s, s]; };
  svg.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = toSvg(e); zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, x, y); }, { passive: false });
  const ptrs = new Map(); let pinch0 = null, moved = false;
  svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved = false; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), w: vb.w }; } });
  svg.addEventListener('pointermove', e => {
    if (!ptrs.has(e.pointerId)) return;
    const prev = ptrs.get(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptrs.size === 2 && pinch0) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoom(vb.w / (pinch0.w * pinch0.d / d)); moved = true; return; }
    const [, , s] = toSvg(e); const dx = (e.clientX - prev[0]) * s, dy = (e.clientY - prev[1]) * s;
    if (Math.abs(dx) + Math.abs(dy) > 0.05) { moved = true; userMoved = true; apply({ x: vb.x - dx, y: vb.y - dy, w: vb.w, h: vb.h }); }
  });
  const up = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = null; };
  svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  svg.addEventListener('click', e => {
    if (moved) return;
    const t = e.target.closest('[data-mid],[data-deity],[data-hall],[data-area]'); if (!t) return;
    let kind = 'marker', id = t.dataset.mid;
    if (t.dataset.area) { kind = 'area'; id = t.dataset.area; }
    else if (t.dataset.hall !== undefined && t.dataset.hall !== '') { kind = 'hall'; id = +t.dataset.hall; }
    else if (t.dataset.deity) id = t.dataset.deity;
    if (id == null || id === '') return;
    t.classList.remove('hl'); void t.getBBox(); t.classList.add('hl'); setTimeout(() => t.classList.remove('hl'), 1200);
    dispatchEvent(new CustomEvent('ls-pick', { detail: { kind, id } }));
  });

  drawBase(); apply(HOME);
  window.LSMap2D = { set, zoom: f => zoom(f), reset, fit: reset, redraw: () => drawBase() };
})();
