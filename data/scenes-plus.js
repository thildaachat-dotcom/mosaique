// Scènes supplémentaires de la Drama & Anime Academy.
// Les scènes sont ORIGINALES (personnages et dialogues écrits pour l'app), inspirées d'œuvres réelles.
// Les « répliques cultes » (data/quotes.js) sont de courtes citations avec le nom de l'œuvre (droit de citation).

export const moreScenes = {
  ja: [
    {
      id: 'ja-s5', title: 'ギルドの仲間', fr: 'Les compagnons de la guilde', genre: ['Shōnen', 'Fantasy', 'Amitié'], level: 'A1',
      inspired: 'Inspiré de Fairy Tail : une guilde de mages où chacun est un « nakama » (compagnon). Personnages et dialogue originaux.',
      cast: [{ id: 'mina', name: 'Mina', role: 'nouvelle venue' }, { id: 'hikaru', name: 'Hikaru', role: 'mage du feu' }],
      lines: [
        { who: 'mina', t: 'ここ が 魔法:まほう の ギルド です か 。', fr: 'C’est ici, la guilde de magie ?' },
        { who: 'hikaru', t: 'そう だ ！ ようこそ ！', fr: 'Oui ! Bienvenue !' },
        { who: 'mina', t: 'わたし は 弱い:よわい です 。 魔法:まほう も 少し:すこし だけ です 。', fr: 'Je suis faible. Je ne connais qu’un peu de magie.' },
        { who: 'hikaru', t: '大丈夫:だいじょうぶ 。 ここ で は みんな 仲間:なかま だ 。', fr: 'Pas grave. Ici, tout le monde est compagnon.' },
        { who: 'mina', t: '仲間:なかま … ？', fr: 'Compagnons… ?' },
        { who: 'hikaru', t: '一人:ひとり で 戦わ:たたかわ なくて いい 。', fr: 'Tu n’as pas besoin de te battre seule.' },
        { who: 'mina', t: 'ありがとう 。 わたし も 強く:つよく なりたい です 。', fr: 'Merci. Moi aussi, je veux devenir forte.' },
        { who: 'hikaru', t: 'よし ！ 明日:あした から 一緒:いっしょ に 修行:しゅぎょう だ ！', fr: 'Parfait ! Dès demain, on s’entraîne ensemble !' }
      ],
      questions: [
        { q: 'Où arrive Mina ?', opts: ['Dans une guilde de magie', 'Dans une école', 'Dans un restaurant'], a: 0 },
        { q: 'Que veut dire 仲間 (nakama) ?', opts: ['Ennemi', 'Compagnon', 'Professeur'], a: 1 },
        { q: 'Que veut Mina ?', opts: ['Rentrer chez elle', 'Devenir forte', 'Dormir'], a: 1 }
      ]
    },
    {
      id: 'ja-s6', title: '手紙の意味', fr: 'Le sens d’une lettre', genre: ['Drame', 'Slice of life', 'Émotion'], level: 'A2',
      inspired: 'Inspiré de Violet Evergarden : une écrivaine de lettres qui apprend ce que veut dire « je t’aime ». Personnages et dialogue originaux.',
      cast: [{ id: 'aoi', name: 'Aoi', role: 'écrivaine de lettres' }, { id: 'kudo', name: 'M. Kudō', role: 'un vieil homme' }],
      lines: [
        { who: 'kudo', t: '手紙:てがみ を 書いて:かいて ください 。', fr: 'Écrivez une lettre, s’il vous plaît.' },
        { who: 'aoi', t: 'はい 。 誰:だれ へ の 手紙:てがみ です か 。', fr: 'Oui. À qui est destinée la lettre ?' },
        { who: 'kudo', t: '妻:つま へ です 。 でも 、 言葉:ことば が 見つかりません:みつかりません 。', fr: 'À ma femme. Mais je ne trouve pas les mots.' },
        { who: 'aoi', t: '奥さん:おくさん に 何:なに を 伝えたい:つたえたい です か 。', fr: 'Que voulez-vous dire à votre femme ?' },
        { who: 'kudo', t: 'ありがとう 、 と … 愛して:あいして いる 、 と 。', fr: '« Merci »… et « je t’aime ».' },
        { who: 'aoi', t: 'あいして いる … それ は どういう 意味:いみ です か 。', fr: '« Je t’aime »… qu’est-ce que cela veut dire ?' },
        { who: 'kudo', t: 'ずっと 一緒:いっしょ に いたい 、 と いう 意味:いみ です 。', fr: 'Cela veut dire : je veux rester toujours avec toi.' },
        { who: 'aoi', t: 'わかりました 。 心:こころ を こめて 書きます:かきます 。', fr: 'Compris. Je l’écrirai de tout mon cœur.' }
      ],
      questions: [
        { q: 'À qui M. Kudō veut-il écrire ?', opts: ['À son fils', 'À sa femme', 'À son ami'], a: 1 },
        { q: 'Quel est son problème ?', opts: ['Il ne trouve pas les mots', 'Il n’a pas de papier', 'Il ne sait pas lire'], a: 0 },
        { q: 'Que veut dire 心をこめて ?', opts: ['Très vite', 'De tout son cœur', 'En secret'], a: 1 }
      ]
    },
    {
      id: 'ja-s7', title: '炎の剣士', fr: 'L’épéiste de la flamme', genre: ['Shōnen', 'Action', 'Historique'], level: 'A2',
      inspired: 'Inspiré de Demon Slayer (Kimetsu no Yaiba) : un apprenti épéiste et son mentor face aux démons. Personnages et dialogue originaux.',
      cast: [{ id: 'haru', name: 'Haru', role: 'apprenti épéiste' }, { id: 'akane', name: 'Akane', role: 'sa mentore' }],
      lines: [
        { who: 'haru', t: '先生:せんせい 、 もう 無理:むり です 。', fr: 'Maître, je n’en peux plus.' },
        { who: 'akane', t: '立て:たて ！ まだ 終わって:おわって いない 。', fr: 'Debout ! Ce n’est pas encore fini.' },
        { who: 'haru', t: 'でも 、 鬼:おに は 強すぎ:つよすぎ ます 。', fr: 'Mais les démons sont trop forts.' },
        { who: 'akane', t: '怖い:こわい の は 当たり前:あたりまえ だ 。', fr: 'C’est normal d’avoir peur.' },
        { who: 'akane', t: 'でも 、 家族:かぞく を 守りたい:まもりたい なら 、 前:まえ へ 進め:すすめ 。', fr: 'Mais si tu veux protéger ta famille, avance.' },
        { who: 'haru', t: '… はい ！ もう 一度:いちど お願い:おねがい します ！', fr: '… Oui ! Encore une fois, s’il vous plaît !' },
        { who: 'akane', t: 'いい 目:め だ 。 行く:いく ぞ ！', fr: 'Bon regard. On y va !' }
      ],
      questions: [
        { q: 'Que dit Haru au début ?', opts: ['Qu’il n’en peut plus', 'Qu’il a faim', 'Qu’il a gagné'], a: 0 },
        { q: 'Que veut protéger Haru ?', opts: ['Son épée', 'Sa famille', 'Son village'], a: 1 },
        { q: 'Que veut dire 鬼 (oni) ?', opts: ['Démon', 'Maître', 'Épée'], a: 0 }
      ]
    }
  ],
  zh: [
    {
      id: 'zh-s5', title: '面具 之下', fr: 'Sous le masque', genre: ['Historique', 'Romance', 'Mystère'], level: 'A2',
      inspired: 'Ambiance des dramas historiques à identité cachée (comme Where the Mask Ends). Personnages et dialogue originaux.',
      cast: [{ id: 'lan', name: 'Lan', role: 'dame de compagnie' }, { id: 'mask', name: 'L’homme au masque', role: 'inconnu mystérieux' }],
      lines: [
        { who: 'lan', t: '你 为什么:wèishénme 总是:zǒngshì 戴:dài 面具:miànjù ？', fr: 'Pourquoi portes-tu toujours un masque ?' },
        { who: 'mask', t: '因为:yīnwèi 我 的 脸:liǎn 是 一个:yígè 秘密:mìmì 。', fr: 'Parce que mon visage est un secret.' },
        { who: 'lan', t: '我 不 怕:pà 。 让:ràng 我 看看:kànkan 。', fr: 'Je n’ai pas peur. Laisse-moi voir.' },
        { who: 'mask', t: '看见:kànjiàn 了:le ， 你 就:jiù 不 能:néng 回头:huítóu 了:le 。', fr: 'Si tu le vois, tu ne pourras plus revenir en arrière.' },
        { who: 'lan', t: '我 已经:yǐjīng 知道:zhīdào 你 是 谁 了:le 。', fr: 'Je sais déjà qui tu es.' },
        { who: 'mask', t: '… 你 怎么:zěnme 知道:zhīdào 的 ？', fr: '… Comment le sais-tu ?' },
        { who: 'lan', t: '你 的 声音:shēngyīn 。 我 永远:yǒngyuǎn 不会:búhuì 忘记:wàngjì 。', fr: 'Ta voix. Je ne l’oublierai jamais.' }
      ],
      questions: [
        { q: 'Que porte l’homme ?', opts: ['Un masque', 'Une épée', 'Un chapeau'], a: 0 },
        { q: 'Comment Lan l’a-t-elle reconnu ?', opts: ['À ses yeux', 'À sa voix', 'À ses vêtements'], a: 1 },
        { q: 'Que veut dire 回头 ici ?', opts: ['Revenir en arrière', 'Avoir peur', 'Se cacher'], a: 0 }
      ]
    },
    {
      id: 'zh-s6', title: '玉佩', fr: 'Le pendentif de jade', genre: ['Historique', 'Romance', 'Aventure'], level: 'A2',
      inspired: 'Ambiance des dramas en costumes autour d’un jade précieux (comme Pursuit of Jade) : une jeune femme recueille un inconnu blessé. Personnages et dialogue originaux.',
      cast: [{ id: 'yu', name: 'Yu', role: 'jeune villageoise' }, { id: 'ke', name: 'L’inconnu', role: 'voyageur blessé' }],
      lines: [
        { who: 'yu', t: '你 醒:xǐng 了:le ？ 别:bié 动:dòng ， 你 受伤:shòushāng 了:le 。', fr: 'Tu es réveillé ? Ne bouge pas, tu es blessé.' },
        { who: 'ke', t: '这 是 哪里:nǎlǐ ？', fr: 'Où suis-je ?' },
        { who: 'yu', t: '我 家:jiā 。 我 在 河边:hébiān 找到:zhǎodào 了:le 你 。', fr: 'Chez moi. Je t’ai trouvé au bord de la rivière.' },
        { who: 'ke', t: '我 的 玉佩:yùpèi 呢:ne ？', fr: 'Où est mon pendentif de jade ?' },
        { who: 'yu', t: '在 这儿:zhèr 。 这:zhè 块:kuài 玉:yù 很 贵:guì 吧:ba ？', fr: 'Il est ici. Ce jade coûte cher, non ?' },
        { who: 'ke', t: '它:tā 比:bǐ 我 的 命:mìng 还:hái 重要:zhòngyào 。', fr: 'Il compte plus que ma propre vie.' },
        { who: 'yu', t: '那:nà 你 先:xiān 吃饭:chīfàn ， 再:zài 告诉:gàosu 我 你 的 故事:gùshi 。', fr: 'Alors mange d’abord, et ensuite raconte-moi ton histoire.' }
      ],
      questions: [
        { q: 'Où Yu a-t-elle trouvé l’inconnu ?', opts: ['Au marché', 'Au bord de la rivière', 'Dans la forêt'], a: 1 },
        { q: 'Que cherche l’inconnu ?', opts: ['Son épée', 'Son pendentif de jade', 'Son cheval'], a: 1 },
        { q: 'Que veut dire 玉 ?', opts: ['Or', 'Jade', 'Argent'], a: 1 }
      ]
    },
    {
      id: 'zh-s7', title: '大小姐', fr: 'La fille du patron', genre: ['Comédie', 'Romance', 'Action'], level: 'A2',
      inspired: 'Clin d’œil à Triad Princess (Netflix) : la fille d’un chef de clan rêve de devenir actrice, sous l’œil de ses gardes du corps. Personnages et dialogue originaux.',
      cast: [{ id: 'xin', name: 'Xin', role: 'fille d’un chef de clan' }, { id: 'jie', name: 'Ah Jie', role: 'son garde du corps' }],
      lines: [
        { who: 'xin', t: '你 别:bié 再:zài 跟着:gēnzhe 我 了:le ！', fr: 'Arrête de me suivre !' },
        { who: 'jie', t: '对不起 ， 大小姐:dàxiǎojiě 。 这 是 你 爸爸:bàba 的 命令:mìnglìng 。', fr: 'Désolé, mademoiselle. Ce sont les ordres de ton père.' },
        { who: 'xin', t: '我 想 当:dāng 演员:yǎnyuán ， 不 想 当:dāng 大小姐:dàxiǎojiě ！', fr: 'Je veux être actrice, pas « la fille du patron » !' },
        { who: 'jie', t: '我 知道:zhīdào 。 所以:suǒyǐ 我 帮:bāng 你 。', fr: 'Je sais. C’est pour ça que je t’aide.' },
        { who: 'xin', t: '真的:zhēnde 吗 ？ 你 不 告诉:gàosu 我 爸爸:bàba ？', fr: 'C’est vrai ? Tu ne le diras pas à mon père ?' },
        { who: 'jie', t: '明天:míngtiān 的 试镜:shìjìng ， 我 开车:kāichē 送:sòng 你 去:qù 。', fr: 'Pour l’audition de demain, je t’y conduis en voiture.' },
        { who: 'xin', t: '谢谢 你 ！ 你 是 最:zuì 好 的 保镖:bǎobiāo ！', fr: 'Merci ! Tu es le meilleur garde du corps !' }
      ],
      questions: [
        { q: 'Que veut devenir Xin ?', opts: ['Actrice', 'Cheffe de clan', 'Médecin'], a: 0 },
        { q: 'Pourquoi Ah Jie la suit-il ?', opts: ['Il est amoureux', 'C’est l’ordre de son père', 'Il est perdu'], a: 1 },
        { q: 'Que veut dire 保镖 ?', opts: ['Garde du corps', 'Chauffeur', 'Acteur'], a: 0 }
      ]
    }
  ],
  ko: [
    {
      id: 'ko-s5', title: '실을 끊다', fr: 'Couper le fil', genre: ['Fantastique', 'Historique', 'Romance'], level: 'B1',
      inspired: 'Inspiré d’Alchemy of Souls, saison 2 : Jang Uk va chez la mère de Bu-yeon pour couper le fil par lequel elle appelle sa fille, ce qui fait souffrir Bu-yeon. Dialogue original.',
      cast: [{ id: 'uk', name: 'Jang Uk', role: 'mage, mari de Bu-yeon' }, { id: 'jangmo', name: 'La belle-mère', role: 'mère de Bu-yeon' }],
      lines: [
        { who: 'uk', t: '장모님 , 오늘+은 부탁+이 있어서 왔습니다 .', fr: 'Belle-mère, je suis venu aujourd’hui vous demander quelque chose.' },
        { who: 'jangmo', t: '무슨 부탁+인가 ?', fr: 'Quelle demande ?' },
        { who: 'uk', t: '부연이+의 몸+에 있는 실+을 끊겠습니다 .', fr: 'Je vais couper le fil qui est dans le corps de Bu-yeon.' },
        { who: 'jangmo', t: '그 실+은 내 딸+을 지키는 실+이야 .', fr: 'Ce fil protège ma fille.' },
        { who: 'uk', t: '아닙니다 . 장모님+이 부르실 때마다 부연이+가 아파합니다 .', fr: 'Non. Chaque fois que vous l’appelez, Bu-yeon souffre.' },
        { who: 'jangmo', t: '… 나+는 딸+을 잃고 싶지 않았어 .', fr: '… Je ne voulais pas perdre ma fille.' },
        { who: 'uk', t: '이제 제+가 부연이+를 지키겠습니다 . 믿어 주십시오 .', fr: 'Désormais, c’est moi qui protégerai Bu-yeon. Faites-moi confiance.' },
        { who: 'jangmo', t: '… 알겠네 . 자네+가 끊게 .', fr: '… Entendu. Coupe-le, toi.' },
        { who: 'uk', t: '감사합니다 , 장모님 .', fr: 'Merci, belle-mère.' }
      ],
      questions: [
        { q: 'Pourquoi Jang Uk vient-il ?', opts: ['Pour couper le fil', 'Pour demander de l’argent', 'Pour annoncer un voyage'], a: 0 },
        { q: 'Que se passe-t-il quand la mère appelle sa fille ?', opts: ['Bu-yeon s’endort', 'Bu-yeon souffre', 'Bu-yeon disparaît'], a: 1 },
        { q: 'Que veut dire 장모님 ?', opts: ['Belle-mère (mère de l’épouse)', 'Grand-mère', 'Maîtresse'], a: 0 }
      ]
    },
    {
      id: 'ko-s6', title: '담임 선생님', fr: 'La professeure principale', genre: ['Thriller', 'Vengeance', 'Drame'], level: 'A2',
      inspired: 'Inspiré de The Glory : une ancienne victime de harcèlement revient, patiente, des années plus tard. Personnages et dialogue originaux.',
      cast: [{ id: 'seoa', name: 'Seoa', role: 'ancienne victime, devenue professeure' }, { id: 'yerin', name: 'Yerin', role: 'son ancienne harceleuse' }],
      lines: [
        { who: 'yerin', t: '너 … 서아 ? 오랜만+이네 .', fr: 'Toi… Seoa ? Ça fait longtemps.' },
        { who: 'seoa', t: '응 . 18년 만+이야 .', fr: 'Oui. Dix-huit ans.' },
        { who: 'yerin', t: '여기+서 뭐 해 ?', fr: 'Qu’est-ce que tu fais ici ?' },
        { who: 'seoa', t: '네 딸+의 담임 선생님+이야 .', fr: 'Je suis la professeure principale de ta fille.' },
        { who: 'yerin', t: '뭐 ? 그게 무슨 말+이야 ?', fr: 'Quoi ? Qu’est-ce que ça veut dire ?' },
        { who: 'seoa', t: '걱정하지 마 . 나+는 기다리는 게 익숙해 .', fr: 'Ne t’inquiète pas. J’ai l’habitude d’attendre.' },
        { who: 'yerin', t: '… 너 , 왜 웃어 ?', fr: '… Pourquoi tu souris ?' },
        { who: 'seoa', t: '그냥 . 오늘+부터 시작+이야 .', fr: 'Pour rien. Ça commence aujourd’hui.' }
      ],
      questions: [
        { q: 'Depuis combien de temps ne se sont-elles pas vues ?', opts: ['8 ans', '18 ans', '10 ans'], a: 1 },
        { q: 'Quel est le métier de Seoa ?', opts: ['Médecin', 'Professeure', 'Policière'], a: 1 },
        { q: 'Que veut dire 익숙해 ?', opts: ['J’ai peur', 'J’ai l’habitude', 'Je suis fatiguée'], a: 1 }
      ]
    },
    {
      id: 'ko-s7', title: '귤밭에서', fr: 'Dans le champ de mandarines', genre: ['Famille', 'Tranche de vie', 'Émotion'], level: 'A2',
      inspired: 'Inspiré de When Life Gives You Tangerines (폭싹 속았수다) : une famille de l’île de Jeju, ses mandarines et son dialecte. Personnages et dialogue originaux.',
      cast: [{ id: 'sona', name: 'Sona', role: 'petite-fille venue de Séoul' }, { id: 'halmeoni', name: 'Grand-mère', role: 'cultivatrice de mandarines' }],
      lines: [
        { who: 'sona', t: '할머니 , 귤+이 정말 많아요 !', fr: 'Grand-mère, il y a vraiment beaucoup de mandarines !' },
        { who: 'halmeoni', t: '올해+는 귤+이 잘 됐어 . 하나 먹어 봐 .', fr: 'Cette année, elles sont réussies. Goûtes-en une.' },
        { who: 'sona', t: '와 , 달아요 ! 할머니 , 힘드셨죠 ?', fr: 'Waouh, c’est sucré ! Grand-mère, ça a dû être dur, non ?' },
        { who: 'halmeoni', t: '평생 귤밭+에서 일했어 .', fr: 'J’ai travaillé toute ma vie dans le champ de mandarines.' },
        { who: 'sona', t: '할머니 , 폭싹 속았수다 .', fr: 'Grand-mère, merci pour tout ce travail (dialecte de Jeju).' },
        { who: 'halmeoni', t: '어머 , 제주 말+을 어떻게 알아 ?', fr: 'Oh, comment tu connais le dialecte de Jeju ?' },
        { who: 'sona', t: '드라마+에서 배웠어요 . 수고 많으셨습니다 , 라는 뜻+이죠 ?', fr: 'Je l’ai appris dans un drama. Ça veut dire « vous avez beaucoup travaillé », non ?' },
        { who: 'halmeoni', t: '맞아 . 고마워 , 우리 강아지 .', fr: 'C’est ça. Merci, mon trésor.' }
      ],
      questions: [
        { q: 'Où se passe la scène ?', opts: ['À Séoul', 'Dans un champ de mandarines à Jeju', 'Au marché'], a: 1 },
        { q: 'Que veut dire 폭싹 속았수다 ?', opts: ['Bon appétit', 'Vous avez beaucoup travaillé, merci', 'Au revoir'], a: 1 },
        { q: '우리 강아지 (« mon chiot ») est…', opts: ['Une insulte', 'Un petit nom affectueux', 'Le nom d’un chien'], a: 1 }
      ]
    },
    {
      id: 'ko-s8', title: '잡초', fr: 'La mauvaise herbe', genre: ['School life', 'Romance', 'Comédie'], level: 'A2',
      inspired: 'Ressorts de Boys Over Flowers (et de Hana Yori Dango) : une élève modeste tient tête à un héritier arrogant dans une école de riches. Personnages et dialogue originaux.',
      cast: [{ id: 'haneul', name: 'Haneul', role: 'élève boursière' }, { id: 'dohyun', name: 'Do-hyun', role: 'héritier arrogant' }],
      lines: [
        { who: 'dohyun', t: '너 , 여기 학생+이야 ? 옷+이 왜 그래 ?', fr: 'Toi, tu es élève ici ? C’est quoi ces vêtements ?' },
        { who: 'haneul', t: '교복+이야 . 문제+가 있어 ?', fr: 'C’est l’uniforme. Un problème ?' },
        { who: 'dohyun', t: '이 학교+는 부자+들+만 다녀 .', fr: 'Seuls les riches vont dans cette école.' },
        { who: 'haneul', t: '나+는 장학생+이야 . 열심히 공부해서 왔어 .', fr: 'Je suis boursière. Je suis là parce que j’ai travaillé dur.' },
        { who: 'dohyun', t: '하 … 곧 나가게 될 거야 .', fr: 'Ha… Tu vas vite partir.' },
        { who: 'haneul', t: '나+는 잡초+야 . 밟아도 다시 일어나 .', fr: 'Je suis une mauvaise herbe. Même piétinée, je me relève.' },
        { who: 'dohyun', t: '… 재미있네 . 이름+이 뭐야 ?', fr: '… Intéressant. Comment tu t’appelles ?' }
      ],
      questions: [
        { q: 'Qui va dans cette école ?', opts: ['Les sportifs', 'Les riches', 'Les artistes'], a: 1 },
        { q: 'Comment Haneul est-elle entrée ?', opts: ['Grâce à une bourse', 'Grâce à son père', 'Par erreur'], a: 0 },
        { q: 'Que veut dire 잡초 ?', opts: ['Fleur', 'Mauvaise herbe', 'Arbre'], a: 1 }
      ]
    }
  ],
  ar: [
    {
      id: 'ar-s4', title: 'مَدْرَسَةُ البَنَاتِ', fr: 'L’école des filles', genre: ['Drame', 'School life', 'Amitié'], level: 'A1',
      inspired: 'Ambiance d’AlRawabi School for Girls (Jordanie, Netflix) : harcèlement et solidarité dans un lycée de filles. Personnages et dialogue originaux.',
      cast: [{ id: 'layla', name: 'Layla', role: 'élève' }, { id: 'nour', name: 'Nour', role: 'nouvelle élève' }],
      lines: [
        { who: 'layla', t: 'أَنْتِ جَدِيدَةٌ هُنَا ؟', fr: 'Tu es nouvelle ici ?' },
        { who: 'nour', t: 'نَعَمْ . اِسْمِي نُورٌ .', fr: 'Oui. Je m’appelle Nour.' },
        { who: 'layla', t: 'أَنَا لَيْلَى . لِمَاذَا أَنْتِ حَزِينَةٌ ؟', fr: 'Moi, c’est Layla. Pourquoi es-tu triste ?' },
        { who: 'nour', t: 'البَنَاتُ يَضْحَكْنَ عَلَيَّ .', fr: 'Les filles se moquent de moi.' },
        { who: 'layla', t: 'لَا تَخَافِي . أَنَا مَعَكِ .', fr: 'N’aie pas peur. Je suis avec toi.' },
        { who: 'nour', t: 'شُكْرًا . أَنْتِ صَدِيقَةٌ حَقِيقِيَّةٌ .', fr: 'Merci. Tu es une vraie amie.' },
        { who: 'layla', t: 'هَيَّا نَذْهَبْ إِلَى المُدِيرَةِ مَعًا .', fr: 'Allons voir la directrice ensemble.' }
      ],
      questions: [
        { q: 'Qui est nouvelle à l’école ?', opts: ['Layla', 'Nour', 'La directrice'], a: 1 },
        { q: 'Pourquoi Nour est-elle triste ?', opts: ['Elle a raté un examen', 'Les filles se moquent d’elle', 'Elle est malade'], a: 1 },
        { q: 'Que décident-elles ?', opts: ['D’aller voir la directrice ensemble', 'De quitter l’école', 'De ne rien dire'], a: 0 }
      ]
    },
    {
      id: 'ar-s5', title: 'العَوْدَةُ إِلَى البَيْتِ', fr: 'Le retour à la maison', genre: ['Drame', 'Famille'], level: 'A2',
      inspired: 'Dans l’esprit de Basma (Netflix) : une jeune femme rentre chez elle après ses études à l’étranger et découvre des non-dits familiaux. Personnages et dialogue originaux.',
      cast: [{ id: 'hind', name: 'Hind', role: 'de retour après ses études' }, { id: 'omar', name: 'Omar', role: 'son frère' }],
      lines: [
        { who: 'omar', t: 'هِنْدُ ! أَهْلًا بِكِ فِي البَيْتِ !', fr: 'Hind ! Bienvenue à la maison !' },
        { who: 'hind', t: 'اِشْتَقْتُ إِلَيْكُمْ كَثِيرًا .', fr: 'Vous m’avez beaucoup manqué.' },
        { who: 'hind', t: 'أَيْنَ أَبِي ؟', fr: 'Où est papa ?' },
        { who: 'omar', t: 'أَبِي … فِي غُرْفَتِهِ . هُوَ مُتْعَبٌ قَلِيلًا .', fr: 'Papa… est dans sa chambre. Il est un peu fatigué.' },
        { who: 'hind', t: 'لِمَاذَا لَمْ تَقُولُوا:taqūlū لِي ؟', fr: 'Pourquoi ne m’avez-vous rien dit ?' },
        { who: 'omar', t: 'لَمْ نُرِدْ أَنْ نُقْلِقَكِ .', fr: 'Nous ne voulions pas t’inquiéter.' },
        { who: 'hind', t: 'نَحْنُ عَائِلَةٌ . يَجِبُ أَنْ نَتَكَلَّمَ .', fr: 'Nous sommes une famille. Nous devons nous parler.' }
      ],
      questions: [
        { q: 'D’où revient Hind ?', opts: ['De ses études', 'D’un mariage', 'Du marché'], a: 0 },
        { q: 'Comment va le père ?', opts: ['Très bien', 'Il est un peu fatigué', 'Il est en voyage'], a: 1 },
        { q: 'Que demande Hind ?', opts: ['De l’argent', 'Qu’on se parle en famille', 'Un nouveau téléphone'], a: 1 }
      ]
    },
    {
      id: 'ar-s6', title: 'شَهْرُ العَسَلِ', fr: 'La lune de miel', genre: ['Comédie', 'Romance'], level: 'A2',
      inspired: 'Dans l’esprit des comédies de lune de miel (comme Drôle de lune de miel, Netflix) : tout part de travers dès l’aéroport. Personnages et dialogue originaux.',
      cast: [{ id: 'salma', name: 'Salma', role: 'jeune mariée' }, { id: 'karim', name: 'Karim', role: 'son mari, très distrait' }],
      lines: [
        { who: 'salma', t: 'كَرِيمُ ، أَيْنَ الحَقَائِبُ ؟', fr: 'Karim, où sont les valises ?' },
        { who: 'karim', t: 'الحَقَائِبُ ؟ … فِي السَّيَّارَةِ .', fr: 'Les valises ? … Dans la voiture.' },
        { who: 'salma', t: 'أَيُّ سَيَّارَةٍ ؟ نَحْنُ فِي المَطَارِ !', fr: 'Quelle voiture ? On est à l’aéroport !' },
        { who: 'karim', t: 'آهٍ … نَسِيتُهَا فِي التَّاكْسِي .', fr: 'Aïe… Je les ai oubliées dans le taxi.' },
        { who: 'salma', t: 'وَجَوَازُ:wa-jawāzu السَّفَرِ ؟', fr: 'Et le passeport ?' },
        { who: 'karim', t: 'هُوَ مَعِي ! … أَظُنُّ .', fr: 'Je l’ai ! … Je crois.' },
        { who: 'salma', t: 'هٰذَا أَجْمَلُ شَهْرِ عَسَلٍ فِي العَالَمِ !', fr: 'C’est la plus belle lune de miel du monde !' },
        { who: 'karim', t: 'عَلَى الأَقَلِّ:al-aqalli نَحْنُ مَعًا .', fr: 'Au moins, on est ensemble.' }
      ],
      questions: [
        { q: 'Où sont Salma et Karim ?', opts: ['À l’hôtel', 'À l’aéroport', 'À la plage'], a: 1 },
        { q: 'Où Karim a-t-il oublié les valises ?', opts: ['Dans le taxi', 'À la maison', 'Dans l’avion'], a: 0 },
        { q: 'Que veut dire شهر العسل ?', opts: ['Le mois du miel : la lune de miel', 'Le mois de Ramadan', 'Le marché au miel'], a: 0 }
      ]
    },
    {
      id: 'ar-s7', title: 'فِيلْمٌ قَدِيمٌ', fr: 'Un vieux film', genre: ['Slice of life', 'Culture'], level: 'A1',
      inspired: 'Hommage à l’âge d’or du cinéma égyptien (films en noir et blanc) : c’est grâce à lui que le dialecte égyptien est compris dans tout le monde arabe. Personnages et dialogue originaux.',
      cast: [{ id: 'amira', name: 'Amira', role: 'étudiante' }, { id: 'youssef', name: 'Youssef', role: 'son ami' }],
      lines: [
        { who: 'amira', t: 'هَلْ تُحِبُّ الأَفْلَامَ:al-aflāma المِصْرِيَّةَ القَدِيمَةَ ؟', fr: 'Tu aimes les vieux films égyptiens ?' },
        { who: 'youssef', t: 'نَعَمْ ! جَدِّي يُشَاهِدُهَا كُلَّ يَوْمٍ .', fr: 'Oui ! Mon grand-père les regarde tous les jours.' },
        { who: 'amira', t: 'اللَّيْلَةَ:al-laylata فِيلْمٌ قَدِيمٌ فِي السِّينِمَا .', fr: 'Ce soir, il y a un vieux film au cinéma.' },
        { who: 'youssef', t: 'بِالأَبْيَضِ:bil-abyaḍi وَالأَسْوَدِ:wal-aswadi ؟', fr: 'En noir et blanc ?' },
        { who: 'amira', t: 'نَعَمْ ، وَفِيهِ:wa-fīhi أُغْنِيَةٌ جَمِيلَةٌ .', fr: 'Oui, et il y a une belle chanson dedans.' },
        { who: 'youssef', t: 'سَأَشْتَرِي التَّذَاكِرَ !', fr: 'J’achète les billets !' },
        { who: 'amira', t: 'اِتَّفَقْنَا !', fr: 'Marché conclu !' }
      ],
      questions: [
        { q: 'Qui regarde les vieux films tous les jours ?', opts: ['Le grand-père de Youssef', 'Amira', 'Le professeur'], a: 0 },
        { q: 'Le film est…', opts: ['En couleur', 'En noir et blanc', 'Un dessin animé'], a: 1 },
        { q: 'Que fait Youssef ?', opts: ['Il achète les billets', 'Il rentre chez lui', 'Il chante'], a: 0 }
      ]
    }
  ]
};
