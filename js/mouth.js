// Coupe schématique de la bouche (vue de profil, visage tourné vers la gauche), en SVG.
// Une articulation se décrit par quelques réglages :
//   tongue : forme de la langue (voir TONGUE)            lips : 'neutral' | 'closed' | 'rounded' | 'spread' | 'labiodental'
//   velum  : 'raised' (air par la bouche) | 'lowered' (air par le nez)
//   glottis: 'voiced' | 'voiceless' | 'aspirated' | 'tense' | 'stop' | 'breathy'
//   contact: lieu de contact ou de rapprochement mis en évidence ('alveolar', 'velar'…)
//   flow   : 'oral' | 'nasal' | 'none' ; puff : true pour une bouffée d'air (aspiration)
// C'est un schéma pédagogique, pas une imagerie médicale.

const BASE = [[206, 240], [203, 222], [195, 192], [172, 168], [140, 160], [112, 164], [92, 170], [84, 176]];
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
  const under = [[tip[0] + 4, tip[1] + 9], [98, 188], [132, 198], [170, 206], [196, 220], [top[0][0], top[0][1]]];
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

const LIP2 = {
  neutral: { up: [56, 135, 12, 7], lo: [56, 167, 12, 8] },
  closed: { up: [56, 143, 12, 7.5], lo: [56, 157.5, 12, 7.5] },
  rounded: { up: [47, 139, 10, 8], lo: [47, 161, 10, 8] },
  spread: { up: [60, 135, 13, 5.5], lo: [60, 168, 13, 6] },
  labiodental: { up: [55, 133, 11, 7], lo: [66, 147, 10, 7] }
};
export function mouthSVG(a = {}, { title = '', size = 300, labels = true } = {}) {
  const lips = LIPS[a.lips || 'neutral'];
  const nasal = a.velum === 'lowered' || a.flow === 'nasal';
  const velTip = nasal ? [198, 152] : [214, 126];
  const c = a.contact && CONTACT[a.contact];
  const flowOral = a.flow !== 'none' && !nasal;
  const vib = a.glottis === 'voiced' || a.glottis === 'breathy';
  const tight = a.glottis === 'tense' || a.glottis === 'stop';
  const L = (txt, x, y, px, py, anchor = 'start') => labels ? `<g class="m-lb"><path d="M${px},${py} L${anchor === 'end' ? x + 3 : x - 3},${y - 3}"/><circle cx="${px}" cy="${py}" r="1.8"/><text x="${x}" y="${y}" text-anchor="${anchor}">${txt}</text></g>` : '';
  const vx0 = labels ? -48 : 20, vw = labels ? 372 : 230;
  return `<svg class="mouth" viewBox="${vx0} 40 ${vw} 252" width="${size}" height="${Math.round(size * 252 / vw)}" role="img" aria-label="${title ? title.replace(/"/g, '') : 'Coupe de la bouche'}">
    <defs><marker id="arw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="m-flow-head"/></marker></defs>
    <path class="m-skin" d="M70,50 C40,60 30,84 40,100 C30,106 30,114 44,118 L46,192 C40,212 52,236 84,246 C120,256 150,262 170,290 L232,290 L232,120 C232,88 204,54 150,45 C120,41 96,44 70,50 Z"/>
    <path class="m-nose" d="M56,104 C90,92 160,90 206,98 C214,102 218,110 216,116 L170,106 C140,104 100,108 72,118 C64,114 58,110 56,104 Z"/>
    <path class="m-cavity" d="M72,128 C96,120 130,112 168,112 L214,128 L224,150 L224,272 L211,272 L209,246 L198,224 L172,210 L134,201 L98,191 L76,179 L72,150 Z"/>
    <path class="m-palate" d="M70,120 C84,114 100,112 112,110 C132,106 150,104 170,106 L170,113 C156,110 140,110 124,113 C110,116 104,120 96,121 C88,122 80,124 72,128 Z"/>
    <path class="m-velum" d="M168,110 C${nasal ? '186,118 194,134' : '190,110 206,116'} ${velTip[0]},${velTip[1]}"/>
    <path class="m-tooth" d="M67,121 L79,120 L81,136 C78,141 72,141 69,137 Z"/>
    <path class="m-tooth" d="M70,178 L80,178 L79,163 C76,159 72,159 70,163 Z"/>
    <path class="m-tongue" d="${tonguePath(a.tongue)}"/>
    ${['up', 'lo'].map(k => { const [x, y, rx, ry] = LIP2[a.lips || 'neutral'][k]; return `<ellipse class="m-lip" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`; }).join('')}
    <path class="m-wall" d="M226,124 L226,272"/>
    <g class="m-larynx"><path class="m-fold ${vib ? 'm-vib' : ''}" d="M206,264 L216,262 M226,264 L216,262"/>${tight ? '<path d="M203,258 L229,258" class="m-tight"/>' : ''}${vib ? '<path class="m-wave" d="M200,276 q3,-4 6,0 t6,0 t6,0 t6,0"/>' : ''}</g>
    ${flowOral ? `<path class="m-flow" d="${smooth([[216, 268], [216, 170], [206, 140], [180, 128], [140, 124], [104, 132], a.lips === 'closed' ? [76, 150] : [44, 152]])}" marker-end="url(#arw)"/>` : ''}
    ${nasal && a.flow !== 'none' ? '<path class="m-flow nasal" d="M214,268 C214,200 214,140 204,112 C170,98 100,98 40,104" marker-end="url(#arw)"/>' : ''}
    ${a.puff ? '<g class="m-puff"><path d="M28,140 q-6,6 0,12"/><path d="M20,133 q-9,13 0,26"/></g>' : ''}
    ${c ? `<circle class="m-contact" cx="${c[0]}" cy="${c[1]}" r="8"/><circle class="m-contact-dot" cx="${c[0]}" cy="${c[1]}" r="2.5"/>` : ''}
    ${L('lèvres', -44, 160, 50, 152)}
    ${L('dents', -44, 136, 72, 130)}
    ${L('alvéoles', -44, 112, 94, 120)}
    ${L('nez', 248, 70, 150, 100)}
    ${L('palais', 248, 92, 140, 108)}
    ${L('voile', 248, 114, velTip[0] - 6, velTip[1] - (nasal ? 6 : 2))}
    ${L('langue', 248, 190, 150, 176)}
    ${L('gorge', 248, 230, 222, 220)}
    ${L('cordes vocales', 248, 268, 216, 263)}
  </svg>`;
}

// Ce que fait la bouche, en mots simples (affiché sous le schéma).
const T_TXT = {
  alveolar: 'la pointe de la langue touche les <b>alvéoles</b> (la petite bosse juste derrière les dents du haut)',
  dental: 'la pointe de la langue touche <b>l’arrière des dents du haut</b>',
  interdental: 'la pointe de la langue <b>passe entre les dents</b>',
  postalveolar: 'la langue remonte <b>juste derrière les alvéoles</b>, la pointe un peu reculée',
  retroflex: 'la pointe de la langue <b>se recourbe vers l’arrière</b>, sous le palais',
  palatal: 'le dos de la langue <b>se soulève vers le palais</b> (le dur, au milieu)',
  velar: 'l’<b>arrière de la langue</b> se soulève contre le <b>voile du palais</b> (comme pour « k »)',
  uvular: 'l’arrière de la langue recule <b>tout au fond</b>, vers la luette',
  pharyngeal: 'la racine de la langue recule et <b>la gorge se serre</b>',
  emphatic: 'la pointe touche les alvéoles <b>et</b> la racine de la langue est tirée vers la gorge : le son devient « lourd »',
  flap: 'la pointe de la langue <b>frappe une seule fois</b>, très vite, les alvéoles',
  lateral: 'la pointe touche les alvéoles et l’air passe <b>sur les côtés</b> de la langue',
  i: 'la langue est <b>haute et en avant</b>, juste sous le palais', e: 'la langue est <b>mi-haute, en avant</b>',
  a: 'la langue est <b>basse</b>, la bouche bien ouverte', o: 'la langue est <b>en arrière, mi-haute</b>',
  u: 'la langue est <b>haute et en arrière</b>', eo: 'la langue est <b>en arrière, assez basse</b>',
  eu: 'la langue est <b>haute et en arrière</b>, sans arrondir les lèvres', schwa: 'la langue est <b>au repos, au centre</b>'
};
const L_TXT = { closed: 'les <b>lèvres se ferment</b>', rounded: 'les lèvres <b>s’arrondissent et avancent</b>', spread: 'les lèvres <b>s’étirent</b> comme pour sourire', labiodental: 'les <b>dents du haut touchent la lèvre du bas</b>' };
const G_TXT = { voiced: 'les <b>cordes vocales vibrent</b> (pose ta main sur ta gorge : ça vibre)', voiceless: 'les cordes vocales <b>ne vibrent pas</b>', aspirated: 'pas de vibration, et une <b>bouffée d’air</b> sort (une feuille de papier devant ta bouche bouge)', tense: '<b>gorge serrée</b>, aucun souffle', stop: 'la gorge <b>se ferme une fraction de seconde</b>', breathy: 'un <b>souffle</b> passe dans la gorge' };
export function mouthText(a = {}) {
  const out = [];
  if (a.lips && L_TXT[a.lips]) out.push(L_TXT[a.lips]);
  if (a.tongue && T_TXT[a.tongue]) out.push(T_TXT[a.tongue]);
  const nasal = a.velum === 'lowered' || a.flow === 'nasal';
  if (nasal) out.push('le voile du palais s’abaisse : <b>l’air sort par le nez</b>');
  else if (a.flow === 'none') out.push('l’air est <b>bloqué un instant</b>, puis relâché');
  else out.push('l’air sort <b>par la bouche</b>');
  if (a.glottis && G_TXT[a.glottis]) out.push(G_TXT[a.glottis]);
  else if (a.puff) out.push('une petite bouffée d’air sort');
  const s = out.join(' ; ');
  return s ? s[0].toUpperCase() + s.slice(1) + '.' : '';
}

export const MOUTH_LEGEND = '<p class="small muted">Vue de profil, visage tourné vers la gauche. <span class="mlg mlg-tongue"></span> langue · <span class="mlg mlg-contact"></span> l’endroit où ça touche · flèche bleue : le trajet de l’air.</p>';
