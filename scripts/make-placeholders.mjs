// Generates the soft, artful stand-ins used until the couple's own photos land
// in /public/story. Run: npm run placeholders
import { mkdirSync, writeFileSync } from "node:fs";

const out = "public/story";
mkdirSync(out, { recursive: true });

const grain = `<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>`;

const defs = (a, b, c) => `
  <defs>
    ${grain}
    <linearGradient id="bg" x1="0" y1="0" x2=".7" y2="1">
      <stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>
    </linearGradient>
    <radialGradient id="glow" cx=".5" cy=".35" r=".65">
      <stop offset="0" stop-color="#fff8ea" stop-opacity=".55"/><stop offset="1" stop-color="#fff8ea" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#8a6428"/><stop offset=".45" stop-color="#e8d2a0"/><stop offset="1" stop-color="#b98a3e"/>
    </linearGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="9"/></filter>
    <filter id="soft2"><feGaussianBlur stdDeviation="22"/></filter>
  </defs>`;

function rose(cx, cy, r, ink = "#7d2b3c", light = "#d79aa0", op = 1) {
  const petals = [
    [0, 0, r, r * 0.82, ink, 0.55],
    [-r * 0.22, -r * 0.12, r * 0.78, r * 0.64, ink, 0.7],
    [r * 0.16, -r * 0.2, r * 0.6, r * 0.52, light, 0.55],
    [-r * 0.1, r * 0.05, r * 0.46, r * 0.42, ink, 0.85],
    [0, 0, r * 0.3, r * 0.26, light, 0.8],
  ];
  return `<g opacity="${op}">${petals
    .map(
      ([dx, dy, rx, ry, fill, o], i) =>
        `<ellipse cx="${(cx + dx).toFixed(1)}" cy="${(cy + dy).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${fill}" opacity="${o}" transform="rotate(${i * 27 - 20} ${(cx + dx).toFixed(1)} ${(cy + dy).toFixed(1)})"/>`,
    )
    .join("")}<path d="M${cx - r * 0.95} ${cy + r * 0.55}c${r * 0.2} ${r * 0.5} ${r * 0.62} ${r * 0.62} ${r * 0.95} ${r * 0.3}" fill="none" stroke="#4c6b4f" stroke-width="${Math.max(1.2, r * 0.09)}" stroke-linecap="round" opacity=".65"/></g>`;
}

function leaves(cx, cy, spread, color = "#5d7a5a", op = 0.6) {
  let out = "";
  for (let i = 0; i < 7; i += 1) {
    const angle = -70 + i * 24;
    out += `<ellipse cx="${cx + Math.cos((angle * Math.PI) / 180) * spread}" cy="${cy + Math.sin((angle * Math.PI) / 180) * spread}" rx="${spread * 0.28}" ry="${spread * 0.12}" fill="${color}" opacity="${op}" transform="rotate(${angle} ${cx + Math.cos((angle * Math.PI) / 180) * spread} ${cy + Math.sin((angle * Math.PI) / 180) * spread})"/>`;
  }
  return out;
}

function bokeh(list) {
  return list
    .map(
      ([cx, cy, r, o]) =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff6e4" opacity="${o}" filter="url(#soft)"/>`,
    )
    .join("");
}

function sparkle(x, y, s, o = 0.7) {
  return `<path d="M${x} ${y - s} C${x + s * 0.16} ${y - s * 0.2} ${x + s * 0.2} ${y - s * 0.16} ${x + s} ${y} C${x + s * 0.2} ${y + s * 0.16} ${x + s * 0.16} ${y + s * 0.2} ${x} ${y + s} C${x - s * 0.16} ${y + s * 0.2} ${x - s * 0.2} ${y + s * 0.16} ${x - s} ${y} C${x - s * 0.2} ${y - s * 0.16} ${x - s * 0.16} ${y - s * 0.2} ${x} ${y - s}Z" fill="#f6e5bd" opacity="${o}"/>`;
}

function arch(x, y, w, h, stroke = "url(#gold)", op = 0.7) {
  return `<path d="M${x} ${y + h} V${y + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 V${y + h}" fill="none" stroke="${stroke}" stroke-width="2" opacity="${op}"/>`;
}

function frame(w, h, extra = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${extra}<rect width="${w}" height="${h}" filter="url(#grain)" opacity=".055"/></svg>`;
}

const scenes = [
  // 1 — blush garden arch with roses
  () =>
    frame(
      900,
      1125,
      `${defs("#f8e6de", "#f3d7d0", "#eec7c3")}
      <rect width="900" height="1125" fill="url(#bg)"/>
      <rect width="900" height="1125" fill="url(#glow)"/>
      ${bokeh([[170, 190, 70, 0.5], [740, 140, 90, 0.4], [430, 90, 50, 0.35], [810, 480, 60, 0.3], [90, 520, 55, 0.32]])}
      ${arch(150, 190, 600, 820, "url(#gold)", 0.55)}
      ${arch(178, 218, 544, 792, "url(#gold)", 0.3)}
      ${leaves(170, 940, 150, "#6b8663", 0.5)}
      ${rose(170, 900, 120, "#7d2b3c", "#d79aa0", 0.95)}
      ${rose(268, 990, 88, "#8c3446", "#e0a6a8", 0.9)}
      ${rose(96, 1006, 70, "#6e1f2f", "#ce9098", 0.85)}
      ${leafSprig(700, 960)}
      ${sparkle(660, 300, 12, 0.6)}${sparkle(230, 380, 8, 0.5)}
      <path d="M250 980c120-56 268-52 400 6" fill="none" stroke="#f7e7d8" stroke-width="1.4" opacity=".5"/>`,
    ),
  // 2 — wine dusk mandap
  () =>
    frame(
      900,
      1125,
      `${defs("#5a1927", "#7c2f40", "#3b0e1a")}
      <rect width="900" height="1125" fill="url(#bg)"/>
      <circle cx="450" cy="330" r="130" fill="#f6e2bb" opacity=".22" filter="url(#soft2)"/>
      <circle cx="450" cy="330" r="66" fill="#f8eccf" opacity=".7" filter="url(#soft)"/>
      ${bokeh([[180, 240, 40, 0.4], [700, 200, 30, 0.4], [760, 420, 26, 0.35], [140, 460, 24, 0.3]])}
      <path d="M120 840c60-260 220-380 330-380s270 120 330 380" fill="none" stroke="#d9b979" stroke-width="2.4" opacity=".8"/>
      <path d="M205 840V600m490 240V600M205 600h490" stroke="#d9b979" stroke-width="1.6" opacity=".55"/>
      <path d="M280 840V700m340 140V700M280 700h340" stroke="#d9b979" stroke-width="1.2" opacity=".35"/>
      <circle cx="450" cy="748" r="34" fill="#e8a03c" opacity=".5" filter="url(#soft)"/>
      <path d="M450 706c22 22 22 52 0 74-22-22-22-52 0-74Z" fill="#f2c270" opacity=".9"/>
      <path d="M0 960c180-40 330-34 450-6 130 30 280 22 450-10v181H0Z" fill="#2f0a13" opacity=".6"/>
      <path d="M0 990c160-30 320-30 450 0s290 22 450-8" fill="none" stroke="#c79a57" stroke-width="1" opacity=".3"/>
      ${sparkle(300, 400, 9, 0.7)}${sparkle(620, 340, 7, 0.6)}${sparkle(520, 200, 5, 0.5)}${sparkle(230, 520, 4, 0.4)}`,
    ),
  // 3 — marigold strings on ivory
  () =>
    frame(
      900,
      1125,
      `${defs("#fbf2e1", "#f6e8d0", "#efdcc0")}
      <rect width="900" height="1125" fill="url(#bg)"/>
      <rect width="900" height="1125" fill="url(#glow)"/>
      ${[0, 1, 2].map((s) => `<path d="M0 ${120 + s * 60} Q 450 ${420 + s * 70} 900 ${140 + s * 60}" fill="none" stroke="#b98a3e" stroke-width="1" opacity=".45"/>`).join("")}
      ${[0, 1, 2]
        .map((s) =>
          Array.from({ length: 9 })
            .map((_, i) => {
              const t = (i + 0.5) / 9;
              const x = t * 900;
              const y = (120 + s * 60) * (1 - t) ** 2 + 2 * (420 + s * 70) * t * (1 - t) + (140 + s * 60) * t * t;
              const r = 22 + ((i + s) % 3) * 5;
              return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${r}" fill="${i % 3 === 0 ? "#e8b044" : "#d9962f"}"/><circle r="${r * 0.62}" fill="none" stroke="#f6d68e" stroke-width="1.4" opacity=".8"/><circle r="${r * 0.25}" fill="#b9751f"/></g>`;
            })
            .join(""),
        )
        .join("")}
      <ellipse cx="450" cy="980" rx="260" ry="30" fill="#d9b979" opacity=".18" filter="url(#soft2)"/>
      ${sparkle(220, 760, 10, 0.5)}${sparkle(690, 860, 8, 0.45)}`,
    ),
  // 4 — jaali & diya glow
  () =>
    frame(
      900,
      1125,
      `${defs("#f6e3db", "#eed3c8", "#e6c2b5")}
      <rect width="900" height="1125" fill="url(#bg)"/>
      <rect width="900" height="1125" fill="url(#glow)"/>
      <pattern id="jaali" width="90" height="90" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M45 0 90 45 45 90 0 45Z" fill="none" stroke="#b98a3e" stroke-width="1" opacity=".35"/>
        <circle cx="45" cy="45" r="12" fill="none" stroke="#b98a3e" stroke-width=".8" opacity=".28"/>
      </pattern>
      <rect width="900" height="1125" fill="url(#jaali)" opacity=".7"/>
      <path d="M130 620c0-150 143-250 320-250s320 100 320 250" fill="none" stroke="#9c6a4a" stroke-width="2" opacity=".5"/>
      <g transform="translate(450 880)">
        <ellipse cx="0" cy="40" rx="150" ry="26" fill="#b98a3e" opacity=".22"/>
        <path d="M-96 0c0 54 42 88 96 88S96 54 96 0Z" fill="#c08b4c" opacity=".8"/>
        <path d="M-96 0h192" stroke="#f0d8a6" stroke-width="2" opacity=".8"/>
        <path d="M0-34c26 24 24 52 0 70-24-18-26-46 0-70Z" fill="#f6cf72"/>
        <circle cx="0" cy="0" r="84" fill="#f0b64a" opacity=".3" filter="url(#soft2)"/>
      </g>
      <g transform="translate(180 870)">${rose(0, 0, 96, "#7d2b3c", "#d79aa0", 0.85)}</g>
      <g transform="translate(726 894)">${rose(0, 0, 82, "#8c3446", "#e0a6a8", 0.8)}</g>
      ${sparkle(300, 360, 9, 0.5)}${sparkle(620, 460, 6, 0.5)}${sparkle(700, 300, 5, 0.4)}`,
    ),
  // 5 — lake reflection at dusk
  () =>
    frame(
      900,
      1125,
      `${defs("#f0cfc6", "#d9a7a4", "#7c3a49")}
      <rect width="900" height="1125" fill="url(#bg)"/>
      <circle cx="450" cy="300" r="120" fill="#fdf1d3" opacity=".6" filter="url(#soft2)"/>
      <circle cx="450" cy="300" r="52" fill="#fdf6e3" opacity=".85" filter="url(#soft)"/>
      <path d="M0 560c120-30 240-30 360-4 140 30 260 26 540-20v589H0Z" fill="#8e4552" opacity=".85"/>
      <path d="M0 620c160-26 300-22 450 4 130 22 290 16 450-14" fill="none" stroke="#f3d9c4" stroke-width="1" opacity=".4"/>
      <path d="M0 700c180-22 320-18 450 4 120 20 280 14 450-12M0 800c190-20 330-14 450 6 120 18 260 12 450-14M0 900c200-18 330-12 450 8 120 16 250 8 450-16" fill="none" stroke="#f6dfcb" stroke-width=".8" opacity=".22"/>
      <g opacity=".55" transform="translate(450 560)">
        <path d="M-160 0 0-150 160 0Z" fill="#5e2230"/>
        <path d="M-110 0v-110m220 110v-110" stroke="#d9b979" stroke-width="2"/>
        <path d="M-160 0h320" stroke="#d9b979" stroke-width="2"/>
      </g>
      ${leaves(90, 1010, 110, "#4f6b52", 0.35)}
      ${leaves(820, 990, 100, "#4f6b52", 0.3)}
      ${sparkle(660, 280, 8, 0.6)}${sparkle(250, 400, 5, 0.5)}`,
    ),
  // 6 — henna hands abstraction
  () =>
    frame(
      900,
      1125,
      `${defs("#7b4a31", "#9a6747", "#5d3624")}
      <rect width="900" height="1125" fill="url(#bg)"/>
      <rect width="900" height="1125" fill="url(#glow)" opacity=".5"/>
      ${bokeh([[180, 200, 60, 0.25], [720, 300, 70, 0.2], [460, 140, 40, 0.2]])}
      <g stroke="#f0d3a8" fill="none" stroke-width="2" opacity=".8">
        <path d="M250 1000c-40-120-30-250 20-360 30-70 50-140 36-230 60 50 90 120 84 200-4 60-24 100-50 140 40 20 60 60 56 108-4 56-46 96-104 96"/>
        <path d="M560 1000c-8-90 14-150 60-200 34-38 44-90 30-144 54 34 84 96 74 160-8 54-38 90-70 118 34 24 50 60 44 100"/>
        <circle cx="330" cy="800" r="34"/><circle cx="596" cy="760" r="26"/>
        <path d="M286 860c30-24 64-24 94 0m-94 40c30-20 62-20 92 0"/>
      </g>
      ${rose(110, 1040, 110, "#5b2438", "#b9787f", 0.6)}
      ${rose(800, 180, 90, "#5b2438", "#b9787f", 0.5)}
      ${sparkle(640, 420, 11, 0.5)}${sparkle(250, 500, 7, 0.45)}`,
    ),
  // 7 — petals & gold ring
  () =>
    frame(
      900,
      1125,
      `${defs("#faf1e0", "#f4e4ce", "#eed9c2")}
      <rect width="900" height="1125" fill="url(#bg)"/>
      <rect width="900" height="1125" fill="url(#glow)"/>
      <path d="M90 260c170 60 300 190 340 420" fill="none" stroke="#d3b998" stroke-width="1" opacity=".5"/>
      ${Array.from({ length: 24 })
        .map((_, i) => {
          const x = 120 + ((i * 137) % 680);
          const y = 340 + ((i * 233) % 700);
          const r = 16 + (i % 4) * 8;
          return `<path d="M${x} ${y}c${r} ${-r} ${r * 2} ${-r * 0.4} ${r * 1.6} ${r * 0.9}c${-r * 0.6} ${r * 0.7} ${-r * 1.4} ${r * 0.2} ${-r * 1.6}-${r * 0.9}Z" fill="${i % 3 ? "#d98b93" : "#c76f7c"}" opacity="${0.35 + (i % 4) * 0.1}" transform="rotate(${i * 37} ${x} ${y})"/>`;
        })
        .join("")}
      <g transform="translate(430 560)">
        <circle r="100" fill="none" stroke="url(#gold)" stroke-width="9"/>
        <circle r="100" fill="none" stroke="#fff5dd" stroke-width="2" opacity=".6"/>
        <circle r="78" fill="none" stroke="#b98a3e" stroke-width="1" opacity=".5"/>
        <circle cx="-30" cy="-46" r="10" fill="#fff6e2" opacity=".7"/>
      </g>
      ${rose(720, 900, 120, "#8c3446", "#dfa3a8", 0.85)}
      ${sparkle(280, 850, 9, 0.55)}${sparkle(650, 360, 7, 0.5)}`,
    ),
  // 8 — bokeh & dance
  () =>
    frame(
      900,
      1125,
      `${defs("#43101d", "#6e1f2f", "#2f0a13")}
      <rect width="900" height="1125" fill="url(#bg)"/>
      ${bokeh([[150, 180, 70, 0.35], [300, 120, 44, 0.3], [700, 220, 78, 0.3], [820, 420, 40, 0.25], [520, 90, 30, 0.3], [80, 520, 36, 0.22]])}
      <g fill="#2a0912" opacity=".8" transform="translate(360 700)">
        <circle cy="-150" r="34"/><path d="M-16-108h32l18 120H-34Z"/><path d="M-6 10-40 150h22L12 32Zm20 0 34 140H28L4 32Z"/>
        <path d="M-16-92-64-30l12 12 46-48Zm34 0 48 62-12 12-46-48Z"/>
      </g>
      <g fill="#240710" opacity=".7" transform="translate(560 760) scale(.86)">
        <circle cy="-150" r="32"/><path d="M-15-108h30l16 120H-32Z"/><path d="M-8 10 30 150H8L-24 30Zm20 0-34 140h22L36 32Z"/>
        <path d="M-14-92-58-16l11 11 44-64Zm32 0 44 74-11 11-42-66Z"/>
      </g>
      <path d="M0 1020c180-30 340-20 450 0 130 24 280 14 450-16v121H0Z" fill="#240710" opacity=".5"/>
      ${sparkle(240, 300, 12, 0.7)}${sparkle(690, 340, 9, 0.6)}${sparkle(520, 500, 6, 0.5)}${sparkle(780, 640, 5, 0.4)}`,
    ),
];

function leafSprig(x, y) {
  return `<g transform="translate(${x} ${y})" opacity=".55">
    <path d="M0 0c40-80 90-110 150-120" fill="none" stroke="#4f6b52" stroke-width="4" stroke-linecap="round"/>
    ${Array.from({ length: 5 })
      .map((_, i) => `<ellipse cx="${26 + i * 24}" cy="${-22 - i * 16}" rx="24" ry="10" fill="#5d7a5a" transform="rotate(${-32 + i * 6} ${26 + i * 24} ${-22 - i * 16})"/>`)
      .join("")}
  </g>`;
}

scenes.forEach((make, index) => {
  writeFileSync(`${out}/placeholder-${index + 1}.svg`, make());
});

// Hero: soft, dreamy blush garden — blurred further by the page
const hero = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1400" width="1000" height="1400">
  <defs>
    ${grain}
    <linearGradient id="bg" x1="0" y1="0" x2=".8" y2="1">
      <stop offset="0" stop-color="#f9e7dd"/><stop offset=".45" stop-color="#f3d6cf"/><stop offset="1" stop-color="#e9c4bf"/>
    </linearGradient>
    <radialGradient id="glow" cx=".5" cy=".32" r=".6">
      <stop offset="0" stop-color="#fff8e8" stop-opacity=".9"/><stop offset="1" stop-color="#fff8e8" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="26"/></filter>
  </defs>
  <rect width="1000" height="1400" fill="url(#bg)"/>
  <rect width="1000" height="1400" fill="url(#glow)"/>
  ${bokeh([[180, 260, 130, 0.5], [800, 210, 160, 0.4], [520, 120, 90, 0.4], [860, 620, 110, 0.3], [120, 700, 120, 0.3], [600, 880, 90, 0.22]])}
  <path d="M180 1300c40-220 160-330 320-330s280 110 320 330" fill="#e7b9b5" opacity=".4" filter="url(#soft)"/>
  ${leaves(120, 1260, 240, "#6d7f5f", 0.32)}
  ${leaves(880, 1230, 220, "#6d7f5f", 0.28)}
  <g filter="url(#soft)" opacity=".75">
    ${rose(150, 1240, 190, "#7d2b3c", "#d79aa0", 0.9)}
    ${rose(300, 1330, 150, "#6e1f2f", "#ce9098", 0.85)}
    ${rose(880, 1290, 170, "#8c3446", "#e0a6a8", 0.8)}
    ${rose(760, 1360, 120, "#5b1a29", "#c98a8f", 0.75)}
    ${rose(80, 1080, 90, "#8c3446", "#e0a6a8", 0.5)}
  </g>
  ${sparkle(470, 380, 18, 0.5)}${sparkle(620, 520, 11, 0.4)}${sparkle(330, 560, 8, 0.4)}
  <rect width="1000" height="1400" filter="url(#grain)" opacity=".05"/>
</svg>`;
writeFileSync(`${out}/hero.svg`, hero);

// Empty manifest — the photo script fills this in when real photos are added
writeFileSync(`${out}/manifest.json`, "[]\n");
console.log("Wrote 8 story placeholders, hero art and an empty manifest.");
