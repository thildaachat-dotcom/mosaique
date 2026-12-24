// Audio : synthèse vocale de l'appareil (hors ligne sur iPhone) + reconnaissance vocale si disponible.
import { store } from './store.js';

const TTS = { ja: 'ja-JP', zh: 'zh-CN', ar: 'ar-SA', fr: 'fr-FR', ko: 'ko-KR', en: 'en-GB' };
let voices = [];
function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

export const ttsAvailable = () => !!window.speechSynthesis;

export function voiceFor(lang) {
  const code = TTS[lang] || lang;
  const base = code.split('-')[0];
  const list = voices.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(base));
  return list.find(v => v.lang.replace('_', '-') === code && /premium|enhanced|amélior/i.test(v.name))
      || list.find(v => v.lang.replace('_', '-') === code) || list[0] || null;
}

// iOS : le son de la synthèse vocale peut être coupé par le mode silencieux.
// On demande une session audio « lecture » (Safari 16.4+) et on joue un court silence
// au premier toucher pour débloquer l'audio de la page.
let unlocked = false;
function silentWav() {
  const n = 800, b = new ArrayBuffer(44 + n * 2), d = new DataView(b);
  const w = (o, s) => [...s].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
  d.setUint32(24, 8000, true); d.setUint32(28, 16000, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, n * 2, true);
  return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
}
export function unlockAudio() {
  if (unlocked) return; unlocked = true;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  try { const a = new Audio(silentWav()); a.setAttribute('playsinline', ''); a.play().catch(() => {}); } catch (e) {}
}

let current = null, lastWarn = 0;
function warnSilent() {
  if (Date.now() - lastWarn < 60000) return; lastWarn = Date.now();
  import('./ui.js').then(m => m.toast('Pas de son ? Désactive le mode silencieux (bouton sur le côté de l\u2019iPhone) et monte le volume. Voix : Réglages iOS → Accessibilité → Contenu énoncé → Voix.', 7000)).catch(() => {});
}

export function speak(text, lang, { slow = false, onend } = {}) {
  if (!window.speechSynthesis || !text) { onend && onend(); return; }
  unlockAudio();
  const ss = speechSynthesis;
  if (!voices.length) loadVoices();
  const u = new SpeechSynthesisUtterance(text.replace(/[|]/g, ''));
  u.lang = TTS[lang] || lang;
  const v = voiceFor(lang); if (v) u.voice = v;
  const base = store.state.settings.rate || 1;
  u.rate = slow ? Math.max(0.4, base * 0.6) : base * 0.95;
  u.volume = 1;
  let started = false;
  u.onstart = () => { started = true; };
  if (onend) { u.onend = onend; u.onerror = onend; }
  current = u; // garde une référence : sinon Safari peut abandonner l'énoncé
  const go = () => { try { ss.resume(); } catch (e) {} ss.speak(u); };
  // Safari avale parfois un énoncé lancé juste après cancel() : on le décale un peu.
  if (ss.speaking || ss.pending) { ss.cancel(); setTimeout(go, 80); } else go();
  setTimeout(() => { if (current === u && !started && !ss.speaking) warnSilent(); }, 2500);
}
export const stopSpeaking = () => window.speechSynthesis && speechSynthesis.cancel();

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const recognitionAvailable = () => !!SR;

export function listen(lang) {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error('Reconnaissance vocale indisponible sur cet appareil'));
    const r = new SR();
    r.lang = TTS[lang] || lang;
    r.interimResults = false;
    r.maxAlternatives = 3;
    let done = false;
    r.onresult = e => {
      done = true;
      const alts = Array.from(e.results[0]).map(a => a.transcript);
      resolve(alts);
    };
    r.onerror = e => { if (!done) reject(new Error(e.error === 'not-allowed' ? 'Micro non autorisé' : 'Je n\u2019ai rien entendu')); };
    r.onend = () => { if (!done) reject(new Error('Je n\u2019ai rien entendu')); };
    try { r.start(); } catch (e) { reject(e); }
    setTimeout(() => { try { r.stop(); } catch (e) {} }, 8000);
  });
}
