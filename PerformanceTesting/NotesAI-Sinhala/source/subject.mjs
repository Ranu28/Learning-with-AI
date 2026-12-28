// Settings for the Performance Testing website. The options are explained in tools/README.md.
const times = n => [...Array(n).keys()];
const COLOUR = { leaf: "#2C7556", sky: "#2F6FA3", red: "#BF3822", sun: "#B96F0C" };
const SHAPES = {
  "smoke-testing": ["leaf", [[0, 0], [.05, .09], [.95, .09], [1, 0]]],
  "load-testing": ["sky", [[0, 0], [.2, .7], [.8, .7], [1, 0]]],
  "stress-testing": ["sun", [[0, 0], [.15, .7], [.3, .7], [.45, .95], [.6, .95], [.72, 1.15], [.86, 1.15], [1, 0]]],
  "spike-testing": ["red", [[0, .2], [.35, .2], [.4, 1.25], [.55, 1.25], [.6, .2], [1, .2]]],
  "soak-testing-endurance-testing": ["sky", [[0, 0], [.05, .55], [.96, .55], [1, 0]]],
  "breakpoint-testing": ["red", [[0, 0], [.93, 1.3]]],
  "volume-testing": ["leaf"],
  "scalability-testing": ["sky"]
};

function miniChart(id, width, height) {
  const [name, points] = SHAPES[id], colour = COLOUR[name], xy = ([x, y]) => `${(4 + x * 120).toFixed(1)},${(66 - y / 1.4 * 62).toFixed(1)}`;
  let body = `<path d="M4 4V66H124" fill="none" stroke="#B4C2B9" stroke-width="2"/>`;
  if (points) body += `<path d="M4 35H124" stroke="#7F938A" stroke-width="1.5" stroke-dasharray="4 4"/><polygon points="${points.map(xy).join(" ")} ${xy([points.at(-1)[0], 0])} ${xy([points[0][0], 0])}" fill="${colour}" opacity=".16"/><polyline points="${points.map(xy).join(" ")}" fill="none" stroke="${colour}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  else if (id === "volume-testing") body += [.12, .25, .42, .62, .88, 1.2].map((v, i) => `<rect x="${9 + i * 19}" y="${66 - v / 1.4 * 62}" width="13" height="${v / 1.4 * 62}" fill="${colour}" opacity=".5"/>`).join("") + `<path d="M4 50H124" stroke="${COLOUR.sky}" stroke-width="3.5"/>`;
  else body += times(4).map(i => times(i + 1).map(j => `<rect x="${10 + i * 30}" y="${59 - j * 7}" width="18" height="5" fill="#7F938A"/>`).join("")).join("") + `<path d="M4 50H34V37H64V24H94V11H124" fill="none" stroke="${colour}" stroke-width="3.5"/>`;
  if (id === "breakpoint-testing") body += `<path d="M108 1l15 15m0-15l-15 15" stroke="${colour}" stroke-width="3.5"/>`;
  return `<svg class="mini" viewBox="0 0 128 72" width="${width}" height="${height}" aria-hidden="true">${body}</svg>`;
}

export default ({ line, dashes, dot, block }) => ({
  name: "Performance Testing",
  area: "Testing",
  summary: "සෙනඟ වැඩි වෙලාවටත් system එකක් වේගෙන්, හොඳට වැඩ කරනවද කියලා බලන හැටි ඉගෙන ගන්න. මුලින්ම මූලික කරුණු, ඊට පස්සේ ඔබේම tests.",
  description: "Performance testing ගැන සරල සිංහලෙන් ලියපු පාඩම්. ඇත්තටම වුණු සිද්ධි, පින්තූර, කෙටි වීඩියෝ සහ k6 එක්ක ඔබටම කරන්න පුළුවන් tests එක්ක.",
  intro: "අලුතින්ම පටන් ගන්න අයට, සරල සිංහලෙන් ලියපු පාඩම්. ඇත්තටම වුණු සිද්ධිත්, පින්තූරත්, කෙටි වීඩියෝත් තියෙනවා. 1 වෙනි කොටසේ මූලික කරුණු තියෙනවා. 2 වෙනි කොටසේදී ඔබේම පරිගණකයේ පොඩි තේ කඩයක වෙබ් අඩවියක් test කරනවා.",
  partTitles: { 1: "මූලික කරුණු", 2: "k6 එක්ක පළවෙනි tests" },
  about: [
    "හැම සිද්ධියකටම මූලාශ්‍රයක් තියෙනවා. \"ඉගෙන ගන්න දේ\" කියන කොටස ලිව්වේ මේ පාඩම්වලටයි. ඒවා සමාගම් කියපු දේවල් නෙවෙයි.",
    "1 වෙනි කොටසේ charts වල තියෙන්නේ අදහස් පැහැදිලි කරන්න පරිගණකයෙන් හදපු ගණන්, නැත්නම් උදාහරණ ගණන්. ඒවා මේ සමාගම්වලින් ගත්ත මිනුම් නෙවෙයි.",
    "2 වෙනි කොටසේ ප්‍රතිඵල ඇත්තයි. අපි හැම test එකක්ම 2026 දෙසැම්බර් 28 වෙනිදා, k6 2.4.0 සහ පුහුණු කඩේ එක්ක Windows laptop එකක run කළා.",
    "Practice files ඔක්කොම [GitHub එකේ](https://github.com/Ranu28/Learning-with-AI/tree/main/PerformanceTesting/practice) තියෙනවා."
  ],
  ticks: "ptn-",
  map: {
    path: [[0, 97.5], [25.8, 15], [77.9, 15], [100, 98]],
    points: [[7, 75, "r"], [15, 49.5, "r"], [23, 24, "r"], [41, 15, "c"], [53, 15, "c"], [65, 15, "c"], [83.5, 36, "l"], [92, 68, "l"]]
  },
  progress: "M0 34L160 5H840L1000 34Z",
  doneWell: /hotstar|shopify|හිතාමතා/,
  caseStudy: /^google-(පිටුවක|සහ)|amazon-ec2/,
  topics: {
    1: {
      short: "මේක මොකක්ද?",
      art: block(10, 45, 80, 70, 0, "soft", 12) + times(3).map(i => dot(130 + i * 50, 80, 18, i + 1)).join("") + block(10, 185, 80, 70, 2, "soft", 12) + times(10).map(i => dot(130 + i * 50, 220, 18, i + 3)).join(""),
      videos: [{ id: "why-queues-grow", after: "සරල-අදහස", poster: 30 }],
      watch: [["x2pfcoCVchk", "Performance Testing Tutorial For Beginners (2025)", "Populosoft Europe, විනාඩි 63. කියවනවට වඩා අහන්න කැමති අයට, මුල ඉඳන්ම උගන්වන දිග වීඩියෝවක් (ඉංග්‍රීසි)."]]
    },
    2: {
      short: "වැදගත් මිනුම්",
      art: line("M20 270 C70 270 80 40 130 40 C185 40 185 225 260 250 C340 268 460 268 590 270") + line("M130 270V70", 3, "dim") + line("M430 270V110", 4, "dim") + dot(430, 110, 14, 14),
      videos: [{ id: "average-vs-p95", after: "average-එක-විශ්වාස-කරන්න-බැරි-ඇයි", poster: 46 }],
      watch: [["lJ8ydIuPFeU", "How NOT to Measure Latency, by Gil Tene", "Strange Loop Conference, විනාඩි 43. Percentiles ගැන ප්‍රසිද්ධ කතාවක්. ටිකක් අමාරුයි, ඒ නිසා පස්සේ බලන්න (ඉංග්‍රීසි)."]]
    },
    3: {
      short: "Test වර්ග",
      art: dashes("M10 140H590") + line("M10 270 L90 140 H420 L500 270", 0, "dim") + line("M10 235 H230 L265 35 H345 L380 235 H590", 2),
      videos: [{ id: "eight-test-types", after: "කෙටියෙන්-සසඳලා-බලමු", poster: 82 }],
      watch: [
        ["mFpqrVxxwKc", "Scaling Hotstar.com for 25 million concurrent viewers", "AWS Events, විනාඩි 39. උඩ තියෙන Hotstar උදාහරණය ගැන සම්පූර්ණ කතාව (ඉංග්‍රීසි)."],
        ["JkMXLJrTNrQ", "Testing Types (k6 Office Hours #88)", "k6, විනාඩි 62. Smoke, load, stress, soak, spike සහ breakpoint tests ගැන සාකච්ඡාවක් (ඉංග්‍රීසි)."]
      ]
    },
    4: {
      short: "Workload modelling",
      art: times(4).map(r => times(4).map(k => block(20 + r * 48 + k * 108, 35 + r * 66, k % 2 ? 74 : 40, 34, r * 3 + k, "fill", 7) + (k < 3 ? block(20 + r * 48 + k * 108 + (k % 2 ? 80 : 46), 35 + r * 66, k % 2 ? 24 : 56, 34, r * 3 + k, "soft", 7) : "")).join("")).join(""),
      watch: [["mvd5lC4yOg8", "Little's Law: The Simple Rule Behind Every Queue", "Flowline, විනාඩි 5. Café එකක් උදාහරණයට අරගෙන Little's Law පැහැදිලි කරනවා (ඉංග්‍රීසි)."]]
    },
    5: {
      short: "ඉලක්ක සහ SLA",
      art: dashes("M10 110H590") + [[40, 200], [100, 175], [160, 215], [220, 150], [280, 190], [340, 165], [400, 205], [460, 60], [520, 180]].map(([x, y], i) => dot(x, y, 15, i, y < 110 ? "#FF7A5C" : "fill")).join("") + line("M40 200L100 175L160 215L220 150L280 190L340 165L400 205L460 60L520 180", 0, "dim"),
      watch: [["tEylFyxbDLE", "SLIs, SLOs, SLAs, oh my!", "Google Cloud Tech, විනාඩි 8. Google engineers ලා මේ වචන තුන පැහැදිලි කරනවා (ඉංග්‍රීසි)."]]
    },
    6: {
      short: "කරන පියවර",
      art: line("M130 60 H470 A90 90 0 0 1 470 240 H130 A90 90 0 0 1 130 60") + line("M285 215 L255 240 L285 265", 5) + times(3).map(i => dot(170 + i * 130, 60, 17, i * 2 + 3)).join("") + times(2).map(i => dot(430 - i * 250, 240, 17, i * 2 + 9)).join("")
    },
    7: {
      short: "Bottlenecks හොයමු",
      art: line("M20 270 L220 95 C250 70 280 65 320 65 H590", 0, "dim") + line("M20 255 H230 C300 253 330 235 380 190 L590 20", 2),
      videos: [{ id: "find-the-bottleneck", after: "bottleneck-එකක්-කියන්නේ-මොකක්ද", poster: 24 }],
      watch: [["K9w2cipqfvc", "Performance Analysis: The USE Method", "Brendan Gregg කරපු කතාවක්, විනාඩි 56. Bottlenecks හොයාගන්න පියවරෙන් පියවර ක්‍රමයක්. ටිකක් අමාරුයි (ඉංග්‍රීසි)."]]
    },
    8: {
      short: "කරන වැරදි",
      art: times(3).map(i => line(`M20 ${35 + i * 90} h50 v50 h-50 z`, i, "dim") + line(`M30 ${60 + i * 90} l13 14 l38 -46`, i + 2) + block(125, 48 + i * 90, [330, 250, 390][i], 22, i * 2 + 3, "soft", 11)).join("")
    },

    // Part 2
    9: {
      short: "ලෑස්ති වෙමු",
      art: line("M30 95 L95 150 L30 205") + line("M130 210 H235", 2) + block(310, 45, 270, 210, 3, "soft", 18) + times(10).map(i => { const x = 336 + (i % 5) * 45, y = 105 + Math.floor(i / 5) * 55; return i < 4 ? block(x, y, 34, 34, i + 5, "fill", 6) : line(`M${x} ${y} h34 v34 h-34 z`, i + 3, "dim"); }).join(""),
      watch: [["ghuo8m7AXEM", "How to do Performance Testing with k6", "Alex Hyett, විනාඩි 10. පටන් ගන්න කලින් k6 ගැන ඉක්මන් හැඳින්වීමක් (ඉංග්‍රීසි)."]]
    },
    10: {
      short: "පළවෙනි script එක",
      art: [[30, 55, 70, 0], [115, 55, 190, 1], [65, 110, 250, 2], [65, 165, 160, 1], [30, 220, 70, 0]].map(([x, y, w, k], i) => block(x, y, w, 24, i, k === 1 ? "fill" : "soft", 12)).join("") + line("M478 70 A82 82 0 1 1 402 121", 6) + line("M396 84 L401 124 L441 118", 9),
      videos: [{ id: "one-script-many-users", after: "සරල-අදහස", poster: 68 }],
      watch: [["B-nelaotYeE", "Grafana k6 Tutorial for Beginners: Your First Load Test", "Dmitry Lambert, විනාඩි 6. Script එකක් ලියලා, ප්‍රතිඵලය පේළියෙන් පේළිය කියවනවා. එයා පාවිච්චි කරන්නේ Linux, ඒත් script එක Windows වලත් ඒ විදිහටම වැඩ (ඉංග්‍රීසි)."]]
    },
    11: {
      short: "Smoke test",
      art: times(2).map(i => line(`M20 ${35 + i * 90} h50 v50 h-50 z`, i, "dim") + line(`M30 ${60 + i * 90} l13 14 l38 -46`, i + 2) + block(125, 48 + i * 90, [390, 300][i], 22, i * 2 + 3, "soft", 11)).join("") + line("M20 215 h50 v50 h-50 z", 5, "dim") + dot(45, 240, 19, 7, "#FF7A5C") + block(125, 229, 350, 22, 8, "soft", 11),
      videos: [{ id: "fast-but-wrong", after: "දැන්-කඩේ-අවුල්-කරමු", poster: 41 }],
      watch: [["fT1t4mx5Ado", "Learn k6 Series - E6 - Thresholds", "QAInsights, විනාඩි 7. Pass ද, fail ද කියලා තීරණය කරන නීතිවලට තව උදාහරණ (ඉංග්‍රීසි)."]]
    },
    12: {
      short: "ඇත්තම users",
      art: [4, 4, 4, 2, 1].map((n, c) => times(4).map(j => dot(65 + c * 117, 245 - j * 64, 21, c * 2 + j, j < n ? "fill" : "soft")).join("")).join(""),
      watch: [["OBZ4q6b0Iq0", "k6 Test Data Tutorial - Load Testing", "Learn with RV, විනාඩි 15. හැම virtual user කෙනෙකුටම වෙනස් data දෙන ක්‍රම හතරක් (ඉංග්‍රීසි)."]]
    },
    13: {
      short: "Load test",
      art: dashes("M10 85H590") + line("M20 270 L140 85 H460 L580 270") + times(5).map(i => dot(180 + i * 60, 185, 15, i + 6)).join("") + line("M20 270 H580", 1, "dim"),
      videos: [{ id: "how-many-users", after: "visits-ගාණෙන්-virtual-users-ගාණට", poster: 37 }],
      watch: [["0snxFF6atvU", "smoke testing, load testing, stress testing, and soak testing with K6 - Complete tutorial", "Dev tips by MoHo, විනාඩි 29. එකම project එකක test වර්ග කිහිපයක් කරලා පෙන්වනවා (ඉංග්‍රීසි)."]]
    },
    14: {
      short: "ප්‍රතිඵල",
      art: [38, 44, 50, 58, 66, 76, 88, 104, 126, 172, 226].map((h, i) => block(25 + i * 50, 268 - h, 36, h, i, i === 9 ? "fill" : "soft", 7)).join("") + line("M493 30 V84", 12) + line("M475 64 L493 86 L511 64", 13),
      watch: [["IW7I_vWV93A", "How to analyze load testing results with k6 (k6 Office Hours #47)", "k6, විනාඩි 62. ප්‍රතිඵල පෙන්වන්නයි තේරුම් ගන්නයි පුළුවන් විදිහ ගැන දෙන්නෙක් කතා කරනවා (ඉංග්‍රීසි)."]]
    },
    15: {
      short: "සීමාව",
      art: dashes("M10 78H590") + line("M20 268 H130 V218 H240 V168 H350 V118 H440 L510 38") + dot(510, 38, 17, 9, "#FF7A5C") + times(3).map(i => block(48 + i * 110, 236 - i * 50, 54, 14, i + 3, "soft", 7)).join(""),
      videos: [{ id: "find-the-limit", after: "සීමාව-ගණනය-කරමු", poster: 31 }],
      watch: [["Qly25AWC_5c", "Learn k6 Series - E7 - Scenarios and  Executors", "QAInsights, විනාඩි 17. k6 එකෙන් load එක හදන්න පුළුවන් විදිහ කිහිපය (ඉංග්‍රීසි)."]]
    },
    16: {
      short: "තනියෙන්ම",
      art: line("M300 35 A115 115 0 1 1 185 150") + line("M157 178 L185 146 L217 174", 5) + line("M245 152 L287 196 L365 104", 7) + dot(480, 150, 16, 9) + dot(530, 150, 16, 10) + dot(120, 150, 16, 11, "soft") + dot(70, 150, 16, 12, "soft"),
      watch: [["GzR2Z25-Yqo", "How to add performance testing to CI/CD pipelines using k6 and GitHub Actions", "k6, විනාඩි 10. තනියෙන්ම run වෙන test එකක් මුල ඉඳන් හදනවා. මේක 2021 වීඩියෝවක්, ඒ නිසා සමහර screens දැන් වෙනස් (ඉංග්‍රීසි)."]]
    }
  },

  // Only topic 3 needs this: a small load chart beside each test type, and Purpose next to Characteristics.
  customise($, topic) {
    if (topic.number !== 3) return;
    $("h2").each((_, h) => {
      const id = $(h).attr("id");
      if (!SHAPES[id]) return;
      const labels = $(h).nextUntil("h2").filter((_, e) => e.name === "p" && /^(අරමුණ|ලක්ෂණ)$/.test($(e).text().trim()));
      if (labels.length !== 2) throw new Error(`${id} needs an අරමුණ list and a ලක්ෂණ list`);
      const [a, b] = [labels.eq(0), labels.eq(1)], [al, bl] = [a.next(), b.next()];
      a.before(`<div class="pair"><div>${$.html(a)}${$.html(al)}</div><div>${$.html(b)}${$.html(bl)}</div></div>`);
      [a, al, b, bl].forEach(e => e.remove());
      $(h).replaceWith(`<div class="typehead">${miniChart(id, 128, 72)}${$.html(h)}</div>`);
    });
    $(".table").first().find("tbody tr").each((_, row) => {
      const cell = $(row).children().first(), id = cell.find("a").attr("href").slice(1);
      cell.html(`<span class="typecell">${miniChart(id, 64, 36)}${cell.html()}</span>`);
    });
  }
});
