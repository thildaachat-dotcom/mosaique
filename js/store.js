// Persistance durable : IndexedDB (principal) + copie localStorage (secours).
// Chaque modification est enregistrée en moins d'une demi-seconde, et
// immédiatement quand l'application passe en arrière-plan ou se ferme.

const DB = 'mosaique', STORE = 'kv', KEY = 'state', LS = 'mosaique-state';
export const LANGS = ['ja', 'zh', 'ar', 'ko', 'en'];

function freshLang() {
  return {
    srs: {},          // id -> fiche de mémorisation
    lessons: {},      // id -> { done, best, at, attempts }
    skills: { reading: [], listening: [], writing: [], speaking: [] },
    history: [],      // sessions terminées
    days: {},         // 'AAAA-MM-JJ' -> nb de réponses
    placement: null,
    evals: {},        // niveau -> { score, passed, at, detail }
    scenes: {}, travel: {}, culture: {}, songs: {},
    favs: [],
    exam: { vocab: {} }, // mots des listes JLPT / HSK / TOPIK déjà rencontrés
    examTests: {},
    pron: {},            // son -> { best, at } (quiz d'oreille)       // niveau -> { best, last, at, n }
    user: { vocab: {}, library: [], lyrics: [] }
  };
}
function fresh() {
  return {
    version: 1,
    createdAt: Date.now(),
    settings: { theme: 'auto', rate: 1, lang: 'ja', apiKey: '', model: 'claude-opus-5-5', lastBackup: 0, showReading: true, showTrans: false, onboarded: false },
    langs: Object.fromEntries(LANGS.map(l => [l, freshLang()])),
    session: null
  };
}

function migrate(s) {
  const base = fresh();
  if (!s || typeof s !== 'object') return base;
  s.settings = { ...base.settings, ...(s.settings || {}) };
  s.langs = s.langs || {};
  for (const l of LANGS) {
    const f = freshLang(), cur = s.langs[l] || {};
    s.langs[l] = { ...f, ...cur, skills: { ...f.skills, ...(cur.skills || {}) }, user: { ...f.user, ...(cur.user || {}) }, exam: { ...f.exam, ...(cur.exam || {}) } };
  }
  s.version = 1;
  return s;
}

let db = null;
function openDB() {
  return new Promise((res, rej) => {
    if (!('indexedDB' in window)) return rej(new Error('no idb'));
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
function idbGet() {
  return new Promise((res, rej) => {
    const t = db.transaction(STORE, 'readonly').objectStore(STORE).get(KEY);
    t.onsuccess = () => res(t.result); t.onerror = () => rej(t.error);
  });
}
function idbPut(v) {
  return new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(v, KEY);
    tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error);
  });
}

export const store = {
  state: fresh(),
  persisted: null,
  savedAt: 0,
  async init() {
    let fromIdb = null, fromLs = null;
    try { db = await openDB(); fromIdb = await idbGet(); } catch (e) { db = null; }
    try { const raw = localStorage.getItem(LS); if (raw) fromLs = JSON.parse(raw); } catch (e) {}
    // On garde la version la plus récente des deux copies.
    let s = fromIdb;
    if (fromLs && (!s || (fromLs._savedAt || 0) > (s._savedAt || 0))) s = fromLs;
    this.state = migrate(s);
    try { if (navigator.storage?.persist) this.persisted = await navigator.storage.persist(); } catch (e) {}
    const flush = () => this.saveNow();
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
    window.addEventListener('pagehide', flush);
    window.addEventListener('beforeunload', flush);
    return this.state;
  },
  lang(l) { return this.state.langs[l || this.state.settings.lang]; },
  _t: null,
  save() { clearTimeout(this._t); this._t = setTimeout(() => this.saveNow(), 300); },
  async saveNow() {
    clearTimeout(this._t);
    this.state._savedAt = Date.now();
    const json = JSON.stringify(this.state);
    try { localStorage.setItem(LS, json); } catch (e) {}
    if (db) { try { await idbPut(JSON.parse(json)); } catch (e) {} }
    this.savedAt = this.state._savedAt;
  },
  exportJSON(includeKey = false) {
    const copy = JSON.parse(JSON.stringify(this.state));
    if (!includeKey) copy.settings.apiKey = '';
    copy._exportedAt = new Date().toISOString();
    copy._app = 'Mosaïque';
    return JSON.stringify(copy, null, 1);
  },
  async importJSON(text) {
    const data = JSON.parse(text);
    if (!data || !data.langs) throw new Error('Fichier non reconnu');
    const keepKey = this.state.settings.apiKey;
    this.state = migrate(data);
    if (!this.state.settings.apiKey) this.state.settings.apiKey = keepKey;
    await this.saveNow();
  },
  async resetLang(l) { this.state.langs[l] = freshLang(); await this.saveNow(); },
  async resetAll() { const k = this.state.settings.apiKey; this.state = fresh(); this.state.settings.apiKey = k; await this.saveNow(); }
};
