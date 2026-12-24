// Fonctions IA facultatives (conversation, analyse d'expressions).
// La clé API reste sur ton appareil : elle n'est jamais dans le code publié.
import { store } from './store.js';

const LANG_NAME = { ja: 'japonais', zh: 'chinois mandarin (caractères simplifiés, pinyin avec tons)', ar: 'arabe standard moderne (avec voyelles courtes / harakat)', ko: 'coréen (hangeul, romanisation révisée)', en: 'anglais (niveau B1 à C1, préparation TOEIC et IELTS ; corrige aussi les tournures trop françaises)' };
export const MODELS = [
  { id: 'claude-opus-5-5', label: 'Claude Opus 5.5 — le plus fin (≈ 4 $ / 20 $ par million de jetons)' },
  { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5 — équilibré (≈ 2 $ / 10 $)' },
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5 — très économique (≈ 0,10 $ / 0,50 $)' }
];
export const hasKey = () => !!store.state.settings.apiKey;

let clientPromise = null, clientKey = null;
async function client() {
  const key = store.state.settings.apiKey;
  if (!key) throw new Error('Ajoute ta clé API dans Profil → Réglages pour utiliser cette fonction.');
  if (!clientPromise || clientKey !== key) {
    clientKey = key;
    clientPromise = import('../vendor/anthropic.mjs').then(m => new m.default({ apiKey: key, dangerouslyAllowBrowser: true }));
  }
  return clientPromise;
}

async function ask({ system, messages, schema, maxTokens = 4000 }) {
  if (!navigator.onLine) throw new Error('Pas de connexion : cette fonction a besoin d\u2019Internet.');
  const c = await client();
  const model = store.state.settings.model || 'claude-opus-5-5';
  const params = {
    model, max_tokens: maxTokens, system, messages,
    output_config: { effort: 'low', ...(schema ? { format: { type: 'json_schema', schema } } : {}) }
  };
  let res;
  try {
    if (model !== 'claude-haiku-5-5') {
      res = await c.beta.messages.create({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
    } else {
      res = await c.messages.create(params);
    }
  } catch (e) {
    const st = e?.status;
    if (st === 401) throw new Error('Clé API refusée : vérifie-la dans les réglages.');
    if (st === 429) throw new Error('Trop de requêtes ou crédit épuisé. Réessaie dans un instant.');
    if (st === 529 || st === 503) throw new Error('Service momentanément surchargé. Réessaie.');
    throw new Error('Erreur de connexion à l\u2019API : ' + (e?.message || e));
  }
  if (res.stop_reason === 'refusal') throw new Error('La demande a été refusée par le modèle.');
  const text = res.content.filter(b => b.type === 'text').map(b => b.text).join('');
  if (!schema) return text;
  try { return JSON.parse(text); } catch (e) { throw new Error('Réponse illisible, réessaie.'); }
}

const CHAT_SCHEMA = {
  type: 'object', additionalProperties: false,
  required: ['reply', 'reply_reading', 'reply_fr', 'has_errors', 'corrected', 'natural', 'explanation_fr', 'new_words'],
  properties: {
    reply: { type: 'string', description: 'Ta réplique dans la langue étudiée' },
    reply_reading: { type: 'string', description: 'Prononciation de la réplique (rōmaji / pinyin / translittération)' },
    reply_fr: { type: 'string', description: 'Traduction française de ta réplique' },
    has_errors: { type: 'boolean' },
    corrected: { type: 'string', description: 'Phrase de l\u2019apprenant corrigée (vide si pas d\u2019erreur)' },
    natural: { type: 'string', description: 'Formulation plus naturelle de la phrase de l\u2019apprenant' },
    explanation_fr: { type: 'string', description: 'Explication des erreurs en français, brève et bienveillante (vide si rien à dire)' },
    new_words: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['w', 'r', 'fr'], properties: { w: { type: 'string' }, r: { type: 'string' }, fr: { type: 'string' } } } }
  }
};

export async function chatTurn(lang, level, persona, history) {
  const system = `Tu es un partenaire de conversation pour une apprenante francophone qui étudie le ${LANG_NAME[lang]}.
Niveau estimé : ${level}. Adapte strictement ton vocabulaire et ta grammaire à ce niveau (phrases courtes au début).
Rôle / situation : ${persona}.
Règles : réponds toujours dans la langue étudiée (1 à 3 phrases), pose une question pour relancer, reste dans le rôle.
Analyse la dernière phrase de l'apprenante : si elle contient des erreurs, donne la version corrigée, une formulation plus naturelle et une explication courte en français. Si elle écrit en français, propose comment le dire dans la langue étudiée (champ natural).
new_words : 0 à 3 mots utiles de ta réplique. Sois chaleureux, jamais condescendant.`;
  return ask({ system, messages: history, schema: CHAT_SCHEMA, maxTokens: 3000 });
}

const ANALYZE_SCHEMA = {
  type: 'object', additionalProperties: false,
  required: ['expression', 'reading', 'translation', 'literal', 'register', 'words', 'grammar', 'culture', 'examples'],
  properties: {
    expression: { type: 'string', description: 'Expression nettoyée, dans l\u2019écriture standard' },
    reading: { type: 'string', description: 'Prononciation complète (kana + rōmaji pour le japonais, pinyin avec tons, ou translittération)' },
    translation: { type: 'string' },
    literal: { type: 'string', description: 'Traduction mot à mot' },
    register: { type: 'string', description: 'Registre / contexte d\u2019usage (familier, poli, littéraire…)' },
    words: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['w', 'r', 'fr', 'pos'], properties: { w: { type: 'string' }, r: { type: 'string', description: 'kana pour le japonais, pinyin pour le chinois, translittération pour l\u2019arabe, romanisation révisée pour le coréen' }, fr: { type: 'string' }, pos: { type: 'string' } } } },
    grammar: { type: 'string', description: 'Explication de la construction grammaticale en français' },
    culture: { type: 'string', description: 'Note culturelle éventuelle (vide sinon)' },
    examples: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['t', 'r', 'fr'], properties: { t: { type: 'string' }, r: { type: 'string' }, fr: { type: 'string' } } } }
  }
};

export async function analyzeExpression(lang, text, source) {
  const system = `Tu es un professeur expert de ${LANG_NAME[lang]} pour une francophone. Analyse l'expression fournie (source : ${source || 'non précisée'}).
Si l'expression semble être une phrase de série, d'anime ou de chanson, explique-la sans reproduire de longs passages protégés.
Donne 2 exemples originaux et simples. Pour "words", découpe l'expression en mots ; pour le japonais "r" est en hiragana, pour le chinois en pinyin avec tons, pour l'arabe en translittération, pour le coréen en romanisation révisée.`;
  return ask({ system, messages: [{ role: 'user', content: text }], schema: ANALYZE_SCHEMA, maxTokens: 4000 });
}

export async function analyzeLine(lang, text) {
  return analyzeExpression(lang, text, 'paroles fournies par l\u2019utilisatrice');
}
