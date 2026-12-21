// Répliques cultes : citations COURTES, avec le nom de l'œuvre et du personnage (droit de citation, usage pédagogique).
// kind 'quote' = réplique d'une œuvre ; kind 'expr' = expression qu'on entend souvent dans les séries (pas une citation).
// scene = scène de l'Academy où la réplique est affichée.
export const quotes = {
  ja: [
    { kind: 'quote', src: 'Naruto', who: 'Naruto Uzumaki', t: 'まっすぐ自分の言葉は曲げねぇ。それがオレの忍道だ！', r: 'massugu jibun no kotoba wa magenee. sore ga ore no nindō da!', fr: 'Je ne reviens jamais sur ma parole. C’est ça, ma voie du ninja !', scene: 'ja-s2' },
    { kind: 'quote', src: 'Fairy Tail', who: 'Natsu Dragneel', t: '燃えてきたぞ！', r: 'moete kita zo!', fr: 'Je m’enflamme ! (« ça commence à chauffer ! »)', scene: 'ja-s5' },
    { kind: 'quote', src: 'Violet Evergarden', who: 'Violet Evergarden', t: '「愛してる」を知りたいのです。', r: '“aishiteru” o shiritai no desu.', fr: 'Je veux savoir ce que veut dire « je t’aime ».', scene: 'ja-s6' },
    { kind: 'quote', src: 'Demon Slayer (Kimetsu no Yaiba)', who: 'Kyōjurō Rengoku', t: '心を燃やせ。', r: 'kokoro o moyase.', fr: 'Fais brûler ton cœur.', scene: 'ja-s7' },
    { kind: 'quote', src: 'Demon Slayer (Kimetsu no Yaiba)', who: 'Tanjirō Kamado', t: '頑張れ炭治郎頑張れ！', r: 'ganbare Tanjirō ganbare!', fr: 'Courage, Tanjirō, courage !' },
    { kind: 'quote', src: 'Dragon Ball', who: 'Son Goku', t: 'オッス！オラ悟空！', r: 'ossu! ora Gokū!', fr: 'Salut ! Moi, c’est Goku !' }
  ],
  ko: [
    { kind: 'quote', src: 'Goblin (도깨비)', who: 'Kim Shin', t: '날이 좋아서, 날이 좋지 않아서, 날이 적당해서, 모든 날이 좋았다.', r: 'nari joaseo, nari jochi anaseo, nari jeokdanghaeseo, modeun nari joatda.', fr: 'Parce qu’il faisait beau, parce qu’il ne faisait pas beau, parce qu’il faisait juste bon : tous les jours ont été beaux.', scene: 'ko-s2' },
    { kind: 'quote', src: 'The Glory (더 글로리)', who: 'Moon Dong-eun', t: '멋지다 연진아!', r: 'meotjida Yeonjina!', fr: 'Bravo, Yeon-jin ! (dit avec ironie)', scene: 'ko-s6' },
    { kind: 'expr', src: 'Titre de When Life Gives You Tangerines', who: 'Dialecte de Jeju', t: '폭싹 속았수다', r: 'poksak sogatsuda', fr: 'Vous avez vraiment beaucoup travaillé (= 수고 많으셨습니다 en coréen standard).', scene: 'ko-s7' }
  ],
  zh: [
    { kind: 'expr', src: 'Dramas wuxia et historiques', who: 'Pour se dire au revoir', t: '后会有期', r: 'hòu huì yǒu qī', fr: 'Au plaisir de nous revoir.' },
    { kind: 'expr', src: 'Dramas historiques', who: 'Pour sceller une promesse', t: '一言为定', r: 'yì yán wéi dìng', fr: 'C’est promis / marché conclu.' },
    { kind: 'expr', src: 'Dramas de palais', who: 'Un supérieur en colère', t: '放肆！', r: 'fàngsì!', fr: 'Insolent(e) !', scene: 'zh-s1' }
  ],
  ar: [
    { kind: 'expr', src: 'Séries arabes', who: 'Partout', t: 'إِنْ شَاءَ اللّٰهُ', r: 'in shāʾa llāh', fr: 'Si Dieu le veut.' },
    { kind: 'expr', src: 'Séries arabes', who: 'Pour admirer', t: 'مَا شَاءَ اللّٰهُ', r: 'mā shāʾa llāh', fr: 'Ce que Dieu a voulu (pour complimenter).' },
    { kind: 'expr', src: 'Séries arabes', who: 'Pour remercier', t: 'اللّٰهُ يُعْطِيكَ العَافِيَةَ', r: 'allāh yuʿṭīka l-ʿāfiya', fr: 'Que Dieu te donne la santé (= merci pour ton travail).' }
  ]
};
