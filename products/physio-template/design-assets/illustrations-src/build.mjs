// Builds the clinic's own flat illustrations (SVG source + WebP for the site).
// Style matches the Storyset set: soft green blob, dark outlines, brand green, small plant, ground shadow.
// Run from the project root:  node design-assets/illustrations-src/build.mjs
import fs from "fs";
import path from "path";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const sharp = require(path.resolve("node_modules/sharp"));

const SRC = "design-assets/illustrations-src";
const OUT = "public/images/illustrations";

const C = {
  dark: "#263238", green: "#7cc242", greenD: "#5a9a2a", greenL: "#e9f5df", navy: "#153e75",
  skin: "#f0b58e", skinD: "#d99a72", grey: "#e6e6e6", greyD: "#b0b0b0", white: "#ffffff",
  pain: "#ff7a59", blue: "#3b82c4", hair: "#3a2a24",
};
const S = `stroke="${C.dark}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;

const blob = `<path d="M170 360C150 220 290 120 430 140C580 160 690 250 670 400C650 540 560 640 400 630C250 620 190 500 170 360Z" fill="${C.greenL}"/>`;
const shadow = (cx = 400, rx = 270) => `<ellipse cx="${cx}" cy="700" rx="${rx}" ry="16" fill="#ececec"/>`;
const plant = (x, y, flip = false) => `
<g transform="translate(${x} ${y})${flip ? " scale(-1 1)" : ""}">
  <path d="M30 -40C10 -90 -10 -120 -30 -150C0 -130 25 -100 34 -60Z" fill="${C.green}" ${S}/>
  <path d="M38 -40C50 -100 80 -130 100 -150C95 -110 75 -75 46 -45Z" fill="${C.greenD}" ${S}/>
  <path d="M34 -40C30 -110 40 -160 45 -190C60 -150 58 -95 44 -42Z" fill="${C.green}" ${S}/>
  <path d="M0 -40H80L68 40H12Z" fill="${C.dark}"/>
</g>`;
// Pain burst: orange star + rays
const pain = (x, y, r = 34) => {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI * 2 * i) / 16, rr = i % 2 ? r * 0.5 : r;
    pts.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`);
  }
  const rays = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (Math.PI * 2 * i) / 6 + 0.3;
    return `<line x1="${x + (r + 10) * Math.cos(a)}" y1="${y + (r + 10) * Math.sin(a)}" x2="${x + (r + 26) * Math.cos(a)}" y2="${y + (r + 26) * Math.sin(a)}" stroke="${C.pain}" stroke-width="6" stroke-linecap="round"/>`;
  });
  return `<polygon points="${pts.join(" ")}" fill="${C.pain}" opacity="0.9"/>${rays.join("")}`;
};
// Limb drawn as a thick rounded stroke with a dark outline underneath
const limb = (d, w, fill = C.skin) =>
  `<path d="${d}" fill="none" stroke="${C.dark}" stroke-width="${w + 12}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">${body}</svg>`;

// Back view torso (used for hijama and electrotherapy)
const backTorso = (withHead = true) => `
  ${limb("M245 270L215 560", 62)}${limb("M555 270L585 560", 62)}
  ${withHead ? `<rect x="370" y="190" width="60" height="60" fill="${C.skin}" ${S}/>
  <ellipse cx="333" cy="160" rx="12" ry="20" fill="${C.skin}" ${S}/><ellipse cx="467" cy="160" rx="12" ry="20" fill="${C.skin}" ${S}/>
  <circle cx="400" cy="150" r="66" fill="${C.hair}" ${S}/>` : ""}
  <path d="M250 265C250 238 290 228 330 228H470C510 228 550 238 550 265L560 420C565 500 548 560 530 600H270C252 560 235 500 240 420Z" fill="${C.skin}" ${S}/>
  <path d="M400 250V590" stroke="${C.skinD}" stroke-width="5" stroke-linecap="round"/>
  <path d="M310 300C330 340 345 370 340 400M490 300C470 340 455 370 460 400" stroke="${C.skinD}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M262 590H538L545 680H255Z" fill="${C.green}" ${S}/>`;

const files = {};

// ── Hijama (cupping) ───────────────────────────────────────────────────────
const cup = (x, y) => `
  <circle cx="${x}" cy="${y}" r="30" fill="#e07a6a" opacity="0.55"/>
  <path d="M${x - 46} ${y + 26}C${x - 50} ${y - 30} ${x - 28} ${y - 50} ${x} ${y - 50}C${x + 28} ${y - 50} ${x + 50} ${y - 30} ${x + 46} ${y + 26}Z" fill="${C.white}" fill-opacity="0.55" ${S}/>
  <path d="M${x - 26} ${y - 22}C${x - 22} ${y - 36} ${x - 10} ${y - 40} ${x} ${y - 40}" stroke="${C.white}" stroke-width="6" fill="none" stroke-linecap="round"/>
  <rect x="${x - 12}" y="${y - 72}" width="24" height="24" rx="5" fill="${C.dark}"/>
  <circle cx="${x}" cy="${y - 78}" r="9" fill="${C.green}" ${S}/>`;
files["hijama-cupping"] = svg(`${blob}${shadow()}${plant(650, 660)}${backTorso()}
  ${cup(335, 340)}${cup(465, 340)}${cup(335, 460)}${cup(465, 460)}`);

// ── Electrotherapy (TENS) ──────────────────────────────────────────────────
const pad = (x, y) => `<rect x="${x - 34}" y="${y - 28}" width="68" height="56" rx="12" fill="${C.white}" ${S}/><circle cx="${x}" cy="${y}" r="7" fill="${C.dark}"/>`;
files["electrotherapy"] = svg(`${blob}${shadow()}
  <g transform="translate(-90 40) scale(0.9)">${backTorso()}</g>
  ${pad(225, 470)}${pad(320, 470)}
  <path d="M225 470C230 600 420 640 520 560" stroke="${C.dark}" stroke-width="5" fill="none"/>
  <path d="M320 470C330 560 440 590 520 540" stroke="${C.blue}" stroke-width="5" fill="none"/>
  <rect x="500" y="380" width="200" height="260" rx="26" fill="${C.navy}" ${S}/>
  <rect x="525" y="410" width="150" height="80" rx="10" fill="${C.greenL}" ${S}/>
  <polyline points="535,455 555,455 565,425 580,480 595,435 607,460 625,450 665,450" fill="none" stroke="${C.greenD}" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="560" cy="540" r="22" fill="${C.green}" ${S}/><circle cx="640" cy="540" r="22" fill="${C.white}" ${S}/>
  <rect x="540" y="590" width="120" height="18" rx="9" fill="#2a5b9a"/>
  <path d="M620 230L600 300H640L615 370" stroke="${C.green}" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`);

// ── Acupuncture (open hand with needles) ───────────────────────────────────
const needle = (x, y, ang = -50, len = 110) => {
  const a = (ang * Math.PI) / 180, x2 = x + len * Math.cos(a), y2 = y + len * Math.sin(a);
  const x3 = x + (len + 34) * Math.cos(a), y3 = y + (len + 34) * Math.sin(a);
  return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="#8f9aa0" stroke-width="4" stroke-linecap="round"/>
    <line x1="${x2}" y1="${y2}" x2="${x3}" y2="${y3}" stroke="${C.dark}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="${x3}" cy="${y3}" r="8" fill="${C.green}" ${S}/><circle cx="${x}" cy="${y}" r="4" fill="${C.pain}"/>`;
};
files["acupuncture"] = svg(`${blob}${shadow(380, 230)}${plant(120, 660)}
  <path d="M335 520H465L470 690H330Z" fill="${C.skin}" ${S}/>
  <path d="M318 600H482L490 700H310Z" fill="${C.green}" ${S}/>
  <rect x="236" y="330" width="46" height="150" rx="23" transform="rotate(-38 259 405)" fill="${C.skin}" ${S}/>
  <rect x="300" y="165" width="44" height="190" rx="22" fill="${C.skin}" ${S}/>
  <rect x="352" y="130" width="44" height="220" rx="22" fill="${C.skin}" ${S}/>
  <rect x="404" y="145" width="44" height="210" rx="22" fill="${C.skin}" ${S}/>
  <rect x="456" y="190" width="40" height="170" rx="20" fill="${C.skin}" ${S}/>
  <rect x="295" y="300" width="205" height="240" rx="70" fill="${C.skin}" ${S}/>
  <path d="M330 420C370 440 420 430 470 390M340 470C380 480 420 470 450 450" stroke="${C.skinD}" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${needle(400, 380, -45)}${needle(350, 330, -70, 95)}${needle(440, 460, -25, 100)}${needle(375, 230, -60, 80)}
  <path d="M540 640C540 600 600 590 650 600C700 610 720 650 690 672C660 692 560 690 540 640Z" fill="${C.white}" ${S}/>
  <line x1="575" y1="640" x2="665" y2="628" stroke="#8f9aa0" stroke-width="4"/><line x1="580" y1="655" x2="670" y2="648" stroke="#8f9aa0" stroke-width="4"/>
  <circle cx="665" cy="628" r="6" fill="${C.green}"/><circle cx="670" cy="648" r="6" fill="${C.green}"/>`);

// ── Kinesio taping (leg with tape around the kneecap) ─────────────────────
files["kinesio-taping"] = svg(`${blob}${shadow(400, 240)}${plant(110, 660)}
  <path d="M330 150H470L456 380C452 420 448 440 444 460L436 640C470 650 520 665 520 690H340L352 640L346 460C340 440 336 420 334 380Z" fill="${C.skin}" ${S}/>
  <path d="M320 110H480L472 230H328Z" fill="${C.green}" ${S}/>
  <ellipse cx="392" cy="410" rx="40" ry="46" fill="none" stroke="${C.skinD}" stroke-width="5"/>
  <path d="M378 300C330 340 330 470 380 520" stroke="${C.blue}" stroke-width="26" fill="none" stroke-linecap="round"/>
  <path d="M406 300C455 340 455 470 404 520" stroke="${C.blue}" stroke-width="26" fill="none" stroke-linecap="round"/>
  <path d="M392 470V620" stroke="${C.green}" stroke-width="26" stroke-linecap="round"/>
  <path d="M378 300C330 340 330 470 380 520M406 300C455 340 455 470 404 520" stroke="#ffffff" stroke-width="3" fill="none" stroke-dasharray="6 14" opacity="0.7"/>
  <circle cx="610" cy="600" r="70" fill="${C.blue}" ${S}/><circle cx="610" cy="600" r="30" fill="${C.white}" ${S}/>
  <path d="M560 650C540 680 520 690 490 690" stroke="${C.blue}" stroke-width="22" fill="none" stroke-linecap="round"/>`);

// ── Plantar fasciitis (heel pain) ──────────────────────────────────────────
files["heel-pain"] = svg(`${blob}${shadow(410, 260)}${plant(660, 660)}
  <path d="M250 110L350 110L355 400C370 440 430 455 510 470C590 485 650 510 660 545C665 580 640 600 600 600H480C440 600 420 580 390 580C360 580 340 605 280 605C225 605 195 585 195 548C195 505 235 470 250 420Z" fill="${C.skin}" ${S}/>
  <path d="M240 100H360L356 220H244Z" fill="${C.green}" ${S}/>
  <circle cx="618" cy="540" r="12" fill="${C.skinD}"/><circle cx="640" cy="562" r="9" fill="${C.skinD}"/>
  <path d="M240 590C330 585 430 595 600 596" stroke="${C.pain}" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.75"/>
  ${pain(240, 590, 40)}
  <circle cx="560" cy="665" r="34" fill="${C.green}" ${S}/>
  <circle cx="548" cy="655" r="5" fill="${C.dark}"/><circle cx="572" cy="660" r="5" fill="${C.dark}"/><circle cx="558" cy="678" r="5" fill="${C.dark}"/>`);

// ── Tennis / golfer's elbow (bent arm with racket) ─────────────────────────
files["elbow-pain"] = svg(`${blob}${shadow(400, 240)}${plant(110, 660)}
  ${limb("M260 230L300 520L520 380", 96)}
  <path d="M195 160H330L340 300H200Z" fill="${C.green}" ${S}/>
  <circle cx="530" cy="372" r="48" fill="${C.skin}" ${S}/>
  <line x1="545" y1="350" x2="600" y2="262" stroke="${C.dark}" stroke-width="22" stroke-linecap="round"/>
  <g transform="rotate(32 650 180)">
    <ellipse cx="650" cy="180" rx="72" ry="98" fill="${C.greenL}" stroke="${C.dark}" stroke-width="12"/>
    <path d="M610 100V260M650 84V276M690 100V260M590 140H710M584 180H716M590 220H710" stroke="${C.greyD}" stroke-width="3"/>
  </g>
  ${pain(262, 540, 36)}
  <circle cx="610" cy="620" r="32" fill="#d4e157" ${S}/>
  <path d="M584 600C605 612 615 630 612 650M636 596C618 612 612 630 616 648" stroke="${C.white}" stroke-width="4" fill="none"/>`);

// ── Bell's palsy (face with one side drooping, facial nerve branches) ─────
files["facial-palsy"] = svg(`${blob}${shadow(400, 220)}${plant(660, 660)}
  <path d="M270 640C280 580 330 560 400 560C470 560 520 580 530 640L540 700H260Z" fill="${C.green}" ${S}/>
  <rect x="360" y="520" width="80" height="70" fill="${C.skin}" ${S}/>
  <ellipse cx="236" cy="390" rx="22" ry="40" fill="${C.skin}" ${S}/><ellipse cx="564" cy="390" rx="22" ry="40" fill="${C.skin}" ${S}/>
  <ellipse cx="400" cy="380" rx="165" ry="190" fill="${C.skin}" ${S}/>
  <path d="M240 330C230 220 300 170 400 170C500 170 575 225 560 330C540 270 490 240 400 240C320 240 270 270 240 330Z" fill="${C.hair}" ${S}/>
  <path d="M300 330C320 315 350 312 372 322" stroke="${C.dark}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M432 340C455 336 480 338 500 346" stroke="${C.dark}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M310 370C325 356 350 356 365 370C350 382 325 382 310 370Z" fill="${C.white}" ${S}/><circle cx="337" cy="370" r="9" fill="${C.dark}"/>
  <path d="M436 372C452 360 480 360 496 374C484 396 450 398 436 372Z" fill="${C.white}" ${S}/><circle cx="466" cy="376" r="9" fill="${C.dark}"/>
  <path d="M400 380C392 420 388 440 410 446" stroke="${C.skinD}" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M335 488C360 500 385 500 405 496C430 500 455 512 470 530" stroke="${C.dark}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <g stroke="${C.greenD}" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="2 12">
    <path d="M548 410C520 380 510 330 500 300"/><path d="M548 410C520 390 505 375 495 370"/>
    <path d="M548 410C520 420 500 440 470 450"/><path d="M548 410C525 450 500 490 480 520"/><path d="M548 410C540 470 520 520 470 560"/>
  </g>
  <circle cx="548" cy="410" r="10" fill="${C.green}" ${S}/>`);

// ── TMJ / jaw pain (face with jaw joints highlighted) ──────────────────────
files["jaw-pain"] = svg(`${blob}${shadow(400, 220)}${plant(120, 660)}
  <path d="M270 640C280 580 330 560 400 560C470 560 520 580 530 640L540 700H260Z" fill="${C.navy}" ${S}/>
  <path d="M232 300C220 420 230 560 280 600H520C570 560 580 420 568 300Z" fill="${C.hair}" ${S}/>
  <rect x="360" y="520" width="80" height="70" fill="${C.skin}" ${S}/>
  <ellipse cx="400" cy="380" rx="160" ry="188" fill="${C.skin}" ${S}/>
  <path d="M240 340C235 230 300 175 400 175C500 175 568 230 560 340C530 280 470 250 400 250C330 250 270 280 240 340Z" fill="${C.hair}" ${S}/>
  <path d="M305 325C325 312 350 312 370 322M430 322C450 312 475 312 495 325" stroke="${C.dark}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M312 372C330 360 352 360 366 372" stroke="${C.dark}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M434 372C448 360 470 360 488 372" stroke="${C.dark}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M400 385C392 420 388 438 410 444" stroke="${C.skinD}" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M360 495C380 485 420 485 440 495C430 520 370 520 360 495Z" fill="${C.dark}"/>
  <path d="M250 430C265 520 330 565 400 568C470 565 535 520 550 430" stroke="${C.greenD}" stroke-width="5" fill="none" stroke-dasharray="10 10" stroke-linecap="round"/>
  ${pain(250, 405, 28)}${pain(550, 405, 28)}`);

// ── Pregnancy back pain (side view, hand on lower back) ────────────────────
files["pregnancy-back-pain"] = svg(`${blob}${shadow(410, 220)}${plant(650, 660)}
  ${limb("M380 600L376 680", 40)}${limb("M440 600L446 680", 40)}
  <path d="M352 680H398V700H340Z" fill="${C.dark}"/><path d="M430 680H480L486 700H430Z" fill="${C.dark}"/>
  <path d="M368 232H432C462 242 472 272 472 302C472 332 482 352 502 372C566 404 576 484 522 532L505 610H330C330 565 338 525 344 482C350 440 334 400 344 360C350 318 346 272 368 232Z" fill="${C.green}" ${S}/>
  ${limb("M395 270L330 360L352 450", 36)}
  <path d="M502 372C540 392 556 440 540 490" stroke="${C.greenD}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <rect x="380" y="205" width="40" height="40" fill="${C.skin}" ${S}/>
  <circle cx="405" cy="165" r="52" fill="${C.skin}" ${S}/>
  <path d="M356 150C356 105 400 92 430 105C450 112 456 130 456 140C430 140 400 130 380 160C372 175 365 185 358 190Z" fill="${C.hair}" ${S}/>
  <circle cx="345" cy="140" r="26" fill="${C.hair}" ${S}/>
  <circle cx="432" cy="162" r="6" fill="${C.dark}"/>
  <path d="M455 170L466 186L452 190" stroke="${C.dark}" stroke-width="5" fill="none" stroke-linejoin="round"/>
  ${limb("M432 272L462 370L520 440", 34)}
  ${pain(318, 440, 32)}`);

fs.mkdirSync(OUT, { recursive: true });
// Only these drawings are used on the site; the rest were replaced by Storyset illustrations (SVG source still written).
const USED = new Set(["heel-pain", "elbow-pain", "facial-palsy", "jaw-pain"]);
for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(`${SRC}/${name}.svg`, content);
  if (!USED.has(name)) continue;
  await sharp(Buffer.from(content)).resize(800, 800).webp({ quality: 85, alphaQuality: 90 }).toFile(`${OUT}/${name}.webp`);
  console.log(name, (fs.statSync(`${OUT}/${name}.webp`).size / 1024).toFixed(0) + "KB");
}
