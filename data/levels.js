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
  },
  ko: {
    'Débutant absolu': ['Lire et écrire toutes les lettres du hangeul et composer des syllabes', 'Distinguer consonnes douces, aspirées et tendues', 'Appliquer les règles de liaison et de nasalisation à la lecture'],
    'A1': [...COMMON.A1, 'Utiliser 은/는, 이/가, 을/를, 에/에서 et la copule 이에요/예요', 'Conjuguer au présent poli -아요/어요 et nier avec 안', 'Les deux systèmes de nombres et les classificateurs courants'],
    'A2': [...COMMON.A2, 'Passé, futur -(으)ㄹ 거예요, envie -고 싶다, capacité -(으)ㄹ 수 있다', 'Relier des phrases : -고, -지만, -아서/어서', 'Demander poliment, honorifiques de base, passer au 반말'],
    'B1': [...COMMON.B1, '-는데, -(으)면, -(으)니까, propositions relatives -는/-(으)ㄴ/-(으)ㄹ', 'Expérience, tentative, promesse : -아/어 보다, -(으)ㄴ 적이 있다, -(으)ㄹ게요', 'Comprendre une scène de drama simple avec sous-titres coréens'],
    'B2': [...COMMON.B2, 'Registres et expressions idiomatiques des dramas'], 'C1': [...COMMON.C1, 'Lire la presse et la littérature contemporaine'], 'C2': COMMON.C2
  }
};

OBJECTIVES.en = {
  'B1': [...COMMON.B1, 'Choisir entre prétérit et present perfect, parler du futur', 'Conditionnels 0, 1, 2 ; modaux de conseil et d\u2019obligation', 'Phrasal verbs et connecteurs les plus fréquents', 'Comprendre un e-mail et une annonce professionnels (TOEIC)'],
  'B2': [...COMMON.B2, '3e conditionnel, passif, discours rapporté, relatives, déduction', 'Éviter les faux amis', 'Décrire un graphique et rédiger un essai argumenté (IELTS)', 'Viser environ 785 au TOEIC ou 5,5–6,5 à l\u2019IELTS'],
  'C1': [...COMMON.C1, 'Viser 945+ au TOEIC ou 7–8 à l\u2019IELTS'], 'C2': COMMON.C2
};

// Unités qui servent de base à chaque évaluation
export const EVAL_UNITS = {
  ja: { 'Débutant absolu': ['ja-u1', 'ja-u2'], 'A1': ['ja-u3', 'ja-u4'] },
  zh: { 'Débutant absolu': ['zh-u1', 'zh-u2'], 'A1': ['zh-u3', 'zh-u4'] },
  ar: { 'Débutant absolu': ['ar-u1'], 'A1': ['ar-u2'] },
  ko: { 'Débutant absolu': ['ko-u1'], 'A1': ['ko-u2'], 'A2': ['ko-u3', 'ko-u5'], 'B1': ['ko-u4'] },
  en: { 'B1': ['en-u1', 'en-u3'], 'B2': ['en-u2', 'en-u4'] }
};
