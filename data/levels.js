// Niveaux et objectifs pédagogiques (inspirés du CECRL), avec ce que l'application couvre réellement.
export const LEVELS = ['Débutant absolu', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const COMMON = {
  'A1': ['Comprendre et utiliser des expressions familières du quotidien', 'Se présenter et présenter quelqu\u2019un', 'Poser des questions simples (où, qui, quoi, combien)', 'Comprendre des phrases courtes lues lentement'],
  'A2': ['Comprendre des phrases fréquentes (achats, famille, travail)', 'Raconter un événement passé simplement', 'Échanger lors de tâches simples et habituelles', 'Lire des textes courts et simples (messages, menus)'],
  'B1': ['Comprendre l\u2019essentiel d\u2019une conversation claire sur des sujets familiers', 'Se débrouiller en voyage', 'Raconter une expérience, exprimer une opinion', 'Lire des textes factuels et des récits simples'],
  'B2': ['Comprendre l\u2019essentiel d\u2019un épisode de série sans sous-titres', 'Argumenter et nuancer', 'Lire des articles et de la fiction contemporaine'],
  'C1': ['Comprendre des textes longs et exigeants, saisir l\u2019implicite', 'S\u2019exprimer spontanément et couramment', 'Lire de la littérature'],
  'C2': ['Comprendre pratiquement tout, à l\u2019écrit comme à l\u2019oral', 'Restituer et nuancer finement', 'Lire la littérature classique']
};

export const OBJECTIVES = {
  ja: {
    'Débutant absolu': ['Lire et écrire les 46 hiragana et leurs variantes', 'Lire les katakana et les mots empruntés', 'Comprendre les sons combinés, le petit っ et les voyelles longues', 'Savoir ce qu\u2019est un kanji (sens, lectures on/kun)'],
    'A1': [...COMMON.A1, 'Construire X は Y です, utiliser を, に, で, の, か', 'Conjuguer au présent poli (-ます)', 'Reconnaître une trentaine de kanji de base'],
    'A2': [...COMMON.A2, 'Formes en -て, passé familier, adjectifs conjugués', 'Environ 300 kanji (niveau JLPT N4)'],
    'B1': [...COMMON.B1, 'Registres poli / familier / honorifique de base', 'Environ 650 kanji (JLPT N3)'],
    'B2': [...COMMON.B2, 'Environ 1 000 kanji (JLPT N2)'], 'C1': [...COMMON.C1, 'Environ 2 000 kanji jōyō (JLPT N1)'], 'C2': COMMON.C2
  },
  zh: {
    'Débutant absolu': ['Lire le pinyin', 'Distinguer et produire les 4 tons et le ton neutre', 'Connaître les règles de changement de ton (3e + 3e, 不, 一)', 'Comprendre la logique des caractères : pictogrammes, clés, composés phonétiques'],
    'A1': [...COMMON.A1, 'Utiliser 是, 叫, 很, 的, 有/没有, 吗, 呢', 'Compter et utiliser les classificateurs de base', 'Reconnaître environ 150 caractères (HSK 1)'],
    'A2': [...COMMON.A2, 'Aspect avec 了, 过, comparaison avec 比', 'Environ 300 caractères (HSK 2)'],
    'B1': [...COMMON.B1, 'Compléments de résultat et de direction', 'Environ 600 caractères (HSK 3)'],
    'B2': [...COMMON.B2, 'Comprendre les dialogues de C-dramas modernes'], 'C1': [...COMMON.C1, 'Expressions en quatre caractères (chengyu)'], 'C2': COMMON.C2
  },
  ar: {
    'Débutant absolu': ['Reconnaître les 28 lettres dans toutes leurs positions', 'Lire les voyelles courtes, le sukūn et la shadda', 'Lire les voyelles longues, la tāʾ marbūṭa et l\u2019article (lettres solaires/lunaires)', 'Lire des mots simples entièrement vocalisés'],
    'A1': [...COMMON.A1, 'Phrase nominale, genre masculin/féminin', 'Pronoms et suffixes possessifs', 'Verbes courants à la 1re personne du présent'],
    'A2': [...COMMON.A2, 'Conjugaison complète du présent et du passé', 'Lire des textes courts partiellement vocalisés'],
    'B1': [...COMMON.B1, 'Système des racines et des schèmes', 'Lire sans voyelles des textes simples'],
    'B2': [...COMMON.B2, 'Introduction aux dialectes (égyptien, levantin, maghrébin)'], 'C1': [...COMMON.C1, 'Lire la presse et la littérature moderne'], 'C2': [...COMMON.C2, 'Arabe classique et poésie']
  }
};

// Unités qui servent de base à chaque évaluation
export const EVAL_UNITS = {
  ja: { 'Débutant absolu': ['ja-u1', 'ja-u2'], 'A1': ['ja-u3', 'ja-u4'] },
  zh: { 'Débutant absolu': ['zh-u1', 'zh-u2'], 'A1': ['zh-u3', 'zh-u4'] },
  ar: { 'Débutant absolu': ['ar-u1'], 'A1': ['ar-u2'] }
};
