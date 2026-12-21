// Répliques cultes : citations COURTES, avec le nom de l'œuvre et du personnage (droit de citation, usage pédagogique).
// kind 'quote' = réplique d'une œuvre ; kind 'expr' = expression qu'on entend souvent dans les séries (pas une citation) ;
// kind 'inspi' = phrase écrite « dans l'esprit de » l'œuvre (pas une réplique officielle). by: 'toi' = ajoutée par l'utilisatrice.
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
    { kind: 'expr', src: 'Titre de When Life Gives You Tangerines', who: 'Dialecte de Jeju', t: '폭싹 속았수다', r: 'poksak sogatsuda', fr: 'Vous avez vraiment beaucoup travaillé (= 수고 많으셨습니다 en coréen standard).', scene: 'ko-s7' },
    // Répliques ajoutées par l'utilisatrice (by: 'toi')
    { kind: 'quote', by: 'toi', src: 'Alchemy of Souls (환혼)', who: '', t: '날 위해 목숨을 걸었다고 했잖아. 한 번만 더 해줘.', r: 'nal wihae moksumeul georeotdago haetjana. han beonman deo haejwo.', fr: 'Tu as dit que tu avais risqué ta vie plusieurs fois pour moi. Fais-le une fois de plus.', scene: 'ko-s5' },
    { kind: 'quote', by: 'toi', src: 'Alchemy of Souls (환혼)', who: '', t: '사람을 붙잡으려 하면 떠나고, 놓아주면 돌아오려 한다.', r: 'sarameul butjabeuryeo hamyeon tteonago, noajumyeon doraoryeo handa.', fr: 'Si tu essaies de retenir les gens, ils s’en vont. Si tu les laisses partir, ils essaient de revenir.', scene: 'ko-s5' },
    { kind: 'quote', by: 'toi', src: 'Alchemy of Souls (환혼)', who: 'Jang Uk', t: '거두면 그땐 그 다음 약속을 해주고 싶어서.', r: 'geodumyeon geuttaen geu daeum yaksogeul haejugo sipeoseo.', fr: 'Si tu retires ton épée, alors je voudrais te faire une autre promesse.', scene: 'ko-s5' },
    { kind: 'quote', by: 'toi', src: 'The Penthouse (펜트하우스)', who: '', t: '정상에 오르려면 독을 삼킬 각오도 해야 하는 거야.', r: 'jeongsange oreuryeomyeon dogeul samkil gagodo haeya haneun geoya.', fr: 'Il faut être prête à avaler le poison si tu veux atteindre le sommet.' },
    { kind: 'quote', by: 'toi', src: 'The Penthouse (펜트하우스)', who: '', t: '세상은 권력 있는 사람들의 말을 더 잘 들어.', r: 'sesangeun gwollyeok inneun saramdeurui mareul deo jal deureo.', fr: 'Le monde écoute davantage les personnes qui détiennent le pouvoir.' },
    { kind: 'quote', by: 'toi', src: 'The Penthouse (펜트하우스)', who: '', t: '너 같은 애들이 영화에서 제일 먼저 죽는 거 알아?', r: 'neo gateun aedeuri yeonghwaeseo jeil meonjeo jungneun geo ara?', fr: 'Tu sais que les gens comme toi sont les premiers à mourir dans les films ? (애들 est méprisant ; 사람들 est plus neutre)' },
    { kind: 'quote', by: 'toi', src: 'The K2 (더 케이투)', who: '', t: '내가 손을 더럽히길 원하지 않는다면, 구해달라고 하지 마.', r: 'naega soneul deoreopigil wonhaji anneundamyeon, guhaedallago haji ma.', fr: 'Ne me demande pas de te sauver si tu ne veux pas que je me salisse les mains.' },
    { kind: 'quote', by: 'toi', src: 'Reply 1988 (응답하라 1988)', who: 'Le narrateur (Deok-sun)', t: '신은 모든 곳에 있을 수 없기에 어머니를 만들었다.', r: 'sineun modeun gose isseul su eopgie eomeonireul mandeureotda.', fr: 'Même un dieu ne peut pas être partout à la fois, alors il a créé les mères.' },
    { kind: 'quote', by: 'toi', src: 'Six Flying Dragons (육룡이 나르샤)', who: '', t: '검은 정의를 선택하지 않는다. 죽기를 거부하는 자를 선택할 뿐.', r: 'geomeun jeonguireul seontaekhaji anneunda. jukgireul geobuhaneun jareul seontaekal ppun.', fr: 'L’épée ne choisit pas la justice, elle choisit celui qui refuse de mourir.' },
    { kind: 'quote', by: 'toi', src: 'School 2015: Who Are You (후아유 - 학교 2015)', who: 'Go Eun-byul', t: '다시는 건드리지 마. 이제 네 상대는 나야.', r: 'dasineun geondeuriji ma. ije ne sangdaeneun naya.', fr: 'Ne t’avise plus jamais de la toucher. Maintenant, c’est à moi que tu as affaire.' },
    { kind: 'quote', by: 'toi', src: 'Daily Dose of Sunshine (정신병동에도 아침이 와요)', who: '', t: '밤은 반드시 지나갑니다. 정신병동에도 아침은 와요.', r: 'bameun bandeusi jinagamnida. jeongsinbyeongdongedo achimeun wayo.', fr: 'La nuit finit toujours par passer. Le matin vient même dans un service psychiatrique.' },
    { kind: 'inspi', by: 'toi', src: 'Dear X (친애하는 X)', who: 'Baek Ah-jin (dans l’esprit du personnage)', t: '날 정말 망가뜨리고 싶다면, 나보다 더 나쁜 놈이 되어야 할 거야.', r: 'nal jeongmal manggatteurigo sipdamyeon, naboda deo nappeun nomi doeeoya hal geoya.', fr: 'Si tu veux vraiment me détruire, tu vas devoir devenir pire que moi.' }
  ],
  zh: [
    { kind: 'expr', src: 'Dramas wuxia et historiques', who: 'Pour se dire au revoir', t: '后会有期', r: 'hòu huì yǒu qī', fr: 'Au plaisir de nous revoir.' },
    { kind: 'expr', src: 'Dramas historiques', who: 'Pour sceller une promesse', t: '一言为定', r: 'yì yán wéi dìng', fr: 'C’est promis / marché conclu.' },
    { kind: 'expr', src: 'Dramas de palais', who: 'Un supérieur en colère', t: '放肆！', r: 'fàngsì!', fr: 'Insolent(e) !', scene: 'zh-s1' },
    { kind: 'inspi', by: 'toi', src: 'The Lament of Autumn', who: 'Mélodrame, tristesse d’automne', t: '秋风吹散了落叶，却吹不散我没来得及说出口的话。', r: 'qiūfēng chuīsànle luòyè, què chuībusàn wǒ méi láidejí shuō chūkǒu de huà.', fr: 'Le vent d’automne emporte les feuilles, mais jamais ce que j’ai oublié de te dire.' },
    { kind: 'inspi', by: 'toi', src: 'The Early Spring', who: 'Romance, renouveau', t: '所有人都在等夏天，而我却在天还冷的时候爱上了你。', r: 'suǒyǒu rén dōu zài děng xiàtiān, ér wǒ què zài tiān hái lěng de shíhou àishàngle nǐ.', fr: 'Tout le monde attend l’été, mais moi j’ai appris à t’aimer quand il faisait encore froid.' },
    { kind: 'inspi', by: 'toi', src: 'The First Jasmine', who: 'Délicatesse, premier attachement', t: '人总会记得，某种香气第一次打破沉默的那一刻。', r: 'rén zǒng huì jìde, mǒu zhǒng xiāngqì dì yī cì dǎpò chénmò de nà yíkè.', fr: 'On se souvient toujours de la première fois où un parfum a changé le silence.' }
  ],
  ar: [
    { kind: 'expr', src: 'Séries arabes', who: 'Partout', t: 'إِنْ شَاءَ اللّٰهُ', r: 'in shāʾa llāh', fr: 'Si Dieu le veut.' },
    { kind: 'expr', src: 'Séries arabes', who: 'Pour admirer', t: 'مَا شَاءَ اللّٰهُ', r: 'mā shāʾa llāh', fr: 'Ce que Dieu a voulu (pour complimenter).' },
    { kind: 'expr', src: 'Séries arabes', who: 'Pour remercier', t: 'اللّٰهُ يُعْطِيكَ العَافِيَةَ', r: 'allāh yuʿṭīka l-ʿāfiya', fr: 'Que Dieu te donne la santé (= merci pour ton travail).' }
  ]
};
