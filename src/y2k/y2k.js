// y2k.js — les 4 composants de y2k.css dessinés en SVG : <chrome-star>, <wire-sphere>, <pixel-art>, <wave-form>.
// Injecte aussi les dégradés partagés, réutilisables dans tes propres SVG :
// url(#y2k-chrome) vertical, url(#y2k-chrome-d) diagonal, url(#y2k-holo), url(#y2k-bubble), url(#y2k-glass).

const stops = list => list.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('');
const CHROME = stops([[0, '#fff'], [.28, '#cfd1e6'], [.47, '#55577a'], [.52, '#1c1d2e'], [.64, '#8c8fb8'], [.82, '#f3f2ff'], [1, '#a7a9cb']]);
document.body.insertAdjacentHTML('afterbegin', `<svg aria-hidden="true" style="position:absolute;width:0;height:0"><defs>
  <linearGradient id="y2k-chrome" x2="0" y2="1">${CHROME}</linearGradient>
  <linearGradient id="y2k-chrome-d" x2="1" y2="1">${CHROME}</linearGradient>
  <linearGradient id="y2k-holo" x2="1" y2="1">${stops([[0, '#7a5cff'], [.3, '#ff9fd6'], [.5, '#ffe3ad'], [.72, '#a6f4ff'], [1, '#8b6bff']])}</linearGradient>
  <radialGradient id="y2k-bubble" fx=".36" fy=".3">${stops([[0, '#fff', .95], [.12, '#fff', .25], [.55, '#9d84ff', .06], [.86, '#c9b8ff', .35], [1, '#fff', .8]])}</radialGradient>
  <radialGradient id="y2k-glass" r=".6">${stops([[0, '#0c0a18', .2], [1, '#b9a8ff', .18]])}</radialGradient>
</defs></svg>`);

let uid = 0;

// Étoile chrome : branches biseautées (moitié claire / moitié sombre) + reflet holo.
customElements.define('chrome-star', class extends HTMLElement {
  connectedCallback() {
    if (this.firstChild) return;
    const n = +this.getAttribute('points') || 4, curved = n <= 4, r = +this.getAttribute('inner') || (curved ? 12 : 22);
    const at = (i, rad) => { const a = Math.PI * i / n - Math.PI / 2; return `${(Math.cos(a) * rad).toFixed(2)},${(Math.sin(a) * rad).toFixed(2)}`; };
    const outer = [], inner = [], far = [];
    for (let k = 0; k < n; k++) { outer.push(at(2 * k, 50)); inner.push(at(2 * k + 1, r)); far.push(at(2 * k + 1, 80)); }
    const d = 'M' + outer[0] + outer.map((_, k) => (curved ? 'Q' : 'L') + inner[k] + (curved ? ' ' : 'L') + outer[(k + 1) % n]).join('') + 'Z';
    const facets = outer.map((o, k) =>
      `<path d="M0,0L${o}L${far[(k + n - 1) % n]}Z" fill="#fff" fill-opacity=".42"/><path d="M0,0L${o}L${far[k]}Z" fill="#100c22" fill-opacity=".38"/>`).join('');
    const id = 'y2k-star-' + uid++;
    this.innerHTML = `<svg viewBox="-54 -54 108 108" aria-hidden="true"><clipPath id="${id}"><path d="${d}"/></clipPath>
      <path d="${d}" fill="url(#y2k-chrome-d)"/>
      <g clip-path="url(#${id})">${facets}<rect x="-54" y="-54" width="108" height="108" fill="url(#y2k-holo)" opacity="${this.getAttribute('holo') ?? .3}"/></g>
      <path d="${d}" fill="none" stroke="#fff" stroke-opacity=".85"/></svg>`;
  }
});

// Sphère filaire : méridiens resserrés vers les bords (projection), parallèles inclinés.
customElements.define('wire-sphere', class extends HTMLElement {
  connectedCallback() {
    if (this.firstChild) return;
    const m = +this.getAttribute('meridians') || 8, l = +this.getAttribute('lat') || 7, tilt = +this.getAttribute('tilt') || .22;
    let s = '<circle r="50"/><path d="M0-50V50"/>';
    for (let i = 1; i < m; i++) s += `<ellipse rx="${(50 * Math.sin(Math.PI * i / (2 * m))).toFixed(2)}" ry="50"/>`;
    for (let j = 1; j < l; j++) {
      const a = Math.PI * j / l - Math.PI / 2, w = Math.cos(a) * 50;
      s += `<ellipse cy="${(Math.sin(a) * 50).toFixed(2)}" rx="${w.toFixed(2)}" ry="${(w * tilt).toFixed(2)}"/>`;
    }
    this.innerHTML = `<svg viewBox="-51 -51 102 102" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor">${s}</g></svg>`;
  }
});

// Pixel art : une lettre = une couleur de PAL, '.' = vide.
const grid = (w, h, f) => Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => f(x, y)).join(''));
const PAL = { w: '#ffffff', l: '#d9ccff', m: '#9d84ff', d: '#5f43dc', k: '#2b1d6b' };
const ART = {
  planet: grid(16, 14, (x, y) => {
    const dx = x - 7.5, dy = y - 6.5, r = Math.hypot(dx, dy), u = dx * .92 + dy * .39, v = dy * .92 - dx * .39;
    if (Math.abs(u * u / 56 + v * v / 5 - 1) < .38 && (v > 0 || r > 4.6)) return 'l'; // anneau : devant la planète en bas, derrière en haut
    return r > 4.6 ? '.' : dx + dy < -4.5 ? 'w' : r > 3.7 ? 'd' : 'm';
  }),
  smiley: grid(12, 12, (x, y) => {
    const r = Math.hypot(x - 5.5, y - 5.5);
    if (r > 5.8) return '.';
    if (r > 4.7) return 'd';
    const eye = (x === 4 || x === 7) && (y === 3 || y === 4), mouth = (y === 8 && x > 3 && x < 8) || (y === 7 && (x === 3 || x === 8));
    return eye || mouth ? 'k' : 'l';
  }),
  hourglass: ['dddddddddd', '.dlllllld.', '.dmllllmd.', '..dmllmd..', '...dmmd...', '....dd....',
    '....dd....', '...dmmd...', '..dmllmd..', '.dmllllmd.', '.dlllllld.', 'dddddddddd'],
  folder: ['dddd........', 'dlld........', 'dllldddddddd', 'dmmmmmmmmmmd', 'dmllllllllmd',
    'dmllllllllmd', 'dmllllllllmd', 'dmllllllllmd', 'dmmmmmmmmmmd', 'dddddddddddd'],
  diamond: ['..l..', '.lml.', 'lmwml', '.lml.', '..l..'],
  zig: ['l.l.l.l.l', '.l.l.l.l.'],
};
customElements.define('pixel-art', class extends HTMLElement {
  connectedCallback() {
    if (this.firstChild) return;
    const name = this.getAttribute('art'), rows = ART[name];
    if (!rows) return console.warn(`pixel-art: motif inconnu "${name}"`);
    let s = '';
    rows.forEach((row, y) => [...row].forEach((c, x) => { if (PAL[c]) s += `<rect x="${x}" y="${y}" width="1" height="1" fill="${PAL[c]}"/>`; }));
    this.style.setProperty('--w', rows[0].length);
    this.innerHTML = `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" role="img" aria-label="${this.getAttribute('label') || name}">${s}</svg>`;
  }
});

// Waveform : barres pseudo-aléatoires mais stables d'un rendu à l'autre.
customElements.define('wave-form', class extends HTMLElement {
  connectedCallback() {
    if (this.firstChild) return;
    const n = +this.getAttribute('bars') || 40;
    this.innerHTML = Array.from({ length: n }, (_, i) =>
      `<i style="--h:${Math.round(14 + 86 * Math.abs(Math.sin(i * 1.3) * Math.cos(i * .21)))}%;--d:-${((i % 9) * .09).toFixed(2)}s"></i>`).join('');
  }
});
