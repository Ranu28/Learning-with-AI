// Drawings for the System Design videos. Helpers (T, H, R, L, D, ez, cl, mix, rng) are explained in tools/README.md.
const node = (x, y, w, h, text, col, al = 1, z = 28) => { R(x, y, w, h, col, 14, al); text.split("\n").forEach((t, i, a) => T(t, x + w / 2, y + h / 2 + (i - (a.length - 1) / 2) * 34, { z, w: 700, col: "#fff", a: "center", b: "middle", al })); };
const ball = (x, y, r = 13, col = YEL, al = 1) => { D(x, y, r + 2.5, INK, al); D(x, y, r, col, al); };
const along = (pts, t) => { t = cl(t) * (pts.length - 1); const i = Math.min(Math.floor(t), pts.length - 2); return [mix(pts[i][0], pts[i + 1][0], t - i), mix(pts[i][1], pts[i + 1][1], t - i)]; };
const ring = (x, y, w, h, al = 1) => { g.save(); g.globalAlpha *= al; g.strokeStyle = YEL; g.lineWidth = 8; g.beginPath(); g.roundRect(x - 10, y - 10, w + 20, h + 20, 20); g.stroke(); g.restore(); };

V["journey-of-a-request"] = {
  draw(b, u) {
    const N = { phone: [60, 330, 170, 110, "Phone", INK], dns: [60, 125, 170, 90, "DNS", MUTE], lb: [350, 330, 190, 110, "Load\nbalancer", "#C77A12"], a: [670, 330, 190, 110, "App\nserver", SKY], cache: [1010, 160, 190, 110, "Cache", LEAF], db: [1010, 450, 190, 110, "Database", INK] };
    const from = { phone: 0, dns: 1, lb: 2, a: 3, cache: 4, db: 5 }, now = ["phone", "dns", "lb", "a", "cache", "db", "cache", "phone", ""][b];
    [[145, 330, 145, 215, 1], [230, 385, 350, 385, 2], [540, 385, 670, 385, 3], [860, 360, 1010, 215, 4], [860, 410, 1010, 505, 5]].forEach(([x1, y1, x2, y2, s]) => { if (b >= s) L([[x1, y1], [x2, y2]], LINE, 6); });
    const P = { phone: [145, 385], dns: [145, 170], lb: [445, 385], a: [765, 385], cache: [1105, 215], db: [1105, 505] };
    const way = [0, ["phone", "dns", "phone"], ["phone", "lb"], ["lb", "a"], ["a", "cache", "a"], ["a", "db", "a"], ["a", "cache"], ["a", "lb", "phone"], 0][b];
    if (way) { const [x, y] = along(way.map(k => P[k]), ez(u * 1.25)); ball(x, y, 15, b >= 6 || (b === 5 && u > .4) ? "#7FD1A8" : YEL); }
    for (const k in N) { const [x, y, w, h, t, c] = N[k], al = b > from[k] ? 1 : b === from[k] ? cl(u * 5) : 0; if (al) node(x, y, w, h, t, c, al); }
    if (now) { const [x, y, w, h] = N[now]; ring(x, y, w, h, cl(u * 5)); }
    if (b === 0) { const s = 1 + .25 * Math.sin(u * 18) * cl(1 - u); D(145, 385, 70 * s, YEL, .25); T("tap", 260, 392, { z: 30, w: 700, col: MUTE }); }
    if (b === 1) T("photos.example = 203.0.113.7", 270, 178, { z: 30, w: 700, al: cl(u * 3 - .8) });
    if (b === 4) T("not here", 1105, 312, { z: 27, w: 700, col: RED, a: "center", al: cl(u * 4 - 1.8) });
    if (b === 5) T("found it", 1105, 432, { z: 27, w: 700, col: LEAF, a: "center", al: cl(u * 4 - 1.6) });
    if (b >= 6) T("copy saved", 1105, 312, { z: 27, w: 700, col: LEAF, a: "center", al: b > 6 ? 1 : cl(u * 3 - 1.5) });
    if (b >= 7) { const al = b > 7 ? 1 : cl(u * 4 - 2.8); T("photo is here", 145, 482, { z: 27, w: 700, col: LEAF, a: "center", al }); }
    if (b === 8) [["finds", 280, 178], ["shares the work", 445, 482], ["thinks", 765, 482], ["remembers", 1105, 142]].forEach(([t, x, y], i) => T(t, x, y, { z: 25, w: 600, col: MUTE, a: "center", al: cl(u * 5 - i * .6) }));
  }
};

V["how-a-cache-helps"] = {
  init() { const r = rng(8), i = [...Array(100).keys()]; for (let k = 99; k; k--) { const j = Math.floor(r() * (k + 1)); [i[k], i[j]] = [i[j], i[k]]; } this.miss = new Set(i.slice(0, 10)); this.first = i[0]; this.r = [...Array(100)].map(() => [r(), r()]); },
  draw(b, u) {
    const home = i => [85 + (i % 10) * 27, 215 + Math.floor(i / 10) * 27], has = b >= 2, C = [570, 250, 200, 170], DB = [990, 230, 210, 210], ca = b > 2 ? 1 : cl(u * 5);
    T("100 people", 207, 180, { z: 28, w: 700, a: "center" });
    L([[370, 335], [has ? 570 : 990, 335]], LINE, 6); if (has) L([[770, 335], [990, 335]], LINE, 6);
    node(...DB, b >= 6 ? "" : "Database", b === 1 ? RED : INK); if (has) node(...C, b === 3 || b >= 6 ? "" : "Cache", LEAF, ca);
    const card = (x, y, title, price, col) => { T(title, x, y - 38, { z: 28, w: 700, col: "#fff", a: "center" }); R(x - 62, y - 14, 124, 62, "#fff", 10); H(price, x, y + 30, { z: 34, a: "center", col }); };
    let atDb = 0;
    for (let i = 0; i < 100; i++) {
      const [hx, hy] = home(i), miss = this.miss.has(i), off = this.r[i]; let x = hx, y = hy, col = "#B8C5BD", al = b ? 1 : cl(u * 6 - i * .03);
      if (b === 0) col = SKY;
      if (b === 1) { const t = ez(cl(u * 1.7 - off[0] * .6)); x = mix(hx, 975 - off[0] * 60, t); y = mix(hy, 240 + off[1] * 190, t); col = RED; if (t > .95) atDb++; }
      if (b === 2 && i === this.first) { [x, y] = along([[hx, hy], [670, 440], [1095, 460], [670, 440], [hx, hy]], ez(u * 1.15)); col = YEL; }
      if (b === 3 && i === this.first) col = LEAF;
      if (b === 4 && !miss) { const t = cl(u * 2.1 - off[0] * .9), k = t < .5 ? ez(t * 2) : ez(2 - t * 2); x = mix(hx, 550 - off[1] * 26, k); y = mix(hy, 255 + off[1] * 160, k); col = t > .5 ? LEAF : SKY; }
      if (b === 5) { col = LEAF; if (miss) { const t = ez(cl(u * 1.6 - off[0] * .4)); x = mix(hx, 970 - off[0] * 40, t); y = mix(hy, 245 + off[1] * 180, t); if (has && t > .05 && t < .95) y = mix(y, 460, Math.sin(Math.PI * t)); col = RED; if (t > .95) atDb++; } }
      if (b >= 6) col = LEAF;
      if (i === this.first && b === 2) ball(x, y, 12, col); else D(x, y, 10, col, al);
    }
    if (b === 1 || b === 5) { H("" + atDb, 1095, 180, { z: 60, a: "center", col: b === 1 ? RED : LEAF }); T("questions for the database", 1095, 480, { z: 25, w: 600, col: MUTE, a: "center" }); }
    if (b === 4 || b === 5) { H("90", 670, 205, { z: 54, a: "center", col: LEAF, al: b > 4 ? 1 : cl(u * 4 - 2) }); T("answered here", 670, 480, { z: 25, w: 600, col: MUTE, a: "center", al: b > 4 ? 1 : cl(u * 4 - 2) }); }
    if (b === 3) card(670, 340, "Cache", "10", INK);
    if (b >= 6) {
      const fresh = b === 7 && u > .62, changed = b === 7 || u > .3;
      card(1095, 340, "Database", changed ? "12" : "10", INK); card(670, 340, "Cache", fresh ? "12" : "10", changed && !fresh ? RED : INK);
      if (changed && b === 6) T("old price", 670, 465, { z: 29, w: 700, col: RED, a: "center", al: cl(u * 5 - 1.6) });
      if (b === 7) { const k = cl(u / .5); g.save(); g.lineWidth = 12; g.strokeStyle = LINE; g.beginPath(); g.arc(670, 185, 38, 0, 7); g.stroke(); g.strokeStyle = "#C77A12"; g.beginPath(); g.arc(670, 185, 38, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - k)); if (k < 1) g.stroke(); g.restore(); T(fresh ? "fresh again" : "time left", 730, 194, { z: 27, w: 700, col: fresh ? LEAF : MUTE }); if (u > .5 && !fresh) ball(mix(980, 780, (u - .5) / .12), 335, 13); }
    }
  }
};

V["when-copies-disagree"] = {
  draw(b, u) {
    const card = (x, y, w, h, title, name, col, fresh) => { R(x, y, w, h, col, 14); T(title, x + w / 2, y + 42, { z: 27, w: 600, col: "#fff", a: "center" }); H(name, x + w / 2, y + 96, { z: 42, col: fresh ? YEL : "#fff", a: "center" }); };
    if (b === 5 || b === 7) {
      const rows = b === 5 ? [["Profile name", "Old for a moment? No problem.", LEAF], ["Last concert ticket", "Old value? Two people buy it.", RED]] : [["Likes", "Nobody minds", LEAF], ["Profile picture", "Looks odd for a moment", LEAF], ["Money and tickets", "Real damage: must be right", RED]];
      const h = b === 5 ? 160 : 120, gap = b === 5 ? 45 : 28, y0 = b === 5 ? 150 : 135;
      rows.forEach(([a, t, col], i) => { const al = cl(u * 5 - i * (b === 5 ? 2 : .9)), y = y0 + i * (h + gap); R(120, y, 1040, h, "#fff", 16, al); R(120, y, 18, h, col, 6, al); H(a, 175, y + h / 2 - 8, { z: 34, al }); T(t, 175, y + h / 2 + 36, { z: 29, w: 600, col, al }); });
      return;
    }
    const ticket = b === 6, show = i => b > 0 ? 1 : cl(u * 4 - i * .9), arrived = [b > 2 || (b === 2 && u > .42), b > 3];
    L([[240, 335], [480, 335]], LINE, 6); L([[740, 310], [950, 205]], LINE, 6); L([[740, 360], [950, 475]], LINE, 6);
    const sent = b > 1 || (b === 1 && u > .55), val = v => ticket ? "0 left" : v ? "Alex" : "Sam";
    g.save(); g.globalAlpha = show(0); card(480, 265, 260, 135, "Primary", val(sent), INK, sent && !ticket); g.restore();
    g.save(); g.globalAlpha = show(1); card(950, 135, 260, 135, "Replica 1", ticket ? "1 left" : val(arrived[0]), SKY, arrived[0] && !ticket); g.restore();
    g.save(); g.globalAlpha = show(2); card(950, 410, 260, 135, "Replica 2", ticket ? "1 left" : val(arrived[1]), SKY, arrived[1] && !ticket); g.restore();
    const seen = ticket ? (u > .6 ? "0 left" : "?") : b >= 4 ? "Alex" : b === 3 ? (u > .55 ? "Sam" : "...") : b === 0 ? "Sam" : "Alex";
    R(70, 235, 170, 200, INK, 22); R(84, 255, 142, 150, "#fff", 8); H(seen, 155, 346, { z: 38, a: "center", col: b === 3 && u > .55 ? RED : INK }); T("You", 155, 222, { z: 27, w: 700, a: "center" });
    if (b === 1 && u < .58) { const [x, y] = along([[240, 335], [480, 335]], ez(u * 1.8)); ball(x, y, 15); }
    if (b === 2) { const k = u / .42; if (k < 1) ball(mix(740, 950, k), mix(310, 205, k), 14); ball(mix(740, 860, u), mix(360, 427, u), 14); }
    if (b === 3) { ball(mix(860, 900, u), mix(427, 449, u), 14); const p = [[155, 440], [155, 560], [1080, 560], [1080, 548]]; L(p, RED, 5, [12, 10]); const back = u > .28, k = back ? 1 - cl((u - .28) / .26) : cl(u / .28), d = k * 1057, s = [120, 925, 12]; let q = d, i = 0; while (i < 2 && q > s[i]) q -= s[i++]; const t = cl(q / s[i]); if (u < .56) ball(mix(p[i][0], p[i + 1][0], t), mix(p[i][1], p[i + 1][1], t), 14, back ? "#F0A08F" : YEL); }
    if (b === 4) T("All copies agree", 610, 455, { z: 32, w: 700, col: LEAF, a: "center", al: cl(u * 4 - .5) });
    if (ticket) { const k = u < .3 ? u / .3 : 1 - cl((u - .3) / .3); L([[240, 335], [480, 335]], LEAF, 7); if (u < .6) ball(mix(240, 480, k), 335, 15); T("Tickets", 155, 470, { z: 27, w: 700, a: "center", col: MUTE }); T("Sold out. Correct!", 610, 455, { z: 32, w: 700, col: LEAF, a: "center", al: cl(u * 6 - 3.6) }); T("not updated yet", 1080, 305, { z: 26, w: 600, col: RED, a: "center" }); }
  }
};

V["why-a-queue-helps"] = {
  draw(b, u, dur, time) {
    const rush = b >= 1 && b < 6, inRate = b === 0 || b === 6 ? 100 : 600, withQ = b >= 3, Y = 255;
    const clock = b < 3 ? 0 : b === 3 ? u * 20 : b === 4 ? 20 + u * 25 : b === 5 ? 45 + cl(u * 2) * 15 : b === 6 ? 60 + ez(u * 1.15) * 240 : 300;
    const size = s => s <= 60 ? s * 400 : Math.max(0, 24000 - (s - 60) * 100), q = withQ && b < 7 ? size(clock) : 0, later = b === 5 && u > .5, rate = later ? 100 : inRate;
    const stream = (x1, x2, rows, gap, col, speed = 220) => { for (const y of rows) for (let x = x1 + ((time * speed + y * 7) % gap); x < x2; x += gap) D(x, y, 9, col, cl((x - x1) / 20) * cl((x2 - x) / 20)); };
    const busy = rate === 600; const goal = withQ ? 480 : 790;
    stream(60, goal, busy ? [Y - 34, Y, Y + 34] : [Y], busy ? 34 : 68, busy ? RED : SKY);
    if (b === 2) { for (const c of [0, 1]) for (let k = (time * 1.6 + c * .37) % .22; k < 1; k += .22) D(730 - k * 70 - c * 26, Y + 45 + k * 200, 9, RED, 1 - k); T("400 refused every second", 660, 520, { z: 32, w: 700, col: RED, a: "right", al: cl(u * 4) }); }
    if (withQ) {
      const al = b > 3 ? 1 : cl(u * 5); g.save(); g.globalAlpha = al; R(480, Y - 85, 240, 170, "#fff", 14); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(480, Y - 85, 240, 170, 14); g.stroke(); T("Queue", 600, Y - 100, { z: 28, w: 700, a: "center" }); g.restore();
      const n = Math.round((b === 7 ? mix(0, 24000, cl(u * 1.4)) : q) / 24000 * 60); for (let i = 0; i < n; i++) D(702 - Math.floor(i / 6) * 22, Y + 62 - (i % 6) * 25, 9, b === 7 ? RED : YEL);
      stream(720, 790, [Y], 34, LEAF);
    }
    node(790, Y - 60, 190, 120, "Workers", INK); stream(985, 1235, [Y], b === 0 ? 68 : 34, LEAF); 
    T("Arriving per second", 60, 118, { z: 24, col: MUTE }); H("" + rate, 60, 162, { z: 40, col: busy ? RED : INK });
    T("Finished per second", 1000, 118, { z: 24, col: MUTE }); H(b === 0 || (b === 6 && u > .9) ? "100" : "200", 1000, 162, { z: 40, col: LEAF });
    if (withQ) {
      const X = 110, B = 560, W2 = 1060, H2 = 185, px = s => X + s / 330 * W2, py = v => B - v / 27000 * H2, pts = []; for (let s = 0; s <= clock; s += 2) pts.push([px(s), py(size(s))]);
      L([[X, B - H2], [X, B], [X + W2, B]], LINE, 4); T("Orders waiting", X + 14, B - H2 + 16, { z: 23, col: MUTE }); for (const m of [1, 2, 3, 4, 5]) T(m + " min", px(m * 60), B + 26, { z: 20, col: MUTE, a: "center" });
      if (pts.length > 1) L(pts, LEAF, 6);
      if (b < 7) { D(px(clock), py(size(clock)), 11, LEAF); H(Math.round(q / 100) * 100 === 0 ? "0" : (Math.round(q / 100) * 100).toLocaleString("en-US"), px(clock) + 22, py(size(clock)) + 4, { z: 34, col: INK }); }
      else { const e = cl(u * 1.6); L([[px(0), py(0)], [px(68 * e), py(400 * 68 * e)]], RED, 6, [14, 12]); T("a rush that never ends", px(72), py(25200), { z: 29, w: 700, col: RED, al: cl(u * 4 - 1.5) }); }
    }
  }
};
