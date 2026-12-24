// Cours expliqués — mandarin.
const S = (h, p) => ({ h, p });
export const course = {
  'zh-p1': {
    goal: 'entendre et produire les 4 tons du mandarin, et savoir les lire en pinyin.',
    steps: [
      S('Une mélodie sur chaque syllabe', '<p>En français, l’intonation change l’émotion (« tu viens ? » ↗). En mandarin, elle change le <b>sens du mot</b>. La même syllabe « ma » peut signifier maman, chanvre, cheval ou gronder.</p>'),
      S('Le pinyin, l’alphabet de secours', '<p>Les caractères ne disent pas comment se prononcer. Le <b>pinyin</b> est l’écriture en lettres latines, avec un signe sur la voyelle pour le ton : mā, má, mǎ, mà. C’est ton outil principal au début.</p>'),
      S('Les 4 tons', '<table class="tbl"><tr><td><b>1er</b> ā</td><td>haut et plat, tenu</td><td>妈 mā (maman)</td><td>comme une note de chant</td></tr><tr><td><b>2e</b> á</td><td>montant</td><td>麻 má (chanvre)</td><td>comme « hein ? »</td></tr><tr><td><b>3e</b> ǎ</td><td>bas, creusé</td><td>马 mǎ (cheval)</td><td>voix grave, qui descend puis remonte un peu</td></tr><tr><td><b>4e</b> à</td><td>descendant, sec</td><td>骂 mà (gronder)</td><td>comme un ordre : « Stop ! »</td></tr></table>'),
      S('Le ton neutre et la méthode', '<p>Certaines syllabes sont <b>légères et courtes</b>, sans signe : 吗 ma (particule de question).</p><p>Méthode : écoute, puis <b>exagère</b>. La voix monte et descend beaucoup plus qu’en français. Mieux vaut trop que pas assez au début. L’onglet Prononciation trace la courbe de ta voix.</p>')
    ],
    ex: [['妈', 'mā', 'maman', '1er ton : haut et plat.'], ['马', 'mǎ', 'cheval', '3e ton : bas, creusé.'], ['妈妈骂马吗？', 'māma mà mǎ ma?', 'Maman gronde-t-elle le cheval ?', 'La phrase d’entraînement classique.']],
    traps: ['Le 3e ton se dit surtout <b>bas</b> : pas besoin de faire tout le V à chaque fois.', 'Ne mets pas l’accent français en fin de phrase : chaque syllabe garde son ton.'],
    check: [['Quel ton est montant, comme « hein ? »', ['1er', '2e', '4e'], 1, 'Le 2e ton monte.'], ['mà porte quel ton ?', ['1er', '3e', '4e'], 2, 'Accent descendant = 4e ton.'], ['À quoi sert le pinyin ?', ['À écrire la prononciation en lettres latines', 'À remplacer les caractères'], 0, 'C’est une aide à la prononciation.']]
  },
  'zh-p2': {
    goal: 'prononcer les sons qui n’existent pas en français : zh ch sh r, j q x, z c s et ü.',
    steps: [
      S('Le pinyin n’est pas du français', '<p>Les lettres du pinyin ont été choisies pour le chinois : « q » ne se lit pas « k », « x » ne se lit pas « ks ». Il faut réapprendre ces quelques lettres.</p>'),
      S('Rétroflexes : zh, ch, sh, r', '<p>La pointe de la langue <b>se recourbe vers le palais</b>.</p><p>zh ≈ « dj » sourd (中 zhōng) · ch ≈ « tch » soufflé (吃 chī) · sh ≈ « ch » langue relevée (十 shí) · r ≈ « j » de « je » langue relevée (人 rén).</p>'),
      S('Palatales : j, q, x', '<p>Langue <b>à plat</b> contre les dents du bas, lèvres étirées comme pour sourire. Toujours suivies de i ou ü.</p><p>j ≈ « dj » léger (几 jǐ) · <b>q ≈ « tch » soufflé</b> (去 qù) · <b>x ≈ entre « s » et « ch »</b> (小 xiǎo).</p>'),
      S('z, c, s et le ü', '<p>z = « dz » (字 zì) · <b>c = « ts » soufflé</b> (菜 cài, jamais « k » !) · s = « s ».</p><p>ü = notre <b>« u » français</b> (女 nǚ). Après j, q, x, y on écrit u sans tréma, mais c’est toujours ü : 去 qù = « tchu ».</p><p>Bonus : après z c s zh ch sh r, le « i » n’est pas un « i » mais un son bourdonné : 四 sì, 吃 chī.</p>')
    ],
    ex: [['吃', 'chī', 'manger', 'Rétroflexe soufflé ; le i est bourdonné.'], ['去', 'qù', 'aller', 'q = tch soufflé ; u = ü français.'], ['菜', 'cài', 'plat, légume', 'c = ts soufflé.']],
    traps: ['« xi » ne se lit pas « ksi » mais un « si » chuinté.', 'shi (十) vs si (四) : la différence est la langue relevée ou non.'],
    check: [['Comment se lit « c » en pinyin ?', ['k', 'ts soufflé', 's'], 1, 'c = ts, jamais k.'], ['Dans 去 qù, le u se prononce…', ['ou', 'u français (ü)'], 1, 'Après q, u = ü.'], ['Pour zh, ch, sh, la langue…', ['est à plat', 'se recourbe vers le palais'], 1, 'Ce sont des rétroflexes.']]
  },
  'zh-p3': {
    goal: 'appliquer les changements de tons automatiques (deux 3e tons, 不 et 一) et le ton neutre.',
    steps: [
      S('Le pinyin écrit le ton d’origine', '<p>Dans la phrase, certains tons changent <b>automatiquement</b>, mais le pinyin garde souvent le ton d’origine. Trois règles suffisent.</p>'),
      S('Règle 1 : deux 3e tons de suite', '<p>Le premier devient un <b>2e ton</b> : 你好 nǐ hǎo se dit <b>ní hǎo</b>. Essaie de dire deux 3e tons : c’est fatigant, la langue simplifie.</p>'),
      S('Règle 2 : 不 bù', '<p>不 est au 4e ton, sauf <b>devant un autre 4e ton</b> où il devient 2e : 不是 <b>bú</b> shì · 不客气 <b>bú</b> kèqi. Ailleurs : 不好 bù hǎo.</p>'),
      S('Règle 3 : 一 yī, et le ton neutre', '<p>一 : 1er ton seul ou en comptant ; 2e ton devant un 4e (一个 <b>yí</b> gè) ; 4e ton devant les autres (一起 <b>yì</b>qǐ).</p><p>Le ton neutre : particules (吗, 呢, 的) et 2e syllabe de certains mots (谢谢 xièxie, 妈妈 māma) : légères, courtes.</p>')
    ],
    ex: [['你好', 'nǐ hǎo → ní hǎo', 'bonjour', 'Deux 3e tons : le premier remonte.'], ['不客气', 'bú kèqi', 'de rien', '不 devant 4e ton (kè) → bú.'], ['一个', 'yí gè', 'un (+ classificateur)', '一 devant 4e ton → yí.']],
    traps: ['Ne pas « corriger » le pinyin : l’app t’accepte les deux notations.', 'Le ton neutre n’est pas un ton manqué : il est volontairement léger.'],
    check: [['Comment se prononce 你好 ?', ['nǐ hǎo', 'ní hǎo', 'nì hào'], 1, 'Deux 3e tons → le premier devient 2e.'], ['不 devant 是 (shì, 4e ton) devient…', ['bú', 'bù', 'bǔ'], 0, 'Devant un 4e ton → bú.'], ['一起 se dit…', ['yīqǐ', 'yíqǐ', 'yìqǐ'], 2, 'Devant un 3e ton → yì.']]
  },
  'zh-c1': {
    goal: 'comprendre d’où viennent les caractères et reconnaître les 13 pictogrammes de base.',
    steps: [
      S('Des dessins devenus écriture', '<p>Les plus anciens caractères (gravés sur os et carapaces, vers 1250 av. J.-C.) étaient des <b>dessins</b>. En 3 000 ans, ils se sont simplifiés et stylisés.</p><p>人 : une personne qui marche · 口 : une bouche ouverte · 日 : le soleil (cercle avec un point) · 月 : un croissant de lune · 山 : trois sommets · 木 : un arbre avec racines.</p>'),
      S('Mais tout n’est pas dessin', '<p>Seule une petite partie des caractères (environ 5 %) sont des pictogrammes. Ils sont pourtant essentiels : ce sont les <b>briques</b> qui reviennent dans les autres caractères.</p>'),
      S('Comment les retenir', '<p>Pour chaque caractère : regarde l’image, dis le sens, écoute le son. Exemple : 大 (dà, grand) = une personne qui écarte les bras · 小 (xiǎo, petit) = trois petits points · 女 (nǚ, femme) = une femme agenouillée.</p>')
    ],
    ex: [['人', 'rén', 'personne', 'Deux jambes qui marchent.'], ['山', 'shān', 'montagne', 'Trois sommets.'], ['大', 'dà', 'grand', 'Une personne bras écartés.']],
    traps: ['人 (personne) et 入 (entrer) sont des miroirs.', '日 (soleil) et 目 (œil) : 目 a un trait de plus.'],
    check: [['Que dessine 木 ?', ['une montagne', 'un arbre', 'une personne'], 1, 'Tronc, branches et racines.'], ['Quelle proportion des caractères sont des pictogrammes ?', ['La plupart', 'Une petite partie'], 1, 'Environ 5 % : ce sont les briques.']]
  },
  'zh-c2': {
    goal: 'décomposer un caractère en clé (le sens) + élément phonétique (le son) pour le deviner et le retenir.',
    steps: [
      S('Combiner des dessins', '<p>On assemble des pictogrammes pour créer une idée : 木 (arbre) → 林 (bosquet, deux arbres) → 森 (forêt, trois arbres). 日 (soleil) + 月 (lune) = 明 (lumineux). 亻 (personne) + 木 (arbre) = 休 (se reposer, adossé à un arbre).</p>'),
      S('80 % des caractères : clé + son', '<p>La grande majorité associe deux parties :</p><p>• une <b>clé</b> (radical) qui donne le <b>thème</b> ;</p><p>• un élément <b>phonétique</b> qui donne une idée du <b>son</b>.</p><p>妈 mā (maman) = 女 (femme, thème) + 马 mǎ (son « ma »). 吗 ma (question) = 口 (bouche, mot parlé) + 马.</p>'),
      S('Les clés à connaître', '<p>口 bouche → verbes de parole/de bouche : 吃 (manger), 喝 (boire), 吗.</p><p>亻 personne : 你 (tu), 他 (il). · 女 femme : 她 (elle), 好 (bien = femme + enfant).</p><p>氵 eau : 河 (rivière), 海 (mer). · 心/忄 cœur : 想 (penser), 忙 (occupé).</p>')
    ],
    ex: [['妈', 'mā', 'maman', '女 (femme) + 马 (son ma).'], ['喝', 'hē', 'boire', 'Clé 口 : ça passe par la bouche.'], ['休', 'xiū', 'se reposer', 'Une personne contre un arbre.']],
    traps: ['L’élément phonétique donne un son <b>approximatif</b> : le ton change souvent (马 mǎ, 妈 mā, 骂 mà).', 'Une clé peut changer de forme : 人 → 亻 à gauche, 水 → 氵.'],
    check: [['Dans 妈, quelle partie donne le son ?', ['女', '马'], 1, '马 mǎ → « ma ».'], ['Le caractère 海 (mer) contient probablement la clé…', ['口 bouche', '氵 eau', '女 femme'], 1, 'Thème de l’eau.'], ['森 signifie…', ['arbre', 'bosquet', 'forêt'], 2, 'Trois arbres = forêt.']]
  },
  'zh-a1': {
    goal: 'saluer, remercier, t’excuser et répondre avec les bonnes formules en paires.',
    steps: [
      S('Bonjour', '<p><b>你好</b> nǐ hǎo (« toi bien ») : bonjour standard. <b>您好</b> nín hǎo : plus respectueux (personne âgée, client). Le matin : <b>早上好</b> zǎoshang hǎo, ou simplement <b>早</b> !</p>'),
      S('Des formules qui vont par deux', '<p>• 谢谢 xièxie (merci) → <b>不客气</b> bú kèqi (de rien).</p><p>• 对不起 duìbuqǐ (pardon) → <b>没关系</b> méi guānxi (ce n’est pas grave).</p><p>• 再见 zàijiàn (au revoir, « se revoir ») · 晚安 wǎn’ān (bonne nuit).</p>'),
      S('La culture de la salutation', '<p>Entre proches, on se salue souvent par une question concrète : 吃了吗？ (« Tu as mangé ? ») ou 去哪儿？ (« Tu vas où ? »). Ce n’est pas une vraie question, juste une marque d’attention.</p><p>请 qǐng = « s’il vous plaît / je vous en prie » : 请进 (entrez).</p>')
    ],
    ex: [['你好！', 'nǐ hǎo → ní hǎo', 'Bonjour !', 'Changement de ton : deux 3e tons.'], ['谢谢！— 不客气。', 'xièxie — bú kèqi', 'Merci ! — De rien.', 'La paire de base.'], ['对不起。— 没关系。', 'duìbuqǐ — méi guānxi', 'Pardon. — Ce n’est pas grave.', 'Deuxième paire.']],
    traps: ['你好吗？ (comment vas-tu ?) est moins courant que dans les manuels : on dit plutôt 最近怎么样？', '您 est le « vous » de respect, pas un pluriel.'],
    check: [['On te dit 谢谢. Tu réponds…', ['没关系', '不客气', '再见'], 1, 'Merci → de rien.'], ['On te dit 对不起. Tu réponds…', ['没关系', '不客气'], 0, 'Pardon → ce n’est pas grave.'], ['Bonjour respectueux :', ['你好', '您好'], 1, '您 = respect.']]
  },
  'zh-a2': {
    goal: 'te présenter (nom, nationalité, métier) avec 是 et 叫.',
    steps: [
      S('Bonne nouvelle : aucune conjugaison', '<p>En chinois, les verbes ne changent jamais : 我是 (je suis), 你是 (tu es), 他是 (il est). Pas de pluriel non plus : 我们是 (nous sommes) — on ajoute juste 们 au pronom.</p>'),
      S('A 是 B : être', '<p>是 shì relie deux <b>noms</b> : 我是学生 (je suis étudiante), 她是老师 (elle est professeure). Négation : <b>不是</b> bú shì.</p>'),
      S('叫 : s’appeler', '<p>我叫 Thilda = je m’appelle Thilda. Question : 你叫什么名字？ (« tu t’appelles quel nom ? »).</p><p>Astuce universelle en chinois : dans une question, le mot interrogatif prend <b>la place de la réponse</b>. 你叫<b>什么</b>？ → 我叫<b>Thilda</b>。</p>'),
      S('Nationalité et politesse', '<p>Pays + 人 = habitant : 法国人 (Français), 中国人 (Chinois). Pour finir : 认识你很高兴 (enchantée de te connaître).</p>')
    ],
    ex: [['我叫 Thilda。', 'wǒ jiào Thilda', 'Je m’appelle Thilda.', '叫 + nom.'], ['我是法国人。', 'wǒ shì Fǎguórén', 'Je suis Française.', 'Pays 法国 + 人.'], ['她不是老师。', 'tā bú shì lǎoshī', 'Elle n’est pas professeure.', '不 devant 是 → bú.']],
    traps: ['他 (il) et 她 (elle) se prononcent tous les deux tā : seule l’écriture change.', 'Ne mets pas 是 devant un adjectif (voir leçon 有, 的).'],
    check: [['« Tu t’appelles comment ? » :', ['你叫什么名字？', '什么你叫名字？'], 0, 'Le mot interrogatif reste à la place de la réponse.'], ['« Je ne suis pas étudiante » :', ['我没是学生', '我不是学生'], 1, 'Négation de 是 : 不是.'], ['他 et 她 se prononcent…', ['différemment', 'pareil (tā)'], 1, 'Les deux = tā.']]
  },
  'zh-a3': {
    goal: 'poser toutes sortes de questions : oui/non, quoi, qui, où, pourquoi, et « et toi ? ».',
    steps: [
      S('Question fermée : ajoute 吗', '<p>Prends une affirmation et ajoute <b>吗</b> à la fin : 你是学生 → 你是学生<b>吗</b>？ (Tu es étudiante ?) Pas d’inversion.</p>'),
      S('Mot interrogatif à la place de la réponse', '<p>什么 shénme (quoi) · 谁 shéi (qui) · 哪儿 nǎr (où) · 为什么 wèishénme (pourquoi).</p><p>他是<b>谁</b>？ (Il est qui ?) → 他是<b>我朋友</b>。 Pas de 吗 avec ces mots !</p>'),
      S('Renvoyer la question : 呢', '<p>我很好，你<b>呢</b>？ = Je vais bien, et toi ? 呢 renvoie la même question sur un autre sujet.</p>'),
      S('La question « verbe-pas-verbe »', '<p>Autre façon très courante : 是不是 (est-ce que c’est ou pas ?), 去不去 (tu y vas ou pas ?). 你去不去？ = Tu y vas ?</p>')
    ],
    ex: [['你是学生吗？', 'nǐ shì xuésheng ma?', 'Tu es étudiante ?', 'Affirmation + 吗.'], ['你去哪儿？', 'nǐ qù nǎr?', 'Tu vas où ?', '哪儿 à la place du lieu.'], ['我很好，你呢？', 'wǒ hěn hǎo, nǐ ne?', 'Je vais bien, et toi ?', '呢 renvoie la question.']],
    traps: ['你是谁吗？ ✗ : jamais 吗 avec un mot interrogatif.', '在 zài = « être à (un lieu) » : 你在哪儿？ (Tu es où ?)'],
    check: [['« Qui est-ce ? » :', ['他是谁？', '他是谁吗？'], 0, 'Pas de 吗 avec 谁.'], ['« Et toi ? » :', ['你吗？', '你呢？'], 1, '呢 renvoie la question.'], ['« Tu viens ou pas ? » :', ['你来不来？', '你来吗不？'], 0, 'Verbe-pas-verbe.']]
  },
  'zh-a4': {
    goal: 'compter jusqu’à 99, utiliser les classificateurs et demander un prix.',
    steps: [
      S('Des nombres parfaitement logiques', '<p>1 一 yī · 2 二 èr · 3 三 sān · 4 四 sì · 5 五 wǔ · 6 六 liù · 7 七 qī · 8 八 bā · 9 九 jiǔ · 10 十 shí.</p><p>Ensuite : 十一 (11 = 10+1), 二十 (20 = 2×10), 九十九 (99). C’est tout !</p>'),
      S('Le classificateur obligatoire', '<p>Entre un nombre et un nom, il faut un <b>mot-unité</b>, comme « une <i>tasse</i> de café » : 一<b>个</b>人 (une personne), 三<b>杯</b>咖啡 (trois cafés), 一<b>本</b>书 (un livre).</p><p>个 gè est le classificateur général : si tu hésites, il passe souvent.</p>'),
      S('二 ou 两 ?', '<p>Pour « deux » devant un classificateur, on dit <b>两</b> liǎng : 两个人 (deux personnes). 二 sert pour compter (一二三), les dates et les numéros.</p>'),
      S('Le prix', '<p>多少钱？ duōshao qián = C’est combien ? Réponse : 二十<b>块</b> (20 yuans ; 块 = yuan à l’oral).</p><p>Culture : 四 sì ressemble à 死 sǐ (mourir), 八 bā évoque 发 fā (prospérer).</p>')
    ],
    ex: [['两杯咖啡', 'liǎng bēi kāfēi', 'deux cafés', '两 + classificateur 杯 (tasse).'], ['多少钱？', 'duōshao qián?', 'C’est combien ?', 'Indispensable.'], ['三十五块', 'sānshíwǔ kuài', '35 yuans', '3×10 + 5.']],
    traps: ['二个人 ✗ → 两个人 ✓.', 'Ne jamais oublier le classificateur : 三书 ✗ → 三本书 ✓.'],
    check: [['« Deux personnes » :', ['二个人', '两个人', '两人个'], 1, '两 + 个 + 人.'], ['42 en chinois :', ['四十二', '四二十'], 0, '4×10 + 2.'], ['Le classificateur général est…', ['杯', '个', '本'], 1, '个 gè.']]
  },
  'zh-a5': {
    goal: 'parler de ce que tu fais au quotidien et exprimer le temps sans conjugaison.',
    steps: [
      S('Sujet + verbe + objet', '<p>Comme en français ! 我 喝 茶 (je bois du thé). 我 看 电视剧 (je regarde des séries). Et aucun verbe ne se conjugue.</p>'),
      S('Le temps se dit avec des mots', '<p>Pas de passé ni de futur dans le verbe. On ajoute un <b>mot de temps</b>, placé avant le verbe (souvent juste après le sujet ou en tête) : 我<b>明天</b>去北京 (demain, je vais à Pékin) · <b>今天</b>我喝咖啡.</p>'),
      S('Action en cours et action terminée', '<p>• <b>在</b> + verbe = être en train de : 我在看书 (je suis en train de lire).</p><p>• Verbe + <b>了</b> = action accomplie : 我吃了 (j’ai mangé).</p>'),
      S('想 et 喜欢 : envies et goûts', '<p>想 + verbe = vouloir, avoir envie de : 我想去中国. 喜欢 = aimer : 我喜欢听音乐 (j’aime écouter de la musique).</p>')
    ],
    ex: [['我喜欢看电视剧。', 'wǒ xǐhuan kàn diànshìjù', 'J’aime regarder des séries.', '喜欢 + verbe + objet.'], ['我明天去北京。', 'wǒ míngtiān qù Běijīng', 'Demain je vais à Pékin.', 'Mot de temps avant le verbe.'], ['我在喝茶。', 'wǒ zài hē chá', 'Je suis en train de boire du thé.', '在 = action en cours.']],
    traps: ['Ne mets pas le mot de temps à la fin comme en français (我去北京明天 ✗).', '了 n’est pas exactement un passé : il marque une action accomplie ou un changement.'],
    check: [['« Je bois du café » :', ['我咖啡喝', '我喝咖啡'], 1, 'Sujet + verbe + objet.'], ['« Demain je regarde un film » :', ['我看电影明天', '我明天看电影'], 1, 'Mot de temps avant le verbe.'], ['« Je veux aller en Chine » :', ['我想去中国', '我去想中国'], 0, '想 + verbe.']]
  },
  'zh-a6': {
    goal: 'décrire avec des adjectifs (很), exprimer la possession (的) et dire « avoir » (有 / 没有).',
    steps: [
      S('Adjectifs : pas de 是 !', '<p>Piège n°1 des francophones : on ne dit pas 她是漂亮. Avec un adjectif, on utilise <b>很</b> : 她<b>很</b>漂亮 (elle est belle).</p><p>很 veut dire « très », mais ici il sert surtout de <b>lien</b> : il n’ajoute presque pas de sens.</p>'),
      S('Nuancer', '<p>太…了 = trop : 太贵了！ (c’est trop cher !) · 不 + adjectif = négation : 不贵 (pas cher) · 非常 = vraiment très.</p>'),
      S('的 : la possession', '<p>的 de relie possesseur et objet, comme le の japonais : 我<b>的</b>朋友 (mon ami), 老师<b>的</b>书 (le livre du prof).</p><p>Avec la famille proche, on l’enlève souvent : 我妈妈.</p>'),
      S('有 : avoir, il y a', '<p>我有一个姐姐 (j’ai une grande sœur) · 这儿有咖啡 (il y a du café ici). Négation : toujours <b>没有</b>, jamais 不有 !</p>')
    ],
    ex: [['这个很好吃！', 'zhège hěn hǎochī!', 'C’est très bon !', '很 + adjectif, sans 是.'], ['太贵了！', 'tài guì le!', 'C’est trop cher !', 'Pour marchander.'], ['我没有男朋友。', 'wǒ méiyǒu nánpéngyou', 'Je n’ai pas de petit ami.', 'Négation de 有 : 没有.']],
    traps: ['她是漂亮 ✗ → 她很漂亮 ✓.', '不有 ✗ → 没有 ✓.'],
    check: [['« Elle est belle » :', ['她是漂亮', '她很漂亮'], 1, 'Adjectif → 很.'], ['« Je n’ai pas de temps » :', ['我不有时间', '我没有时间'], 1, 'Négation de 有 = 没有.'], ['« Le téléphone de mon amie » :', ['我朋友的手机', '手机的我朋友'], 0, 'Possesseur + 的 + objet.']]
  },
  'zh-d1': {
    goal: 'comprendre le langage des dramas historiques (cour impériale, arts martiaux).',
    steps: [
      S('Un chinois « à l’ancienne »', '<p>Les dramas de palais (宫斗剧) et de wuxia utilisent un registre ancien, très hiérarchisé. Tu ne parleras pas comme ça dans la rue, mais c’est indispensable pour suivre ces séries.</p>'),
      S('Devant l’empereur', '<p>On l’appelle <b>皇上</b> (Sa Majesté). Les concubines de haut rang : <b>娘娘</b> (Votre Altesse). On ne dit pas 我 : une servante dit <b>奴婢</b> (« votre servante »), un ministre <b>臣</b> (« votre sujet »).</p><p>Obéir : <b>遵命</b> (à vos ordres). Se faire remettre à sa place : <b>放肆</b> ! (Insolente !)</p>'),
      S('Le monde des arts martiaux', '<p><b>江湖</b> jiānghú (« fleuves et lacs ») = le monde des aventuriers, hors de la loi. <b>师父</b> shīfu = le maître (qui t’enseigne, presque un père). <b>小心</b> ! (Attention !) · <b>救命</b> ! (Au secours !)</p>')
    ],
    ex: [['皇上驾到！', 'huángshang jià dào!', 'Sa Majesté arrive !', 'Annonce de l’arrivée de l’empereur.'], ['放肆！', 'fàngsì!', 'Insolent(e) !', 'Pour remettre quelqu’un à sa place.'], ['遵命。', 'zūnmìng', 'À vos ordres.', 'Réponse d’obéissance.']],
    traps: ['师父 (maître qui enseigne) ≠ 师傅 (même prononciation, titre pour un artisan ou un chauffeur aujourd’hui).'],
    check: [['Une servante parle d’elle-même en disant…', ['我', '奴婢', '皇上'], 1, '« Votre servante ».'], ['江湖 désigne…', ['la cour', 'le monde des aventuriers', 'un fleuve précis'], 1, 'Le monde du wuxia.']]
  },
  'zh-d2': {
    goal: 'comprendre comment on parle d’amour dans les dramas modernes et historiques.',
    steps: [
      S('喜欢 avant 爱', '<p><b>我喜欢你</b> (tu me plais) est la déclaration typique. <b>我爱你</b> est très fort, rarement dit à voix haute dans la vie réelle — d’où son poids dans les dramas.</p>'),
      S('Le manque, l’attente, la promesse', '<p><b>我想你</b> = tu me manques (« je pense à toi »). <b>我等你</b> = je t’attends. <b>永远</b> = pour toujours. <b>一起</b> = ensemble.</p><p>Retenir quelqu’un : <b>别走</b> ! (ne pars pas ! — 别 = ne… pas à l’impératif).</p>'),
      S('Tendresse', '<p><b>傻瓜</b> shǎguā (« idiot(e) ») est un terme affectueux très fréquent : 你这个傻瓜… Rassurer : <b>没事</b> (ce n’est rien, ça va).</p>')
    ],
    ex: [['我喜欢你。', 'wǒ xǐhuan nǐ', 'Tu me plais.', 'L’aveu classique.'], ['别走！', 'bié zǒu!', 'Ne pars pas !', '别 + verbe = ne… pas (impératif).'], ['我会一直等你。', 'wǒ huì yìzhí děng nǐ', 'Je t’attendrai toujours.', '会 = futur probable ; 一直 = sans arrêt.']],
    traps: ['想 veut dire « penser à », « vouloir » ou « manquer » selon la phrase.', '爱 est aussi utilisé pour la famille : 我爱妈妈.'],
    check: [['« Tu me manques » :', ['我爱你', '我想你', '我等你'], 1, '想 = penser à → manquer.'], ['« Ne pars pas ! » :', ['不走', '别走', '没走'], 1, '别 = interdiction.'], ['傻瓜 est souvent…', ['une insulte grave', 'un mot affectueux'], 1, 'Comme « bêta ».']]
  }
};
