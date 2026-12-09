/* Flat-gradient temple illustrations for the stamp cards (postage-stamp style) */
(function () {
  let uid = 0;
  const defs = id => `<defs>
    <linearGradient id="rf${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4E9C82"/><stop offset="1" stop-color="#1D4F42"/></linearGradient>
    <linearGradient id="wl${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9783F"/><stop offset="1" stop-color="#B43B25"/></linearGradient>
    <linearGradient id="gd${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6CF78"/><stop offset="1" stop-color="#C98A2E"/></linearGradient>
    <linearGradient id="br${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9B95A"/><stop offset=".55" stop-color="#C08534"/><stop offset="1" stop-color="#8E5A1E"/></linearGradient>
    <radialGradient id="sn${id}"><stop offset="0" stop-color="#FFE1A6"/><stop offset=".7" stop-color="#F4A85C"/><stop offset="1" stop-color="#F4A85C" stop-opacity="0"/></radialGradient>
    <radialGradient id="mn${id}"><stop offset="0" stop-color="#FFF7E4"/><stop offset=".72" stop-color="#F3D9A4"/><stop offset="1" stop-color="#F3D9A4" stop-opacity="0"/></radialGradient>
    <linearGradient id="cl${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F5E6CC"/></linearGradient>
  </defs>`;

  const roof = (id, cx, y, w, h, top) => {
    const L = cx - w / 2, R = cx + w / 2;
    let s = `<path d="M${L - 8} ${y - 6} Q${L + 2} ${y + 3} ${L + 12} ${y + 3} L${R - 12} ${y + 3} Q${R - 2} ${y + 3} ${R + 8} ${y - 6} Q${R - 8} ${y - h * .35} ${R - 16} ${y - h} L${L + 16} ${y - h} Q${L + 8} ${y - h * .35} ${L - 8} ${y - 6}Z" fill="url(#rf${id})"/>`;
    s += `<path d="M${L - 8} ${y - 6} Q${L + 2} ${y + 3} ${L + 12} ${y + 3} L${R - 12} ${y + 3} Q${R - 2} ${y + 3} ${R + 8} ${y - 6}" fill="none" stroke="url(#gd${id})" stroke-width="1.8" stroke-linecap="round"/>`;
    for (let x = L + 18; x < R - 16; x += 7) s += `<path d="M${x} ${y - h + 2} L${x + (x - cx) * .08} ${y + 1}" stroke="#163F35" stroke-width=".7" opacity=".35"/>`;
    if (top) {
      s += `<path d="M${L + 14} ${y - h} L${R - 14} ${y - h}" stroke="#1B4A3E" stroke-width="3.2" stroke-linecap="round"/>`;
      s += `<path d="M${R - 16} ${y - h} Q${R - 5} ${y - h - 1} ${R - 1} ${y - h - 10}" fill="none" stroke="url(#gd${id})" stroke-width="2.6" stroke-linecap="round"/>`;
      s += `<path d="M${L + 16} ${y - h} Q${L + 5} ${y - h - 1} ${L + 1} ${y - h - 10}" fill="none" stroke="url(#gd${id})" stroke-width="2.6" stroke-linecap="round"/>`;
      s += `<circle cx="${cx}" cy="${y - h - 5}" r="3.6" fill="url(#gd${id})"/><path d="M${cx} ${y - h - 8.5} V${y - h - 13}" stroke="#C98A2E" stroke-width="1.4" stroke-linecap="round"/>`;
    }
    return s;
  };
  const wall = (id, cx, y0, y1, w, door) => {
    const L = cx - w / 2;
    let s = `<rect x="${L}" y="${y0}" width="${w}" height="${y1 - y0}" fill="url(#wl${id})"/>`;
    s += `<rect x="${L}" y="${y0}" width="${w}" height="3" fill="url(#gd${id})" opacity=".9"/>`;
    const n = Math.max(2, Math.round(w / 22));
    for (let i = 0; i <= n; i++) { const x = L + 2 + i * (w - 4) / n; s += `<rect x="${x - 1.3}" y="${y0 + 3}" width="2.6" height="${y1 - y0 - 3}" fill="#8E2B1B" opacity=".55"/>`; }
    if (door) {
      const dw = Math.min(16, w / 5), dh = (y1 - y0) * .62;
      s += `<path d="M${cx - dw / 2} ${y1} V${y1 - dh + dw / 2} A${dw / 2} ${dw / 2} 0 0 1 ${cx + dw / 2} ${y1 - dh + dw / 2} V${y1}Z" fill="#1D4F42"/>`;
      if (w > 90) for (const k of [-1, 1]) { const x = cx + k * w * .3; s += `<rect x="${x - 6}" y="${y1 - dh * .85}" width="12" height="${dh * .6}" rx="1.5" fill="none" stroke="url(#gd${id})" stroke-width="1.2"/><path d="M${x - 6} ${y1 - dh * .55} H${x + 6} M${x} ${y1 - dh * .85} V${y1 - dh * .25}" stroke="#F2C36B" stroke-width=".8" opacity=".9"/>`; }
    } else {
      for (let x = L + 7; x < L + w - 8; x += 9) s += `<rect x="${x}" y="${y0 + 5}" width="5" height="${Math.max(3, y1 - y0 - 9)}" rx="1" fill="#F2C36B" opacity=".75"/>`;
    }
    return s;
  };
  const building = (id, cx, base, tiers) => {
    const bw = tiers[0].w;
    let s = `<rect x="${cx - bw / 2 - 10}" y="${base}" width="${bw + 20}" height="7" rx="1.5" fill="url(#gd${id})"/><rect x="${cx - bw / 2 - 4}" y="${base - 3}" width="${bw + 8}" height="4" fill="#D9A04A"/>`;
    let y = base - 3;
    tiers.forEach((t, i) => {
      const top = i === tiers.length - 1;
      s += wall(id, cx, y - t.wall, y, t.w - 22, i === 0);
      const eave = y - t.wall;
      s += roof(id, cx, eave, t.w, t.roof, top);
      y = eave - t.roof * .5;
    });
    return s;
  };
  const clouds = (id, y = 140) => {
    const puffs = [[6, 8, 14], [26, 2, 18], [50, 6, 15], [74, 0, 19], [98, 5, 15], [120, -1, 19], [144, 6, 15], [166, 1, 18], [190, 7, 14]];
    return `<g>${puffs.map(([x, dy, r]) => `<circle cx="${x}" cy="${y + dy}" r="${r}" fill="url(#cl${id})"/>`).join('')}<linearGradient id="cf${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFBF2"/><stop offset=".55" stop-color="#FFFBF2" stop-opacity=".55"/><stop offset="1" stop-color="#FFFBF2" stop-opacity="0"/></linearGradient><rect x="0" y="${y + 4}" width="200" height="22" fill="url(#cf${id})"/>
      ${puffs.filter((_, i) => i % 2).map(([x, dy, r]) => `<path d="M${x - r * .6} ${y + dy - r * .35} q${r * .6} -${r * .45} ${r * 1.2} 0" fill="none" stroke="#EBD3AE" stroke-width="1.2" stroke-linecap="round"/>`).join('')}</g>`;
  };
  const swallows = (x, y, k = 1) => `<g fill="none" stroke="#3A2A24" stroke-width="${1.3 / k}" stroke-linecap="round" transform="translate(${x} ${y}) scale(${k})"><path d="M0 0q3.5-3 7 0q3.5-3 7 0"/><path d="M14 8q2.5-2 5 0q2.5-2 5 0"/></g>`;

  function temple(kind = 'hall') {
    const id = 'a' + (++uid);
    let s = `<svg viewBox="0 0 200 160" class="art" aria-hidden="true">${defs(id)}`;
    if (kind === 'moon') s += `<circle cx="54" cy="44" r="30" fill="url(#mn${id})"/><circle cx="54" cy="44" r="17" fill="#FFF6E2"/>`;
    else s += `<circle cx="146" cy="44" r="34" fill="url(#sn${id})" opacity=".95"/>`;
    if (kind === 'tower') s += building(id, 100, 132, [{ w: 78, wall: 34, roof: 18 }, { w: 64, wall: 14, roof: 16 }, { w: 50, wall: 12, roof: 15 }]) + swallows(34, 40);
    else if (kind === 'pagoda') s += building(id, 100, 134, [{ w: 74, wall: 22, roof: 14 }, { w: 62, wall: 10, roof: 13 }, { w: 52, wall: 9, roof: 12 }, { w: 42, wall: 8, roof: 11 }, { w: 34, wall: 7, roof: 11 }]) + `<path d="M100 30 V18" stroke="#C98A2E" stroke-width="1.6"/>` + swallows(150, 74, .9);
    else if (kind === 'moon') {
      s += building(id, 110, 132, [{ w: 124, wall: 30, roof: 22 }, { w: 78, wall: 11, roof: 16 }]);
      for (const x of [62, 158]) s += `<path d="M${x} 79 V86" stroke="#7A2A1C" stroke-width="1"/><ellipse cx="${x}" cy="93" rx="6" ry="7.5" fill="#D63A26"/><rect x="${x - 3.5}" y="85" width="7" height="2" fill="#F2C36B"/><rect x="${x - 3.5}" y="99.5" width="7" height="2" fill="#F2C36B"/><path d="M${x} 101.5 v5" stroke="#F2C36B" stroke-width="1"/>`;
      s += `<path d="M40 112 C70 96 92 124 120 104 S170 96 186 110" fill="none" stroke="#D63A26" stroke-width="1.2" stroke-dasharray="2 3" opacity=".8"/>`;
    }
    else s += building(id, 100, 132, [{ w: 158, wall: 30, roof: 22 }, { w: 100, wall: 12, roof: 18 }]) + swallows(30, 34);
    s += clouds(id) + '</svg>';
    return s;
  }
  function censer(label = '天公') {
    const id = 'a' + (++uid);
    return `<svg viewBox="0 0 200 160" class="art" aria-hidden="true">${defs(id)}
      <circle cx="100" cy="58" r="46" fill="url(#sn${id})" opacity=".9"/>
      ${[[86, -8], [100, 0], [114, 8]].map(([x, k]) => `<path d="M${x} 72 L${x + k * .6} 40" stroke="#B43B25" stroke-width="2" stroke-linecap="round"/><circle cx="${x + k * .6}" cy="39" r="2.2" fill="#FFB347"/>`).join('')}
      <path d="M100 36 c-8 -8 8 -12 0 -20 c-6 -6 4 -10 2 -16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>
      <path d="M88 38 c-6 -6 4 -10 -2 -17" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
      <path d="M112 38 c6 -7 -3 -11 3 -18" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
      <path d="M70 118 l-6 18 h8 l6 -14Z M130 118 l6 18 h-8 l-6 -14Z M96 122 l-2 16 h12 l-2 -16Z" fill="#8E5A1E"/>
      <path d="M54 80 c-12 0 -14 16 -2 18 M146 80 c12 0 14 16 2 18" fill="none" stroke="url(#gd${id})" stroke-width="4" stroke-linecap="round"/>
      <path d="M56 76 Q56 124 100 126 Q144 124 144 76Z" fill="url(#br${id})"/>
      <ellipse cx="100" cy="76" rx="48" ry="8" fill="#8E5A1E"/><ellipse cx="100" cy="75" rx="44" ry="5.5" fill="#5E3A14"/>
      <path d="M62 92 Q100 100 138 92" fill="none" stroke="#F6CF78" stroke-width="1.4" opacity=".8"/>
      <text x="100" y="114" text-anchor="middle" font-size="15" font-weight="900" fill="#6E4212" font-family="'Noto Serif TC',serif">${label}</text>
      ${clouds(id, 142)}</svg>`;
  }

  /* front elevation of 艋舺龍山寺's street gate (山門): four stone columns, three bays, gilded beam band,
     double hip roof in orange tile with teal eaves, swallow-tail ridge with two dragons facing a flaming pearl */
  function gate() {
    const id = 'g' + (++uid);
    const G = `url(#gd${id})`;
    let s = `<svg viewBox="0 0 360 340" class="gate-art" aria-hidden="true">${defs(id)}
      <linearGradient id="st${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#CFC8BB"/><stop offset=".45" stop-color="#EEE9E0"/><stop offset="1" stop-color="#B8AF9F"/></linearGradient>
      <linearGradient id="tl${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E98A4A"/><stop offset="1" stop-color="#C2562C"/></linearGradient>
      <linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4E3C4"/><stop offset="1" stop-color="#EAD6B4"/></linearGradient>
      <linearGradient id="fa${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A4C40"/><stop offset="1" stop-color="#3E332B"/></linearGradient>
      <pattern id="cv${id}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="none"/><path d="M0 4 Q2 1 4 4 T8 4" fill="none" stroke="#9A6516" stroke-width=".8"/><circle cx="4" cy="6.5" r=".8" fill="#9A6516"/></pattern>`;
    // ground + side corridor walls with green tile caps
    s += `<rect x="0" y="316" width="360" height="24" fill="#E6DCCB"/><rect x="0" y="316" width="360" height="3" fill="#D3C7B3"/>`;
    for (const [x, w] of [[0, 44], [316, 44]]) s += `<rect x="${x}" y="282" width="${w}" height="34" fill="#C9472F"/><rect x="${x}" y="276" width="${w}" height="8" rx="2" fill="#3E8C78"/><rect x="${x}" y="284" width="${w}" height="2" fill="#F2C36B" opacity=".8"/>${[0, 1, 2].map(i => `<rect x="${x + 6 + i * 13}" y="292" width="8" height="14" rx="1" fill="#E9B95A" opacity=".55"/>`).join('')}`;
    // backdrop seen through the bays: sky, 三川殿 roof + carved stone facade, plaza
    s += `<rect x="40" y="166" width="280" height="150" fill="url(#sk${id})"/>
      <path d="M40 206 L40 196 Q120 186 180 186 Q240 186 320 196 L320 206Z" fill="url(#tl${id})" opacity=".9"/>
      <rect x="40" y="204" width="280" height="4" fill="#3E8C78"/>
      <rect x="40" y="208" width="280" height="96" fill="url(#fa${id})"/>
      <rect x="40" y="208" width="280" height="10" fill="#B88A3A" opacity=".55"/>
      <rect x="158" y="236" width="44" height="68" rx="2" fill="#8E2B1B"/><rect x="158" y="236" width="44" height="68" rx="2" fill="none" stroke="${G}" stroke-width="1.5"/><path d="M180 236 V304" stroke="#4A1208" stroke-width="1.2"/>
      ${[76, 284].map(x => `<rect x="${x - 14}" y="240" width="28" height="28" rx="14" fill="none" stroke="#B88A3A" stroke-width="2" opacity=".8"/><path d="M${x - 10} 254 h20 M${x} 244 v20" stroke="#B88A3A" stroke-width="1" opacity=".6"/>`).join('')}
      <rect x="40" y="300" width="280" height="16" fill="#D9CFBE"/>`;
    // four stone columns with couplet carving, capitals and bases
    const cols = [50, 128, 232, 310];
    cols.forEach(c => {
      s += `<rect x="${c - 9}" y="166" width="18" height="150" fill="url(#st${id})"/>`;
      for (let y = 182; y < 296; y += 8) s += `<rect x="${c - 2}" y="${y}" width="4" height="4" rx=".6" fill="#A39A8A" opacity=".45"/>`;
      s += `<rect x="${c - 11}" y="306" width="22" height="10" fill="#B3AA99"/><rect x="${c - 12}" y="158" width="24" height="10" fill="#B8342A"/><rect x="${c - 12}" y="158" width="24" height="2.5" fill="${G}"/><rect x="${c - 6}" y="161" width="12" height="5" fill="#2F5E9A"/>`;
    });
    // gilded beam band (額枋) with carved panels, blue/red blocks over the columns
    s += `<rect x="36" y="134" width="288" height="26" fill="#9C2A1E"/>`;
    for (const [x0, x1] of [[60, 118], [138, 222], [242, 300]]) s += `<rect x="${x0}" y="137" width="${x1 - x0}" height="20" fill="${G}"/><rect x="${x0}" y="137" width="${x1 - x0}" height="20" fill="url(#cv${id})" opacity=".8"/><rect x="${x0}" y="137" width="${x1 - x0}" height="20" fill="none" stroke="#7A4A12" stroke-width=".8"/>`;
    cols.forEach(c => { s += `<rect x="${c - 8}" y="137" width="16" height="20" fill="#2F5E9A"/><circle cx="${c}" cy="147" r="4.5" fill="#D9A04A"/><circle cx="${c}" cy="147" r="2" fill="#B8342A"/>`; });
    // bracket row under the eave
    s += `<rect x="30" y="124" width="300" height="11" fill="#7E2316"/>`;
    for (let x = 36; x < 326; x += 12) s += `<rect x="${x}" y="126" width="7" height="7" rx="1" fill="${(x / 12) % 2 < 1 ? '#3E8C78' : '#D9A04A'}"/>`;
    // name plaque hanging in the centre bay
    s += `<rect x="146" y="168" width="68" height="22" rx="2" fill="#1E2422" stroke="${G}" stroke-width="2"/><text x="180" y="184" text-anchor="middle" font-size="14" font-weight="900" fill="#F2C36B" font-family="'Noto Serif TC',serif" letter-spacing="5">龍山寺</text>`;
    // lanterns in the centre bay
    for (const x of [152, 208]) s += `<g class="lan"><path d="M${x} 190 v8" stroke="#5A1A10" stroke-width="1.1"/><ellipse cx="${x}" cy="208" rx="8" ry="10" fill="#D63A26"/><path d="M${x - 8} 208 h16 M${x} 198 v20" stroke="#A92A1A" stroke-width=".7" opacity=".7"/><rect x="${x - 4.5}" y="197" width="9" height="2.5" fill="#F2C36B"/><rect x="${x - 4.5}" y="216.5" width="9" height="2.5" fill="#F2C36B"/><path d="M${x} 219 v6" stroke="#F2C36B" stroke-width="1.2"/></g>`;
    // a roof band: tiled surface, teal + gold eave line, rafter ends
    const roofBand = (L, R, eaveY, topY, tipX, tipY, inset) => {
      const p = `M${tipX} ${tipY} Q${L + 6} ${eaveY - 2} ${L + 30} ${eaveY} L${R - 30} ${eaveY} Q${R - 6} ${eaveY - 2} ${360 - tipX} ${tipY} Q${R - inset * .4} ${topY + 8} ${R - inset} ${topY} L${L + inset} ${topY} Q${L + inset * .4} ${topY + 8} ${tipX} ${tipY}Z`;
      let r = `<path d="${p}" fill="url(#tl${id})"/>`;
      for (let x = L + inset + 4; x < R - inset; x += 5.5) r += `<path d="M${x} ${topY + 1} L${x + (x - 180) * .06} ${eaveY - 1}" stroke="#A8441F" stroke-width="1.3" opacity=".55"/>`;
      r += `<path d="M${tipX} ${tipY} Q${L + 6} ${eaveY - 2} ${L + 30} ${eaveY} L${R - 30} ${eaveY} Q${R - 6} ${eaveY - 2} ${360 - tipX} ${tipY}" fill="none" stroke="#2F7D6B" stroke-width="4.5" stroke-linecap="round"/>`;
      r += `<path d="M${tipX + 2} ${tipY + 3} Q${L + 6} ${eaveY + 1} ${L + 30} ${eaveY + 2.5} L${R - 30} ${eaveY + 2.5} Q${R - 6} ${eaveY + 1} ${358 - tipX} ${tipY + 3}" fill="none" stroke="${G}" stroke-width="1.6"/>`;
      return r;
    };
    // corner ornaments (curling dragon-fish finials)
    const curl = (x, y, k) => `<path d="M${x} ${y} q${-6 * k} -4 ${-5 * k} -12 q${1 * k} -6 ${6 * k} -5 q${4 * k} 1 ${2 * k} 5" fill="none" stroke="${G}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x - 1 * k}" cy="${y - 3}" r="1.8" fill="#3E8C78"/>`;
    // lower roof
    s += roofBand(30, 330, 124, 92, 10, 92, 44);
    s += curl(12, 92, 1) + curl(348, 92, -1);
    for (const k of [-1, 1]) s += `<path d="M${180 + k * 128} 104 q${k * 6} -6 ${k * 12} -4" fill="none" stroke="#3E8C78" stroke-width="3" stroke-linecap="round"/><circle cx="${180 + k * 140}" cy="99" r="2.6" fill="#D63A26"/><circle cx="${180 + k * 120}" cy="100" r="2.2" fill="#F2C36B"/>`;
    // upper frieze between the two roofs
    s += `<rect x="96" y="76" width="168" height="18" fill="#7E2316"/><rect x="104" y="79" width="152" height="12" fill="${G}"/><rect x="104" y="79" width="152" height="12" fill="url(#cv${id})" opacity=".8"/>`;
    for (let x = 108; x < 254; x += 16) s += `<rect x="${x}" y="80" width="6" height="10" fill="#2F5E9A" opacity=".85"/>`;
    // upper roof
    s += roofBand(100, 260, 76, 50, 72, 54, 26);
    s += curl(74, 54, 1) + curl(286, 54, -1);
    // ridge: cut-porcelain band + swallow tails
    s += `<rect x="112" y="40" width="136" height="11" rx="2" fill="#2F7D6B"/><rect x="112" y="40" width="136" height="3" fill="${G}"/>`;
    for (let x = 118; x < 244; x += 7) s += `<circle cx="${x}" cy="47" r="1.6" fill="${['#F2C36B', '#D63A26', '#7FC3E0', '#F7F1E6'][(x / 7 | 0) % 4]}"/>`;
    for (const k of [-1, 1]) {
      const x0 = 180 + k * 68;
      s += `<path d="M${x0} 51 Q${x0 + k * 18} 50 ${x0 + k * 24} 34 Q${x0 + k * 28} 22 ${x0 + k * 36} 10 Q${x0 + k * 26} 18 ${x0 + k * 20} 30 Q${x0 + k * 14} 42 ${x0} 40Z" fill="#2F7D6B"/>`;
      s += `<path d="M${x0 + k * 24} 34 Q${x0 + k * 28} 22 ${x0 + k * 36} 10" fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"/>`;
      // 卷草 scroll ornaments flanking the pearl (instead of figurative dragons)
      const X = v => 180 + k * v;
      const scroll = `M${X(13)} 41 C${X(24)} 41 ${X(28)} 27 ${X(41)} 27 C${X(52)} 27 ${X(55)} 38 ${X(46)} 39 C${X(39)} 40 ${X(39)} 31 ${X(45)} 32`;
      s += `<path d="${scroll}" fill="none" stroke="#2F7D6B" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += `<path d="${scroll}" fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round"/>`;
      s += `<path d="M${X(30)} 31 C${X(29)} 22 ${X(22)} 18 ${X(18)} 20 C${X(22)} 24 ${X(24)} 28 ${X(30)} 31Z" fill="#2F7D6B" stroke="${G}" stroke-width="1"/>`;
      s += `<circle cx="${X(58)}" cy="35" r="2.2" fill="#D63A26"/><circle cx="${X(24)}" cy="38" r="1.6" fill="#F2C36B"/>`;
    }
    // flaming pearl / sun at the centre of the ridge
    s += `<g class="pearl">${Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; return `<path d="M${180 + Math.cos(a) * 7} ${26 + Math.sin(a) * 7} L${180 + Math.cos(a) * 13} ${26 + Math.sin(a) * 13}" stroke="${G}" stroke-width="2" stroke-linecap="round"/>`; }).join('')}<circle cx="180" cy="26" r="7.5" fill="${G}"/><circle cx="180" cy="26" r="3.6" fill="#D63A26"/></g>`;
    s += `<rect x="176" y="33" width="8" height="8" fill="#2F5E9A"/>`;
    return s + '</svg>';
  }
  const cloudStrip = () => { const id = 'a' + (++uid); return `<svg viewBox="0 0 200 40" class="cloudstrip" preserveAspectRatio="none" aria-hidden="true">${defs(id)}${clouds(id, 18)}</svg>`; };
  window.LSArt = { temple, censer, cloudStrip, gate };
})();
