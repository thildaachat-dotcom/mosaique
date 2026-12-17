// Audio : synthèse vocale de l'appareil (hors ligne sur iPhone) + reconnaissance vocale si disponible.
import { store } from './store.js';

const TTS = { ja: 'ja-JP', zh: 'zh-CN', ar: 'ar-SA', fr: 'fr-FR', ko: 'ko-KR' };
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

export function speak(text, lang, { slow = false, onend } = {}) {
  if (!window.speechSynthesis || !text) { onend && onend(); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/[|]/g, ''));
  u.lang = TTS[lang] || lang;
  const v = voiceFor(lang); if (v) u.voice = v;
  const base = store.state.settings.rate || 1;
  u.rate = slow ? Math.max(0.4, base * 0.6) : base * 0.95;
  if (onend) { u.onend = onend; u.onerror = onend; }
  speechSynthesis.speak(u);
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
