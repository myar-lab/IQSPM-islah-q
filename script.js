/* ISLAH-Q: original SVG illustrations (characters, props, scenes).
   Style and palette follow the ISLAH-Q poster, cards and flowchart. */
(function () {
  'use strict';
  const K = {
    navy: '#263B4A', teal: '#39869A', lteal: '#6FB3C4', coral: '#D9785B',
    mus: '#E3A21A', lmus: '#E6B957', green: '#3F9D6B', red: '#D14B45',
    cream: '#FFFCF5', sage: '#E1F1E6', amber: '#FBEFCB', rose: '#F9DEDA',
    mist: '#E6ECF1', white: '#FFFFFF', skin: '#F4CFAE', night: '#2F4557',
    wood: '#D7BC95', wood2: '#B99568'
  };
  let LANG = 'ms';
  const AS = {
    ms: { myCup: 'Cawan saya', rota: 'JADUAL GILIRAN', cleanRota: 'JADUAL BERSIH RUMAH', wk: 'M', groupTask: 'TUGASAN KUMPULAN', sec: 'Bahagian',
      twoAm: '2:00 PG', exam: 'PEPERIKSAAN', nextWeek: 'Minggu depan', leader: 'Ketua kumpulan', howIs: 'Apa khabar tugasan?', hafizThanks: 'Hafiz: Terima kasih!',
      wantTalk: 'Saya nak cakap…', newSplit: 'PEMBAHAGIAN BARU', leaderShort: 'Ketua', thisWeek: 'MINGGU INI', days: ['Isn', 'Sel', 'Rab', 'Kha', 'Jum'], check: 'semak', examShort: 'EKSAM',
      myExam: 'Peperiksaan saya:', heroGive: 'Memberi dengan pilihan', heroLose: 'Mungkin kehilangan diri', groupA: 'Kumpulan A', groupB: 'Kumpulan B', peace: 'Berdamai dengan adil',
      yAxis: 'Ketegasan: kepentingan sendiri', xAxis: 'Kerjasama: kepentingan pihak lain' },
    en: { myCup: 'My cup', rota: 'CHORE ROTA', cleanRota: 'HOUSE CLEANING ROTA', wk: 'W', groupTask: 'GROUP ASSIGNMENT', sec: 'Section',
      twoAm: '2:00 AM', exam: 'EXAM', nextWeek: 'Next week', leader: 'Group leader', howIs: 'How is the assignment?', hafizThanks: 'Hafiz: Thank you!',
      wantTalk: 'I want to talk about…', newSplit: 'NEW SPLIT', leaderShort: 'Leader', thisWeek: 'THIS WEEK', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], check: 'check', examShort: 'EXAM',
      myExam: 'My exam:', heroGive: 'Giving by choice', heroLose: 'Possibly losing myself', groupA: 'Group A', groupB: 'Group B', peace: 'Make peace with justice',
      yAxis: 'Assertiveness: my own concerns', xAxis: 'Cooperativeness: the other person’s concerns' }
  };
  const s_ = (k) => AS[LANG][k];
  const f = (n) => Math.round(n * 10) / 10;
  const rect = (x, y, w, h, fill, rx, extra) =>
    `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}"${rx ? ` rx="${rx}"` : ''}${extra ? ' ' + extra : ''}/>`;
  const circ = (x, y, r, fill, extra) =>
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}"${extra ? ' ' + extra : ''}/>`;
  const path = (d, fill, extra) => `<path d="${d}" fill="${fill || 'none'}"${extra ? ' ' + extra : ''}/>`;
  const line = (x1, y1, x2, y2, stroke, w, extra) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${extra ? ' ' + extra : ''}/>`;
  const txt = (x, y, s, size, fill, extra) =>
    `<text x="${f(x)}" y="${f(y)}" font-size="${size}" fill="${fill}" font-family="Montserrat, sans-serif" font-weight="700"${extra ? ' ' + extra : ''}>${s}</text>`;
  const svg = (w, h, inner, label) =>
    `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;

  /* ---------- characters ---------- */
  const KINDS = {
    aina:    { hijab: K.mus, top: K.teal },
    hafiz:   { hair: K.navy, top: K.lteal },
    danial:  { hair: '#2B2B33', top: K.coral },
    firdaus: { hair: '#6B4A32', top: K.lmus },
    leader:  { hijab: K.green, top: K.navy }
  };
  const ARMS = {
    rest: [-40, -6, 40, -6], give: [-40, -6, 84, -46], receive: [-40, -6, 78, -40],
    hold: [-17, -28, 17, -28], type: [-20, -12, 20, -12], head: [-40, -6, 22, -94],
    wave: [-40, -6, 54, -106], phone: [-40, -6, 32, -64], broom: [-30, -30, 34, -34],
    point: [-40, -6, 72, -62], hips: [-46, -20, 46, -20], thumbs: [-40, -6, 50, -78]
  };
  function person(kind, x, y, o) {
    o = o || {};
    const s = o.s || 1.2, mood = o.mood || 'neutral', arms = ARMS[o.arms || 'rest'];
    const d = KINDS[kind], top = o.top || d.top, sk = K.skin;
    const sc = `translate(${f(x)} ${f(y)}) scale(${o.flip ? -s : s} ${s})`;
    let g = `<g transform="${sc}"${o.cls ? ` class="${o.cls}"` : ''}>`;
    // torso
    g += path('M-37,2 L-37,-34 Q-37,-55 -18,-57 L18,-57 Q37,-55 37,-34 L37,2 Z', top);
    // arms
    const arm = (x1, y1, x2, y2) =>
      line(x1, y1, x2, y2, top, 15) + circ(x2, y2, 7, sk);
    g += arm(-31, -44, arms[0], arms[1]) + arm(31, -44, arms[2], arms[3]);
    g += rect(-6, -63, 12, 12, sk);
    // head
    if (d.hijab) {
      g += path('M-31,-82 C-31,-114 31,-114 31,-82 C31,-62 38,-52 47,-44 L-47,-44 C-38,-52 -31,-62 -31,-82 Z', d.hijab);
      g += `<ellipse cx="0" cy="-81" rx="19" ry="22" fill="${sk}"/>`;
      g += path('M-22,-86 C-22,-106 22,-106 22,-86 C15,-97 -15,-97 -22,-86 Z', d.hijab, 'opacity=".92"');
      g += path('M-21,-64 Q0,-50 21,-64 L27,-42 L-27,-42 Z', d.hijab);
    } else {
      g += `<ellipse cx="0" cy="-82" rx="21" ry="24" fill="${sk}"/>`;
      g += circ(-21, -80, 4, sk) + circ(21, -80, 4, sk);
      g += path('M-23,-84 C-27,-114 27,-114 23,-84 C17,-99 -14,-99 -23,-84 Z', d.hair);
    }
    // face
    const ey = -81;
    let eyes = '', mouth = '', extra = '';
    const st = 'fill="none" stroke="#263B4A" stroke-width="2.3" stroke-linecap="round"';
    if (mood === 'happy') {
      eyes = `<path d="M-11,${ey} q3.5,-5 7,0 M4,${ey} q3.5,-5 7,0" ${st}/>`;
      mouth = `<path d="M-8,-71 Q0,-62 8,-71" ${st}/>`;
      extra = circ(-14, -73, 4, K.coral, 'opacity=".28"') + circ(14, -73, 4, K.coral, 'opacity=".28"');
    } else if (mood === 'tired') {
      eyes = `<path d="M-12,${ey} h8 M4,${ey} h8" ${st}/>`;
      mouth = `<path d="M-5,-69 h10" ${st}/>`;
      extra = `<ellipse cx="-8" cy="-77" rx="6" ry="2.6" fill="#7E8FA3" opacity=".5"/><ellipse cx="8" cy="-77" rx="6" ry="2.6" fill="#7E8FA3" opacity=".5"/>`
        + `<path class="drop-s" d="M24,-96 q-4,7 0,9 q4,-2 0,-9z" fill="${K.lteal}"/>`;
    } else if (mood === 'worried' || mood === 'sad') {
      eyes = circ(-8, ey, 2.5, K.navy) + circ(8, ey, 2.5, K.navy) +
        `<path d="M-14,-91 l9,-3 M14,-91 l-9,-3" ${st}/>`;
      mouth = `<path d="M-6,-68 Q0,-74 6,-68" ${st}/>`;
    } else if (mood === 'surprised') {
      eyes = circ(-8, ey, 3.2, K.navy) + circ(8, ey, 3.2, K.navy) + `<path d="M-13,-91 q5,-4 9,-1 M13,-91 q-5,-4 -9,-1" ${st}/>`;
      mouth = `<ellipse cx="0" cy="-69" rx="3.4" ry="4" fill="${K.navy}"/>`;
    } else {
      eyes = circ(-8, ey, 2.5, K.navy) + circ(8, ey, 2.5, K.navy);
      mouth = `<path d="M-6,-70 Q0,-66 6,-70" ${st}/>`;
    }
    g += eyes + mouth + extra + '</g>';
    return g;
  }

  /* ---------- props ---------- */
  function laptop(x, y, w, o) {
    o = o || {}; const h = w * 0.62;
    let g = rect(x - w / 2, y - h, w, h, K.navy, 4);
    g += rect(x - w / 2 + 4, y - h + 4, w - 8, h - 8, o.broken ? '#1C2833' : (o.screen || K.lteal), 2);
    if (o.broken) {
      const cx = x - w / 2 + w * 0.62, cy = y - h * 0.62;
      g += path(`M${f(cx)},${f(cy)} l-14,-18 l6,-8 M${f(cx)},${f(cy)} l12,12 l12,-3 M${f(cx)},${f(cy)} l-18,8 l-7,14 M${f(cx)},${f(cy)} l4,20`,
        'none', 'stroke="#E6ECF1" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"');
      g += `<path d="M${f(cx)},${f(cy)} l-14,-18 l-12,2 z" fill="#E6ECF1" opacity=".14"/>`;
    }
    if (o.check) {
      g += circ(x, y - h / 2, 13, K.green) + path(`M${f(x - 6)},${f(y - h / 2)} l4.5,5 l8,-9`, 'none', 'stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"');
    }
    g += path(`M${f(x - w / 2 - 7)},${f(y)} h${f(w + 14)} l-4,7 h${f(-w - 6)} z`, '#9AA9B5');
    return g;
  }
  function cup(x, y, o) {
    o = o || {}; const w = o.w || 38, h = o.h || 50, lvl = o.level == null ? 0.78 : o.level;
    const tl = x - w / 2, tr = x + w / 2, bl = x - w * 0.38, br = x + w * 0.38, top = y - h;
    const wy = y - h * lvl, inset = (w / 2 - w * 0.38) * (1 - lvl);
    let g = '';
    g += path(`M${f(tl + inset)},${f(wy)} L${f(tr - inset)},${f(wy)} L${f(br)},${f(y)} L${f(bl)},${f(y)} Z`, K.lteal, 'opacity=".9"');
    g += path(`M${f(tl)},${f(top)} L${f(tr)},${f(top)} L${f(br)},${f(y)} L${f(bl)},${f(y)} Z`, '#fff', 'fill-opacity=".35" stroke="#39869A" stroke-width="3" stroke-linejoin="round"');
    if (o.crack) {
      g += path(`M${f(x + 2)},${f(top + 2)} l-5,10 l7,6 l-6,10 l6,8 l-3,8`, 'none', `stroke="${K.navy}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`);
      g += `<path class="drip" style="animation-delay:.2s" d="M${f(x - 8)},${f(y + 2)} q-4,8 0,10 q4,-2 0,-10z" fill="${K.lteal}"/>`;
      g += `<path class="drip" style="animation-delay:1.1s" d="M${f(x + 9)},${f(y + 2)} q-3,6 0,8 q3,-2 0,-8z" fill="${K.lteal}"/>`;
    }
    if (o.sparkle) {
      g += `<path class="twinkle" d="M${f(x + w / 2 + 12)},${f(top + 6)} l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 l5,-2 z" fill="${K.mus}"/>`;
      g += `<path class="twinkle" style="animation-delay:.9s" d="M${f(x - w / 2 - 14)},${f(top + 22)} l1.6,4 l4,1.6 l-4,1.6 l-1.6,4 l-1.6,-4 l-4,-1.6 l4,-1.6 z" fill="${K.lmus}"/>`;
    }
    if (o.mended) {
      g += path(`M${f(x + 2)},${f(top + 2)} l-5,10 l7,6 l-6,10 l6,8 l-3,8`, 'none', `stroke="${K.mus}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1 0"`);
    }
    return g;
  }
  function clock(x, y, r, hr, mn, o) {
    o = o || {};
    let g = circ(x, y, r, '#fff', `stroke="${K.navy}" stroke-width="3"`);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, r1 = r - 3, r2 = r - (i % 3 === 0 ? 8 : 5.5);
      g += line(x + Math.sin(a) * r1, y - Math.cos(a) * r1, x + Math.sin(a) * r2, y - Math.cos(a) * r2, K.navy, i % 3 === 0 ? 2 : 1.2);
    }
    const ha = (hr % 12) * 30 + mn / 2, ma = mn * 6;
    g += line(x, y, x + Math.sin(ha * Math.PI / 180) * r * 0.5, y - Math.cos(ha * Math.PI / 180) * r * 0.5, K.navy, 3);
    g += `<g${o.spin ? ` class="hand-spin" style="transform-origin:${f(x)}px ${f(y)}px"` : ''}>` +
      line(x, y, x + Math.sin(ma * Math.PI / 180) * r * 0.74, y - Math.cos(ma * Math.PI / 180) * r * 0.74, K.coral, 2.2) + '</g>';
    g += circ(x, y, 2.6, K.navy);
    return g;
  }
  function books(x, y, w, n) {
    const cols = [K.coral, K.teal, K.lmus, K.green, K.lteal, K.mus];
    let g = '';
    for (let i = 0; i < n; i++) {
      const bw = w - (i % 3) * 5, off = ((i * 7) % 9) - 4;
      g += rect(x - bw / 2 + off, y - (i + 1) * 11, bw, 10, cols[i % cols.length], 2);
      g += rect(x - bw / 2 + off + 4, y - (i + 1) * 11 + 3, bw * 0.35, 2, '#fff', 1, 'opacity=".55"');
    }
    return g;
  }
  function papers(x, y, n) {
    let g = '';
    for (let i = 0; i < n; i++) {
      g += rect(x - 26 + (i % 2) * 4, y - (i + 1) * 5, 52, 4.5, '#fff', 1, `stroke="${K.mist}" stroke-width="1"`);
    }
    return g;
  }
  function lamp(x, y, glow) {
    let g = '';
    if (glow) g += `<ellipse cx="${x + 10}" cy="${y - 30}" rx="50" ry="44" fill="#FFE7A8" opacity=".10" class="glowp"/>`;
    g += rect(x - 14, y - 4, 28, 5, K.navy, 2) + line(x, y - 4, x - 6, y - 46, K.navy, 4) + line(x - 6, y - 46, x + 20, y - 58, K.navy, 4);
    g += path(`M${x + 8},${y - 66} l26,10 l-9,15 z`, K.mus);
    return g;
  }
  function windowFrame(x, y, w, h, kind) {
    let g = rect(x - 4, y - 4, w + 8, h + 8, '#fff', 3, `stroke="${K.navy}" stroke-width="3"`);
    g += rect(x, y, w, h, kind === 'night' ? K.navy : '#CFE8EE', 1);
    if (kind === 'night') {
      g += circ(x + w * 0.72, y + h * 0.32, 11, K.lmus) + circ(x + w * 0.72 + 5, y + h * 0.32 - 3, 10, K.navy);
      g += `<circle class="twinkle" cx="${x + 14}" cy="${y + 16}" r="2" fill="#fff"/><circle class="twinkle" style="animation-delay:1s" cx="${x + 30}" cy="${y + 40}" r="1.6" fill="#fff"/><circle class="twinkle" style="animation-delay:.5s" cx="${x + 48}" cy="${y + 12}" r="1.5" fill="#fff"/>`;
    } else {
      g += circ(x + w * 0.7, y + h * 0.3, 14, K.lmus, 'class="pulse"') + path(`M${x},${y + h} l0,-16 q20,-14 38,-4 q20,-12 ${w - 38},-2 l0,22 z`, K.sage);
    }
    g += line(x + w / 2, y, x + w / 2, y + h, '#fff', 3) + line(x, y + h / 2, x + w, y + h / 2, '#fff', 3);
    return g;
  }
  function floor(y, fill) {
    return rect(0, y, 400, 280 - y, fill || K.lteal, 0, 'opacity=".35"') + rect(0, y, 400, 4, K.navy, 0, 'opacity=".12"');
  }
  function desk(y, x0, x1) {
    return rect(x0, y, x1 - x0, 11, K.wood, 3, `stroke="${K.navy}" stroke-width="2"`) +
      rect(x0 + 6, y + 11, x1 - x0 - 12, 280 - y, K.wood2, 0, 'opacity=".55"');
  }
  function calendar(x, y, w, h, title, rowsMarks) {
    let g = rect(x, y, w, h, '#fff', 5, `stroke="${K.navy}" stroke-width="2.5"`) + rect(x, y, w, 16, K.coral, 5) + rect(x, y + 10, w, 6, K.coral);
    g += txt(x + w / 2, y + 12, title, 9.5, '#fff', 'text-anchor="middle"');
    return g;
  }
  function chatPhone(x, y, w, h) {
    return rect(x, y, w, h, K.navy, 12) + rect(x + 5, y + 8, w - 10, h - 16, '#fff', 6);
  }
  function tree(x, y, s) {
    return rect(x - 4 * s, y - 30 * s, 8 * s, 34 * s, K.wood2) + circ(x, y - 46 * s, 26 * s, K.green, 'opacity=".75"') + circ(x - 16 * s, y - 34 * s, 17 * s, K.sage) + circ(x + 17 * s, y - 36 * s, 16 * s, K.sage);
  }
  const wall = (c) => rect(0, 0, 400, 280, c);
  const P = (inner, label) => svg(400, 280, inner, label);

  /* ---------- scenario scenes (viewBox 400 x 280) ---------- */
  const SCENES = {
    A1() {
      return P(wall(K.mist) + windowFrame(28, 38, 84, 72, 'night') + clock(330, 62, 24, 9, 0) +
        floor(236, K.lteal) +
        person('aina', 95, 266, { s: 1.22, mood: 'neutral', arms: 'rest' }) +
        person('hafiz', 262, 262, { s: 1.22, mood: 'worried', arms: 'head' }) +
        desk(214, 168, 400) + laptop(352, 214, 70, { broken: true }) +
        `<g class="float">${path('M300,142 l8,-12 l8,12 z', K.red)}${txt(308, 140, '!', 9, '#fff', 'text-anchor="middle"')}</g>`,
        'Laptop Hafiz rosak pada waktu malam');
    },
    A2() {
      return P(wall(K.amber) + rect(18, 112, 74, 6, K.wood2, 2) + cup(55, 112, { w: 34, h: 46, level: 0.82, sparkle: true }) +
        txt(55, 134, s_('myCup'), 8.5, K.navy, 'text-anchor="middle" font-weight="600"') +
        floor(238, K.lmus) +
        person('aina', 150, 266, { s: 1.25, mood: 'happy', arms: 'give' }) +
        `<g transform="translate(255,210)">${rect(-22, -4, 44, 7, K.navy, 2)}${rect(-18, -2, 14, 3, K.lteal, 1)}</g>` +
        person('hafiz', 318, 266, { s: 1.25, mood: 'happy', arms: 'receive', flip: true }),
        'Aina meminjamkan laptopnya dengan rela');
    },
    A3() {
      return P(wall('#E8F3F6') + windowFrame(30, 36, 92, 76, 'day') +
        floor(238, K.sage) + desk(206, 222, 400) + laptop(318, 206, 82, { check: true }) +
        person('hafiz', 360, 262, { s: 1.12, mood: 'happy', arms: 'type', flip: true }) +
        person('aina', 142, 266, { s: 1.25, mood: 'happy', arms: 'hold' }) +
        `<g transform="translate(0,0)">${cup(142, 236, { w: 34, h: 44, level: 0.86, sparkle: true })}</g>`,
        'Pagi esoknya, tugasan dihantar dan Aina berehat');
    },
    B1() {
      let rota = rect(150, 26, 104, 70, '#fff', 5, `stroke="${K.navy}" stroke-width="2.5"`) + rect(150, 26, 104, 15, K.mus, 5) + rect(150, 34, 104, 7, K.mus);
      rota += txt(202, 38, s_('rota'), 8, K.navy, 'text-anchor="middle"');
      rota += txt(176, 54, 'Danial', 8, K.coral, 'text-anchor="middle"') + txt(228, 54, 'Firdaus', 8, K.mus, 'text-anchor="middle"');
      for (let i = 0; i < 3; i++) { rota += rect(158, 60 + i * 11, 36, 7, K.mist, 2) + rect(210, 60 + i * 11, 36, 7, i === 0 ? K.amber : K.mist, 2); }
      rota += circ(228, 63.5, 3.2, K.coral, 'class="pulse"');
      return P(wall(K.amber) + rota + `<g stroke="${K.navy}" stroke-opacity=".1" stroke-width="2">${[60, 120, 180, 240, 300, 360].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="236"/>`).join('')}</g>` +
        floor(236, K.lmus) +
        rect(230, 196, 150, 60, K.lteal, 12) + rect(236, 178, 138, 30, K.teal, 12) +
        person('danial', 96, 266, { s: 1.22, mood: 'happy', arms: 'broom' }) +
        line(158, 138, 142, 264, K.wood2, 5) + path('M130,252 l30,0 l8,22 l-46,0 z', K.mus) +
        person('firdaus', 300, 266, { s: 1.22, mood: 'happy', arms: 'phone', flip: true }),
        'Danial membuat giliran Firdaus buat kali pertama');
    },
    B2() {
      // close-up of the rota over eight weeks
      let g = wall(K.amber) + rect(46, 18, 308, 196, '#fff', 8, `stroke="${K.navy}" stroke-width="3"`) + rect(46, 18, 308, 28, K.mus, 8) + rect(46, 34, 308, 12, K.mus);
      g += txt(200, 38, s_('cleanRota'), 13, K.navy, 'text-anchor="middle"');
      g += txt(140, 62, 'Danial', 11, K.coral, 'text-anchor="middle"') + txt(268, 62, 'Firdaus', 11, '#B07F1B', 'text-anchor="middle"');
      for (let r = 0; r < 8; r++) {
        const yy = 70 + r * 17;
        g += txt(66, yy + 11, s_('wk') + (r + 1), 9, K.navy, 'font-weight="600"');
        g += rect(100, yy, 80, 13, K.mist, 3) + rect(228, yy, 80, 13, K.amber, 3);
        g += `<path class="tick" style="animation-delay:${(r * 0.28).toFixed(2)}s" d="M134,${yy + 7} l5,5 l10,-10" fill="none" stroke="${K.coral}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
        g += `<g class="tick" style="animation-delay:${(r * 0.28 + 0.14).toFixed(2)}s">${circ(262, yy + 6.5, 6, K.coral)}${txt(262, yy + 9.8, 'D', 8, '#fff', 'text-anchor="middle"')}</g>`;
      }
      g += txt(318, 70, '', 1, K.navy);
      g += floor(236, K.lmus);
      g += person('danial', 36, 284, { s: 0.72, mood: 'happy', arms: 'rest' }) + person('firdaus', 366, 284, { s: 0.72, mood: 'happy', arms: 'wave', flip: true });
      return P(g, 'Jadual giliran: dua bulan giliran Firdaus dibuat oleh Danial');
    },
    B3() {
      return P(wall('#F5ECD7') + windowFrame(30, 38, 80, 66, 'day') +
        floor(236, K.lmus) + lamp(214, 206, false) +
        person('danial', 168, 266, { s: 1.22, mood: 'neutral', arms: 'type' }) + desk(212, 90, 262) + books(122, 212, 34, 3) +
        rect(138, 196, 36, 14, '#fff', 2, `stroke="${K.navy}" stroke-width="2"`) +
        rect(298, 70, 74, 166, K.teal, 6, `stroke="${K.navy}" stroke-width="3"`) + rect(306, 80, 58, 70, K.lteal, 3, 'opacity=".5"') + circ(312, 160, 4, K.lmus) +
        rect(310, 90, 50, 18, '#fff', 3) + txt(335, 103, 'Firdaus', 9, K.navy, 'text-anchor="middle"') +
        `<path d="M272,160 H336" stroke="${K.navy}" stroke-width="3" stroke-dasharray="5 6" fill="none" opacity=".55"/>` +
        `<g class="float">${circ(282, 160, 13, '#fff', `stroke="${K.navy}" stroke-width="2.4"`)}${txt(282, 166, '…', 18, K.navy, 'text-anchor="middle"')}</g>`,
        'Danial belajar seperti biasa, tetapi tidak pernah berbincang dengan Firdaus');
    },
    C1() {
      let board = rect(204, 26, 170, 100, '#fff', 6, `stroke="${K.navy}" stroke-width="3"`) + rect(204, 26, 170, 14, K.teal, 6) + rect(204, 33, 170, 7, K.teal);
      board += txt(289, 37, s_('groupTask'), 8, '#fff', 'text-anchor="middle"');
      const rows = [[s_('sec') + ' 1', 'Aina', true], [s_('sec') + ' 2', 'Hafiz', false], [s_('sec') + ' 3', 'Aina', true], [s_('sec') + ' 4', 'Hafiz', false]];
      rows.forEach((r, i) => {
        const y = 48 + i * 19;
        board += txt(214, y + 11, r[0], 8.5, K.navy, 'font-weight="600"');
        board += r[2] ? rect(272, y, 92, 13, K.lteal, 3) : `<rect x="272" y="${y}" width="92" height="13" rx="3" fill="none" stroke="${K.coral}" stroke-width="1.8" stroke-dasharray="4 3"/>`;
        board += txt(318, y + 10, r[1], 8, r[2] ? '#fff' : K.coral, 'text-anchor="middle"');
      });
      return P(wall(K.mist) + board + floor(238, K.lteal) +
        person('aina', 94, 268, { s: 1.2, mood: 'happy', arms: 'type' }) + desk(220, 20, 190) + laptop(106, 220, 70, { screen: K.sage }) +
        person('hafiz', 330, 268, { s: 1.2, mood: 'neutral', arms: 'point', flip: true }),
        'Minggu pertama: Hafiz meminta Aina menyiapkan bahagiannya');
    },
    C2() {
      const vc = `<clipPath id="vcC2"><circle cx="336" cy="82" r="46"/></clipPath>`;
      return P(`<defs>${vc}</defs>` + wall(K.night) + windowFrame(28, 36, 80, 66, 'night') +
        circ(336, 82, 50, K.mist, `stroke="#fff" stroke-width="3"`) +
        `<g clip-path="url(#vcC2)">${rect(286, 32, 100, 100, K.lteal)}${person('hafiz', 336, 140, { s: 0.95, mood: 'happy', arms: 'rest' })}</g>` +
        floor(244, '#1F303E') + lamp(196, 214, true) +
        person('aina', 120, 270, { s: 1.22, mood: 'neutral', arms: 'type' }) + desk(222, 30, 290) + laptop(125, 222, 68, { screen: K.sage }) + papers(236, 222, 5) + books(262, 222, 30, 2),
        'Minggu kedua: Aina menyiapkan bahagian Hafiz pada waktu malam');
    },
    C3() {
      return P(wall('#22313D') + clock(60, 62, 34, 2, 0, { spin: true }) + txt(60, 112, s_('twoAm'), 11, '#fff', 'text-anchor="middle"') +
        rect(300, 28, 78, 60, K.amber, 3, `transform="rotate(4 339 58)"`) + `<g transform="rotate(4 339 58)">${txt(339, 46, s_('exam'), 8, K.coral, 'text-anchor="middle"')}${txt(339, 60, s_('nextWeek'), 9, K.navy, 'text-anchor="middle"')}${circ(339, 24, 3.4, K.red)}</g>` +
        floor(246, '#18242E') + lamp(190, 214, true) +
        person('aina', 150, 272, { s: 1.24, mood: 'tired', arms: 'type' }) + desk(224, 30, 400) + laptop(154, 224, 70, { screen: K.sage }) +
        papers(270, 224, 9) + cup(340, 224, { w: 34, h: 44, level: 0.4, crack: true }) +
        `<g class="float">${txt(238, 138, 'Z', 14, K.lteal)}${txt(254, 124, 'z', 11, K.lteal)}</g>`,
        'Minggu ketiga, jam 2:00 pagi: Aina masih menyiapkan tugasan');
    },
    C4() {
      return P(wall('#22313D') + floor(246, '#18242E') +
        person('aina', 112, 272, { s: 1.24, mood: 'tired', arms: 'phone' }) +
        chatPhone(206, 24, 150, 236) + rect(211, 32, 140, 28, K.teal, 6) + rect(211, 44, 140, 16, K.teal) +
        txt(281, 51, s_('leader'), 10, '#fff', 'text-anchor="middle"') +
        rect(222, 72, 90, 22, K.mist, 8) + txt(267, 86, s_('howIs'), 7.6, K.navy, 'text-anchor="middle" font-weight="600"') +
        rect(222, 100, 100, 22, K.mist, 8) + txt(272, 114, s_('hafizThanks'), 7.6, K.navy, 'text-anchor="middle" font-weight="600"') +
        rect(218, 214, 100, 30, '#fff', 15, `stroke="${K.navy}" stroke-width="2"`) + txt(232, 233, s_('wantTalk'), 8.6, K.navy, 'font-weight="600"') +
        `<rect class="caret" x="312" y="222" width="2" height="14" fill="${K.coral}"/>` +
        circ(334, 229, 13, '#B9C4CE') + path('M328,229 l12,-6 l-3,12 l-3,-4 z', '#fff'),
        'Aina belum memberitahu Hafiz atau ketua kumpulan');
    },
    D1() {
      return P(wall('#DCEFF3') + tree(52, 190, 1.2) + tree(350, 196, 1) + floor(236, K.sage) +
        rect(96, 202, 208, 12, K.wood2, 4) + rect(106, 214, 8, 28, K.navy) + rect(286, 214, 8, 28, K.navy) +
        person('aina', 128, 268, { s: 1.22, mood: 'neutral', arms: 'point' }) +
        person('hafiz', 276, 268, { s: 1.22, mood: 'surprised', arms: 'rest', flip: true }),
        'Aina berbual dengan Hafiz secara terus');
    },
    D2() {
      let board = rect(120, 22, 190, 118, '#fff', 6, `stroke="${K.navy}" stroke-width="3"`) + rect(120, 22, 190, 16, K.green, 6) + rect(120, 30, 190, 8, K.green);
      board += txt(215, 34, s_('newSplit'), 8.5, '#fff', 'text-anchor="middle"');
      [[s_('sec') + ' 1', 'Aina'], [s_('sec') + ' 2', 'Hafiz'], [s_('sec') + ' 3', s_('leaderShort')], [s_('sec') + ' 4', 'Hafiz']].forEach((r, i) => {
        const y = 46 + i * 22;
        board += txt(130, y + 12, r[0], 8.5, K.navy, 'font-weight="600"') + rect(210, y, 92, 15, i % 2 ? K.sage : K.lteal, 3);
        board += txt(256, y + 11.5, r[1], 8.5, i % 2 ? K.navy : '#fff', 'text-anchor="middle"');
      });
      return P(wall(K.mist) + `<g transform="translate(-100 0)">${board}</g>` + floor(240, K.lteal) +
        person('aina', 64, 270, { s: 1.14, mood: 'happy', arms: 'rest' }) +
        person('leader', 346, 270, { s: 1.14, mood: 'happy', arms: 'point', flip: true }) +
        person('hafiz', 206, 288, { s: 0.98, mood: 'neutral', arms: 'rest' }),
        'Berbincang dengan ketua kumpulan dan membahagikan semula bahagian');
    },
    D3() {
      let cal = rect(26, 26, 190, 170, '#fff', 8, `stroke="${K.navy}" stroke-width="3"`) + rect(26, 26, 190, 26, K.green, 8) + rect(26, 40, 190, 12, K.green);
      cal += txt(121, 45, s_('thisWeek'), 12, '#fff', 'text-anchor="middle"');
      s_('days').forEach((d, i) => {
        const x = 34 + i * 36, hl = i === 3;
        cal += rect(x, 62, 32, 124, hl ? K.sage : K.mist, 4, hl ? `stroke="${K.green}" stroke-width="2.4"` : '');
        cal += txt(x + 16, 77, d, 9, K.navy, 'text-anchor="middle"');
        if (hl) {
          cal += rect(x + 3, 88, 26, 36, K.green, 4) + txt(x + 16, 102, 'Aina', 7.4, '#fff', 'text-anchor="middle"') + txt(x + 16, 113, s_('check'), 7.4, '#fff', 'text-anchor="middle"') + txt(x + 16, 121, '1x', 7.4, '#fff', 'text-anchor="middle"');
        } else if (i === 1 || i === 4) {
          cal += rect(x + 3, 88, 26, 28, K.lteal, 4) + txt(x + 16, 105, 'Hafiz', 7.6, '#fff', 'text-anchor="middle"');
        }
      });
      return P(wall(K.amber) + cal + floor(240, K.lmus) +
        person('aina', 262, 270, { s: 1.15, mood: 'happy', arms: 'rest' }) +
        person('hafiz', 360, 276, { s: 1, mood: 'happy', arms: 'thumbs', flip: true }),
        'Pelan yang adil: Aina menyemak sekali sahaja pada hari Khamis');
    },
    D4() {
      return P(wall('#E8F3F6') + windowFrame(30, 36, 92, 76, 'day') + floor(240, K.sage) +
        person('aina', 150, 270, { s: 1.25, mood: 'happy', arms: 'hold' }) +
        cup(150, 240, { w: 34, h: 44, level: 0.88, sparkle: true, mended: true }) +
        rect(264, 150, 56, 70, '#fff', 4, `stroke="${K.navy}" stroke-width="2.4" transform="rotate(-5 292 185)"`) +
        `<g transform="rotate(-5 292 185)">${txt(292, 172, s_('examShort'), 9, K.green, 'text-anchor="middle"')}${[188, 198, 208].map((y) => rect(274, y, 36, 3, K.mist, 1)).join('')}</g>` +
        person('hafiz', 350, 272, { s: 1.05, mood: 'happy', arms: 'thumbs', flip: true }),
        'Aina cukup berehat dan bersedia untuk peperiksaan');
    }
  };

  /* ---------- section illustrations ---------- */
  function problemGiving() {
    return svg(600, 300, wall(K.sage).replace('width="400" height="280"', 'width="600" height="300"') +
      rect(0, 236, 600, 64, K.lteal, 0, 'opacity=".35"') +
      cup(70, 238, { w: 54, h: 72, level: 0.82, sparkle: true }) +
      circ(36, 150, 6, K.mus, 'class="twinkle"') +
      person('aina', 210, 292, { s: 1.65, mood: 'happy', arms: 'give' }) +
      person('hafiz', 438, 292, { s: 1.65, mood: 'happy', arms: 'receive', flip: true }) +
      cup(326, 246, { w: 30, h: 40, level: 0.8 }) +
      `<g class="float">${path('M540,40 l12,12 l22,-24', 'none', `stroke="${K.green}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"`)}</g>`,
      'Memberi dengan pilihan: Aina gembira, cawannya penuh');
  }
  function problemLosing() {
    const stack = rect(176, 196, 72, 12, K.coral, 3) + rect(180, 184, 64, 12, K.teal, 3) + rect(172, 172, 78, 12, K.mus, 3);
    return svg(600, 300, rect(0, 0, 600, 300, K.rose) + rect(0, 236, 600, 64, K.coral, 0, 'opacity=".3"') +
      cup(70, 238, { w: 54, h: 72, level: 0.42, crack: true }) +
      person('aina', 210, 292, { s: 1.65, mood: 'tired', arms: 'hold' }) + stack +
      person('hafiz', 438, 292, { s: 1.65, mood: 'happy', arms: 'phone', top: K.lmus, flip: true }) +
      rect(468, 168, 22, 36, K.navy, 4, 'transform="rotate(-8 479 186)"') +
      clock(548, 56, 28, 2, 0, { spin: true }) + txt(548, 104, s_('twoAm'), 11, K.navy, 'text-anchor="middle"') +
      rect(24, 120, 96, 34, K.amber, 4, `stroke="${K.mus}" stroke-width="2"`) + txt(72, 135, s_('myExam'), 8.5, K.navy, 'text-anchor="middle" font-weight="600"') + txt(72, 147, s_('nextWeek').toLowerCase(), 8.5, K.coral, 'text-anchor="middle"'),
      'Mungkin kehilangan diri: Aina letih pada jam 2 pagi, cawannya retak');
  }
  function hero() {
    return svg(520, 440,
      circ(260, 220, 200, K.sage, 'opacity=".75"') + circ(260, 220, 150, '#fff', 'opacity=".55"') +
      `<g>${cup(150, 292, { w: 98, h: 132, level: 0.82, sparkle: true })}</g>` +
      `<g>${cup(372, 292, { w: 98, h: 132, level: 0.4, crack: true })}</g>` +
      person('aina', 150, 436, { s: 1.15, mood: 'happy', arms: 'rest' }).replace('class="', 'class="') +
      person('aina', 372, 436, { s: 1.15, mood: 'tired', arms: 'rest' }) +
      rect(66, 40, 168, 38, '#fff', 10, `stroke="${K.green}" stroke-width="3"`) + txt(150, 64, s_('heroGive'), 11.5, K.green, 'text-anchor="middle"') +
      rect(288, 40, 168, 38, '#fff', 10, `stroke="${K.coral}" stroke-width="3"`) + txt(372, 64, s_('heroLose'), 11.5, K.coral, 'text-anchor="middle"') +
      `<g class="float">${circ(260, 190, 30, K.mus)}${txt(260, 204, '?', 38, '#fff', 'text-anchor="middle" font-weight="800"')}</g>`,
      'Dua cawan: satu penuh dan satu retak. Dari luar kedua-duanya nampak seperti memberi.');
  }
  function groups() {
    const mini = (x, c) => `<g transform="translate(${x} 70)">${circ(0, -26, 9, K.skin)}${path('M-14,0 q0,-22 14,-22 q14,0 14,22 z', c)}</g>`;
    return svg(420, 130,
      rect(0, 0, 420, 130, '#fff', 8, 'opacity="0"') +
      mini(40, K.teal) + mini(70, K.mus) + mini(100, K.coral) +
      mini(320, K.lteal) + mini(350, K.mus) + mini(380, K.teal) +
      path('M210,34 v34', 'none', `stroke="${K.navy}" stroke-width="4"`) + path('M170,44 h80', 'none', `stroke="${K.navy}" stroke-width="4"`) +
      path('M160,44 l-10,22 h20 z M260,44 l-10,22 h20 z', K.mus) + circ(210, 32, 6, K.navy) +
      path('M196,90 l14,-20 l14,20 z', K.navy) +
      txt(70, 98, s_('groupA'), 11, K.navy, 'text-anchor="middle"') + txt(350, 98, s_('groupB'), 11, K.navy, 'text-anchor="middle"') +
      txt(210, 112, s_('peace'), 11, K.teal, 'text-anchor="middle"'),
      'Dua kumpulan orang beriman dan neraca keadilan');
  }
  function tki() {
    const box = (x, y, t, hot) => rect(x, y, 108, 30, hot ? K.coral : '#fff', 7, `stroke="${hot ? K.coral : K.lteal}" stroke-width="2.4"`) + txt(x + 54, y + 20, t, 11, hot ? '#fff' : K.teal, 'text-anchor="middle"');
    return svg(440, 250,
      line(44, 12, 44, 208, K.navy, 2.4) + line(44, 208, 424, 208, K.navy, 2.4) +
      `<text transform="translate(26 110) rotate(-90)" text-anchor="middle" font-size="11" font-weight="600" fill="${K.navy}" font-family="Source Sans 3, sans-serif">${s_('yAxis')}</text>` +
      txt(234, 232, s_('xAxis'), 11, K.navy, 'text-anchor="middle" font-weight="600"') +
      box(70, 22, 'Competing') + box(300, 22, 'Collaborating') + box(184, 92, 'Compromising') + box(70, 160, 'Avoiding') +
      `<g class="pulse">${box(300, 160, 'Accommodating', true)}</g>`,
      'Peta mod konflik Thomas-Kilmann dengan Accommodating di bahagian bawah kanan');
  }
  const icons = {
    chat: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H11l-5 4v-4H4z" fill="currentColor"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="currentColor"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="currentColor"/></svg>`,
    turn: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V9a3 3 0 0 1 3-3h8V2l6 6-6 6v-4H8v10z" fill="currentColor"/></svg>`,
    key: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor"/><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`,
    check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5L19.5 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1" fill="currentColor"/><rect x="13.8" y="5" width="4.2" height="14" rx="1" fill="currentColor"/></svg>`,
    stop: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>`,
    flag: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v18M6 4h12l-3 4 3 4H6" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`
  };

  window.IQ_ART = { setLang(l) { LANG = l; }, SCENES, problemGiving, problemLosing, hero, groups, tki, icons, colors: K };
})();
/* ISLAH-Q content data (BM + EN). Questions, flag rule and signposts follow the
   ISLAH-Q reflection cards (Q1-Q4 + Signposts) and the A3 flowchart. */
(function () {
  'use strict';
  const B = (ms, en) => ({ ms, en });

  const PRINCIPLES = [
    { n: 1, icon: 'key', arab: 'Ikhtiyar',
      name: B('Pilihan bebas dan termaklum', 'Free and informed choice'),
      exp: B('Mengalah ialah keputusan yang bebas, bukan hasil tekanan atau ketakutan.', 'Giving way is a free decision, not the result of pressure or fear.'),
      found: B('Pelepasan sebahagian hak secara sukarela dalam persetujuan dan keadilan (Ibn ’Ashur).', 'Voluntary relinquishing of part of a right within agreement and fairness (Ibn ’Ashur).') },
    { n: 2, icon: 'heart', arab: 'Maslahah',
      name: B('Manfaat sebenar', 'Real benefit'),
      exp: B('Mengalah menghasilkan kebaikan yang nyata, bukan sekadar mengelak konflik.', 'Giving way creates a real good, not just an escape from conflict.'),
      found: B('Matlamat islāḥ ialah keadilan, bukan sekadar ketenangan (Ibn Kathir).', 'The aim of reconciliation is justice, not mere calm (Ibn Kathir).') },
    { n: 3, icon: 'shield', arab: 'Huquq',
      name: B('Pengiktirafan hak', 'Recognition of rights'),
      exp: B('Hak yang sah, milik mereka atau milik kita, dikenali dan tidak diketepikan tanpa disedari.', 'Legitimate rights, theirs or ours, are recognised and not quietly set aside.'),
      found: B('Hak pihak yang dizalimi dan kehilangan hak apabila kezaliman dibiarkan (Ibn ’Ashur); diri mempunyai hak (hadis Salman, al-Bukhari 6139).', 'The rights of the wronged party and the loss of rights when wrong goes unchecked (Ibn ’Ashur); the self has a right (hadith of Salman, al-Bukhari 6139).') },
    { n: 4, icon: 'turn', arab: B('Cara yang berhemah', 'Respectful route'),
      name: B('Laluan pembetulan yang adil', 'Fair corrective path'),
      exp: B('Ada cara yang adil dan berhemah untuk menangani perkara itu, dan ia masih terbuka.', 'There is a fair and respectful way to address the matter, and it is still open.'),
      found: B('Had bertoleransi terhadap ketidakadilan (Ibn Kathir, al-Qurtubi, Ibn ’Ashur).', 'The limits of tolerating wrongdoing (Ibn Kathir, al-Qurtubi, Ibn ’Ashur).') },
    { n: 5, icon: 'chat', arab: 'Niyyah wa taqwa',
      name: B('Niat yang ikhlas dan sedar Allah', 'Sincere, God-conscious motive'),
      exp: B('Sebab mengalah ialah keikhlasan, bukan takut, rasa bersalah atau mahu diterima.', 'The reason for giving way is sincerity, not fear, guilt or the need for approval.'),
      found: B('Islāḥ dikaitkan dengan ketaatan kepada Allah, keadilan dan persaudaraan (Sayyid Qutb).', 'Reconciliation is linked to obedience to Allah, justice and brotherhood (Sayyid Qutb).') }
  ];

  const QUESTIONS = [
    { n: 1, from: [1, 5], icon: 'chat',
      label: B('Pilihan & niat', 'Choice & motive'),
      plain: B('Adakah ia bebas?', 'Is it free?'),
      q: B('Adakah saya memilih ini dengan bebas, dan adakah sebab saya ikhlas, atau saya bertindak kerana takut, rasa bersalah atau mahu diterima?',
           'Am I choosing this freely, and is my reason sincere, or am I acting from fear, guilt or the need for approval?'),
      a: B('Bebas dan ikhlas', 'Free and sincere'),
      b: B('Saya rasa tiada pilihan, atau ia terutamanya kerana takut, rasa bersalah atau mahu diterima', 'I felt I had no choice, or it is mainly fear, guilt or approval'),
      helps: B('Membantu anda perasan sama ada tindakan itu benar-benar pilihan sendiri, dan dari mana datangnya: keikhlasan, atau takut, rasa bersalah dan keperluan untuk diterima.',
               'Helps you notice whether the act is truly your own free choice and where it comes from: sincerity, or fear, guilt and the need for approval.') },
    { n: 2, from: [2], icon: 'heart',
      label: B('Manfaat sebenar', 'Real benefit'),
      plain: B('Adakah ia membantu?', 'Does it help?'),
      q: B('Apakah kebaikan sebenar yang terhasil daripada sikap mengalah ini, atau adakah saya terutamanya cuba mengelak rasa tidak selesa atau konflik?',
           'What real good does this accommodation create, or am I mainly trying to escape discomfort or conflict?'),
      a: B('Saya boleh menyebut satu kebaikan sebenar yang terhasil', 'I can name a real good it creates'),
      b: B('Terutamanya untuk mengelak rasa tidak selesa; saya tidak dapat menyebut kebaikan sebenar', 'Mainly to escape discomfort; I cannot name a real good'),
      helps: B('Membantu anda menamakan kebaikan sebenar yang terhasil, dan bukan sekadar lari daripada rasa tidak selesa atau konflik.',
               'Helps you name the real good that is created, rather than only escaping discomfort or conflict.') },
    { n: 3, from: [3], icon: 'shield',
      label: B('Hak', 'Rights'),
      plain: B('Adakah hak diketepikan?', 'Is a right set aside?'),
      q: B('Adakah mana-mana hak, sama ada hak mereka atau hak saya (termasuk kesihatan, masa, maruah atau tanggungjawab kepada orang lain), sedang diketepikan, dan bolehkah saya menamakannya?',
           'Is any right, theirs or mine (including my health, time, dignity or duties to others), being set aside, and can I name it?'),
      a: B('Tiada hak yang penting diketepikan (sebarang kos adalah kecil, atau dipilih dengan sedar)', 'No essential right is set aside (any cost is small, or knowingly chosen)'),
      b: B('Hak yang penting diketepikan: kesihatan, keperluan asas, tanggungjawab kepada tanggungan, maruah', 'An essential right is set aside: health, basic needs, duty to dependants, dignity'),
      helps: B('Membantu anda melihat sama ada sesuatu yang asas (kesihatan, masa, maruah, tanggungjawab) sedang diketepikan, sama ada untuk mereka atau untuk diri sendiri.',
               'Helps you see whether something essential (health, time, dignity, duties) is being set aside, for them or for you.') },
    { n: 4, from: [4], icon: 'turn',
      label: B('Laluan adil', 'Fair path'),
      plain: B('Adakah ada laluan yang adil?', 'Is there a fair path?'),
      q: B('Sudahkah saya mempertimbangkan cara yang adil dan berhemah untuk menangani perkara ini, secara terus atau melalui pihak ketiga yang dipercayai, dan adakah laluan itu terbuka kepada saya?',
           'Have I considered a fair and respectful way to address this, directly or with a trusted third party, and is that path open to me?'),
      a: B('Ya, saya sudah mempertimbangkan satu laluan, atau ini hanya sekali dan tidak perlu', 'Yes, I have considered a path, or this is a one-off and none is needed'),
      b: B('Tiada laluan dipertimbangkan DAN perkara ini terus berulang', 'No path considered AND this keeps repeating'),
      helps: B('Membantu anda menyemak sama ada cara yang adil dan berhemah, terus atau melalui insan yang dipercayai, sudah dipertimbangkan dan masih terbuka.',
               'Helps you check whether a fair, respectful way to address it, directly or through a trusted person, has been considered and is open.') }
  ];

  const SIGNPOSTS = {
    green: { cls: 'green', icon: 'check', short: B('Hijau', 'Green'),
      title: B('Teruskan dengan kesedaran', 'Continue with awareness'),
      rule: B('0 bendera', '0 flags'),
      meaning: B('Pemberian nampak bebas, bermanfaat dan peka terhadap hak. Langkah seterusnya: teruskan, dan kekal terbuka untuk menyemak semula.', 'The giving looks free, beneficial and rights-aware. Next step: go ahead, and stay open to revisit it.'),
      text: B('Pemberian ini nampak bebas, bermanfaat dan peka terhadap hak. Ia boleh diteruskan. Jika ia memerlukan kos, berilah dengan rela dan kekal terbuka untuk menyemaknya semula. Semak lagi jika ia mula berulang.',
              'This giving looks free, beneficial and rights-aware. It may go ahead. If it costs something, give gladly and stay open to revisit it. Check again if it starts to repeat.') },
    amber: { cls: 'amber', icon: 'pause', short: B('Ambar', 'Amber'),
      title: B('Berhenti sejenak dan pertimbangkan semula', 'Pause and reconsider'),
      rule: B('1 bendera, bukan pada Q3', '1 flag, not on Q3'),
      meaning: B('Satu bahagian perlu dilihat semula. Langkah seterusnya: kembali kepada soalan yang ditanda dan ambil satu langkah kecil yang adil.', 'One part needs a second look. Next step: go back to the flagged question and take one small fair step.'),
      text: B('Satu bahagian perlu dilihat semula. Kembali kepada soalan yang ditanda. Laraskan rancangan atau ambil satu langkah kecil yang adil, kemudian jalankan kad sekali lagi.',
              'One part needs a second look. Go back to the flagged question. Adjust the plan or take one small fair step, then run the cards again.') },
    red: { cls: 'red', icon: 'stop', short: B('Merah', 'Red'),
      title: B('Berhenti sejenak dan dapatkan nasihat yang sesuai', 'Pause and seek appropriate advice'),
      rule: B('Q3 ditanda, ATAU 2 atau lebih bendera', 'Q3 flagged, OR 2 or more flags'),
      meaning: B('Hak yang penting mungkin dipertaruhkan, atau satu corak mungkin sedang terbentuk. Langkah seterusnya: jangan putuskan seorang diri.', 'An essential right may be at stake, or a pattern may be forming. Next step: do not decide alone.'),
      text: B('Satu hak yang penting mungkin dipertaruhkan, atau satu corak mungkin sedang terbentuk. Jangan membuat keputusan seorang diri. Bercakap dengan insan yang dipercayai dan berilmu (pensyarah, murabbi, senior). Jika anda tertekan atau tidak selamat, hubungi profesional yang layak.',
              'An essential right may be at stake, or a pattern may be forming. Do not decide alone. Talk to a trusted, knowledgeable person (lecturer, murabbi, senior). If you feel distressed or unsafe, contact a qualified professional.') }
  };

  /* Flag rule from the cards/flowchart: A = no flag, B = one flag.
     Q3 flagged OR 2+ flags -> red; exactly 1 flag (not Q3) -> amber; 0 -> green. */
  function evaluate(answers) {
    const flags = answers.map((a, i) => (a === 'B' ? i : -1)).filter((i) => i >= 0);
    let level;
    if (flags.includes(2) || flags.length >= 2) level = 'red';
    else if (flags.length === 1) level = 'amber';
    else level = 'green';
    return { flags, count: flags.length, level };
  }

  const SCENARIOS = [
    { id: 'A', letter: 'A', accent: 'teal',
      title: B('Laptop yang rosak', 'The broken laptop'),
      blurb: B('Satu malam sebelum tugasan kumpulan dihantar.', 'The night before a group submission.'),
      story: B('Laptop Hafiz rosak pada malam sebelum tugasan kumpulan perlu dihantar. Aina rela meminjamkan laptopnya untuk satu malam. Dia tidur seperti biasa, dan ini hanya berlaku sekali.',
               'Hafiz’s laptop broke the night before a group submission. Aina freely lends hers for one evening. She is sleeping normally, and it is a one-off.'),
      source: B('Cerita A daripada panduan pelawat ISLAH-Q', 'Story A from the ISLAH-Q visitor guide'),
      facts: [B('Rakan sebaya', 'Peers'), B('Dipinjam dengan rela', 'Lent freely'), B('Satu malam sahaja', 'One evening only'), B('Tidur seperti biasa', 'Sleeping normally')],
      panels: [
        { art: 'A1', cap: B('Malam sebelum tugasan dihantar', 'The night before the submission'), bubbles: [{ x: 30, y: 4, w: 40, tail: 'br', text: B('Laptop saya rosak! Tugasan kumpulan perlu dihantar esok.', 'My laptop is broken! The group work is due tomorrow.') }] },
        { art: 'A2', cap: B('Aina menawarkan laptopnya', 'Aina offers her laptop'), bubbles: [{ x: 26, y: 8, w: 40, tail: 'bl', text: B('Guna laptop saya malam ini. Saya boleh tidur awal.', 'Use my laptop tonight. I can sleep early.') }, { x: 69, y: 14, w: 28, tail: 'br', text: B('Terima kasih, Aina!', 'Thank you, Aina!') }] },
        { art: 'A3', cap: B('Pagi esoknya', 'The next morning'), bubbles: [{ x: 58, y: 2, w: 40, tail: 'br', text: B('Tugasan sudah dihantar. Terima kasih!', 'It is submitted. Thank you!') }, { x: 3, y: 12, w: 33, tail: 'br', text: B('Sekali ini sahaja. Saya okey.', 'Just this once. I’m fine.') }] }
      ],
      key: ['A', 'A', 'A', 'A'],
      keyNote: B('Pinjaman sekali sahaja yang dipilih dengan rela, tidak mengganggu tidur Aina, dan tidak berulang.', 'A one-off loan, freely chosen, that does not disturb Aina’s sleep and is not repeating.') },
    { id: 'B', letter: 'B', accent: 'mustard',
      title: B('Giliran membersih rumah', 'The cleaning rota'),
      blurb: B('Dua bulan giliran yang dibuat senyap-senyap.', 'Two months of quietly covered turns.'),
      story: B('Selama dua bulan, Danial senyap-senyap melakukan giliran Firdaus dalam jadual membersihkan rumah mereka. Dia bersetuju dengan rela, tidur dan belajar seperti biasa, dan rumah kekal bersih. Dia tidak pernah berbincang dengan Firdaus tentangnya, dan ia terus berulang.',
               'For two months Danial has quietly done Firdaus’s turn on their cleaning rota. He agreed freely, sleeps and studies fine, and the house stays clean. He has never talked to Firdaus about it, and it keeps going.'),
      source: B('Cerita B daripada panduan pelawat ISLAH-Q', 'Story B from the ISLAH-Q visitor guide'),
      facts: [B('Rakan serumah', 'Housemates'), B('Bersetuju dengan rela', 'Agreed freely'), B('Dua bulan, berulang', 'Two months, repeating'), B('Tidur dan belajar seperti biasa', 'Sleeping and studying fine'), B('Tidak pernah berbincang', 'Never talked about it')],
      panels: [
        { art: 'B1', cap: B('Minggu 1', 'Week 1'), bubbles: [{ x: 2, y: 28, w: 34, tail: 'bl', text: B('Tak apa, giliran awak saya buatkan.', 'No problem, I’ll do your turn.') }, { x: 66, y: 12, w: 30, tail: 'br', text: B('Wah, terima kasih!', 'Wow, thanks!') }] },
        { art: 'B2', cap: B('Dua bulan: giliran Firdaus, dibuat oleh Danial (D)', 'Two months: Firdaus’s turns, done by Danial (D)'), bubbles: [] },
        { art: 'B3', cap: B('Dan ia terus berulang', 'And it keeps going'), bubbles: [{ x: 36, y: 8, w: 44, tail: 'bl', kind: 'think', text: B('Tak apa, saya okey. Rumah pun bersih.', 'It’s fine, I’m okay. The house is clean too.') }] }
      ],
      key: ['A', 'A', 'A', 'B'],
      keyNote: B('Pilihan itu bebas, rumah bersih dan Danial tidak kehilangan hak yang penting. Namun belum ada laluan yang dipertimbangkan dan ia terus berulang, jadi Q4 ditanda.', 'The choice is free, the house is clean and Danial is not losing an essential right. But no path has been considered and it keeps repeating, so Q4 is flagged.') },
    { id: 'C', letter: 'C', accent: 'coral', talk: true,
      title: B('Aina dan Hafiz', 'Aina and Hafiz'),
      blurb: B('Tiga minggu bahagian tugasan yang tidak siap. Luangkan masa untuk cerita ini.', 'Three weeks of unfinished sections. Take your time with this one.'),
      story: B('Aina dan Hafiz ialah rakan sekursus dalam satu tugasan kumpulan. Mereka setara. Selama tiga minggu, Hafiz menyerahkan bahagian yang belum siap, dan Aina diam-diam menyiapkannya lewat malam. Kini dia tidur kira-kira empat jam semalam, dan peperiksaannya sendiri minggu depan. Dia benar-benar mahu membantu. Dia belum memberitahu Hafiz atau ketua kumpulan.',
               'Aina and Hafiz are course-mates on a group assignment. They are equals. For three weeks Hafiz has handed in unfinished sections, and Aina has quietly finished them late at night. She now sleeps about four hours a night, and her own exam is next week. She really does want to help. She has not told Hafiz or the group leader.'),
      source: B('Cerita C daripada panduan pelawat ISLAH-Q', 'Story C from the ISLAH-Q visitor guide'),
      facts: [B('Rakan sebaya yang setara', 'Equal peers'), B('Tiga minggu, berulang', 'Three weeks, repeating'), B('Tidur kira-kira 4 jam', 'About 4 hours of sleep'), B('Peperiksaan minggu depan', 'Exam next week'), B('Benar-benar mahu membantu', 'Really wants to help'), B('Belum memberitahu sesiapa', 'Has not told anyone')],
      panels: [
        { art: 'C1', cap: B('Minggu 1', 'Week 1'), bubbles: [{ x: 42, y: 47, w: 40, tail: 'br', text: B('Bahagian saya belum siap. Boleh tolong?', 'My section isn’t finished. Can you help?') }, { x: 2, y: 34, w: 30, tail: 'br', text: B('Boleh, tak apa.', 'Sure, no problem.') }] },
        { art: 'C2', cap: B('Minggu 2', 'Week 2'), bubbles: [{ x: 36, y: 6, w: 38, tail: 'br', text: B('Terima kasih! Awak memang boleh diharap.', 'Thanks! You’re so reliable.') }] },
        { art: 'C3', cap: B('Minggu 3, 2:00 pagi', 'Week 3, 2:00 AM'), bubbles: [{ x: 26, y: 4, w: 48, tail: 'bl', kind: 'think', text: B('Saya benar-benar mahu membantu… tetapi saya sangat penat.', 'I really do want to help… but I am so tired.') }] },
        { art: 'C4', cap: B('Dia belum memberitahu Hafiz atau ketua kumpulan', 'She has not told Hafiz or the group leader'), bubbles: [] }
      ],
      key: ['A', 'A', 'B', 'B'],
      keyNote: B('Niat Aina ikhlas dan ada kebaikan yang terhasil, tetapi kesihatannya, iaitu tidur dan persediaan peperiksaan, sedang diketepikan (Q3), dan tiada laluan yang dipertimbangkan sedangkan ia terus berulang (Q4). Niat yang ikhlas tidak menghapuskan bendera pada Q3.',
                 'Aina’s motive is sincere and some good is created, but her health, meaning her sleep and exam preparation, is being set aside (Q3), and no path has been considered while it keeps repeating (Q4). A sincere motive does not remove a flag on Q3.') },
    { id: 'D', letter: 'D', accent: 'green',
      title: B('Selepas berbincang', 'After talking it through'),
      blurb: B('Cerita tambahan: Aina dan Hafiz mencari laluan yang adil.', 'Extra story: Aina and Hafiz find a fair path.'),
      story: B('Kesinambungan Cerita C. Aina memutuskan untuk bercakap terus dengan Hafiz dan ketua kumpulan. Mereka membahagikan semula bahagian tugasan dengan jelas. Aina menawarkan diri untuk menyemak bahagian Hafiz sekali sahaja pada hari Khamis. Itu pilihannya sendiri, dia dapat menyebut kebaikannya, dan dia masih boleh tidur secukupnya serta mengulang kaji untuk peperiksaannya.',
               'A continuation of Story C. Aina decides to talk directly with Hafiz and the group leader. They share out the sections again, clearly. Aina offers to check Hafiz’s section once, on Thursday. It is her own choice, she can name the good it does, and she can still sleep enough and revise for her exam.'),
      source: B('Cerita tambahan untuk laman web ini, berdasarkan kerangka dan petunjuk kad', 'Extra story for this website, based on the card framework and signposts'),
      facts: [B('Rakan sebaya yang setara', 'Equal peers'), B('Berbincang dengan Hafiz dan ketua kumpulan', 'Talked with Hafiz and the group leader'), B('Bahagian dibahagikan semula', 'Sections shared out again'), B('Semakan sekali sahaja, atas pilihan sendiri', 'One check only, by her own choice'), B('Tidur dan ulang kaji dijaga', 'Sleep and revision protected')],
      panels: [
        { art: 'D1', cap: B('Bercakap terus', 'Talking directly'), bubbles: [{ x: 2, y: 2, w: 64, tail: 'bl', text: B('Hafiz, saya mahu terus membantu, tetapi saya perlukan tidur dan masa untuk peperiksaan.', 'Hafiz, I want to keep helping, but I need sleep and time for my exam.') }, { x: 56, y: 40, w: 42, tail: 'br', text: B('Maaf, saya tak sedar. Terima kasih sebab beritahu.', 'Sorry, I didn’t realise. Thanks for telling me.') }] },
        { art: 'D2', cap: B('Bersama ketua kumpulan', 'With the group leader'), bubbles: [{ x: 56, y: 6, w: 42, tail: 'br', text: B('Mari bahagikan semula bahagian dengan jelas.', 'Let’s share out the sections clearly.') }] },
        { art: 'D3', cap: B('Pelan yang adil', 'A fair plan'), bubbles: [{ x: 58, y: 2, w: 40, tail: 'br', text: B('Khamis ini saya boleh menyemak bahagian awak, sekali sahaja.', 'This Thursday I can check your section, just once.') }, { x: 56, y: 27, w: 42, tail: 'br', text: B('Bahagian lain saya siapkan sendiri.', 'I’ll finish the rest myself.') }] },
        { art: 'D4', cap: B('Memberi dengan pilihan', 'Giving by choice'), bubbles: [{ x: 38, y: 5, w: 40, tail: 'bl', text: B('Cawan saya masih penuh.', 'My cup is still full.') }] }
      ],
      key: ['A', 'A', 'A', 'A'],
      keyNote: B('Pemberian kecil yang dipilih dengan rela, ada kebaikan yang jelas, tiada hak penting diketepikan, dan laluan yang adil sudah dipertimbangkan dan diambil.', 'A small gift freely chosen, with a clear good, no essential right set aside, and a fair path considered and taken.') }
  ];

  const TALK = [
    B('Soalan manakah paling sukar dijawab? Mengapa?', 'Which question was hardest to answer? Why?'),
    B('Adakah anda perasan bahawa niat yang ikhlas tidak menghapuskan bendera pada Q3?', 'Did you notice that a sincere motive does not remove a flag on Q3?'),
    B('Apakah satu langkah kecil yang adil yang boleh membantu?', 'What small fair step could help?')
  ];

  window.IQ_DATA = { PRINCIPLES, QUESTIONS, SIGNPOSTS, SCENARIOS, TALK, evaluate };
})();
/* ISLAH-Q interface strings, Bahasa Melayu (ms) and English (en). */
(function () {
  'use strict';
  const ms = {
    title: 'ISLAH-Q | Adakah ini memberi, atau saya kehilangan diri?',
    desc: 'ISLAH-Q ialah kit refleksi empat soalan untuk membezakan pengorbanan diri yang tulen (ithār) daripada pengabaian diri. IQSPM 3.0 2026, Fakulti Pengajian Quran dan Sunnah, USIM.',
    skip: 'Langkau ke kandungan', menu_open: 'Buka menu', menu_close: 'Tutup menu', nav_label: 'Menu utama', lang_label: 'Bahasa',
    n_problem: 'Masalah', n_foundations: 'Asas', n_framework: 'Kerangka', n_how: 'Cara guna', n_about: 'Tentang', n_try: 'Cuba ISLAH-Q',
    hero_badge: '<b>IQSPM 3.0 2026</b> · Idea Penyelidikan<br>Fakulti Pengajian Quran dan Sunnah (FPQS), USIM',
    hero_q: 'Adakah ini memberi, atau saya kehilangan diri?',
    hero_sub: 'Kit refleksi empat soalan untuk membezakan pengorbanan diri yang tulen (ithār) daripada pengabaian diri',
    hero_cta1: 'Cuba dalam kira-kira 5 minit', hero_cta2: 'Lihat bagaimana ia dibangunkan',
    hero_fine: 'Cerita dalam laman ini adalah rekaan. Anda tidak perlu berkongsi apa-apa yang peribadi, dan laman ini tidak menyimpan atau menghantar sebarang jawapan.',
    p_title: 'Dua orang, satu cawan kosong. Apakah bezanya?',
    p_lead: 'Kedua-dua keadaan di bawah kelihatan seperti memberi. Hanya apabila kita melihat cawannya, bezanya mula nampak.',
    case_good: 'Memberi dengan pilihan (ithār)', case_bad: 'Mungkin kehilangan diri (pengabaian diri)',
    b_g1: 'Saya pilih ini. Memang membantu.', b_g2: 'Terima kasih!', b_b1: 'Saya tak boleh kata tidak. Saya penat.', b_b2: 'Terima kasih!',
    cap_good: '<b>Cawan saya. Saya tahu kosnya.</b> Pilihan yang bebas, ikhlas dan disedari.',
    cap_bad: '<b>Retak yang tidak pernah saya sebut.</b> Dari luar kelihatan memberi; di dalam, sesuatu sedang tercicir.',
    under_duo: 'Dari luar, kedua-duanya nampak seperti memberi. <b>ISLAH-Q membantu kita melihat cawan dahulu.</b> <small>(Contoh rekaan)</small>',
    band: 'Islam memuji <b>ithār</b> dan <b>islāḥ</b>, dan juga mengajar bahawa diri mempunyai hak. Mengalah boleh menjadi pilihan yang bebas dan ikhlas. Ia juga boleh datang daripada takut, rasa bersalah atau keperluan untuk diterima. <b>Bagaimana kita boleh membezakannya?</b>',
    g1_h: 'Nampak sama dari luar', g1_p: 'Memberi dengan rela dan mengalah kerana tertekan boleh kelihatan serupa kepada orang lain, malah kepada diri sendiri.',
    g2_h: 'Alat sedia ada hanya menerangkan', g2_p: 'Alat gaya konflik menerangkan Mod Mengalah sebagai tingkah laku yang mengandungi pengorbanan diri, tetapi tidak memberi kriteria untuk membezakan ithār yang terpuji daripada pengabaian hak diri yang tidak wajar.',
    g3_h: 'ISLAH-Q menjadikan prinsip sebagai soalan', g3_p: 'ISLAH-Q menyintesis lima prinsip panduan kepada empat soalan refleksi pendek yang boleh digunakan oleh sesiapa sahaja.',
    a_title: 'Asas Islam dan asas psikologi', a_lead: 'Dua sumber yang berbeza, digunakan dengan peranan masing-masing dan tanpa mencampur autoriti.',
    a_isl_h: 'Asas Islam: islāḥ dalam Surah al-Hujurat 49:9–10',
    a_isl_p1: 'Ayat-ayat ini bercakap tentang <b>dua kumpulan orang beriman</b>: berdamailah dengan adil, orang beriman itu bersaudara, dan bertakwalah kepada Allah.',
    a_isl_p2: 'Kami membandingkan empat tafsir: <b>Ibn Kathir, al-Qurtubi, Ibn ’Ashur dan Sayyid Qutb</b>. Daripadanya diambil prinsip-prinsip islāḥ.',
    a_isl_p3: 'Hadis Salman al-Farisi (al-Bukhari 6139) menjadi asas bahawa diri juga mempunyai hak.',
    a_psy_h: 'Asas psikologi: mod konflik Thomas-Kilmann',
    a_psy_p1: 'Mod <b>Accommodating</b> (Mod Mengalah) ialah mendahulukan kepentingan pihak lain. Ia <b>menerangkan tingkah laku</b>. Ia tidak mengatakan sama ada tingkah laku itu betul atau salah.',
    a_psy_p2: 'Mengalah tidak semestinya betul atau salah: kedudukan etikanya bergantung pada syarat seperti pilihan bebas, manfaat sebenar, hak, laluan yang adil dan niat yang ikhlas.',
    a_merge_h: 'Bagaimana kedua-duanya bertemu, tanpa mencampur autoriti',
    m_naqli: '<b>Al-Quran, hadis, tafsir</b>menetapkan kriteria (Naqli)',
    m_core: '<b>LIMA PRINSIP PANDUAN</b>sintesis pasukan kami<br>kemudian <b style="display:inline;color:var(--coral-d)">4 soalan + 3 petunjuk</b>',
    m_aqli: '<b>Psikologi</b>menerangkan tingkah laku (Aqli); tidak menentukan tafsir atau hukum',
    merge_note: 'Menerapkan prinsip peringkat kumpulan kepada refleksi peribadi ialah <b>aplikasi tafsiran kami</b>, bukan makna utama ayat.',
    f_title: 'Bagaimana ISLAH-Q dibangunkan',
    f_lead: 'Daripada lima prinsip panduan kepada empat soalan dan tiga petunjuk: inilah perjalanan konsep di sebalik kit ini.',
    j1: 'Lima prinsip panduan', j1d: 'Asas konsep',
    j2: 'Sintesis pasukan', j2d: 'Diperiksa, digabungkan dan ditulis semula sebagai soalan praktikal',
    j3: 'Empat soalan refleksi', j3d: 'Dijawab mengikut turutan: A atau B',
    j4: 'Tiga petunjuk', j4d: 'Penunjuk refleksi: hijau, ambar, merah',
    st1: 'Peringkat 1', st2: 'Peringkat 2', st3: 'Peringkat 3', st4: 'Peringkat 4',
    s1_h: 'Lima prinsip panduan', s1_p: 'Asas konsep ISLAH-Q. Nama Arab ialah label pasukan kami, bukan baris literal daripada ayat. Setiap prinsip disokong oleh sumber yang dinyatakan.',
    s1_found: 'Asas', s1_label: 'Prinsip',
    s2_h: 'Sintesis pasukan', s2_p: 'Soalan-soalan itu tidak dipetik terus daripada prinsip. Ia dibina melalui sintesis pasukan, dalam empat langkah.',
    syn1_h: 'Asas', syn1_p: 'Lima prinsip panduan memberi asas konsep.',
    syn2_h: 'Periksa', syn2_p: 'Pasukan meneliti maksud setiap prinsip dan hubungannya antara satu sama lain.',
    syn3_h: 'Sintesis', syn3_p: 'Pasukan menyintesisnya menjadi empat soalan praktikal. Prinsip 1 dan 5 digabungkan dalam Q1; Prinsip 2, 3 dan 4 menjadi Q2, Q3 dan Q4.',
    syn4_h: 'Susun', syn4_p: 'Soalan disusun kepada tiga petunjuk refleksi supaya pengguna memahami hasilnya.',
    map_h: 'Prinsip mana menjadi soalan mana', map_from: 'Dibina daripada', map_q: 'Soalan',
    syn_note: '<b>Penting:</b> empat soalan ialah sintesis pasukan, bukan petikan daripada prinsip, ayat atau tafsir. Menerapkan prinsip peringkat kumpulan kepada refleksi peribadi ialah aplikasi tafsiran pasukan kami.',
    s3_h: 'Empat soalan refleksi', s3_tag: 'Jawapan A = tiada bendera · Jawapan B = satu bendera',
    s3_p: 'Ketik atau tekan kad untuk membalikkannya dan melihat maksud jawapan serta asasnya. Di bawah setiap soalan: apa yang ia bantu anda renungkan.',
    flip_hint: 'Balikkan kad untuk jawapan A dan B', flip_aria: 'Tekan untuk membalikkan kad.', helps_h: 'Membantu anda merenung', from_p: 'Daripada prinsip', card_q: 'Kad Q',
    flag_a: 'Tiada bendera.', flag_b: 'Satu bendera.',
    s4_h: 'Tiga petunjuk: penunjuk refleksi', s4_p: 'Selepas empat soalan, kira bendera anda (jawapan B). Setiap petunjuk menunjukkan langkah seterusnya yang berbeza: teruskan, lihat semula, atau jangan putuskan seorang diri.',
    ex_h: 'Cuba sendiri: tandakan bendera dan lihat petunjuknya', ex_flag: 'bendera', ex_hint: 'Ketik Q1 hingga Q4 untuk menanda atau menyahtanda bendera.', ex_count: 'bendera', ex_sign: 'Petunjuk', ex_arrow: 'kira bendera',
    why_three: 'Mengapa tiga? Kerana hasil refleksi hanya mempunyai tiga langkah seterusnya yang berbeza. Q3 (hak) menghala terus ke Merah kerana satu hak yang penting mungkin dipertaruhkan.',
    sp_note: '<b>Penting:</b> empat soalan, contoh hak dalam Q3, peraturan bendera dan petunjuk ialah <b>reka bentuk cadangan pasukan kami</b>. Ia bukan hukum Islam, bukan instrumen pemarkahan atau diagnostik yang disahkan, dan belum diuji.',
    c_title: 'Cuba ISLAH-Q', c_lead: 'Pilih satu cerita rekaan, fahami situasinya, kemudian jawab empat soalan.', app_title: 'Kad refleksi digital', noscript: 'Laman ini memerlukan JavaScript untuk bahagian interaktif.',
    h_title: 'Cara menggunakan ISLAH-Q', h_lead: 'Kira-kira 5 minit. Tidak memerlukan fasilitator.',
    h1: '<b>Pilih satu situasi.</b> Di sini, pilih satu cerita rekaan. Dengan kad fizikal, fikirkan SATU situasi dengan rakan sebaya: kawan, rakan sekelas atau rakan serumah.',
    h2: '<b>Baca Q1 hingga Q4</b> mengikut turutan.', h3: '<b>Pilih jawapan</b> yang lebih hampir dengan kebenaran. Jawapan B ialah satu bendera.',
    h4: '<b>Kira bendera anda,</b> kemudian buka kad Petunjuk.', h5: '<b>Ikut langkah seterusnya</b> yang diberikan oleh petunjuk itu.',
    mat_h: 'Bahan ISLAH-Q yang melengkapi laman ini',
    mat1: '<b>Poster A1</b>Gambaran keseluruhan projek untuk dibaca dari jarak dekat.', mat2: '<b>Carta alir A3</b>Jejaki laluan yang sama dengan jari: Q1 hingga Q4, kira bendera, petunjuk.',
    mat3: '<b>Enam kad refleksi</b>Pengenalan, Q1 hingga Q4 dan Petunjuk. Boleh dilaminasi dan ditulis dengan pen padam.', mat4: '<b>Panduan pelawat A5</b>Tiga cerita rekaan, kunci jawapan dan perbincangan untuk dibawa pulang.',
    t_title: 'Tentang projek ini', t_lead: 'Penyelidikan memberi kita kerangka; ISLAH-Q menjadikannya satu jeda yang boleh dicuba oleh sesiapa sahaja.',
    t1_h: 'Siapa boleh mendapat manfaat', t1_p: 'Pelajar prasiswazah, kumpulan usrah dan belia, serta pelajar komuniti: satu jeda dan kata-kata bersama untuk hubungan rakan sebaya yang lebih sihat.', t1_b: 'Potensi sahaja. Belum ditunjukkan.',
    t2_h: 'Skop', t2_p1: 'Hubungan antara rakan sebaya yang setara, dan tingkah laku mengalah sahaja.', t2_p2: 'ISLAH-Q ialah bantuan refleksi konseptual, bukan alat diagnostik atau psikometrik yang disahkan.',
    t3_h: 'Di mana kami berada', t3_p1: '<b>Selesai:</b> kajian tafsir, lima prinsip panduan, empat soalan, enam kad dan carta alir.', t3_p2: '<b>Dirancang, belum dibuat:</b> semakan pakar; semakan kefahaman dengan 8 hingga 12 pelajar menggunakan senario rekaan.',
    t_notice: '<b>Bukan diagnosis, kaunseling atau fatwa.</b> Belum terbukti berkesan. Untuk hubungan rakan sebaya yang setara sahaja: bukan untuk penderaan, keganasan, paksaan atau kuasa yang tidak seimbang. Jika anda bimbang, bercakaplah dengan insan yang dipercayai dan berilmu.',
    t_sources: 'Sumber: tafsir Ibn Kathir, al-Qurtubi, Ibn ’Ashur dan Sayyid Qutb; Thomas &amp; Kilmann (1974), <i>Thomas-Kilmann Conflict Mode Instrument</i>; hadis: al-Bukhari 6139 (diri mempunyai hak). Kajian tafsir perbandingan oleh seorang ahli pasukan, USIM.',
    close_h: 'Sebelum mengalah, <b>lihat cawan dahulu.</b>',
    close_p: '<b>Ingat ISLAH-Q:</b> Adakah ia pilihan yang bebas dengan sebab yang ikhlas? Adakah ia menghasilkan kebaikan sebenar? Adakah mana-mana hak diketepikan? Adakah ada laluan yang adil?',
    close_cta: 'Cuba satu cerita',
    foot1: '<b>ISLAH-Q</b> · IQSPM 3.0 2026 · Idea Penyelidikan · Fakulti Pengajian Quran dan Sunnah, USIM',
    foot2: 'Alat bantu refleksi, bukan diagnosis, kaunseling atau fatwa. Cerita ialah rekaan. Tiada data disimpan.',
    /* app */
    steps: ['Pilih cerita', 'Fahami situasi', 'Empat soalan', 'Petunjuk'],
    pick_h: 'Pilih satu cerita', pick_p: 'Setiap cerita ialah rekaan. Anda tidak perlu berkongsi apa-apa yang peribadi.',
    story_word: 'Cerita', extra: 'tambahan', read: 'Baca cerita →', privacy: 'Jawapan anda hanya wujud pada skrin ini dan tidak disimpan atau dihantar ke mana-mana.',
    back_pick: '← Pilih cerita lain', facts_label: 'Fakta dalam cerita', start_q: 'Mulakan empat soalan →', replay: '↻ Main semula animasi',
    back_story: '← Kembali ke cerita', progress: 'Soalan {n} daripada 4 · {k} dijawab', recap: 'Lihat semula ringkasan cerita', step_group: 'Kemajuan soalan',
    q_aria: 'Soalan {n}', q_ans: ', dijawab {a}', q_cur: ', semasa',
    noflag: 'Tiada bendera', oneflag: 'Satu bendera', prev: '← Sebelumnya', next: 'Seterusnya →', finish: 'Lihat petunjuk →',
    keys: 'Pintasan papan kekunci: <kbd>A</kbd> / <kbd>B</kbd> untuk menjawab, <kbd>←</kbd> <kbd>→</kbd> untuk bergerak.',
    res_h: 'Petunjuk untuk cerita ini', sp_word: 'Petunjuk', you_got: 'anda mendapat {n} bendera', your_ans: 'Jawapan anda', flow_h: 'Laluan pada carta alir',
    count_flags: 'Kira bendera (jawapan B)', q3_flag: 'Q3 ditanda?', two_more: '2 atau lebih bendera?', exactly_one: 'Tepat 1 bendera?',
    yes_red: 'YA → MERAH', yes_amber: 'YA → AMBAR', no_green: 'TIDAK → HIJAU', no: 'TIDAK', review: 'Lihat semula', a_chip: 'A · tiada bendera', b_chip: 'B · satu bendera',
    key_h: 'Bandingkan dengan kunci jawapan kad', key_same: 'Jawapan anda sama dengan kunci jawapan kad untuk cerita ini.',
    key_diff: 'Jawapan anda berbeza daripada kunci kad pada {d}. Itu tidak mengapa: orang yang berbeza boleh membaca cerita yang sama dengan cara yang berbeza. Bincangkan soalan itu bersama.',
    talk_h: 'Bincangkan bersama', edit: '← Ubah jawapan', restart: '↻ Mulakan semula cerita ini', other: 'Cuba cerita lain',
    res_note: 'Alat bantu refleksi sahaja. Bukan diagnosis, kaunseling atau fatwa, dan tidak menilai sesiapa. Peraturan bendera ialah reka bentuk cadangan pasukan kami dan bukan instrumen pemarkahan.',
    app_cards: 'Kad refleksi digital'
  };

  const en = {
    title: 'ISLAH-Q | Is this giving, or is this losing myself?',
    desc: 'ISLAH-Q is a four-question reflective toolkit for telling genuine self-sacrifice (ithār) from self-neglect. IQSPM 3.0 2026, Faculty of Quranic and Sunnah Studies, USIM.',
    skip: 'Skip to content', menu_open: 'Open menu', menu_close: 'Close menu', nav_label: 'Main menu', lang_label: 'Language',
    n_problem: 'Problem', n_foundations: 'Foundations', n_framework: 'Framework', n_how: 'How to use', n_about: 'About', n_try: 'Try ISLAH-Q',
    hero_badge: '<b>IQSPM 3.0 2026</b> · Research Idea<br>Faculty of Quranic and Sunnah Studies (FPQS), USIM',
    hero_q: 'Is this giving, or is this losing myself?',
    hero_sub: 'A four-question reflective toolkit for telling genuine self-sacrifice (ithār) from self-neglect',
    hero_cta1: 'Try it in about 5 minutes', hero_cta2: 'See how it was developed',
    hero_fine: 'The stories on this site are invented. You do not need to share anything personal, and this site does not store or send any answers.',
    p_title: 'Two people, one empty cup. What is the difference?',
    p_lead: 'Both situations below look like giving. Only when we look at the cup does the difference begin to show.',
    case_good: 'Giving by choice (ithār)', case_bad: 'Possibly losing myself (self-neglect)',
    b_g1: 'I chose this. It really helps.', b_g2: 'Thank you!', b_b1: 'I can’t say no. I’m so tired.', b_b2: 'Thanks!',
    cap_good: '<b>My cup. I know the cost.</b> A free, sincere and conscious choice.',
    cap_bad: '<b>A crack I never mentioned.</b> From outside it looks like giving; inside, something is being lost.',
    under_duo: 'From outside, both look like giving. <b>ISLAH-Q helps us look at the cup first.</b> <small>(Invented example)</small>',
    band: 'Islam praises <b>ithār</b> and <b>islāḥ</b>, and also teaches that the self has rights. Giving way can be a free, sincere choice. It can also come from fear, guilt or the need for approval. <b>How can we tell the difference?</b>',
    g1_h: 'Looks the same from outside', g1_p: 'Giving freely and giving way under pressure can look alike to others, and even to ourselves.',
    g2_h: 'Existing tools only describe', g2_p: 'Conflict-style tools describe the Accommodating mode as behaviour that includes self-sacrifice, but give no criteria for telling praiseworthy ithār from unjustified neglect of one’s own rights.',
    g3_h: 'ISLAH-Q turns principles into questions', g3_p: 'ISLAH-Q synthesises five guiding principles into four short reflection questions that anyone can use.',
    a_title: 'Islamic basis and psychology basis', a_lead: 'Two different sources, each used for its own role, without mixing their authority.',
    a_isl_h: 'Islamic basis: islāḥ in Surah al-Hujurat 49:9–10',
    a_isl_p1: 'The verses speak about <b>two groups of believers</b>: make peace with justice, believers are brothers, and fear Allah.',
    a_isl_p2: 'We compared four tafsir: <b>Ibn Kathir, al-Qurtubi, Ibn ’Ashur and Sayyid Qutb</b>. The principles of islāḥ are drawn from them.',
    a_isl_p3: 'The hadith of Salman al-Farisi (al-Bukhari 6139) grounds the teaching that the self also has rights.',
    a_psy_h: 'Psychology basis: Thomas-Kilmann conflict modes',
    a_psy_p1: 'The <b>Accommodating</b> mode means putting the other person’s concerns first. It <b>describes behaviour</b>. It does not say whether the behaviour is right or wrong.',
    a_psy_p2: 'Giving way is not automatically right or wrong: its ethical standing depends on conditions such as free choice, real benefit, rights, a fair path and a sincere motive.',
    a_merge_h: 'How they come together, without mixing their authority',
    m_naqli: '<b>Qur’an, hadith, tafsir</b>set the criteria (Naqli)',
    m_core: '<b>FIVE GUIDING PRINCIPLES</b>our team’s synthesis<br>then <b style="display:inline;color:var(--coral-d)">4 questions + 3 signposts</b>',
    m_aqli: '<b>Psychology</b>describes behaviour (Aqli); does not decide tafsir or rulings',
    merge_note: 'Applying group-level principles to personal reflection is <b>our interpretive application</b>, not the primary meaning of the verses.',
    f_title: 'How ISLAH-Q was developed',
    f_lead: 'From five guiding principles to four questions and three signposts: this is the conceptual journey behind the toolkit.',
    j1: 'Five guiding principles', j1d: 'The conceptual foundation',
    j2: 'Team synthesis', j2d: 'Examined, combined and rewritten as practical questions',
    j3: 'Four reflection questions', j3d: 'Answered in order: A or B',
    j4: 'Three signposts', j4d: 'Reflection indicators: green, amber, red',
    st1: 'Stage 1', st2: 'Stage 2', st3: 'Stage 3', st4: 'Stage 4',
    s1_h: 'Five guiding principles', s1_p: 'The conceptual foundation of ISLAH-Q. Arabic names are our team’s labels, not literal lines of the verses. Each principle is supported by the sources named.',
    s1_found: 'Foundation', s1_label: 'Principle',
    s2_h: 'Team synthesis', s2_p: 'The questions are not quotations from the principles. They were built through the team’s synthesis, in four steps.',
    syn1_h: 'Foundation', syn1_p: 'The five guiding principles provide the conceptual base.',
    syn2_h: 'Examine', syn2_p: 'The team examined the meaning of each principle and how they relate to one another.',
    syn3_h: 'Synthesise', syn3_p: 'The team synthesised them into four practical questions. Principles 1 and 5 are combined in Q1; Principles 2, 3 and 4 become Q2, Q3 and Q4.',
    syn4_h: 'Organise', syn4_p: 'The questions are organised into three reflection indicators so that users can understand the outcome.',
    map_h: 'Which principle became which question', map_from: 'Built from', map_q: 'Question',
    syn_note: '<b>Please note:</b> the four questions are the team’s synthesis, not quotations from the principles, the verses or the tafsir. Applying group-level principles to personal reflection is our team’s interpretive application.',
    s3_h: 'Four reflection questions', s3_tag: 'Answer A = no flag · Answer B = one flag',
    s3_p: 'Tap or press a card to flip it and see what each answer means and its basis. Under each question: what it helps you reflect on.',
    flip_hint: 'Flip the card for answers A and B', flip_aria: 'Press to flip the card.', helps_h: 'Helps you reflect on', from_p: 'From principle', card_q: 'Card Q',
    flag_a: 'No flag.', flag_b: 'One flag.',
    s4_h: 'Three signposts: the reflection indicators', s4_p: 'After the four questions, count your flags (B answers). Each signpost points to a different next step: continue, look again, or do not decide alone.',
    ex_h: 'Try it yourself: set flags and see the signpost', ex_flag: 'flag', ex_hint: 'Tap Q1 to Q4 to set or clear a flag.', ex_count: 'flags', ex_sign: 'Signpost', ex_arrow: 'count flags',
    why_three: 'Why three? Because a reflection leads to only three different next steps. Q3 (rights) leads straight to Red because an essential right may be at stake.',
    sp_note: '<b>Please note:</b> the four questions, the examples of rights in Q3, the flag rule and the signposts are <b>our team’s proposed design</b>. They are not an Islamic ruling, not a validated scoring or diagnostic instrument, and not yet tested.',
    c_title: 'Try ISLAH-Q', c_lead: 'Pick an invented story, understand the situation, then answer the four questions.', app_title: 'Digital reflection cards', noscript: 'This site needs JavaScript for the interactive section.',
    h_title: 'How to use ISLAH-Q', h_lead: 'About 5 minutes. No facilitator needed.',
    h1: '<b>Pick one situation.</b> Here, choose an invented story. With the physical cards, think of ONE situation with a peer: a friend, classmate or housemate.',
    h2: '<b>Read Q1 to Q4</b> in order.', h3: '<b>Pick the answer</b> closer to the truth. Answer B is one flag.',
    h4: '<b>Count your flags,</b> then open the Signposts card.', h5: '<b>Follow the next step</b> the signpost gives you.',
    mat_h: 'ISLAH-Q materials that go with this site',
    mat1: '<b>A1 poster</b>The whole project at a glance, to read from a short distance.', mat2: '<b>A3 flowchart</b>Trace the same path with your finger: Q1 to Q4, count flags, signpost.',
    mat3: '<b>Six reflection cards</b>Introduction, Q1 to Q4 and Signposts. Can be laminated and written on with a dry-erase pen.', mat4: '<b>A5 visitor guide</b>Three invented stories, an answer key and talking points to take home.',
    t_title: 'About this project', t_lead: 'Research gave us the framework; ISLAH-Q turns it into a pause that anyone can try.',
    t1_h: 'Who may benefit', t1_p: 'Undergraduates, usrah and youth groups, and community learners: a pause and shared words for healthier peer relationships.', t1_b: 'Potential only. Not yet shown.',
    t2_h: 'Scope', t2_p1: 'Relationships between equal peers, and accommodating behaviour only.', t2_p2: 'ISLAH-Q is a conceptual reflection aid, not a validated diagnostic or psychometric tool.',
    t3_h: 'Where we are', t3_p1: '<b>Done:</b> the tafsir study, five guiding principles, four questions, six cards and flowchart.', t3_p2: '<b>Planned, not yet done:</b> expert review; a comprehension check with 8 to 12 students using invented scenarios.',
    t_notice: '<b>Not a diagnosis, counselling or fatwa.</b> Not proven effective. For equal peer relationships only: not for abuse, violence, coercion or unequal power. If you are worried, talk to a trusted, knowledgeable person.',
    t_sources: 'Sources: tafsir of Ibn Kathir, al-Qurtubi, Ibn ’Ashur and Sayyid Qutb; Thomas &amp; Kilmann (1974), <i>Thomas-Kilmann Conflict Mode Instrument</i>; hadith: al-Bukhari 6139 (the self has a right). Comparative tafsir study by one team member, USIM.',
    close_h: 'Before giving way, <b>look at the cup first.</b>',
    close_p: '<b>Remember ISLAH-Q:</b> Is it a free choice and a sincere reason? Does it create real good? Is any right set aside? Is there a fair path?',
    close_cta: 'Try a story',
    foot1: '<b>ISLAH-Q</b> · IQSPM 3.0 2026 · Research Idea · Faculty of Quranic and Sunnah Studies, USIM',
    foot2: 'A reflection aid, not a diagnosis, counselling or fatwa. Stories are invented. No data is stored.',
    steps: ['Pick a story', 'Understand it', 'Four questions', 'Signpost'],
    pick_h: 'Pick a story', pick_p: 'Every story is invented. You do not need to share anything personal.',
    story_word: 'Story', extra: 'extra', read: 'Read the story →', privacy: 'Your answers exist only on this screen and are not stored or sent anywhere.',
    back_pick: '← Pick another story', facts_label: 'Facts in the story', start_q: 'Start the four questions →', replay: '↻ Replay animation',
    back_story: '← Back to the story', progress: 'Question {n} of 4 · {k} answered', recap: 'Show the story summary again', step_group: 'Question progress',
    q_aria: 'Question {n}', q_ans: ', answered {a}', q_cur: ', current',
    noflag: 'No flag', oneflag: 'One flag', prev: '← Previous', next: 'Next →', finish: 'See the signpost →',
    keys: 'Keyboard shortcuts: <kbd>A</kbd> / <kbd>B</kbd> to answer, <kbd>←</kbd> <kbd>→</kbd> to move.',
    res_h: 'The signpost for this story', sp_word: 'Signpost', you_got: 'you have {n} flags', your_ans: 'Your answers', flow_h: 'Path on the flowchart',
    count_flags: 'Count flags (B answers)', q3_flag: 'Is Q3 flagged?', two_more: '2 or more flags?', exactly_one: 'Exactly 1 flag?',
    yes_red: 'YES → RED', yes_amber: 'YES → AMBER', no_green: 'NO → GREEN', no: 'NO', review: 'Review', a_chip: 'A · no flag', b_chip: 'B · one flag',
    key_h: 'Compare with the card answer key', key_same: 'Your answers match the card answer key for this story.',
    key_diff: 'Your answers differ from the card key on {d}. That is fine: different people can read the same story differently. Talk about that question together.',
    talk_h: 'Talk it through', edit: '← Change answers', restart: '↻ Restart this story', other: 'Try another story',
    res_note: 'A reflection aid only. Not a diagnosis, counselling or fatwa, and it does not judge anyone. The flag rule is our team’s proposed design, not a scoring instrument.',
    app_cards: 'Digital reflection cards'
  };
  window.IQ_I18N = { ms, en };
})();
/* ISLAH-Q original tafsir evidence: data and strings (BM / EN). Arabic text is copied from the supplied source files. */
(function () {
  'use strict';
  const B = (ms, en) => ({ ms, en });

  const SOURCES = [
    { id: 'kathir', cls: 'k', ar: 'ابن كثير', name: B('Ibn Kathir', 'Ibn Kathir'),
      author: B('ʿImad al-Din Abu al-Fida’ Ismaʿil bin ʿUmar bin Kathir al-Dimashqi (w. 774 H)', 'ʿImad al-Din Abu al-Fida’ Ismaʿil ibn ʿUmar ibn Kathir al-Dimashqi (d. 774 AH)'),
      bookAr: 'تفسير القرآن العظيم', book: 'Tafsir al-Qur’an al-ʿAzim',
      edition: B('Dar al-Kutub al-ʿIlmiyyah, Beirut, cetakan pertama, 1419 H / 1998 M (hawāshī: Muhammad Husayn Shams al-Din)', 'Dar al-Kutub al-ʿIlmiyyah, Beirut, 1st ed., 1419 AH / 1998 CE (annotated by Muhammad Husayn Shams al-Din)'),
      pages: B('Jilid 7, hlm. 349–351 (al-Hujurat 49:9–10)', 'Vol. 7, pp. 349–351 (al-Hujurat 49:9–10)'),
      verify: 'text' },
    { id: 'qurtubi', cls: 'q', ar: 'القرطبي', name: B('al-Qurtubi', 'al-Qurtubi'),
      author: B('Abu ʿAbd Allah Muhammad bin Ahmad al-Ansari al-Qurtubi', 'Abu ʿAbd Allah Muhammad ibn Ahmad al-Ansari al-Qurtubi'),
      bookAr: 'الجامع لأحكام القرآن', book: 'al-Jamiʿ li-Ahkam al-Qur’an',
      edition: B('Dar al-Kutub al-Misriyyah, Kaherah, cetakan kedua, 1384 H / 1964 M (tahqiq: Ahmad al-Bardouni dan Ibrahim Atfayyish)', 'Dar al-Kutub al-Misriyyah, Cairo, 2nd ed., 1384 AH / 1964 CE (edited by Ahmad al-Bardouni and Ibrahim Atfayyish)'),
      pages: B('Jilid 16, hlm. 315–324 (49:9 pada hlm. 315–322; 49:10 pada hlm. 322–324)', 'Vol. 16, pp. 315–324 (49:9 on pp. 315–322; 49:10 on pp. 322–324)'),
      verify: 'text' },
    { id: 'ashur', cls: 'a', ar: 'ابن عاشور', name: B('Ibn ’Ashur', 'Ibn ’Ashur'),
      author: B('Muhammad al-Tahir Ibn ʿAshur (w. 1393 H)', 'Muhammad al-Tahir Ibn ʿAshur (d. 1393 AH)'),
      bookAr: 'التحرير والتنوير', book: 'al-Tahrir wa al-Tanwir',
      edition: B('al-Dar al-Tunisiyyah li al-Nashr, Tunis, 1984 M / 1404 H', 'al-Dar al-Tunisiyyah li al-Nashr, Tunis, 1984 CE / 1404 AH'),
      pages: B('Jilid 26, hlm. 238–245 (49:9 pada hlm. 238–243; 49:10 pada hlm. 243–245)', 'Vol. 26, pp. 238–245 (49:9 on pp. 238–243; 49:10 on pp. 243–245)'),
      verify: 'text' },
    { id: 'qutb', cls: 's', ar: 'سيد قطب', name: B('Sayyid Qutb', 'Sayyid Qutb'),
      author: B('Sayyid Qutb', 'Sayyid Qutb'),
      bookAr: 'في ظلال القرآن', book: 'Fi Zilal al-Qur’an',
      edition: B('Edisi, penerbit, jilid dan nombor halaman bercetak tidak dinyatakan dalam fail PDF yang dibekalkan', 'Edition, publisher, volume and printed page numbers are not stated in the PDF supplied'),
      pages: B('Surah al-Hujurat, Pelajaran Ketiga (ayat 9–10); halaman 2, 10 dan 11 dalam PDF yang dibekalkan', 'Surah al-Hujurat, Lesson Three (verses 9–10); pages 2, 10 and 11 of the PDF supplied'),
      verify: 'pdf' }
  ];

  const V9 = '49:9', V10 = '49:10';
  const PASSAGES = [
    /* ---------- Ibn Kathir ---------- */
    { id: 'k1', src: 'kathir', vs: V9, ref: B('Jil. 7, hlm. 349', 'Vol. 7, p. 349'), pr: [4, 3],
      ar: ['وقوله تعالى: {فإن بغت إحداهما على الأخرى فقاتلوا التي تبغي حتى تفيء إلى أمر الله} أي حتى ترجع إلى أمر الله ورسوله، وتسمع للحق وتطيعه، كما ثبت في الصحيح عن أنس رضي الله عنه، أن رسول الله صلى الله عليه وسلم قال: «انصر أخاك ظالما أو مظلوما» قلت: يا رسول الله، هذا نصرته مظلوما، فكيف أنصره ظالما؟ قال صلى الله عليه وسلم: «تمنعه من الظلم فذاك نصرك إياه».'],
      tr: B('Firman-Nya: {Jika salah satunya berlaku zalim terhadap yang lain, perangilah yang zalim itu sehingga ia kembali kepada perintah Allah}, iaitu sehingga ia kembali kepada perintah Allah dan Rasul-Nya, mendengar kebenaran dan mentaatinya. Sebagaimana thabit dalam kitab Sahih daripada Anas r.a. bahawa Rasulullah ﷺ bersabda: “Tolonglah saudaramu, sama ada dia zalim atau dizalimi.” Aku bertanya: “Wahai Rasulullah, yang dizalimi itu aku tolong; bagaimana aku menolongnya ketika dia zalim?” Baginda ﷺ bersabda: “Engkau menghalangnya daripada kezaliman; itulah pertolonganmu kepadanya.”',
            'His words: {and if one of them transgresses against the other, then fight the one that transgresses until it returns to the command of Allah}, that is, until it returns to the command of Allah and His Messenger, listens to the truth and obeys it. As is established in the Sahih from Anas (may Allah be pleased with him), the Messenger of Allah ﷺ said: “Help your brother, whether he is the wrongdoer or the wronged.” I said: “O Messenger of Allah, I help him when he is wronged; how do I help him when he is the wrongdoer?” He ﷺ said: “You prevent him from wrongdoing; that is your help to him.”'),
      use: B('Ibn Kathir menjelaskan bahawa menghalang kezaliman ialah satu bentuk menolong saudara, bukan meninggalkannya. Daripada sini ISLAH-Q mengambil idea bahawa sentiasa ada cara yang adil untuk menangani kesalahan (Prinsip 4), dan bahawa kezaliman tidak patut dibiarkan begitu sahaja (Prinsip 3). Ayat ini tentang dua kumpulan Mukmin yang bertikai; Ibn Kathir tidak membincangkan sikap mengalah dalam hubungan peribadi. Penerapan itu ialah tafsiran pasukan kami.',
             'Ibn Kathir presents stopping wrongdoing as a way of helping a brother, not of abandoning him. From this ISLAH-Q takes the idea that a fair way to address wrong is always worth considering (Principle 4), and that wrong should not simply be left unchecked (Principle 3). The verse concerns two groups of believers in conflict; Ibn Kathir does not discuss accommodating behaviour in personal relationships. That application is our team’s interpretation.') },
    { id: 'k2', src: 'kathir', vs: V9, ref: B('Jil. 7, hlm. 350', 'Vol. 7, p. 350'), pr: [2, 3],
      ar: ['وقوله عز وجل: {فإن فاءت فأصلحوا بينهما بالعدل وأقسطوا إن الله يحب المقسطين} أي اعدلوا بينهم فيما كان أصاب بعضهم لبعض بالقسط وهو العدل {إن الله يحب المقسطين}.'],
      tr: B('Firman-Nya: {Jika ia kembali, damaikanlah antara keduanya dengan adil, dan berlaku saksamalah; sesungguhnya Allah mengasihi orang yang berlaku saksama}, iaitu berlaku adillah antara mereka berkenaan apa yang telah dikenakan oleh sebahagian mereka kepada sebahagian yang lain, dengan qist, iaitu keadilan.',
            'His words: {and if it returns, then reconcile between them with justice and act equitably; indeed Allah loves those who act equitably}, that is, be just between them regarding what each side inflicted on the other, with qist, which is justice.'),
      use: B('Dalam Ibn Kathir, perdamaian ditakrifkan melalui keadilan terhadap apa yang telah menimpa setiap pihak, bukan sekadar menenangkan keadaan. ISLAH-Q menjadikan ini asas bagi Prinsip 2 (kebaikan sebenar, bukan sekadar mengelak konflik) dan Prinsip 3 (hak diiktiraf). Peralihan kepada refleksi peribadi ialah aplikasi tafsiran kami.',
             'In Ibn Kathir, reconciliation is defined through justice for what each side has suffered, not merely through calming things down. ISLAH-Q uses this as a foundation for Principle 2 (a real good, not just escaping conflict) and Principle 3 (rights recognised). Moving it to personal reflection is our interpretive application.') },
    { id: 'k3', src: 'kathir', vs: V10, ref: B('Jil. 7, hlm. 350 dan 351', 'Vol. 7, pp. 350 and 351'), pr: [5],
      ar: ['وقوله تعالى: {إنما المؤمنون إخوة} أي الجميع إخوة في الدين', 'وقوله تعالى: {فأصلحوا بين أخويكم} يعني الفئتين المقتتلتين {واتقوا الله} أي في جميع أموركم {لعلكم ترحمون} وهذا تحقيق منه تعالى للرحمة لمن اتقاه.'],
      tr: B('Firman-Nya: {Sesungguhnya orang Mukmin itu bersaudara}, iaitu mereka semua bersaudara dalam agama. … Firman-Nya: {maka damaikanlah antara dua saudaramu}, maksudnya dua kumpulan yang berperang, {dan bertakwalah kepada Allah}, iaitu dalam segala urusan kamu, {supaya kamu dirahmati}. Ini ialah penegasan daripada-Nya tentang rahmat bagi sesiapa yang bertakwa kepada-Nya.',
            'His words: {the believers are but brothers}, that is, all of them are brothers in religion. … His words: {so reconcile between your two brothers}, meaning the two fighting parties, {and fear Allah}, that is, in all your affairs, {that you may be shown mercy}. This is a confirmation from Him of mercy for whoever fears Him.'),
      use: B('Ibn Kathir mengaitkan islāḥ dengan persaudaraan dan dengan takwa “dalam segala urusan”. ISLAH-Q menggunakan ini untuk Prinsip 5: tindakan memberi hendaklah bersandar pada kesedaran terhadap Allah. Soal niat seperti takut, rasa bersalah atau mahu diterima tidak dibincangkan oleh Ibn Kathir; itu ialah perkembangan tafsiran pasukan kami.',
             'Ibn Kathir ties reconciliation to brotherhood and to taqwa “in all your affairs”. ISLAH-Q uses this for Principle 5: acts of giving should rest on God-consciousness. Motives such as fear, guilt or the wish for approval are not discussed by Ibn Kathir; that development is our team’s interpretation.') },

    /* ---------- al-Qurtubi ---------- */
    { id: 'q1', src: 'qurtubi', vs: V9, ref: B('Jil. 16, hlm. 316', 'Vol. 16, p. 316'), pr: [4, 3],
      ar: ['«فأصلحوا بينهما» بالدعاء إلى كتاب الله لهما أو عليهما. «فإن بغت إحداهما على الأخرى» تعدت ولم تجب إلى حكم الله وكتابه. والبغي: التطاول والفساد. «فقاتلوا التي تبغي حتى تفيء إلى أمر الله» أي ترجع إلى كتابه. «فإن فاءت» رجعت «فأصلحوا بينهما بالعدل» أي احملوهما على الانصاف.'],
      tr: B('«Maka damaikanlah antara keduanya», dengan menyeru kepada Kitab Allah, sama ada ia memihak kepada mereka atau menentang mereka. «Jika salah satunya berlaku zalim terhadap yang lain», iaitu melampaui batas dan tidak menyahut hukum Allah dan Kitab-Nya. Al-baghy ialah sikap meninggi diri dan kerosakan. «Maka perangilah yang zalim itu sehingga ia kembali kepada perintah Allah», iaitu kembali kepada Kitab-Nya. «Jika ia kembali», iaitu telah kembali, «maka damaikanlah antara keduanya dengan adil», iaitu bawalah kedua-duanya kepada sikap saksama.',
            '“So reconcile between them”: by calling to the Book of Allah, whether it favours them or goes against them. “But if one of them transgresses against the other”: it exceeds the limit and does not answer Allah’s ruling and His Book. Al-baghy is arrogant overreaching and corruption. “Then fight the one that transgresses until it returns to the command of Allah”, that is, returns to His Book. “If it returns”, it has gone back, “then reconcile between them with justice”, that is, bring both to fairness.'),
      use: B('Al-Qurtubi menyebut bahawa pendamaian bermula dengan seruan kepada satu pedoman yang sama, “untuk mereka atau terhadap mereka”, iaitu terpakai sama rata kepada kedua-dua pihak. ISLAH-Q mengambil daripadanya idea laluan yang adil dan saksama (Prinsip 4) dan perhatian kepada hak (Prinsip 3). Pedoman rujukan dalam teks ialah Kitab Allah; ISLAH-Q hanya mengambil semangat keadilan yang terpakai kepada kedua-dua pihak.',
             'Al-Qurtubi says reconciliation begins with a call to one shared standard, “for them or against them”, so it applies evenly to both sides. ISLAH-Q draws from this the idea of a fair, even-handed path (Principle 4) and attention to rights (Principle 3). The reference standard in the text is the Book of Allah; ISLAH-Q takes only the spirit of fairness applied to both sides.') },
    { id: 'q2', src: 'qurtubi', vs: V9, ref: B('Jil. 16, hlm. 317', 'Vol. 16, p. 317'), pr: [4, 3],
      ar: ['قال العلماء: لا تخلو الفئتان من المسلمين في اقتتالهما، إما أن يقتتلا على سبيل البغي منهما جميعا أولا. فإن كان الأول فالواجب في ذلك أن يمشى بينهما بما يصلح ذات البين ويثمر المكافة والموادعة. فإن لم يتحاجزا ولم يصطلحا وأقامتا على البغي صير إلى مقاتلتهما. وأما إن كان الثاني وهو أن تكون إحداهما باغية على الأخرى، فالواجب أن تقاتل فئة البغي إلى أن تكف وتتوب، فإن فعلت أصلح بينها وبين المبغي عليها بالقسط والعدل.'],
      tr: B('Para ulama berkata: dua kumpulan Muslimin yang berperang tidak terlepas daripada salah satu keadaan: sama ada kedua-duanya berperang secara zalim, atau tidak. Jika yang pertama, maka kewajipannya ialah berusaha antara mereka dengan apa yang memperbaiki hubungan dan menghasilkan sikap menahan diri serta gencatan. Jika mereka tidak berhenti dan tidak berdamai, dan terus dalam kezaliman, barulah diambil tindakan memerangi mereka. Jika yang kedua, iaitu satu pihak zalim terhadap yang lain, maka kewajipannya ialah memerangi kumpulan yang zalim sehingga ia berhenti dan bertaubat; jika ia berbuat demikian, didamaikan antaranya dengan pihak yang dizalimi secara saksama dan adil.',
            'The scholars said: the two groups of Muslims who fight cannot be other than one of two cases: either both fight in transgression, or not. In the first case, the duty is to go between them with what mends their relations and brings about restraint and truce. If they do not stop and do not make peace and persist in transgression, fighting them is resorted to. In the second case, where one is transgressing against the other, the duty is to fight the transgressing group until it stops and repents; if it does, it is reconciled with the wronged party with fairness and justice.'),
      use: B('Teks ini menunjukkan urutan yang berperingkat: perbaiki hubungan dahulu; hak pihak yang dizalimi tidak diabaikan; dan ada had apabila kezaliman berterusan. ISLAH-Q tidak mengambil hukum peperangan itu untuk hubungan peribadi. Ia hanya meminjam struktur laluan yang adil dan berperingkat bagi Prinsip 4 dan Prinsip 3. Ini ialah tafsiran pasukan kami.',
             'This text shows a graduated sequence: mend the relationship first; the wronged party’s right is not ignored; and there is a limit when wrongdoing persists. ISLAH-Q does not carry the ruling on fighting over to personal relationships. It borrows only the structure of a fair, graduated path for Principle 4 and Principle 3. This is our team’s interpretation.') },
    { id: 'q3', src: 'qurtubi', vs: V9, ref: B('Jil. 16, hlm. 317 (al-Qurtubi memetik al-Tabari)', 'Vol. 16, p. 317 (al-Qurtubi quoting al-Tabari)'), pr: [4],
      ar: ['وقال الطبري: لو كان الواجب في كل اختلاف يكون بين الفريقين الهرب منه ولزوم المنازل لما أقيم حد ولا أبطل باطل'],
      tr: B('Al-Tabari berkata: sekiranya kewajipan dalam setiap perselisihan antara dua pihak ialah melarikan diri daripadanya dan terus berada di rumah, nescaya tiada hukuman hudud yang ditegakkan dan tiada kebatilan yang dibatalkan.',
            'Al-Tabari said: if the duty in every dispute between two parties were to flee from it and stay at home, no prescribed penalty (ḥadd) would be established and no falsehood would be overturned.'),
      use: B('Ini ialah kata-kata al-Tabari yang dipetik oleh al-Qurtubi, bukan kata-kata al-Qurtubi sendiri. Konteksnya ialah pertikaian antara kumpulan dalam masyarakat. ISLAH-Q mengambil secara analogi sahaja: mengelak setiap pertikaian tidak semestinya jawapan yang betul apabila ada kesalahan yang perlu ditangani (Prinsip 4). Ini ialah tafsiran pasukan kami.',
             'These are al-Tabari’s words as quoted by al-Qurtubi, not al-Qurtubi’s own. The context is disputes between groups in society. ISLAH-Q draws on it by analogy only: avoiding every dispute is not automatically the right answer when a wrong needs addressing (Principle 4). This is our team’s interpretation.') },

    /* ---------- Ibn ’Ashur ---------- */
    { id: 'a1', src: 'ashur', vs: V9, ref: B('Jil. 26, hlm. 241', 'Vol. 26, p. 241'), pr: [3, 4, 2],
      ar: ['والأمر في قوله: فقاتلوا التي تبغي للوجوب، لأن هذا حكم بين الخصمين والقضاء بالحق واجب لأنه لحفظ حق المحق، ولأن ترك قتال الباغية يجر إلى استرسالها في البغي وإضاعة حقوق المبغي عليها في الأنفس والأحوال والأغراض', 'فهذا الوجوب مطلق في الأحوال تقيده الأدلة الدالة على عدم المصير إليه إذا علم أن قتالها يجر إلى فتنة أشد من بغيها.'],
      tr: B('Perintah dalam firman-Nya “maka perangilah yang zalim” ialah wajib, kerana ini ialah hukum antara dua pihak yang bertikai, dan menghukum dengan kebenaran itu wajib kerana ia memelihara hak pihak yang benar; dan kerana membiarkan kumpulan yang zalim tanpa dilawan menyebabkannya terus dalam kezaliman serta hilangnya hak pihak yang dizalimi dari segi nyawa, keadaan dan kepentingan. … Kewajipan ini mutlak dalam pelbagai keadaan, tetapi dihadkan oleh dalil-dalil yang menunjukkan ia tidak boleh dilaksanakan jika diketahui bahawa memerangi kumpulan itu membawa kepada fitnah yang lebih buruk daripada kezalimannya.',
            'The command in “then fight the one that transgresses” is an obligation, because this is a ruling between two disputants, and judging by the truth is obligatory since it protects the right of the one who is in the right; and because leaving the transgressing group unfought leads it to continue in its transgression and to the loss of the wronged party’s rights in lives, circumstances and interests. … This obligation is absolute across circumstances, but it is qualified by the evidence indicating that it is not to be resorted to if it is known that fighting the group would lead to a fitnah worse than its transgression.'),
      use: B('Ibn ’Ashur menyatakan bahawa membiarkan kezaliman membawa kepada hilangnya hak pihak yang dizalimi (Prinsip 3), dan bahawa tindakan pembetulan sendiri dihadkan apabila ia akan menyebabkan kemudaratan yang lebih besar (Prinsip 4 dan Prinsip 2). Itulah sebab ISLAH-Q meminta kita menamakan hak yang diketepikan dan menilai laluan yang adil. Teks ini tentang konflik antara kumpulan; penerapan kepada hubungan rakan sebaya ialah tafsiran pasukan kami.',
             'Ibn ’Ashur states that leaving wrongdoing unchecked leads to the loss of the wronged party’s rights (Principle 3), and that even the corrective action is limited when it would cause greater harm (Principle 4 and Principle 2). This is why ISLAH-Q asks us to name any right being set aside and to weigh a fair path. The text concerns conflict between groups; applying it to peer relationships is our team’s interpretation.') },
    { id: 'a2', src: 'ashur', vs: V9, ref: B('Jil. 26, hlm. 242', 'Vol. 26, p. 242'), pr: [1, 3, 2],
      ar: ['والعدل: هو ما يقع التصالح عليه بالتراضي والإنصاف وأن لا يضر بإحدى الطائفتين', 'أي يجب العدل في صورة الإصلاح فلا يضيعوا بصورة الصلح منافع عن كلا الفريقين إلا بقدر ما تقتضيه حقيقة الصلح من نزول عن بعض الحق بالمعروف.'],
      tr: B('Keadilan ialah apa yang dicapai melalui perdamaian dengan kerelaan bersama dan kesaksamaan, dan tidak memudaratkan salah satu daripada dua kumpulan itu. … Maksudnya, keadilan wajib ada dalam bentuk perdamaian itu, supaya atas nama damai, kepentingan kedua-dua pihak tidak hilang, kecuali setakat yang dituntut oleh hakikat perdamaian, iaitu melepaskan sebahagian hak secara yang makruf.',
            'Justice is what the settlement is reached upon by mutual consent and fairness, and that harms neither of the two parties. … That is, justice is required in the form of the settlement, so that under the name of peace the interests of both sides are not lost, except to the extent that the reality of peace-making requires of yielding part of one’s right in a fair and recognised manner (bi-l-maʿruf).'),
      use: B('Inilah sandaran langsung bagi Prinsip 1: melepaskan sebahagian hak diterima dalam islāḥ apabila ia dicapai dengan kerelaan bersama dan kesaksamaan. Kerana itu ISLAH-Q bertanya sama ada anda memilih dengan bebas (Q1) dan sama ada hak penting diketepikan (Q3). Teks ini tentang perdamaian antara dua kumpulan; memindahkannya kepada pilihan peribadi ialah tafsiran pasukan kami.',
             'This is the most direct basis for Principle 1: yielding part of a right is accepted in reconciliation when it is reached by mutual consent and fairness. That is why ISLAH-Q asks whether you are choosing freely (Q1) and whether an essential right is being set aside (Q3). The text concerns settlement between two groups; moving it to personal choice is our team’s interpretation.') },
    { id: 'a3', src: 'ashur', vs: V10, ref: B('Jil. 26, hlm. 245', 'Vol. 26, p. 245'), pr: [5],
      ar: ['ومعنى لعلكم ترحمون: ترجى لكم الرحمة من الله فتجري أحوالكم على استقامة وصلاح. وإنما اختيرت الرحمة لأن الأمر بالتقوى واقع إثر تقرير حقيقة الأخوة بين المؤمنين وشأن تعامل الإخوة الرحمة فيكون الجزاء عليها من جنسها'],
      tr: B('Makna “supaya kamu dirahmati” ialah: rahmat daripada Allah diharapkan untuk kamu, lalu keadaan kamu berjalan dengan lurus dan baik. Rahmat dipilih kerana perintah bertakwa datang selepas ditetapkan hakikat persaudaraan antara orang beriman, dan sifat layanan antara saudara ialah rahmat, maka balasannya sejenis dengannya.',
            'The meaning of “that you may be shown mercy”: mercy from Allah is hoped for you, so that your affairs proceed in uprightness and soundness. Mercy was chosen because the command to taqwa comes right after establishing the reality of brotherhood among the believers, and the manner of brothers’ dealings is mercy, so the recompense is of the same kind.'),
      use: B('Ibn ’Ashur menghubungkan takwa dengan persaudaraan dan rahmat: bertakwa dalam melayani saudara dibalas dengan rahmat sejenis. ISLAH-Q menggunakan ini untuk Prinsip 5, iaitu niat yang ikhlas dan sedar Allah. Perbezaan antara ikhlas dan takut atau mahu diterima ialah penerapan tafsiran pasukan kami.',
             'Ibn ’Ashur links taqwa with brotherhood and mercy: God-consciousness in how brothers treat one another is met with mercy of the same kind. ISLAH-Q uses this for Principle 5, a sincere, God-conscious motive. The contrast with fear or the wish for approval is our team’s interpretive application.') },

    /* ---------- Sayyid Qutb ---------- */
    { id: 's1', src: 'qutb', vs: V9, ref: B('PDF hlm. 2 (pengenalan surah)', 'PDF p. 2 (surah overview)'), pr: [5, 2],
      ar: ['وهو عالم له نظمه وإجراءاته العملية في مواجهة ما يقع فيه من خلاف وفتن وقلاقل واندفاعات، تخلخل كيانه لو تركت بغير علاج. وهو يواجهها بإجراءات عملية منبثقة من قاعدة الأخوة بين المؤمنين، ومن حقيقة العدل والإصلاح، ومن تقوى الله والرجاء في رحمته ورضاه'],
      tr: B('Ia ialah dunia yang mempunyai peraturan dan tindakan praktikal untuk menghadapi perselisihan, fitnah, kekacauan dan sikap terburu-buru yang timbul di dalamnya, yang menggoncang kedudukannya jika dibiarkan tanpa penawar. Ia menghadapinya dengan tindakan praktikal yang bersumber daripada asas persaudaraan antara orang beriman, daripada hakikat keadilan dan islāḥ, dan daripada takwa kepada Allah serta harapan kepada rahmat dan keredaan-Nya.',
            'It is a world that has its regulations and practical measures for facing the disputes, strife, upheavals and impulsive reactions that arise in it, which would shake its structure if left untreated. It faces them with practical measures that spring from the principle of brotherhood among the believers, from the reality of justice and reconciliation, and from taqwa of Allah and hope in His mercy and good pleasure.'),
      use: B('Sayyid Qutb meletakkan islāḥ di atas tiga sumber serentak: persaudaraan, keadilan, dan takwa dengan harapan kepada rahmat Allah. Ini sandaran bagi Prinsip 5 dan bagi pandangan ISLAH-Q bahawa memberi yang sihat bukan sekadar menenangkan keadaan (Prinsip 2).',
             'Sayyid Qutb places reconciliation on three sources at once: brotherhood, justice, and taqwa with hope in Allah’s mercy. This supports Principle 5 and ISLAH-Q’s view that healthy giving is more than calming things down (Principle 2).') },
    { id: 's2', src: 'qutb', vs: V9, ref: B('PDF hlm. 10 (Pelajaran Ketiga, ayat 9–10)', 'PDF p. 10 (Lesson Three, verses 9–10)'), pr: [5, 2],
      ar: ['فهو يمثل قاعدة عامة محكمة لصيانة الجماعة الإسلامية من التفكك والتفرق. ثم لإقرار الحق والعدل والصلاح. والارتكان في هذا كله إلى تقوى الله ورجاء رحمته بإقرار العدل والصلاح.'],
      tr: B('Ia mewakili satu kaedah umum yang kukuh untuk memelihara jemaah Islam daripada perpecahan dan kehancuran, kemudian untuk menegakkan kebenaran, keadilan dan kebaikan. Semua itu bersandar kepada takwa kepada Allah dan harapan kepada rahmat-Nya dengan menegakkan keadilan dan kebaikan.',
            'It represents a firm general rule for preserving the Islamic community from disintegration and division, and then for establishing what is right, just and sound. All of this rests on taqwa of Allah and hope for His mercy, by establishing justice and soundness.'),
      use: B('Matlamat islāḥ di sini ialah kebenaran, keadilan dan kebaikan, dan semuanya bersandar pada takwa. ISLAH-Q mengambil dua perkara: kebaikan sebenar, bukan ketenangan semata-mata (Prinsip 2), dan sandaran takwa (Prinsip 5). Sayyid Qutb bercakap tentang masyarakat; penerapan peribadi ialah tafsiran pasukan kami.',
             'Here the aim of reconciliation is what is right, just and sound, and all of it rests on taqwa. ISLAH-Q takes two things: a real good rather than mere calm (Principle 2), and reliance on taqwa (Principle 5). Sayyid Qutb speaks of society; the personal application is our team’s interpretation.') },
    { id: 's3', src: 'qutb', vs: V10, ref: B('PDF hlm. 11 (Pelajaran Ketiga, ayat 10)', 'PDF p. 11 (Lesson Three, verse 10)'), pr: [5],
      ar: ['ويعقب على هذه الدعوة وهذا الحكم باستجاشة قلوب الذين آمنوا واستحياء الرابطة الوثيقة بينهم، والتي جمعتهم بعد تفرق، وألفت بينهم بعد خصام؛ وتذكيرهم بتقوى الله، والتلويح لهم برحمته التي تنال بتقواه'],
      tr: B('Ia menyusuli seruan dan hukum ini dengan menggerakkan hati orang beriman dan menghidupkan ikatan erat antara mereka, yang telah menghimpunkan mereka selepas perpecahan dan menyatukan mereka selepas pertelingkahan; serta mengingatkan mereka kepada takwa kepada Allah dan mengisyaratkan rahmat-Nya yang diperoleh melalui takwa.',
            'It follows this call and ruling by stirring the hearts of the believers and reviving the close bond between them, which gathered them after dispersal and united them after enmity; and by reminding them of taqwa of Allah and hinting at His mercy, which is gained through taqwa.'),
      use: B('Sayyid Qutb menunjukkan bahawa takwa dan rahmat menghidupkan semula ikatan persaudaraan selepas perselisihan. ISLAH-Q menggunakannya untuk Prinsip 5: motif yang betul ialah kesedaran terhadap Allah dan hubungan yang dipelihara, bukan tekanan atau ketakutan. Pembezaan itu ialah tafsiran pasukan kami.',
             'Sayyid Qutb shows taqwa and mercy reviving the bond of brotherhood after dispute. ISLAH-Q uses this for Principle 5: the right motive is God-consciousness and a preserved relationship, not pressure or fear. That distinction is our team’s interpretation.') }
  ];

  const ms = {
    n_evidence: 'Bukti',
    ev_title: 'Bukti Tafsir Asal',
    ev_title_ar: 'الشواهد التفسيرية الأصلية',
    ev_lead: 'Petikan Arab asal daripada empat tafsir tentang Surah al-Hujurat, ayat 9–10, dan bagaimana setiap petikan menyokong prinsip panduan ISLAH-Q.',
    ev_legend_h: 'Cara membaca setiap petikan',
    ev_l1: 'Teks asal', ev_l1d: 'Kata-kata ulama dalam bahasa Arab, disalin daripada fail sumber yang dibekalkan.',
    ev_l2: 'Terjemahan', ev_l2d: 'Terjemahan kerja pasukan, untuk membantu memahami teks Arab.',
    ev_l3: 'Aplikasi ISLAH-Q', ev_l3d: 'Tafsiran dan penerapan pasukan kami. Ia bukan kata-kata ulama.',
    ev_note: '<b>Nota ketepatan:</b> teks Arab disalin daripada edisi digital yang dibekalkan (teks Shamela untuk Ibn Kathir, al-Qurtubi dan Ibn ’Ashur; PDF Foulabook untuk Sayyid Qutb). Ejaan Allah dan tanda baca dalam teks Qutb diseragamkan; perkataan tidak diubah. Tanda “…” menunjukkan petikan daripada bahagian yang berbeza oleh pengarang yang sama. Nombor jilid dan halaman bagi tiga tafsir pertama ialah yang ditandakan dalam teks yang dibekalkan, yang menyatakan ia sepadan dengan edisi bercetak; kami belum membandingkannya dengan naskhah bercetak. Terjemahan belum disemak oleh pakar.',
    ev_matrix_h: 'Prinsip dan sumbernya',
    ev_matrix_p: 'Sentuh nombor halaman untuk melompat ke petikan itu. Prinsip 1 kini disokong oleh satu sumber sahaja (Ibn ’Ashur).',
    ev_col_p: 'Prinsip',
    ev_tabs: 'Pilih tafsir', ev_all: 'Papar keempat-empat sumber', ev_one: 'Papar satu sumber',
    ev_meta_author: 'Pengarang', ev_meta_book: 'Kitab', ev_meta_edition: 'Edisi', ev_meta_pages: 'Jilid dan halaman',
    ev_v_text: 'Halaman: seperti ditandakan dalam teks yang dibekalkan', ev_v_pdf: 'Edisi dan halaman bercetak: tidak dapat disahkan daripada fail yang dibekalkan',
    ev_verse: 'Ayat', ev_orig: 'Teks asal', ev_trans: 'Terjemahan', ev_app: 'Aplikasi ISLAH-Q', ev_app_note: 'tafsiran pasukan, bukan kata-kata ulama', ev_informs: 'Menyokong prinsip',
    ev_surah: 'al-Hujurat',
    ev_boundary: '<b>Sempadan:</b> ayat 9–10 ialah tentang dua kumpulan Mukmin yang bertikai. ISLAH-Q tidak mendakwa ulama ini bercakap tentang sikap mengalah dalam hubungan peribadi, dan tidak mendakwa tafsir menyokong empat soalan atau tiga petunjuk secara langsung. Empat soalan ialah sintesis pasukan.',
    s1_see: 'Lihat petikan tafsir asal bagi setiap prinsip →',
    a_see: ' <a href="#bukti">Lihat petikan asal →</a>'
  };
  const en = {
    n_evidence: 'Evidence',
    ev_title: 'Original Tafsir Evidence',
    ev_title_ar: 'الشواهد التفسيرية الأصلية',
    ev_lead: 'The original Arabic passages from four tafsir on Surah al-Hujurat, verses 9–10, and how each passage supports ISLAH-Q’s guiding principles.',
    ev_legend_h: 'How to read each passage',
    ev_l1: 'Original text', ev_l1d: 'The scholar’s own Arabic words, copied from the source files supplied.',
    ev_l2: 'Translation', ev_l2d: 'The team’s working translation, to help readers follow the Arabic.',
    ev_l3: 'ISLAH-Q application', ev_l3d: 'Our team’s interpretation and application. It is not the scholar’s wording.',
    ev_note: '<b>Accuracy note:</b> the Arabic is copied from the digital editions supplied (Shamela texts for Ibn Kathir, al-Qurtubi and Ibn ’Ashur; the Foulabook PDF for Sayyid Qutb). Spelling of Allah and punctuation in the Qutb text were standardised; no words were changed. “…” marks excerpts from different places by the same author. Volume and page numbers for the first three tafsir are those marked in the supplied text, which states that it matches the printed edition; we have not compared them with a printed copy. The translations have not been reviewed by a specialist.',
    ev_matrix_h: 'Principles and their sources',
    ev_matrix_p: 'Tap a page number to jump to the passage. Principle 1 currently rests on one source only (Ibn ’Ashur).',
    ev_col_p: 'Principle',
    ev_tabs: 'Choose a tafsir', ev_all: 'Show all four sources', ev_one: 'Show one source at a time',
    ev_meta_author: 'Author', ev_meta_book: 'Book', ev_meta_edition: 'Edition', ev_meta_pages: 'Volume and pages',
    ev_v_text: 'Pages: as marked in the supplied text', ev_v_pdf: 'Printed edition and pages: could not be verified from the file supplied',
    ev_verse: 'Verse', ev_orig: 'Original text', ev_trans: 'Translation', ev_app: 'ISLAH-Q application', ev_app_note: 'team interpretation, not the scholar’s words', ev_informs: 'Supports principle',
    ev_surah: 'al-Hujurat',
    ev_boundary: '<b>Boundary:</b> verses 9–10 concern two groups of believers in conflict. ISLAH-Q does not claim these scholars speak about accommodating behaviour in personal relationships, nor that the tafsir directly supports the four questions or three signposts. The four questions are the team’s synthesis.',
    s1_see: 'See the original tafsir passages behind each principle →',
    a_see: ' <a href="#bukti">See the original passages →</a>'
  };

  const I = window.IQ_I18N;
  Object.assign(I.ms, ms); Object.assign(I.en, en);
  Object.assign(I.ms, {"n_impact": "Impak", "im_title": "Impak: siapa yang mendapat manfaat, bagaimana, dan bagaimana kami akan tahu", "im_lead": "Bahagian ini membezakan dengan jelas tiga perkara: apa yang sudah dihasilkan, apa yang kami jangkakan akan berubah, dan bagaimana kami akan mengetahuinya. Menghasilkan bahan bukanlah impak sosial; impak hanya boleh dikatakan selepas diuji.", "im_prob_h": "Masalah yang ditangani", "im_obj_h": "Objektif projek", "im_ben_h": "Siapa yang mendapat manfaat", "im_mech_h": "Bagaimana impak dijangka tercipta", "im_chg_h": "Apa yang boleh berubah: hasil, kesan dan sumbangan", "im_out_h": "Output: sudah dihasilkan", "im_short_h": "Kesan jangka pendek: dijangka, belum ditunjukkan", "im_long_h": "Sumbangan jangka panjang: berpotensi", "im_know_h": "Bagaimana kami akan mengetahui", "im_know_p": "Kaedah mudah yang boleh dilaksanakan oleh pasukan empat orang. Semuanya dirancang dan belum dijalankan; tiada keputusan dilaporkan di sini.", "im_col_ind": "Penunjuk", "im_col_for": "Kesan yang diuji", "im_col_how": "Alat", "im_rule_h": "Peraturan kerja dan etika", "im_phase_h": "Urutan penilaian", "im_ev_h": "Status bukti", "im_ev_a": "Bukti sebenar (wujud sekarang)", "im_ev_b": "Penilaian dicadangkan (belum dijalankan)", "im_ev_c": "Impak dijangka (belum ditunjukkan)", "im_ev_a1": "Kajian konseptual dan perpustakaan, serta bahan yang siap (lihat Output).", "im_ev_a2": "Petikan Arab asal daripada empat tafsir dengan jilid dan halaman (bahagian Bukti).", "im_ev_a3": "Semakan logik perisian laman web ini: semua kombinasi jawapan menghasilkan petunjuk yang dijangka. Ini bukan ujian pengguna.", "im_note": "<b>Penting:</b> ISLAH-Q ialah bantuan refleksi, bukan diagnosis, kaunseling atau fatwa. Tiada dapatan ujian, pengesahan pakar atau keberkesanan dilaporkan. Semua kesan di bawah “dijangka” atau “berpotensi” belum diukur.", "im_t_prob": "Masalah", "im_t_not": "Belum ditunjukkan", "im_exp": "Dijangka:", "im_ev_see": "lihat Kesan jangka pendek", "t1_p": "Utama: pelajar prasiswazah dalam hubungan rakan sebaya yang setara. Kedua: pemimpin usrah dan kumpulan belia, pensyarah dan kakitangan pembangunan pelajar, serta pelajar komuniti. Lihat bahagian Impak untuk bagaimana dan mengapa.", "t3_p1": "<b>Selesai:</b> kajian tafsir, lima prinsip panduan, empat soalan, enam kad, carta alir, poster, panduan pelawat, laman web dwibahasa dan alat penilaian.", "t3_p2": "<b>Dirancang, belum dibuat:</b> semakan pakar; semakan kefahaman dengan 8 hingga 12 pelajar menggunakan senario rekaan. <b>Belum ditunjukkan:</b> sebarang kesan pada kefahaman atau tingkah laku."}); Object.assign(I.en, {"n_impact": "Impact", "im_title": "Impact: who benefits, how, and how we will know", "im_lead": "This section separates three things clearly: what has been produced, what we expect may change, and how we will find out. Producing materials is not social impact; impact can only be claimed after testing.", "im_prob_h": "The problem we address", "im_obj_h": "Project objectives", "im_ben_h": "Who benefits", "im_mech_h": "How impact is expected to arise", "im_chg_h": "What may change: outputs, outcomes and contributions", "im_out_h": "Outputs: already produced", "im_short_h": "Short-term outcomes: expected, not yet shown", "im_long_h": "Longer-term contributions: potential", "im_know_h": "How we will know", "im_know_p": "Simple methods that a four-person team can carry out. All are planned and none has been run; no results are reported here.", "im_col_ind": "Indicator", "im_col_for": "Outcome tested", "im_col_how": "Tool", "im_rule_h": "Working rule and ethics", "im_phase_h": "Evaluation sequence", "im_ev_h": "Evidence status", "im_ev_a": "Actual evidence (exists now)", "im_ev_b": "Proposed evaluation (not yet run)", "im_ev_c": "Expected impact (not yet shown)", "im_ev_a1": "Conceptual, library-based research and the completed materials (see Outputs).", "im_ev_a2": "Original Arabic passages from four tafsir with volume and page (Evidence section).", "im_ev_a3": "Software logic checks of this website: every answer combination gives the expected signpost. This is not user testing.", "im_note": "<b>Please note:</b> ISLAH-Q is a reflection aid, not a diagnosis, counselling or fatwa. No test results, expert validation or effectiveness are reported. Every effect under “expected” or “potential” has not been measured.", "im_t_prob": "Problem", "im_t_not": "Not yet shown", "im_exp": "Expected:", "im_ev_see": "see Short-term outcomes", "t1_p": "Primary: undergraduates in equal peer relationships. Secondary: usrah and youth-group leaders, lecturers and student-development staff, and community learners. See Impact for how and why.", "t3_p1": "<b>Done:</b> the tafsir study, five guiding principles, four questions, six cards, flowchart, poster, visitor guide, bilingual website and evaluation tools.", "t3_p2": "<b>Planned, not yet done:</b> expert review; a comprehension check with 8 to 12 students using invented scenarios. <b>Not yet shown:</b> any effect on understanding or behaviour."});
  I.ms.t_sources += ' Edisi dan rujukan halaman: lihat bahagian Bukti Tafsir.';
  I.en.t_sources += ' Editions and page references: see the Tafsir Evidence section.';
  I.ms.a_isl_p2 += ms.a_see; I.en.a_isl_p2 += en.a_see;
  window.IQ_EVIDENCE = { SOURCES, PASSAGES };
})();

(function () {
  'use strict';
  const A = window.IQ_ART, D = window.IQ_DATA, I = window.IQ_I18N;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- language ---------- */
  let lang = 'ms';
  try { const s = localStorage.getItem('islahq-lang'); if (s === 'ms' || s === 'en') lang = s; } catch (e) { /* storage unavailable */ }
  const T = (k, v) => {
    let s = (I[lang][k] !== undefined ? I[lang][k] : I.ms[k]);
    if (v) Object.keys(v).forEach((x) => { s = s.replace('{' + x + '}', v[x]); });
    return s;
  };
  const L = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o[lang] : o);
  const flipped = new Set();
  const ex = [false, false, false, false];

  /* ---------- static strings and illustrations ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = T('title');
    const md = $('meta[name="description"]'); if (md) md.setAttribute('content', T('desc'));
    $$('[data-i18n]').forEach((el) => { el.innerHTML = T(el.dataset.i18n); });
    $$('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', T(el.dataset.i18nAria)));
    $('#nav').setAttribute('aria-label', T('nav_label'));
    const open = $('#nav').classList.contains('open');
    $('#burger').setAttribute('aria-label', open ? T('menu_close') : T('menu_open'));
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    A.setLang(lang);
    const put = (sel, html, keepBubbles) => {
      const el = $(sel); const old = $(':scope > svg', el); if (old) old.remove();
      if (keepBubbles) el.insertAdjacentHTML('afterbegin', html); else el.innerHTML = html;
    };
    put('#heroArt', A.hero()); put('#artGiving', A.problemGiving(), true); put('#artLosing', A.problemLosing(), true);
    put('#artGroups', A.groups()); put('#artTki', A.tki());
  }

  /* ---------- framework section ---------- */
  function renderFramework() {
    $('#principles').innerHTML = D.PRINCIPLES.map((p) => `
      <article class="pcard">
        <div class="ph"><span class="pn">${p.n}</span><span class="ic">${A.icons[p.icon]}</span><span class="pl">${T('s1_label')} ${p.n}</span></div>
        <h4>${esc(L(p.name))}</h4>
        <div class="arab">${esc(L(p.arab))}</div>
        <p>${esc(L(p.exp))}</p>
        <p class="found"><b>${T('s1_found')}:</b> ${esc(L(p.found))}</p>
      </article>`).join('');

    $('#map').innerHTML = D.QUESTIONS.map((q) => `
      <div class="mrow">
        <div class="mfrom"><span class="mlab">${T('map_from')}</span>${q.from.map((n, i) => {
          const p = D.PRINCIPLES[n - 1];
          return (i ? '<span class="plus">+</span>' : '') + `<span class="mchip"><b>${n}</b>${esc(L(p.name))}</span>`;
        }).join('')}</div>
        <div class="marrow" aria-hidden="true"><i></i></div>
        <div class="mq"><span class="qn">${q.n}</span><div><b>${T('map_q')} ${q.n} · ${esc(L(q.label))}</b> <i class="plainq2">${esc(L(q.plain))}</i></div></div>
      </div>`).join('');

    $('#qgrid').innerHTML = D.QUESTIONS.map((q, i) => `
      <div class="qitem">
        <button class="fcard" aria-pressed="${flipped.has(i)}" aria-label="${T('card_q')}${q.n}: ${esc(L(q.label))}. ${T('flip_aria')}" data-flip="${i}">
          <div class="inner">
            <div class="face front"><header><span class="n">${q.n}</span><span class="qh"><span>${esc(L(q.label))}</span><i class="plainq">${esc(L(q.plain))}</i></span><span class="ic">${A.icons[q.icon]}</span></header>
              <div class="body"><div class="qtxt">${esc(L(q.q))}</div><div class="hint">${T('flip_hint')}</div></div></div>
            <div class="face back"><header><span class="n">${q.n}</span><span class="qh"><span>${esc(L(q.label))}</span><i class="plainq">${esc(L(q.plain))}</i></span><span class="ic">${A.icons[q.icon]}</span></header>
              <div class="body">
                <div class="ab a"><em>A</em><span><b>${T('flag_a')}</b> ${esc(L(q.a))}</span></div>
                <div class="ab b"><em>B</em><span><b>${T('flag_b')}</b> ${esc(L(q.b))}</span></div>
                <div class="basis-t">${T('from_p')} ${q.from.map((n) => n + ' (' + esc(L(D.PRINCIPLES[n - 1].name)) + ')').join(' + ')}</div></div></div>
          </div>
        </button>
        <p class="qhelp"><b>${T('helps_h')}</b> ${esc(L(q.helps))}</p>
      </div>`).join('');

    renderExplorer();
    $('#signposts').innerHTML = ['green', 'amber', 'red'].map((k) => {
      const s = D.SIGNPOSTS[k];
      return `<div class="sp ${s.cls}"><div class="ic">${A.icons[s.icon]}</div><h4>${esc(L(s.short)).toUpperCase()}: ${esc(L(s.title))}</h4><div class="rule">${esc(L(s.rule))}</div><p>${esc(L(s.meaning))}</p></div>`;
    }).join('');
    renderEvidence();
    renderImpact();
  }
  function renderExplorer() {
    const r = D.evaluate(ex.map((f) => (f ? 'B' : 'A'))), sp = D.SIGNPOSTS[r.level];
    $('#explorer').innerHTML = `
      <h4 class="ex-h">${T('ex_h')}</h4>
      <div class="ex-row">
        <div class="ex-qs" role="group" aria-label="${T('ex_h')}">${D.QUESTIONS.map((q, i) =>
          `<button type="button" class="exq ${ex[i] ? 'on' : ''}" data-ex="${i}" aria-pressed="${ex[i]}"><span class="flag">${A.icons.flag}</span>Q${q.n}<small>${esc(L(q.plain))}</small></button>`).join('')}</div>
        <div class="ex-arrow" aria-hidden="true"><span>${T('ex_arrow')}</span><b>${r.count}</b><i></i></div>
        <div class="ex-res signpost-mini ${sp.cls}" role="status" aria-live="polite"><div class="ic">${A.icons[sp.icon]}</div><div><small>${T('ex_sign')} ${esc(L(sp.short)).toUpperCase()}</small><b>${esc(L(sp.title))}</b><span>${esc(L(sp.rule))}</span></div></div>
      </div>
      <p class="ex-hint">${T('ex_hint')}</p>`;
  }


  /* ---------- original tafsir evidence ---------- */
  const PG = { k1: '7/349', k2: '7/350', k3: '7/350–351', q1: '16/316', q2: '16/317a', q3: '16/317b', a1: '26/241', a2: '26/242', a3: '26/245', s1: 'PDF 2', s2: 'PDF 10', s3: 'PDF 11' };
  let evSrc = 'kathir', evAll = false;
  function evPassage(p, S) {
    const s = S.find((x) => x.id === p.src);
    const segs = p.ar.map((a) => `<p>${esc(a)}</p>`).join('<div class="evgap" aria-hidden="true">…</div>');
    return `<article class="evp ${s.cls}" id="ev-${p.id}" tabindex="-1">
      <header><span class="evref"><b>${esc(L(s.name))}</b> · ${esc(L(p.ref))}</span><span class="evvs">${T('ev_surah')} ${p.vs}</span></header>
      <div class="evl evl1"><div class="evtag">${T('ev_orig')} <span lang="ar" dir="rtl">النص الأصلي</span></div><div class="evar" lang="ar" dir="rtl">${segs}</div></div>
      <div class="evl evl2"><div class="evtag">${T('ev_trans')}</div><p>${esc(L(p.tr))}</p></div>
      <div class="evl evl3"><div class="evtag">${T('ev_app')} <small>${T('ev_app_note')}</small></div><p>${esc(L(p.use))}</p>
        <div class="evprs"><b>${T('ev_informs')}:</b> ${p.pr.map((n) => `<span class="mchip"><b>${n}</b>${esc(L(D.PRINCIPLES[n - 1].name))}</span>`).join('')}</div></div>
    </article>`;
  }

  const IMP = {"problem": {"en": "People often give way to a peer without a clear way to ask whether it is free, beneficial and fair. The Thomas–Kilmann model describes the Accommodating mode but does not say when it is sound, and general advice such as “learn to say no” or “always give” pushes in one direction and does not rest on Islamic criteria. ISLAH-Q gives a short, structured pause built on the principles of islāḥ in Surah al-Hujurat 49:9–10. We do not claim that no similar initiative exists, and we have no data on how common the problem is.", "ms": "Ramai orang mengalah kepada rakan sebaya tanpa cara yang jelas untuk bertanya sama ada ia bebas, bermanfaat dan adil. Model Thomas–Kilmann menerangkan Mod Mengalah tetapi tidak menyatakan bila ia wajar, dan nasihat umum seperti “belajar berkata tidak” atau “sentiasa memberi” menolak ke satu arah serta tidak bersandar pada kriteria Islam. ISLAH-Q menyediakan jeda ringkas yang tersusun berdasarkan prinsip islāḥ dalam Surah al-Hujurat 49:9–10. Kami tidak mendakwa tiada inisiatif serupa, dan kami tidak mempunyai data tentang betapa lazimnya masalah ini."}, "objectives": [{"en": "Translate the islāḥ-based ethical framework into four short reflection questions and three signposts.", "ms": "Menterjemahkan kerangka etika berasaskan islāḥ kepada empat soalan refleksi ringkas dan tiga petunjuk."}, {"en": "Provide the framework in accessible low-tech and digital formats: cards, flowchart, poster, visitor guide and a bilingual website.", "ms": "Menyediakan kerangka itu dalam format berteknologi rendah dan digital yang mudah diakses: kad, carta alir, poster, panduan pelawat dan laman web dwibahasa."}, {"en": "Help peers tell genuine self-sacrifice (ithār) from self-neglect, and consider a fair path before giving way.", "ms": "Membantu rakan sebaya membezakan pengorbanan diri yang tulen (ithār) daripada pengabaian diri, dan mempertimbangkan laluan yang adil sebelum mengalah."}, {"en": "Test and refine the toolkit through expert review and a comprehension check (planned).", "ms": "Menguji dan memperhalusi kit melalui semakan pakar dan semakan kefahaman (dirancang)."}], "beneficiaries": [{"tier": {"en": "Primary", "ms": "Utama"}, "who": {"en": "Undergraduates and young adults in equal peer relationships (course-mates, housemates, friends)", "ms": "Pelajar prasiswazah dan dewasa muda dalam hubungan rakan sebaya yang setara (rakan sekursus, rakan serumah, kawan)"}, "why": {"en": "Peer requests are routine in group assignments, shared housing and societies. They need a quick check that needs no facilitator.", "ms": "Permintaan rakan sebaya ialah perkara biasa dalam tugasan kumpulan, perumahan bersama dan persatuan. Mereka memerlukan semakan pantas tanpa fasilitator."}}, {"tier": {"en": "Secondary", "ms": "Kedua"}, "who": {"en": "Usrah and youth-group leaders (murabbi), lecturers and student-development staff, community learners", "ms": "Pemimpin usrah dan kumpulan belia (murabbi), pensyarah dan kakitangan pembangunan pelajar, pelajar komuniti"}, "why": {"en": "They guide peers and need discussion material that links tafsir to everyday ethics. It is an awareness resource and does not replace counselling.", "ms": "Mereka membimbing rakan dan memerlukan bahan perbincangan yang mengaitkan tafsir dengan etika harian. Ia sumber kesedaran dan tidak menggantikan kaunseling."}}, {"tier": {"en": "Indirect", "ms": "Tidak langsung"}, "who": {"en": "The friends and course-mates of users; the Islamic studies community", "ms": "Rakan pengguna; komuniti pengajian Islam"}, "why": {"en": "Respectful conversations may follow; the project is an example of turning tafsir into a practical tool and invites expert feedback.", "ms": "Perbualan yang berhemah mungkin menyusul; projek ini contoh menjadikan tafsir sebagai alat praktikal dan mengundang maklum balas pakar."}}], "mechanism": [{"en": "Islamic criteria from four tafsir on Surah al-Hujurat 49:9–10", "ms": "Kriteria Islam daripada empat tafsir tentang Surah al-Hujurat 49:9–10"}, {"en": "Four questions: free? helpful? a right set aside? a fair path?", "ms": "Empat soalan: bebas? bermanfaat? hak diketepikan? ada laluan adil?"}, {"en": "A five-minute structured pause on a story or a real peer situation", "ms": "Jeda tersusun lima minit tentang satu cerita atau situasi rakan sebaya sebenar"}, {"en": "The user names the motive, the real good, any right set aside and a fair route", "ms": "Pengguna menamakan niat, kebaikan sebenar, hak yang diketepikan dan laluan yang adil"}, {"en": "A signpost gives a next step: continue, look again, or do not decide alone", "ms": "Satu petunjuk memberi langkah seterusnya: teruskan, lihat semula, atau jangan putuskan seorang diri"}], "mechNote": {"en": "Each link is an assumption we plan to test. We do not claim that the pause changes behaviour.", "ms": "Setiap pautan ialah andaian yang kami rancang untuk diuji. Kami tidak mendakwa jeda ini mengubah tingkah laku."}, "outputs": [{"en": "Framework: five guiding principles, four questions, three signposts", "ms": "Kerangka: lima prinsip panduan, empat soalan, tiga petunjuk"}, {"en": "Six reflection cards and an A3 flowchart", "ms": "Enam kad refleksi dan carta alir A3"}, {"en": "A1 poster and A5 visitor guide with three invented stories and an answer key", "ms": "Poster A1 dan panduan pelawat A5 dengan tiga cerita rekaan dan kunci jawapan"}, {"en": "Bilingual website with four stories and the original tafsir passages", "ms": "Laman web dwibahasa dengan empat cerita dan petikan tafsir asal"}, {"en": "Evaluation tools: Understanding Check and Expert Review Form", "ms": "Alat penilaian: Semakan Kefahaman dan Borang Semakan Pakar"}], "short": [{"id": "S1", "t": {"en": "Users can explain, in their own words, how genuine self-sacrifice differs from self-neglect.", "ms": "Pengguna boleh menerangkan, dengan kata-kata sendiri, bagaimana pengorbanan diri yang tulen berbeza daripada pengabaian diri."}}, {"id": "S2", "t": {"en": "Users can spot when an essential right is being set aside in a situation.", "ms": "Pengguna boleh mengenal pasti bila hak yang penting diketepikan dalam sesuatu situasi."}}, {"id": "S3", "t": {"en": "Users can name a fairer, respectful way to address the situation.", "ms": "Pengguna boleh menamakan cara yang lebih adil dan berhemah untuk menangani situasi itu."}}, {"id": "S4", "t": {"en": "Users report that they would pause and ask the questions before giving way (self-reported intention only).", "ms": "Pengguna melaporkan bahawa mereka akan berhenti sejenak dan bertanya soalan itu sebelum mengalah (niat yang dilaporkan sendiri sahaja)."}}], "long": [{"en": "More thoughtful decisions about giving way among peers", "ms": "Keputusan yang lebih teliti tentang mengalah dalam kalangan rakan sebaya"}, {"en": "More respectful conversations in usrah, societies and campus groups", "ms": "Perbualan yang lebih berhemah dalam usrah, persatuan dan kumpulan kampus"}, {"en": "A reusable discussion resource for institutions", "ms": "Sumber perbincangan yang boleh digunakan semula oleh institusi"}, {"en": "An example of turning tafsir into practical everyday tools, and a base for validated research", "ms": "Contoh menjadikan tafsir sebagai alat harian yang praktikal, dan asas bagi kajian yang disahkan"}], "longNote": {"en": "Potential contributions only. Nothing here has been measured.", "ms": "Sumbangan berpotensi sahaja. Tiada yang telah diukur."}, "indicators": [{"id": "I1", "for": "S1", "ind": {"en": "Open answer: “How is giving by choice different from losing yourself?” scored 0, 1 or 2 with a simple rubric (2 = mentions at least two of: free and sincere choice, real good, a right set aside, a fair path).", "ms": "Jawapan terbuka: “Apakah beza memberi dengan pilihan daripada kehilangan diri?” dinilai 0, 1 atau 2 dengan rubrik mudah (2 = menyebut sekurang-kurangnya dua daripada: pilihan bebas dan ikhlas, kebaikan sebenar, hak diketepikan, laluan adil)."}, "how": {"en": "Understanding Check, item 1", "ms": "Semakan Kefahaman, item 1"}}, {"id": "I2", "for": "S2", "ind": {"en": "Story C: which question is flagged and why? (2 = Q3 and names health, sleep or the coming exam.)", "ms": "Cerita C: soalan mana yang ditanda dan mengapa? (2 = Q3 dan menyebut kesihatan, tidur atau peperiksaan yang hampir.)"}, "how": {"en": "Understanding Check, item 2", "ms": "Semakan Kefahaman, item 2"}}, {"id": "I3", "for": "S3", "ind": {"en": "Story C: name one fair, respectful step Aina could take. (2 = a direct or third-party conversation or a fair limit; 1 = vague; 0 = keeps covering.)", "ms": "Cerita C: nyatakan satu langkah adil dan berhemah yang boleh diambil Aina. (2 = perbualan terus atau melalui pihak ketiga atau had yang adil; 1 = kabur; 0 = terus menampung.)"}, "how": {"en": "Understanding Check, item 3", "ms": "Semakan Kefahaman, item 3"}}, {"id": "I4", "for": "S4", "ind": {"en": "Before-and-after clarity rating (1 to 5) given after use, and “which question would you ask first?”.", "ms": "Penilaian kejelasan sebelum dan selepas (1 hingga 5) yang diberi selepas penggunaan, dan “soalan mana yang akan anda tanya dahulu?”."}, "how": {"en": "Understanding Check, items 4 and 5", "ms": "Semakan Kefahaman, item 4 dan 5"}}, {"id": "I5", "for": "Objective 2", "ind": {"en": "Usability: can a visitor finish one story unaided in about five minutes? Which words were unclear?", "ms": "Kebolehgunaan: bolehkah pelawat menyiapkan satu cerita tanpa bantuan dalam kira-kira lima minit? Perkataan mana yang tidak jelas?"}, "how": {"en": "Team observation and Understanding Check, item 6", "ms": "Pemerhatian pasukan dan Semakan Kefahaman, item 6"}}, {"id": "I6", "for": "Objective 1", "ind": {"en": "Expert ratings (1 to 5) on fidelity of the questions to the tafsir-based principles, clarity, safety of wording and the flag rule, with comments.", "ms": "Penilaian pakar (1 hingga 5) tentang kesetiaan soalan kepada prinsip berasaskan tafsir, kejelasan, keselamatan perkataan dan peraturan bendera, dengan komen."}, "how": {"en": "Expert Review Form", "ms": "Borang Semakan Pakar"}}], "rule": {"en": "Working rule for our own decisions (not a claim): if more than half of the participants misread an item, we revise its wording and check again. We report counts and comments only and do not generalise beyond the group.", "ms": "Peraturan kerja untuk keputusan kami sendiri (bukan dakwaan): jika lebih separuh peserta tersalah baca sesuatu item, kami menyemak semula perkataannya dan menguji lagi. Kami melaporkan bilangan dan komen sahaja dan tidak membuat generalisasi di luar kumpulan itu."}, "ethics": {"en": "Anonymous and voluntary. Invented stories only, so nobody shares a personal situation. No names or health information. Approval from the supervisor or faculty before use with students. Paper forms kept securely and reported in aggregate.", "ms": "Tanpa nama dan secara sukarela. Cerita rekaan sahaja, jadi tiada sesiapa berkongsi situasi peribadi. Tiada nama atau maklumat kesihatan. Kelulusan penyelia atau fakulti sebelum digunakan dengan pelajar. Borang kertas disimpan dengan selamat dan dilaporkan secara agregat."}, "status": {"planned": {"en": "Expert review of wording and tafsir links. Comprehension check with 8 to 12 students using invented scenarios.", "ms": "Semakan pakar terhadap perkataan dan pautan tafsir. Semakan kefahaman dengan 8 hingga 12 pelajar menggunakan senario rekaan."}, "notYet": {"en": "Any effect on understanding or behaviour. User testing. Expert validation. Effectiveness.", "ms": "Sebarang kesan pada kefahaman atau tingkah laku. Ujian pengguna. Pengesahan pakar. Keberkesanan."}}, "phases": [{"en": "Now: tools ready; use at the exhibition only if the organisers allow, with a small voluntary sample", "ms": "Sekarang: alat sedia; gunakan di pameran hanya jika penganjur membenarkan, dengan sampel kecil secara sukarela"}, {"en": "Next: expert review; revise wording", "ms": "Seterusnya: semakan pakar; ubah perkataan"}, {"en": "Then: comprehension check with 8 to 12 students; revise", "ms": "Kemudian: semakan kefahaman dengan 8 hingga 12 pelajar; ubah"}, {"en": "Later: small pilot in usrah or student groups with approval; decide whether wider evaluation is justified", "ms": "Kemudian lagi: projek perintis kecil dalam usrah atau kumpulan pelajar dengan kelulusan; putuskan sama ada penilaian lebih luas wajar"}]};
  function renderImpact() {
    const host = $('#impact'); if (!host) return;
    const li = (arr) => '<ul>' + arr.map((x) => `<li>${esc(L(x))}</li>`).join('') + '</ul>';
    const ben = IMP.beneficiaries.map((b, i) => `<article class="imb t${i}"><span class="imt">${esc(L(b.tier))}</span><h4>${esc(L(b.who))}</h4><p>${esc(L(b.why))}</p></article>`).join('');
    const mech = IMP.mechanism.map((m, i) => `<li><span class="mn">${i + 1}</span><span>${esc(L(m))}</span></li>`).join('');
    const rows = IMP.indicators.map((x) => `<tr><th scope="row">${x.id}</th><td>${esc(L(x.ind))}</td><td>${esc(lang === 'ms' ? x.for.replace('Objective', 'Objektif') : x.for)}</td><td>${esc(L(x.how))}</td></tr>`).join('');
    host.innerHTML = `
      <div class="im-top"><div class="im-prob"><span class="evtag">${T('im_t_prob')}</span><h3>${T('im_prob_h')}</h3><p>${esc(L(IMP.problem))}</p></div>
        <div class="im-obj"><h3>${T('im_obj_h')}</h3><ol>${IMP.objectives.map((o) => `<li>${esc(L(o))}</li>`).join('')}</ol></div></div>
      <h3 class="sub-h">${T('im_ben_h')}</h3><div class="im-ben">${ben}</div>
      <h3 class="sub-h">${T('im_mech_h')}</h3><ol class="im-mech">${mech}</ol><p class="sub-note">${esc(L(IMP.mechNote))}</p>
      <h3 class="sub-h">${T('im_chg_h')}</h3>
      <div class="im-cols">
        <div class="imc c1"><h4>${T('im_out_h')}</h4>${li(IMP.outputs)}</div>
        <div class="imc c2"><h4>${T('im_short_h')}</h4><ul>${IMP.short.map((s) => `<li><b>${s.id}</b> ${esc(L(s.t))}</li>`).join('')}</ul></div>
        <div class="imc c3"><h4>${T('im_long_h')}</h4>${li(IMP.long)}<p class="imn">${esc(L(IMP.longNote))}</p></div>
      </div>
      <h3 class="sub-h">${T('im_know_h')}</h3><p class="sub-note">${T('im_know_p')}</p>
      <div class="im-tw"><table class="im-t"><thead><tr><th>#</th><th>${T('im_col_ind')}</th><th>${T('im_col_for')}</th><th>${T('im_col_how')}</th></tr></thead><tbody>${rows}</tbody></table></div>
      <div class="im-two"><div class="im-box"><h4>${T('im_rule_h')}</h4><p>${esc(L(IMP.rule))}</p><p>${esc(L(IMP.ethics))}</p></div>
        <div class="im-box"><h4>${T('im_phase_h')}</h4><ol>${IMP.phases.map((p) => `<li>${esc(L(p))}</li>`).join('')}</ol></div></div>
      <h3 class="sub-h">${T('im_ev_h')}</h3>
      <div class="im-status">
        <div class="ims a"><h4>${T('im_ev_a')}</h4><ul><li>${T('im_ev_a1')}</li><li>${T('im_ev_a2')}</li><li>${T('im_ev_a3')}</li></ul></div>
        <div class="ims b"><h4>${T('im_ev_b')}</h4><p>${esc(L(IMP.status.planned))}</p></div>
        <div class="ims c"><h4>${T('im_ev_c')}</h4><p><b>${T('im_exp')}</b> S1 to S4 (${T('im_ev_see')}).</p><p><b>${T('im_t_not')}:</b> ${esc(L(IMP.status.notYet))}</p></div>
      </div>
      <div class="notice">${T('im_note')}</div>`;
  }
  function renderEvidence() {
    const host = $('#evidence'); const E = window.IQ_EVIDENCE; if (!host || !E) return;
    const S = E.SOURCES, P = E.PASSAGES;
    const legend = `<h3 class="sub-h">${T('ev_legend_h')}</h3><div class="ev-legend">
      <div class="l1"><span class="evtag">${T('ev_l1')} <span lang="ar" dir="rtl">النص الأصلي</span></span><p>${T('ev_l1d')}</p></div>
      <div class="l2"><span class="evtag">${T('ev_l2')}</span><p>${T('ev_l2d')}</p></div>
      <div class="l3"><span class="evtag">${T('ev_l3')}</span><p>${T('ev_l3d')}</p></div></div>
      <div class="notice soft">${T('ev_note')}</div>`;
    const matrix = `<h3 class="sub-h" style="margin-top:40px">${T('ev_matrix_h')}</h3><p class="sub-note">${T('ev_matrix_p')}</p>
      <div class="ev-matrix"><table><thead><tr><th scope="col">${T('ev_col_p')}</th>${S.map((s) => `<th scope="col" class="${s.cls}"><span lang="ar" dir="rtl">${s.ar}</span><small>${esc(L(s.name))}</small></th>`).join('')}</tr></thead><tbody>
      ${D.PRINCIPLES.map((pr) => `<tr><th scope="row"><span class="pn">${pr.n}</span>${esc(L(pr.name))}</th>${S.map((s) => {
        const ps = P.filter((p) => p.src === s.id && p.pr.includes(pr.n));
        return `<td>${ps.length ? ps.map((p) => `<button type="button" class="evchip ${s.cls}" data-evjump="${p.id}" aria-label="${esc(L(s.name))} ${esc(PG[p.id])}">${esc(PG[p.id])}</button>`).join('') : '<span class="none" aria-label="–">–</span>'}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table></div>`;
    const tabs = `<div class="ev-tabs" role="tablist" aria-label="${T('ev_tabs')}">${S.map((s) => `<button type="button" role="tab" id="evtab-${s.id}" class="evtab ${s.cls}" data-evtab="${s.id}" aria-selected="${!evAll && evSrc === s.id}" aria-controls="evpanel-${s.id}" tabindex="${evSrc === s.id ? 0 : -1}"><span class="ar" lang="ar" dir="rtl">${s.ar}</span><b>${esc(L(s.name))}</b><small><span lang="ar" dir="rtl">${s.bookAr}</span></small></button>`).join('')}</div>
      <button type="button" class="evall" data-evall aria-pressed="${evAll}">${evAll ? T('ev_one') : T('ev_all')}</button>`;
    const panels = S.map((s) => {
      const show = evAll || evSrc === s.id;
      return `<div class="evpanel ${s.cls}" role="tabpanel" id="evpanel-${s.id}" aria-labelledby="evtab-${s.id}" ${show ? '' : 'hidden'}>
        <div class="evsrc"><div class="evsrc-h"><span class="ar" lang="ar" dir="rtl">${s.bookAr}</span><h4>${esc(s.book)} · ${esc(L(s.name))}</h4></div>
          <dl><dt>${T('ev_meta_author')}</dt><dd>${esc(L(s.author))}</dd><dt>${T('ev_meta_edition')}</dt><dd>${esc(L(s.edition))}</dd><dt>${T('ev_meta_pages')}</dt><dd>${esc(L(s.pages))}</dd></dl>
          <p class="evver ${s.verify}">${s.verify === 'pdf' ? T('ev_v_pdf') : T('ev_v_text')}</p></div>
        ${P.filter((p) => p.src === s.id).map((p) => evPassage(p, S)).join('')}</div>`;
    }).join('');
    host.innerHTML = legend + matrix + `<h3 class="sub-h" style="margin-top:44px">${T('ev_tabs')}</h3>` + tabs + panels + `<div class="notice" style="margin-top:8px">${T('ev_boundary')}</div>`;
  }
  const evHost = $('#evidence');
  if (evHost) {
    evHost.addEventListener('click', (e) => {
      const t = e.target.closest('[data-evtab]'), a = e.target.closest('[data-evall]'), j = e.target.closest('[data-evjump]');
      if (t) { evSrc = t.dataset.evtab; evAll = false; renderEvidence(); const nt = $('#evtab-' + evSrc); if (nt) nt.focus({ preventScroll: true }); }
      else if (a) { evAll = !evAll; renderEvidence(); const na = $('[data-evall]'); if (na) na.focus({ preventScroll: true }); }
      else if (j) {
        const p = window.IQ_EVIDENCE.PASSAGES.find((x) => x.id === j.dataset.evjump); if (!p) return;
        evSrc = p.src; renderEvidence();
        const el = $('#ev-' + p.id); if (el) { el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); el.focus({ preventScroll: true }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 2200); }
      }
    });
    evHost.addEventListener('keydown', (e) => {
      const t = e.target.closest('[data-evtab]'); if (!t || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      const ids = window.IQ_EVIDENCE.SOURCES.map((s) => s.id); let i = ids.indexOf(t.dataset.evtab);
      const rtl = false; i = e.key === 'Home' ? 0 : e.key === 'End' ? ids.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + ids.length) % ids.length;
      e.preventDefault(); evSrc = ids[i]; evAll = false; renderEvidence(); const nt = $('#evtab-' + evSrc); if (nt) nt.focus({ preventScroll: true });
    });
  }

  /* ---------- nav and language events ---------- */
  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? T('menu_close') : T('menu_open'));
  });
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', T('menu_open')); } });
  $('.lang').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-lang]'); if (!b || b.dataset.lang === lang) return;
    setLang(b.dataset.lang);
  });
  function setLang(l) {
    lang = l; try { localStorage.setItem('islahq-lang', l); } catch (e) { /* ignore */ }
    applyStatic(); renderFramework(); render();
  }
  $('#qgrid').addEventListener('click', (e) => {
    const b = e.target.closest('.fcard'); if (!b) return;
    const i = +b.dataset.flip, on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on); on ? flipped.add(i) : flipped.delete(i);
  });
  $('#explorer').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ex]'); if (!b) return;
    const i = +b.dataset.ex; ex[i] = !ex[i]; renderExplorer(); const nb = $(`[data-ex="${i}"]`); if (nb) nb.focus({ preventScroll: true });
  });

  /* ---------- interactive reflection app ---------- */
  const app = $('#app'), pathEl = $('#appPath');
  const THUMB = { A: 'A2', B: 'B2', C: 'C3', D: 'D4' };
  const state = { sc: null, view: 'pick', q: 0, ans: [null, null, null, null], replay: 0, anim: true };
  const scenario = () => D.SCENARIOS.find((s) => s.id === state.sc);
  const setPath = () => {
    const keys = ['pick', 'story', 'quiz', 'result'];
    pathEl.innerHTML = I[lang].steps.map((s, i) => `<span class="${keys[i] === state.view ? 'on' : ''}">${i + 1}. ${s}</span>`).join(' › ');
  };
  function go(view, opts) {
    state.view = view; render();
    if (!(opts && opts.noScroll)) {
      const top = $('#cuba').getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    }
    const h = $('.view-h', app); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  function bubbles(list, i) {
    return (list || []).map((b, j) =>
      `<div class="bubble ${b.kind === 'think' ? 'think' : ''}" data-tail="${b.tail}" style="left:${b.x}%;top:${b.y}%;max-width:${b.w}%;--i:${i};--j:${j}">${esc(L(b.text))}</div>`).join('');
  }
  const facts = (s) => s.facts.map((f) => `<span class="chip">${esc(L(f))}</span>`).join('');

  function renderPick() {
    return `<h3 class="view-h">${T('pick_h')}</h3><p>${T('pick_p')}</p>
      <div class="picker">${D.SCENARIOS.map((s) => `
        <button class="scard ${s.accent}" data-pick="${s.id}">
          <div class="thumb">${A.SCENES[THUMB[s.id]]()}</div>
          <div class="info"><span class="lbl">${T('story_word')} ${s.letter}${s.id === 'D' ? ' · ' + T('extra') : ''}</span><h3>${esc(L(s.title))}</h3><p>${esc(L(s.blurb))}</p><span class="go">${T('read')}</span></div>
        </button>`).join('')}</div>
      <p class="privacy">${T('privacy')}</p>`;
  }
  function renderStory() {
    const s = scenario(), three = s.panels.length === 3 ? ' three' : '';
    return `<div class="story-head"><div><span class="tag">${T('story_word')} ${s.letter}</span><h3 class="view-h" style="margin-top:8px">${esc(L(s.title))}</h3><div class="src">${esc(L(s.source))}</div></div>
        <button class="btn ghost sm" data-act="pick">${T('back_pick')}</button></div>
      <p class="story-text">${esc(L(s.story))}</p>
      <div class="chips" aria-label="${T('facts_label')}">${facts(s)}</div>
      <div class="comic${three}" data-replay="${state.replay}">${s.panels.map((p, i) => `
        <figure class="panel ${s.accent}" style="--i:${i}">
          <div class="art">${A.SCENES[p.art]()}${bubbles(p.bubbles, i)}</div>
          <figcaption><i>${i + 1}</i>${esc(L(p.cap))}</figcaption>
        </figure>`).join('')}</div>
      <div class="story-actions">
        <button class="btn coral" data-act="start">${T('start_q')}</button>
        <button class="btn ghost sm replay" data-act="replay">${T('replay')}</button>
      </div>`;
  }
  function stepper() {
    let h = `<div class="stepper" role="group" aria-label="${T('step_group')}">`;
    for (let i = 0; i < 4; i++) {
      const a = state.ans[i];
      const cls = ['st', a ? 'done ' + a.toLowerCase() : '', i === state.q ? 'now' : ''].join(' ');
      const can = a !== null || i === state.q || state.ans.slice(0, i).every((x) => x !== null);
      h += `<button class="${cls}" data-jump="${i}" ${can ? '' : 'disabled'} aria-label="${T('q_aria', { n: i + 1 })}${a ? T('q_ans', { a }) : ''}${i === state.q ? T('q_cur') : ''}" ${i === state.q ? 'aria-current="step"' : ''}>${a || i + 1}</button>`;
      if (i < 3) h += `<span class="bar ${state.ans[i] ? 'fill' : ''}"></span>`;
    }
    return h + '</div>';
  }
  function renderQuiz() {
    const s = scenario(), q = D.QUESTIONS[state.q], cur = state.ans[state.q], last = state.q === 3;
    const all = state.ans.every((x) => x !== null);
    return `<div class="story-head"><div><span class="tag">${T('story_word')} ${s.letter}: ${esc(L(s.title))}</span></div>
        <button class="btn ghost sm" data-act="story">${T('back_story')}</button></div>
      <div class="progress-t" aria-live="polite">${T('progress', { n: q.n, k: state.ans.filter(Boolean).length })}</div>
      ${stepper()}
      <details class="recap"><summary>${T('recap')}</summary><div class="rc"><p>${esc(L(s.story))}</p><div class="chips" style="margin:0">${facts(s)}</div></div></details>
      <div class="qcard" ${state.anim ? '' : 'style="animation:none"'}>
        <header><span class="n">${q.n}</span><span class="qh"><span>${esc(L(q.label))}</span><i class="plainq">${esc(L(q.plain))}</i></span><span class="ic">${A.icons[q.icon]}</span></header>
        <div class="qb">
          <div class="fromp">${T('from_p')} ${q.from.join(' + ')}</div>
          <h3 class="view-h qtxt" id="qtxt">${esc(L(q.q))}</h3>
          <div class="opts" role="radiogroup" aria-labelledby="qtxt">
            <button class="opt a" role="radio" aria-checked="${cur === 'A'}" data-ans="A"><span class="l">A</span><span class="tt"><b>${T('noflag')}</b>${esc(L(q.a))}</span></button>
            <button class="opt b" role="radio" aria-checked="${cur === 'B'}" data-ans="B"><span class="l">B</span><span class="tt"><b>${T('oneflag')}</b>${esc(L(q.b))}</span></button>
          </div>
          <div class="qnav">
            <button class="btn ghost" data-act="prev" ${state.q === 0 ? 'disabled' : ''}>${T('prev')}</button>
            ${last ? `<button class="btn coral" data-act="finish" ${all ? '' : 'disabled'}>${T('finish')}</button>`
                   : `<button class="btn" data-act="next" ${cur ? '' : 'disabled'}>${T('next')}</button>`}
          </div>
          <p class="keys">${T('keys')}</p>
        </div>
      </div>`;
  }
  function renderResult() {
    const s = scenario(), r = D.evaluate(state.ans), sp = D.SIGNPOSTS[r.level];
    const rows = D.QUESTIONS.map((q, i) => `<div class="ans-row"><span class="n">${q.n}</span><span class="lb">${esc(L(q.label))}</span>
        <span class="v ${state.ans[i].toLowerCase()}">${state.ans[i] === 'B' ? T('b_chip') : T('a_chip')}</span>
        ${state.ans[i] === 'B' ? `<button class="back" data-back="${i}">${T('review')}</button>` : ''}</div>`).join('');
    const q3 = r.flags.includes(2), two = r.count >= 2, one = r.count === 1;
    const flow = `<ul class="flow">
        <li class="count"><span>${T('count_flags')}</span><span class="yn">${r.count}</span></li>
        <li class="${q3 ? 'hit' : ''}"><span>${T('q3_flag')}</span><span class="yn">${q3 ? T('yes_red') : T('no')}</span></li>
        <li class="${q3 ? 'off' : (two ? 'hit' : '')}"><span>${T('two_more')}</span><span class="yn">${q3 ? '–' : two ? T('yes_red') : T('no')}</span></li>
        <li class="${q3 || two ? 'off' : 'hit'}"><span>${T('exactly_one')}</span><span class="yn">${q3 || two ? '–' : one ? T('yes_amber') : T('no_green')}</span></li>
      </ul>`;
    const same = state.ans.every((a, i) => a === s.key[i]);
    const diffs = state.ans.map((a, i) => (a !== s.key[i] ? 'Q' + (i + 1) : null)).filter(Boolean);
    const kSp = D.SIGNPOSTS[D.evaluate(s.key).level];
    const talk = `<ul><li>${L(D.TALK[0])}</li>${s.talk ? `<li>${L(D.TALK[1])}</li>` : ''}<li>${L(D.TALK[2])}</li></ul>`;
    return `<div class="result">
      <div class="story-head"><div><span class="tag">${T('story_word')} ${s.letter}: ${esc(L(s.title))}</span></div></div>
      <h3 class="view-h">${T('res_h')}</h3>
      <div class="signpost ${sp.cls}" role="status">
        <div class="ic">${A.icons[sp.icon]}</div>
        <div><div class="lab">${T('sp_word')} ${esc(L(sp.short)).toUpperCase()}</div><h3>${esc(L(sp.title))}</h3><div class="rule">${esc(L(sp.rule))} · ${T('you_got', { n: r.count })}${r.count ? ' (' + r.flags.map((i) => 'Q' + (i + 1)).join(', ') + ')' : ''}</div><p>${esc(L(sp.text))}</p></div>
      </div>
      <div class="res-grid">
        <div class="res-card"><h4>${T('your_ans')}</h4>${rows}</div>
        <div class="res-card"><h4>${T('flow_h')}</h4>${flow}</div>
      </div>
      <div class="res-grid">
        <div class="res-card key-box"><details><summary>${T('key_h')}</summary>
          <div class="kr">${s.key.map((k, i) => `<span class="kchip ${k.toLowerCase()}">Q${i + 1}: ${k}</span>`).join('')}<span class="kchip">${esc(L(kSp.short))}</span></div>
          <p>${same ? T('key_same') : T('key_diff', { d: diffs.join(', ') })}</p>
          <p style="margin:0">${esc(L(s.keyNote))}</p></details></div>
        <div class="res-card talk"><h4>${T('talk_h')}</h4>${talk}</div>
      </div>
      <div class="res-actions">
        <button class="btn" data-act="edit">${T('edit')}</button>
        <button class="btn coral" data-act="restart">${T('restart')}</button>
        <button class="btn ghost" data-act="pick">${T('other')}</button>
      </div>
      <p class="privacy">${T('res_note')}</p>
    </div>`;
  }
  function render() {
    setPath();
    app.innerHTML = state.view === 'pick' ? renderPick() : state.view === 'story' ? renderStory() : state.view === 'quiz' ? renderQuiz() : renderResult();
  }
  function answer(v) {
    state.ans[state.q] = v; state.anim = false; render(); state.anim = true;
    const h = $('.opt[aria-checked="true"]', app); if (h) h.focus({ preventScroll: true });
  }
  const focusQ = () => { const h = $('.view-h', app); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } };
  function nextQ() { if (state.ans[state.q] && state.q < 3) { state.q++; render(); focusQ(); } }
  function prevQ() { if (state.q > 0) { state.q--; render(); focusQ(); } }

  app.addEventListener('click', (e) => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.pick) { state.sc = t.dataset.pick; state.ans = [null, null, null, null]; state.q = 0; state.replay++; return go('story'); }
    if (t.dataset.ans) return answer(t.dataset.ans);
    if (t.dataset.jump !== undefined) { state.q = +t.dataset.jump; render(); return focusQ(); }
    if (t.dataset.back !== undefined) { state.q = +t.dataset.back; return go('quiz'); }
    switch (t.dataset.act) {
      case 'pick': state.sc = null; return go('pick');
      case 'story': return go('story');
      case 'start': state.q = 0; return go('quiz');
      case 'replay': state.replay++; render(); return;
      case 'next': return nextQ();
      case 'prev': return prevQ();
      case 'finish': if (state.ans.every(Boolean)) return go('result'); return;
      case 'edit': state.q = 0; return go('quiz');
      case 'restart': state.ans = [null, null, null, null]; state.q = 0; state.replay++; return go('story');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (state.view !== 'quiz' || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target.tagName || '').toLowerCase(); if (tag === 'input' || tag === 'textarea') return;
    const k = e.key.toLowerCase();
    if (k === 'a' || k === 'b') { e.preventDefault(); answer(k.toUpperCase()); }
    else if (e.key === 'ArrowRight') { if (state.q === 3 && state.ans.every(Boolean)) go('result'); else nextQ(); }
    else if (e.key === 'ArrowLeft') prevQ();
  });

  applyStatic(); renderFramework(); render();
})();