// Sons difficiles pour un francophone, par langue. Chaque son : coupe de la bouche (voir js/mouth.js),
// explication, exemples à écouter et à répéter, paires minimales pour entraîner l'oreille.
// a : articulation dessinée ; ex : [mot, sens] ; pairs : groupes de mots qui ne diffèrent que par ce son.

export default {
  ko: [
    {
      id: 'ko-k', title: 'ㄱ ㅋ ㄲ', sub: 'trois « k » différents',
      intro: 'La langue est au même endroit pour les trois : le dos de la langue touche le voile du palais, comme pour « k ». Ce qui change, c\u2019est l\u2019air et la tension de la gorge.',
      items: [
        { label: 'ㄱ', a: { tongue: 'velar', contact: 'velar', glottis: 'voiceless', flow: 'none' }, desc: 'Doux, avec un tout petit souffle. En début de mot, entre « g » et « k » ; entre deux voyelles, il devient « g ».', ex: [['가다', 'aller'], ['고기', 'viande']] },
        { label: 'ㅋ', a: { tongue: 'velar', contact: 'velar', glottis: 'aspirated', puff: true }, desc: 'Aspiré : un « k » suivi d\u2019une vraie bouffée d\u2019air, comme si tu soufflais une bougie.', ex: [['카드', 'carte'], ['코', 'nez']] },
        { label: 'ㄲ', a: { tongue: 'velar', contact: 'velar', glottis: 'tense', flow: 'none' }, desc: 'Tendu : gorge serrée, aucun souffle, attaque nette et un peu plus aiguë. Proche du « k » de « écart » dit avec force.', ex: [['까다', 'éplucher'], ['꼬리', 'queue']] }
      ],
      tip: 'Mets une feuille de papier devant ta bouche : elle bouge fort avec ㅋ, à peine avec ㄱ, pas du tout avec ㄲ.',
      pairs: [['굴', '쿨', '꿀'], ['개다', '캐다', '깨다'], ['기', '키', '끼']]
    },
    {
      id: 'ko-t', title: 'ㄷ ㅌ ㄸ', sub: 'trois « t »',
      intro: 'La pointe de la langue touche l\u2019arrière des dents du haut (la crête alvéolaire). Même logique que ㄱ ㅋ ㄲ : doux, aspiré, tendu.',
      items: [
        { label: 'ㄷ', a: { tongue: 'alveolar', contact: 'alveolar', glottis: 'voiceless', flow: 'none' }, desc: 'Doux, petit souffle ; « d » entre deux voyelles.', ex: [['달', 'lune'], ['다리', 'jambe, pont']] },
        { label: 'ㅌ', a: { tongue: 'alveolar', contact: 'alveolar', glottis: 'aspirated', puff: true }, desc: 'Aspiré, bouffée d\u2019air nette.', ex: [['탈', 'masque'], ['타다', 'monter (en voiture)']] },
        { label: 'ㄸ', a: { tongue: 'alveolar', contact: 'alveolar', glottis: 'tense', flow: 'none' }, desc: 'Tendu, sans souffle, gorge serrée.', ex: [['딸', 'fille'], ['따다', 'cueillir']] }
      ],
      pairs: [['달', '탈', '딸'], ['다', '타', '따']]
    },
    {
      id: 'ko-p', title: 'ㅂ ㅍ ㅃ', sub: 'trois « p »',
      intro: 'Les lèvres se ferment puis s\u2019ouvrent. Doux, aspiré, tendu.',
      items: [
        { label: 'ㅂ', a: { lips: 'closed', contact: 'bilabial', glottis: 'voiceless', flow: 'none' }, desc: 'Doux ; « b » entre deux voyelles.', ex: [['불', 'feu'], ['바다', 'mer']] },
        { label: 'ㅍ', a: { lips: 'closed', contact: 'bilabial', glottis: 'aspirated', puff: true }, desc: 'Aspiré, bouffée d\u2019air.', ex: [['풀', 'herbe, colle'], ['파', 'oignon vert']] },
        { label: 'ㅃ', a: { lips: 'closed', contact: 'bilabial', glottis: 'tense', flow: 'none' }, desc: 'Tendu, lèvres serrées, sans souffle.', ex: [['뿔', 'corne'], ['빵', 'pain']] }
      ],
      pairs: [['불', '풀', '뿔'], ['방', '팡', '빵']]
    },
    {
      id: 'ko-j', title: 'ㅈ ㅊ ㅉ', sub: 'trois « tch »',
      intro: 'Le plat de la langue s\u2019appuie contre l\u2019avant du palais, pointe vers les dents du bas. Le son est entre « tch » et « ts ».',
      items: [
        { label: 'ㅈ', a: { tongue: 'palatal', contact: 'palatal', glottis: 'voiceless', flow: 'none' }, desc: 'Doux ; « dj » entre deux voyelles.', ex: [['자다', 'dormir'], ['지금', 'maintenant']] },
        { label: 'ㅊ', a: { tongue: 'palatal', contact: 'palatal', glottis: 'aspirated', puff: true }, desc: 'Aspiré.', ex: [['차', 'voiture, thé'], ['친구', 'ami']] },
        { label: 'ㅉ', a: { tongue: 'palatal', contact: 'palatal', glottis: 'tense', flow: 'none' }, desc: 'Tendu, sans souffle.', ex: [['짜다', 'salé'], ['찌개', 'ragoût']] }
      ],
      pairs: [['자다', '차다', '짜다']]
    },
    {
      id: 'ko-s', title: 'ㅅ ㅆ', sub: 's doux et s tendu',
      intro: 'La pointe de la langue s\u2019approche des alvéoles sans les toucher. Devant ㅣ, la langue recule un peu : 시 se dit presque « chi ».',
      items: [
        { label: 'ㅅ', a: { tongue: 'alveolar', contact: 'alveolar', glottis: 'breathy' }, desc: 'Doux, un peu soufflé.', ex: [['사다', 'acheter'], ['살', 'chair, âge']] },
        { label: 'ㅆ', a: { tongue: 'alveolar', contact: 'alveolar', glottis: 'tense' }, desc: 'Tendu, plus fort et plus aigu, sans souffle.', ex: [['싸다', 'bon marché'], ['쌀', 'riz (cru)']] }
      ],
      pairs: [['사다', '싸다'], ['살', '쌀']]
    },
    {
      id: 'ko-r', title: 'ㄹ', sub: 'tantôt r roulé, tantôt l',
      intro: 'Une seule lettre, deux sons selon sa place.',
      items: [
        { label: 'ㄹ entre voyelles', a: { tongue: 'flap', contact: 'alveolar', glottis: 'voiced' }, desc: 'La pointe de la langue tape une seule fois derrière les dents du haut, très vite, comme le « r » espagnol de « pero ». Jamais le « r » de gorge français.', ex: [['나라', 'pays'], ['머리', 'tête']] },
        { label: 'ㄹ final ou ㄹㄹ', a: { tongue: 'lateral', contact: 'alveolar', glottis: 'voiced' }, desc: 'Un vrai « l » : la langue reste collée derrière les dents, l\u2019air passe sur les côtés.', ex: [['말', 'parole, cheval'], ['빨리', 'vite']] }
      ]
    },
    {
      id: 'ko-eo', title: 'ㅓ ㅗ', sub: 'deux « o »',
      intro: 'Le piège le plus fréquent pour un francophone : ㅓ n\u2019est pas un « o ».',
      items: [
        { label: 'ㅓ', a: { tongue: 'eo', lips: 'neutral', glottis: 'voiced' }, desc: 'Bouche ouverte, lèvres détendues, pas arrondies : entre le « o » de « porte » et le « eu » de « peur ».', ex: [['어머니', 'mère'], ['서울', 'Séoul']] },
        { label: 'ㅗ', a: { tongue: 'o', lips: 'rounded', glottis: 'voiced' }, desc: 'Lèvres bien arrondies et avancées, comme le « ô » de « beau ».', ex: [['오다', 'venir'], ['고기', 'viande']] }
      ],
      pairs: [['어', '오'], ['거리', '고리'], ['선', '손']]
    },
    {
      id: 'ko-eu', title: 'ㅡ ㅜ', sub: '« ou » souriant et « ou » arrondi',
      intro: 'Le français n\u2019a pas ㅡ. Astuce : dis « ou », puis souris sans bouger la langue.',
      items: [
        { label: 'ㅡ', a: { tongue: 'eu', lips: 'spread', glottis: 'voiced' }, desc: 'Lèvres étirées comme un sourire, langue haute et en arrière.', ex: [['그', 'ce, il'], ['크다', 'grand']] },
        { label: 'ㅜ', a: { tongue: 'u', lips: 'rounded', glottis: 'voiced' }, desc: 'Le « ou » français, lèvres arrondies.', ex: [['우유', 'lait'], ['구두', 'chaussures']] }
      ],
      pairs: [['으', '우'], ['그', '구']]
    },
    {
      id: 'ko-ng', title: 'ㅇ ㄴ en fin de syllabe', sub: '« ng » ou « n »',
      intro: 'En fin de syllabe, ㅇ se prononce « ng » (comme dans « parking ») et ㄴ « n ». Ils changent le sens.',
      items: [
        { label: '-ㅇ (ng)', a: { tongue: 'velar', contact: 'velar', velum: 'lowered', glottis: 'voiced' }, desc: 'Le dos de la langue ferme vers le voile du palais ; l\u2019air sort par le nez.', ex: [['강', 'rivière'], ['방', 'chambre']] },
        { label: '-ㄴ (n)', a: { tongue: 'alveolar', contact: 'alveolar', velum: 'lowered', glottis: 'voiced' }, desc: 'La pointe de la langue se pose derrière les dents du haut ; l\u2019air sort par le nez.', ex: [['간', 'foie'], ['반', 'moitié, classe']] }
      ],
      pairs: [['강', '간'], ['방', '반'], ['종', '존']]
    }
  ],

  zh: [
    {
      id: 'zh-retro', title: 'zh ch sh r', sub: 'la langue retournée',
      intro: 'La pointe de la langue remonte et recule derrière la crête des dents du haut, sans toucher le palais à plat. Les lèvres ne sont pas arrondies.',
      items: [
        { label: 'zh', a: { tongue: 'retroflex', contact: 'retroflex', glottis: 'voiceless', flow: 'none' }, desc: '« dj » langue retournée, sans souffle.', ex: [['中国', 'Chine'], ['知道', 'savoir']] },
        { label: 'ch', a: { tongue: 'retroflex', contact: 'retroflex', glottis: 'aspirated', puff: true }, desc: 'Même position, avec une bouffée d\u2019air.', ex: [['吃', 'manger'], ['茶', 'thé']] },
        { label: 'sh', a: { tongue: 'retroflex', contact: 'retroflex', glottis: 'voiceless' }, desc: '« ch » langue retournée : l\u2019air frotte sous la pointe.', ex: [['是', 'être'], ['书', 'livre']] },
        { label: 'r', a: { tongue: 'retroflex', contact: 'retroflex', glottis: 'voiced' }, desc: 'Comme sh, mais avec la voix : entre le « j » de « jour » et le « r » anglais.', ex: [['人', 'personne'], ['热', 'chaud']] }
      ],
      pairs: [['是', '四'], ['知', '资'], ['热', '乐']]
    },
    {
      id: 'zh-pal', title: 'j q x', sub: 'langue à plat, sourire',
      intro: 'La pointe reste derrière les dents du bas ; c\u2019est le plat de la langue qui monte vers le palais. Lèvres étirées. Toujours suivis de i ou ü.',
      items: [
        { label: 'j', a: { tongue: 'palatal', contact: 'palatal', lips: 'spread', glottis: 'voiceless', flow: 'none' }, desc: 'Un « dj » très doux, sans souffle.', ex: [['家', 'maison, famille'], ['九', 'neuf']] },
        { label: 'q', a: { tongue: 'palatal', contact: 'palatal', lips: 'spread', glottis: 'aspirated', puff: true }, desc: 'Un « tch » aspiré.', ex: [['去', 'aller'], ['七', 'sept']] },
        { label: 'x', a: { tongue: 'palatal', contact: 'palatal', lips: 'spread', glottis: 'voiceless' }, desc: 'Entre « s » et « ch », en souriant.', ex: [['谢谢', 'merci'], ['小', 'petit']] }
      ],
      pairs: [['西', '诗', '丝'], ['机', '知'], ['七', '吃']]
    },
    {
      id: 'zh-dent', title: 'z c s', sub: 'la langue contre les dents',
      intro: 'La pointe de la langue touche l\u2019arrière des dents du haut. Attention, z et c ne se lisent pas comme en français.',
      items: [
        { label: 'z', a: { tongue: 'dental', contact: 'dental', glottis: 'voiceless', flow: 'none' }, desc: '« dz », sans souffle.', ex: [['在', 'être à'], ['早', 'tôt']] },
        { label: 'c', a: { tongue: 'dental', contact: 'dental', glottis: 'aspirated', puff: true }, desc: '« ts » suivi d\u2019une bouffée d\u2019air.', ex: [['菜', 'plat, légume'], ['草', 'herbe']] },
        { label: 's', a: { tongue: 'dental', contact: 'dental', glottis: 'voiceless' }, desc: 'Le « s » français.', ex: [['三', 'trois'], ['四', 'quatre']] }
      ],
      pairs: [['四', '是', '戏'], ['菜', '柴'], ['在', '债']]
    },
    {
      id: 'zh-asp', title: 'b/p d/t g/k', sub: 'le souffle, pas la voix',
      intro: 'En mandarin, b, d, g ne vibrent pas comme en français : ce sont des « p, t, k » sans souffle. p, t, k sont les mêmes avec une forte bouffée d\u2019air.',
      items: [
        { label: 'b', a: { lips: 'closed', contact: 'bilabial', glottis: 'voiceless', flow: 'none' }, desc: '« p » sans souffle.', ex: [['爸爸', 'papa'], ['八', 'huit']] },
        { label: 'p', a: { lips: 'closed', contact: 'bilabial', glottis: 'aspirated', puff: true }, desc: '« p » avec souffle.', ex: [['怕', 'avoir peur'], ['朋友', 'ami']] },
        { label: 'g', a: { tongue: 'velar', contact: 'velar', glottis: 'voiceless', flow: 'none' }, desc: '« k » sans souffle.', ex: [['哥哥', 'grand frère'], ['高', 'haut']] },
        { label: 'k', a: { tongue: 'velar', contact: 'velar', glottis: 'aspirated', puff: true }, desc: '« k » avec souffle.', ex: [['看', 'regarder'], ['苦', 'amer']] }
      ],
      pairs: [['爸', '怕'], ['大', '踏'], ['古', '苦']]
    },
    {
      id: 'zh-u', title: 'ü et u', sub: '« u » et « ou »',
      intro: 'Bonne nouvelle : ü est le « u » français de « tu ». Après j, q, x et y, il s\u2019écrit u sans tréma mais se dit toujours ü.',
      items: [
        { label: 'ü', a: { tongue: 'i', lips: 'rounded', glottis: 'voiced' }, desc: 'Langue en avant comme pour « i », lèvres arrondies : « u ».', ex: [['绿', 'vert'], ['去', 'aller']] },
        { label: 'u', a: { tongue: 'u', lips: 'rounded', glottis: 'voiced' }, desc: 'Le « ou » français.', ex: [['路', 'route'], ['五', 'cinq']] }
      ],
      pairs: [['绿', '路'], ['女', '怒']]
    },
    {
      id: 'zh-nng', title: '-n et -ng', sub: 'deux nasales finales',
      intro: 'Une syllabe peut finir par -n (langue en avant) ou -ng (langue en arrière). C\u2019est une autre syllabe, un autre mot.',
      items: [
        { label: '-n', a: { tongue: 'alveolar', contact: 'alveolar', velum: 'lowered', glottis: 'voiced' }, desc: 'La pointe se pose derrière les dents du haut. Plus clair.', ex: [['心', 'cœur'], ['金', 'or']] },
        { label: '-ng', a: { tongue: 'velar', contact: 'velar', velum: 'lowered', glottis: 'voiced' }, desc: 'Le dos de la langue monte vers le voile du palais, comme dans « parking ». Plus sombre.', ex: [['星', 'étoile'], ['京', 'capitale']] }
      ],
      pairs: [['心', '星'], ['金', '京'], ['烟', '央']]
    },
    {
      id: 'zh-e', title: 'e', sub: 'un « eu » venu de la gorge',
      intro: 'Le e de 喝 ou 饿 n\u2019existe pas en français. Lèvres détendues, langue en arrière : un « eu » sans arrondir, un peu glissé.',
      items: [
        { label: 'e', a: { tongue: 'eo', lips: 'spread', glottis: 'voiced' }, desc: 'Commence comme un « eu » sans arrondir les lèvres, la voix glisse légèrement vers l\u2019arrière.', ex: [['喝', 'boire'], ['饿', 'avoir faim'], ['车', 'voiture']] }
      ]
    }
  ],

  ar: [
    {
      id: 'ar-ain', title: 'ع et ء', sub: 'la gorge serrée',
      intro: 'Deux sons de gorge sans équivalent en français. Ils changent le sens des mots.',
      items: [
        { label: 'ع ʿayn', a: { tongue: 'pharyngeal', contact: 'pharyngeal', glottis: 'voiced' }, desc: 'La racine de la langue recule vers le fond de la gorge, qui se serre (comme un début de haut-le-cœur), et la voix vibre.', ex: [['عَيْن', 'œil'], ['عَرَبِيّ', 'arabe']] },
        { label: 'ء hamza', a: { glottis: 'stop', contact: 'glottal', flow: 'none' }, desc: 'Un petit arrêt net dans la gorge, comme au milieu de « oh-oh ».', ex: [['أَب', 'père'], ['سُؤال', 'question']] }
      ],
      tip: 'Pour trouver ع : dis « a » en serrant le fond de la gorge, comme si tu soulevais quelque chose de lourd.',
      pairs: [['عَلَم', 'أَلَم']]
    },
    {
      id: 'ar-ha', title: 'ح et ه', sub: 'deux « h »',
      intro: 'ه est un « h » léger venu des cordes vocales. ح est soufflé fort, gorge serrée.',
      items: [
        { label: 'ح ḥāʾ', a: { tongue: 'pharyngeal', contact: 'pharyngeal', glottis: 'breathy' }, desc: 'Souffle fort et rauque, gorge serrée, sans vibration : comme pour faire de la buée sur des lunettes, en serrant.', ex: [['حُبّ', 'amour'], ['أَحْمَد', 'Ahmad']] },
        { label: 'ه hāʾ', a: { glottis: 'breathy', contact: 'glottal' }, desc: 'Un « h » doux, aspiré, comme en anglais « hello ».', ex: [['هُوَ', 'il'], ['هُنا', 'ici']] }
      ],
      pairs: [['حَرّ', 'هِرّ']]
    },
    {
      id: 'ar-qaf', title: 'ق et ك', sub: '« k » profond',
      intro: 'ك est le « k » français. Pour ق, le dos de la langue touche plus loin, contre la luette.',
      items: [
        { label: 'ق qāf', a: { tongue: 'uvular', contact: 'uvular', glottis: 'voiceless', flow: 'none' }, desc: 'Un « k » très profond, sans souffle, qui assombrit la voyelle suivante.', ex: [['قَلْب', 'cœur'], ['قَمَر', 'lune']] },
        { label: 'ك kāf', a: { tongue: 'velar', contact: 'velar', glottis: 'voiceless' }, desc: 'Le « k » français.', ex: [['كَلْب', 'chien'], ['كِتاب', 'livre']] }
      ],
      pairs: [['قَلْب', 'كَلْب'], ['قال', 'كال']]
    },
    {
      id: 'ar-kha', title: 'خ et غ', sub: 'la jota et le r parisien',
      intro: 'Le dos de la langue s\u2019approche de la luette et l\u2019air frotte.',
      items: [
        { label: 'خ khāʾ', a: { tongue: 'uvular', contact: 'uvular', glottis: 'voiceless' }, desc: 'Comme la « jota » espagnole ou le « ch » allemand de « Bach » : sans voix.', ex: [['خُبْز', 'pain'], ['أَخ', 'frère']] },
        { label: 'غ ghayn', a: { tongue: 'uvular', contact: 'uvular', glottis: 'voiced' }, desc: 'Le même avec la voix : c\u2019est presque le « r » parisien de « Paris ».', ex: [['غَداً', 'demain'], ['مَغْرِب', 'Maghreb, couchant']] }
      ],
      pairs: [['خَيْر', 'غَيْر'], ['خالٍ', 'غالٍ']]
    },
    {
      id: 'ar-emph', title: 'ص ض ط ظ', sub: 'les consonnes emphatiques',
      intro: 'Même position de la pointe que س د ت ذ, mais le dos de la langue se creuse et recule vers la gorge. Résultat : un son plus sombre, et la voyelle voisine sonne plus grave (le « a » tire vers « o »).',
      items: [
        { label: 'ص ض ط ظ', a: { tongue: 'emphatic', contact: 'alveolar', glottis: 'voiceless' }, desc: 'Pointe derrière les dents du haut + arrière de la langue tiré vers la gorge, bouche un peu plus ouverte.', ex: [['صَيْف', 'été'], ['طِين', 'boue'], ['ضَوْء', 'lumière']] },
        { label: 'س د ت ذ', a: { tongue: 'alveolar', contact: 'alveolar', glottis: 'voiceless' }, desc: 'Les mêmes, en version claire : comme en français.', ex: [['سَيْف', 'épée'], ['تِين', 'figue']] }
      ],
      pairs: [['صَيْف', 'سَيْف'], ['طِين', 'تِين'], ['ضَلّ', 'دَلّ']]
    },
    {
      id: 'ar-th', title: 'ث ذ ظ', sub: 'la langue entre les dents',
      intro: 'Comme le « th » anglais : la pointe de la langue passe entre les dents.',
      items: [
        { label: 'ث thāʾ', a: { tongue: 'interdental', contact: 'interdental', glottis: 'voiceless' }, desc: 'Sans voix, comme dans « think ».', ex: [['ثَلاثة', 'trois'], ['ثَوْب', 'vêtement']] },
        { label: 'ذ dhāl', a: { tongue: 'interdental', contact: 'interdental', glottis: 'voiced' }, desc: 'Avec la voix, comme dans « this ».', ex: [['ذَهَب', 'or'], ['هٰذا', 'ceci']] }
      ],
      pairs: [['ذَلّ', 'زَلّ']]
    },
    {
      id: 'ar-long', title: 'Voyelles brèves et longues', sub: 'la durée change le mot',
      intro: 'ا و ي notent des voyelles longues : tiens-les deux fois plus longtemps. Les voyelles brèves (harakât) sont souvent non écrites.',
      items: [
        { label: 'a / ā', a: { tongue: 'a', glottis: 'voiced' }, desc: 'جَمَل (deux a brefs) contre جَمال (a long).', ex: [['جَمَل', 'chameau'], ['جَمال', 'beauté']] },
        { label: 'i / ī · u / ū', a: { tongue: 'i', lips: 'spread', glottis: 'voiced' }, desc: 'Même principe pour i et u.', ex: [['كَبِير', 'grand'], ['نُور', 'lumière']] }
      ],
      pairs: [['جَمَل', 'جَمال'], ['كَتَبَ', 'كاتَبَ'], ['عَلِم', 'عالِم']]
    }
  ],

  ja: [
    {
      id: 'ja-r', title: 'ら り る れ ろ', sub: 'le « r » japonais',
      intro: 'Ni « r » français, ni « l » : la pointe de la langue tape une seule fois, très vite, juste derrière les dents du haut.',
      items: [
        { label: 'r', a: { tongue: 'flap', contact: 'alveolar', glottis: 'voiced' }, desc: 'Un battement léger, presque un « d » très rapide. Dis « la » en touchant à peine.', ex: [['ありがとう', 'merci'], ['そら', 'ciel'], ['りょうり', 'cuisine']] }
      ],
      tip: 'Dis « edo » très vite plusieurs fois : le « d » devient le « r » japonais.'
    },
    {
      id: 'ja-fu', title: 'ふ', sub: 'souffler sans les dents',
      intro: 'Ce n\u2019est pas un « f » : les dents ne touchent pas la lèvre.',
      items: [
        { label: 'fu', a: { lips: 'closed', contact: 'bilabial', glottis: 'voiceless', flow: 'oral' }, desc: 'Rapproche les deux lèvres et souffle doucement entre elles, comme pour refroidir une soupe.', ex: [['ふゆ', 'hiver'], ['ふね', 'bateau'], ['とうふ', 'tofu']] }
      ]
    },
    {
      id: 'ja-tsu', title: 'つ et す', sub: '« ts » et « s »',
      intro: 'つ commence par un « t » collé au « s » : la langue touche d\u2019abord, puis l\u2019air frotte.',
      items: [
        { label: 'tsu', a: { tongue: 'alveolar', contact: 'alveolar', glottis: 'voiceless', flow: 'none' }, desc: 'Comme « ts » dans « tsar ».', ex: [['つくえ', 'bureau (meuble)'], ['なつ', 'été']] },
        { label: 'su', a: { tongue: 'alveolar', contact: 'alveolar', glottis: 'voiceless' }, desc: 'Un simple « s » ; le « u » est souvent presque muet.', ex: [['すし', 'sushi'], ['です', 'être (poli)']] }
      ],
      pairs: [['つき', 'すき'], ['つる', 'する']]
    },
    {
      id: 'ja-u', title: 'う', sub: 'un « ou » sans arrondir',
      intro: 'Le う japonais se dit lèvres détendues, presque étirées, contrairement au « ou » français. Après une consonne sourde, il disparaît souvent : です se dit « dess ».',
      items: [
        { label: 'u japonais', a: { tongue: 'eu', lips: 'spread', glottis: 'voiced' }, desc: 'Langue haute et en arrière, lèvres sans avancer.', ex: [['うみ', 'mer'], ['くうき', 'air']] },
        { label: 'ou français', a: { tongue: 'u', lips: 'rounded', glottis: 'voiced' }, desc: 'À éviter : lèvres arrondies et avancées.', ex: [] }
      ]
    },
    {
      id: 'ja-n', title: 'ん', sub: 'une nasale qui s\u2019adapte',
      intro: 'ん prend la position de la consonne qui suit.',
      items: [
        { label: 'm (avant m, b, p)', a: { lips: 'closed', contact: 'bilabial', velum: 'lowered', glottis: 'voiced' }, desc: 'Lèvres fermées.', ex: [['さんぽ', 'promenade'], ['しんぶん', 'journal']] },
        { label: 'n (avant t, d, n)', a: { tongue: 'alveolar', contact: 'alveolar', velum: 'lowered', glottis: 'voiced' }, desc: 'Pointe derrière les dents.', ex: [['ほんと', 'vrai'], ['こんにちは', 'bonjour']] },
        { label: 'ng (avant k, g et en fin de mot)', a: { tongue: 'velar', contact: 'velar', velum: 'lowered', glottis: 'voiced' }, desc: 'Dos de la langue vers le voile du palais.', ex: [['ぎんこう', 'banque'], ['にほん', 'Japon']] }
      ]
    },
    {
      id: 'ja-long', title: 'Sons longs et っ', sub: 'la durée change le mot',
      intro: 'Chaque kana dure le même temps (une « more »). Une voyelle longue dure deux temps, et le petit っ est un temps de silence avant la consonne.',
      items: [
        { label: 'おばさん / おばあさん', desc: 'Tante / grand-mère : seule la longueur du « a » change.', ex: [['おばさん', 'tante'], ['おばあさん', 'grand-mère']] },
        { label: 'きて / きって', desc: 'Viens / timbre : っ = un temps d\u2019arrêt, la bouche prête pour le « t ».', ex: [['きて', 'viens'], ['きって', 'timbre']] }
      ],
      pairs: [['おばさん', 'おばあさん'], ['きて', 'きって'], ['ここ', 'こうこう']]
    }
  ],
  en: [
    {
      id: 'en-th', title: 'th', sub: 'la langue entre les dents',
      intro: 'Le son le plus célèbre de l\u2019anglais n\u2019existe pas en français. Les francophones le remplacent par « s », « z », « f » ou « d » : c\u2019est la marque n°1 de l\u2019accent français.',
      items: [
        { label: 'th sourd /θ/', a: { tongue: 'interdental', contact: 'interdental', glottis: 'voiceless', flow: 'oral' }, desc: 'Pose la pointe de la langue entre les dents (elle dépasse un tout petit peu) et souffle doucement. Pas de vibration.', ex: [['think', 'penser'], ['three', 'trois'], ['thank you', 'merci']] },
        { label: 'th sonore /ð/', a: { tongue: 'interdental', contact: 'interdental', glottis: 'voiced', flow: 'oral' }, desc: 'Même position, mais la voix vibre. C\u2019est le son de the, this, mother.', ex: [['this', 'ceci'], ['mother', 'mère'], ['the', 'le, la']] }
      ],
      tip: 'Devant un miroir : tu dois voir le bout de ta langue entre tes dents.',
      pairs: [['think', 'sink'], ['three', 'free'], ['they', 'day']]
    },
    {
      id: 'en-r', title: 'r', sub: 'le r anglais ne touche rien',
      intro: 'Le « r » français se fait au fond de la gorge. Le « r » anglais se fait avec la pointe de la langue relevée vers l\u2019arrière, sans rien toucher.',
      items: [
        { label: 'r /ɹ/', a: { tongue: 'retroflex', lips: 'rounded', glottis: 'voiced', flow: 'oral' }, desc: 'Relève la pointe de la langue vers le palais sans le toucher, arrondis un peu les lèvres, et fais vibrer la voix. Rien ne frotte dans la gorge.', ex: [['red', 'rouge'], ['right', 'droite, juste'], ['sorry', 'désolé']] }
      ],
      tip: 'En anglais britannique, le r en fin de mot ne se prononce pas : car se dit « kaa ».',
      pairs: [['right', 'light'], ['read', 'lead']]
    },
    {
      id: 'en-i', title: 'ship / sheep', sub: 'i court et i long',
      intro: 'L\u2019anglais distingue un i court, détendu, et un i long, tendu. Le français n\u2019en a qu\u2019un : beaucoup de mots se confondent.',
      items: [
        { label: 'i court /ɪ/', a: { tongue: 'e', lips: 'neutral', glottis: 'voiced' }, desc: 'Bref et relâché, entre le « i » et le « é » français. Les lèvres ne s\u2019étirent pas.', ex: [['ship', 'bateau'], ['live', 'vivre'], ['sit', 's\u2019asseoir']] },
        { label: 'i long /iː/', a: { tongue: 'i', lips: 'spread', glottis: 'voiced' }, desc: 'Long et tendu, lèvres étirées comme pour sourire : « iii ».', ex: [['sheep', 'mouton'], ['leave', 'partir'], ['seat', 'siège']] }
      ],
      pairs: [['ship', 'sheep'], ['live', 'leave'], ['sit', 'seat']]
    },
    {
      id: 'en-schwa', title: 'ə', sub: 'le schwa, son le plus fréquent',
      intro: 'Dans les syllabes non accentuées, les voyelles anglaises se réduisent à un son neutre et très court, le schwa, proche du « e » de « le ».',
      items: [
        { label: 'schwa /ə/', a: { tongue: 'schwa', lips: 'neutral', glottis: 'voiced' }, desc: 'Bouche détendue, langue au repos, son très bref. Ne prononce pas toutes les voyelles « en entier ».', ex: [['banana', 'banane (bə-NA-nə)'], ['about', 'à propos (ə-BAUT)'], ['doctor', 'médecin (DOC-tə)']] }
      ],
      tip: 'Pense « rythme » : une syllabe forte, les autres réduites. C\u2019est ce qui rend l\u2019anglais fluide.'
    }
  ]
};
