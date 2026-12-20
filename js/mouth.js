// Coupe schématique de la bouche (vue de profil, visage tourné vers la gauche), en SVG.
// Une articulation se décrit par quelques réglages :
//   tongue : forme de la langue (voir TONGUE)            lips : 'neutral' | 'closed' | 'rounded' | 'spread' | 'labiodental'
//   velum  : 'raised' (air par la bouche) | 'lowered' (air par le nez)
//   glottis: 'voiced' | 'voiceless' | 'aspirated' | 'tense' | 'stop' | 'breathy'
//   contact: lieu de contact ou de rapprochement mis en évidence ('alveolar', 'velar'…)
//   flow   : 'oral' | 'nasal' | 'none' ; puff : true pour une bouffée d'air (aspiration)
// C'est un schéma pédagogique, pas une imagerie médicale.

const BASE = [[205, 252], [203, 222], [195, 192], [172, 168], [140, 160], [112, 164], [92, 170], [84, 176]];
// Chaque forme remplace certains des 8 points de la surface de la langue (racine → pointe).
const TONGUE = {
  rest: {},
  alveolar: { 5: [112, 146], 6: [98, 132], 7: [94, 128] },
  dental: { 5: [110, 150], 6: [90, 142], 7: [80, 140] },
  interdental: { 5: [108, 156], 6: [84, 152], 7: [68, 150] },
  postalveolar: { 4: [140, 146], 5: [116, 126], 6: [104, 132], 7: [100, 140] },
  retroflex: { 3: [172, 158], 4: [142, 150], 5: [124, 140], 6: [114, 124], 7: [108, 134] },
  palatal: { 3: [172, 146], 4: [142, 116], 5: [116, 128], 6: [96, 160], 7: [86, 172] },
  velar: { 2: [196, 160], 3: [182, 117], 4: [150, 140], 5: [116, 162] },
  uvular: { 1: [208, 196], 2: [209, 140], 3: [192, 136], 4: [156, 154] },
  pharyngeal: { 0: [214, 252], 1: [216, 226], 2: [212, 196], 3: [184, 180], 4: [148, 172] },
  emphatic: { 0: [214, 252], 1: [215, 224], 2: [209, 192], 3: [186, 172], 4: [150, 162], 5: [112, 146], 6: [98, 132], 7: [94, 128] },
  flap: { 5: [114, 150], 6: [100, 136], 7: [96, 132] },
  lateral: { 5: [112, 146], 6: [98, 132], 7: [94, 128] },
  // voyelles
  i: { 3: [176, 150], 4: [144, 128], 5: [114, 136], 6: [94, 156], 7: [86, 172] },
  e: { 3: [176, 156], 4: [146, 140], 5: [116, 146], 6: [94, 162], 7: [86, 174] },
  a: { 2: [200, 196], 3: [180, 184], 4: [146, 184], 5: [116, 180], 6: [94, 180], 7: [86, 182] },
  o: { 2: [198, 170], 3: [184, 146], 4: [152, 158], 5: [118, 168] },
  u: { 2: [196, 162], 3: [184, 136], 4: [152, 150], 5: [118, 166] },
  eo: { 2: [200, 186], 3: [184, 164], 4: [150, 170], 5: [118, 172] },
  eu: { 2: [196, 164], 3: [182, 138], 4: [150, 146], 5: [118, 164] },
  schwa: { 3: [176, 160], 4: [144, 156], 5: [114, 162] }
};
const CONTACT = {
  bilabial: [58, 150], labiodental: [64, 146], dental: [78, 140], interdental: [68, 150], alveolar: [94, 126],
  postalveolar: [106, 124], retroflex: [112, 120], palatal: [140, 112], velar: [182, 114], uvular: [210, 134],
  pharyngeal: [220, 205], glottal: [214, 262]
};

// Catmull-Rom → courbes de Bézier
function smooth(pts, closed = false) {
  const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

function tonguePath(shape) {
  const t = TONGUE[shape] || TONGUE.rest;
  const top = BASE.map((p, i) => t[i] || p);
  const tip = top[top.length - 1];
  const under = [[tip[0] + 6, tip[1] + 10], [104, 190], [140, 204], [180, 222], [200, 262]];
  return smooth(top) + ' ' + smooth(under).replace(/^M/, 'L') + ' Z';
}

const LIPS = {
  neutral: { up: 'M44,118 C40,128 46,136 60,138 L72,136', lo: 'M72,166 L60,166 C46,168 40,178 46,192' },
  closed: { up: 'M44,118 C40,132 46,148 60,150 L72,148', lo: 'M72,154 L60,152 C46,154 40,176 46,192' },
  rounded: { up: 'M44,118 C34,130 36,140 48,144 L70,140', lo: 'M70,160 L48,158 C36,162 34,178 46,192' },
  spread: { up: 'M46,118 C44,128 52,134 64,136 L72,135', lo: 'M72,168 L64,168 C52,170 46,180 48,192' },
  labiodental: { up: 'M44,118 C40,128 46,136 60,138 L72,136', lo: 'M74,150 L64,146 C50,150 42,174 46,192' }
};
const GLOTTIS = {
  voiced: 'les cordes vocales vibrent', voiceless: 'pas de vibration', aspirated: 'pas de vibration + souffle',
  tense: 'gorge serrée, pas de souffle', stop: 'fermeture brève de la glotte', breathy: 'souffle dans la gorge'
};

export function mouthSVG(a = {}, { title = '', size = 260 } = {}) {
  const lips = LIPS[a.lips || 'neutral'];
  const nasal = a.velum === 'lowered' || a.flow === 'nasal';
  const velum = nasal ? 'M168,112 C188,118 196,134 200,152' : 'M168,112 C190,112 208,118 214,128';
  const c = a.contact && CONTACT[a.contact];
  const flowOral = a.flow !== 'none' && !nasal;
  const vib = a.glottis === 'voiced' || a.glottis === 'breathy';
  return `<svg class="mouth" viewBox="20 40 230 250" width="${size}" height="${Math.round(size * 250 / 230)}" role="img" aria-label="${title ? title.replace(/"/g, '') : 'Coupe de la bouche'}">
    <defs><marker id="arw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="m-flow-head"/></marker></defs>
    <path class="m-head" d="M70,50 C40,60 30,84 40,100 C30,106 30,114 44,118 M46,192 C40,212 52,236 84,246 C120,256 150,262 170,280 M226,280 L226,120 C226,90 200,56 150,46 C120,42 96,44 70,50"/>
    <path class="m-cavity" d="M52,106 C80,96 150,94 210,104 L222,120"/>
    <path class="m-palate" d="M72,128 C80,124 88,122 96,121 C104,120 110,116 124,113 C140,110 156,110 168,112"/>
    <path class="m-velum" d="${velum}"/>
    <path class="m-teeth" d="M70,124 L76,124 L78,137 L70,137 Z M72,164 L78,164 L77,177 L70,177 Z"/>
    <path class="m-lip" d="${lips.up}"/><path class="m-lip" d="${lips.lo}"/>
    <path class="m-tongue" d="${tonguePath(a.tongue)}"/>
    <path class="m-wall" d="M226,124 L226,272"/>
    <g class="m-larynx"><path d="M206,262 L222,262" class="${vib ? 'm-vib' : ''}"/>${a.glottis === 'tense' || a.glottis === 'stop' ? '<path d="M204,258 L224,258" class="m-tight"/>' : ''}</g>
    ${flowOral ? `<path class="m-flow" d="${smooth([[218, 268], [218, 170], [208, 140], [180, 128], [140, 124], [104, 130], a.lips === 'closed' ? [76, 150] : [48, 152]])}" marker-end="url(#arw)"/>` : ''}
    ${nasal && a.flow !== 'none' ? '<path class="m-flow nasal" d="M214,268 C214,200 214,140 206,116 C170,100 100,100 46,104" marker-end="url(#arw)"/>' : ''}
    ${a.puff ? '<g class="m-puff"><path d="M30,140 q-6,6 0,12"/><path d="M24,134 q-9,12 0,24"/></g>' : ''}
    ${c ? `<circle class="m-contact" cx="${c[0]}" cy="${c[1]}" r="7"/>` : ''}
    ${a.glottis ? `<text class="m-label" x="168" y="286">${GLOTTIS[a.glottis] || ''}</text>` : ''}
  </svg>`;
}

export const MOUTH_LEGEND = '<p class="small muted">Profil, visage à gauche. <span class="mlg mlg-tongue"></span> langue · <span class="mlg mlg-contact"></span> point de contact ou de rapprochement · flèches : trajet de l\u2019air. Schéma simplifié.</p>';
