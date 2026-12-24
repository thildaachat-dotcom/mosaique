// Cours expliqués — japonais.
const S = (h, p) => ({ h, p });
export const course = {
  'ja-h1': {
    goal: 'comprendre comment s’écrit le japonais et lire les 5 voyelles et la ligne K (あいうえお・かきくけこ).',
    steps: [
      S('Trois écritures qui travaillent ensemble', '<p>Une phrase japonaise mélange trois écritures, chacune avec son rôle :</p><p>• <b>Hiragana</b> (ひらがな), arrondis : la grammaire et les mots japonais simples.</p><p>• <b>Katakana</b> (カタカナ), anguleux : les mots étrangers (コーヒー, café).</p><p>• <b>Kanji</b> (漢字), venus de Chine : le sens des mots (山 = montagne).</p><p>Exemple : 私はコーヒーを飲みます (je bois du café) = kanji 私・飲 + hiragana は・を・みます + katakana コーヒー.</p>'),
      S('Un kana = une syllabe', '<p>Contrairement à notre alphabet, un hiragana n’est pas une lettre mais une <b>syllabe entière</b> : か = ka. Il y en a 46 de base, rangés en tableau : 5 voyelles × une consonne.</p>'),
      S('Les 5 voyelles', '<p>あ <b>a</b> · い <b>i</b> · う <b>u</b> · え <b>e</b> · お <b>o</b>. Courtes et nettes. Seule différence avec le français : う est entre « ou » et « eu », les lèvres <b>peu arrondies</b>. え = « é ».</p><p>L’ordre a-i-u-e-o est l’ordre « alphabétique » japonais : apprends-le, il sert partout.</p>'),
      S('La ligne K', '<p>On ajoute « k » devant chaque voyelle : か ka · き ki · く ku · け ke · こ ko.</p><p>Premiers mots : あい (ai, amour) · いえ (ie, maison) · かお (kao, visage) · あかい (akai, rouge).</p>')
    ],
    ex: [['かお', 'kao', 'visage', 'か (ka) + お (o).'], ['いえ', 'ie', 'maison', 'Deux voyelles prononcées séparément : i-é.'], ['あかい', 'akai', 'rouge', 'あ + か + い.']],
    traps: ['き et さ se ressemblent : き a deux traits horizontaux, さ un seul.', 'う ne se prononce pas « ou » très arrondi : détends les lèvres.'],
    check: [['Quelle écriture sert aux mots étrangers ?', ['Hiragana', 'Katakana', 'Kanji'], 1, 'Les katakana, anguleux.'], ['Comment lit-on こ ?', ['ka', 'ko', 'ku'], 1, 'Ligne K + o.'], ['Un hiragana représente…', ['une lettre', 'une syllabe', 'un mot'], 1, 'か = ka, une syllabe entière.']]
  },
  'ja-h2': {
    goal: 'lire les lignes S et T et retenir leurs trois exceptions (し, ち, つ).',
    steps: [
      S('La ligne S', '<p>さ sa · し <b>shi</b> · す su · せ se · そ so.</p><p>Exception : し se dit « <b>shi</b> » (pas « si »). La langue japonaise n’a pas de son « si ».</p>'),
      S('La ligne T', '<p>た ta · ち <b>chi</b> · つ <b>tsu</b> · て te · と to.</p><p>Deux exceptions : ち = « tchi » et つ = « tsu » (comme dans « tsunami »).</p>'),
      S('Pourquoi ces exceptions ?', '<p>Devant i et u, la langue change naturellement de position : « ti » glisse vers « tchi », « tu » vers « tsu ». Ce n’est pas arbitraire, c’est la prononciation japonaise.</p><p>Mots : すし (sushi) · さかな (sakana, poisson) · ちかてつ (chikatetsu, métro) · つくえ (tsukue, bureau).</p>')
    ],
    ex: [['すし', 'sushi', 'sushi', 'す (su) + し (shi).'], ['ちかてつ', 'chikatetsu', 'métro', 'ち = chi, つ = tsu.'], ['そと', 'soto', 'dehors', 'そ + と.']],
    traps: ['す en fin de mot est souvent presque muet : です se dit « dess ».', 'し et つ se ressemblent un peu en katakana (シ / ツ) : voir leçon katakana.'],
    check: [['Comment lit-on し ?', ['si', 'shi', 'chi'], 1, 'Exception : shi.'], ['Comment lit-on つ ?', ['tu', 'tsu', 'su'], 1, 'Exception : tsu.'], ['ちかてつ veut dire…', ['poisson', 'métro', 'dehors'], 1, 'chikatetsu = métro.']]
  },
  'ja-h3': {
    goal: 'lire les lignes N et H, et comprendre pourquoi は se lit parfois « wa ».',
    steps: [
      S('La ligne N', '<p>な na · に ni · ぬ nu · ね ne · の no. Régulière, sans exception.</p><p>ねこ (neko) = chat · なに (nani) = quoi.</p>'),
      S('La ligne H', '<p>は ha · ひ hi · ふ <b>fu</b> · へ he · ほ ho.</p><p>Exception : ふ se dit entre « fu » et « hu » : on souffle entre les lèvres, sans toucher les dents.</p>'),
      S('は et へ, les particules piégées', '<p>Quand は sert de <b>particule</b> (marque du thème), il se prononce <b>wa</b> : わたしは (watashi <b>wa</b>). Quand へ indique une <b>direction</b>, il se prononce <b>e</b> : にほんへ (nihon <b>e</b>, vers le Japon).</p><p>Dans un mot normal, ils gardent leur son : はな (hana, fleur).</p>')
    ],
    ex: [['ねこ', 'neko', 'chat', 'ね + こ.'], ['わたしは', 'watashi wa', 'moi, (quant à moi)', 'は particule = wa.'], ['はな', 'hana', 'fleur', 'Ici は fait partie du mot : ha.']],
    traps: ['ぬ et め se ressemblent : ぬ a une petite boucle à la fin.', 'こんにちは s’écrit avec は mais se dit « konnichiwa » (c’était une particule à l’origine).'],
    check: [['Dans わたしは, は se lit…', ['ha', 'wa'], 1, 'Particule de thème = wa.'], ['Comment lit-on ふ ?', ['hu/fu', 'pu', 'bu'], 0, 'Un souffle entre fu et hu.'], ['ねこ =', ['chien', 'chat', 'fleur'], 1, 'neko = chat.']]
  },
  'ja-h4': {
    goal: 'finir les hiragana de base : lignes M, Y, R, W et le ん.',
    steps: [
      S('M et Y', '<p>ま ma · み mi · む mu · め me · も mo.</p><p>Ligne Y : seulement trois kana : や ya · ゆ yu · よ yo.</p>'),
      S('Le R japonais', '<p>ら ra · り ri · る ru · れ re · ろ ro. Ce « r » est un <b>battement léger</b> de la langue derrière les dents du haut, entre r, l et d. Ni le r de gorge français, ni le r anglais.</p><p>Astuce : dis « la » très vite et légèrement : tu y es presque.</p>'),
      S('W et le ん', '<p>わ wa · を <b>o</b> (s’écrit « wo » mais se prononce « o », il ne sert qu’à marquer l’objet).</p><p>ん = <b>n</b> : le seul kana sans voyelle, il termine une syllabe : ほん (hon, livre), にほん (nihon, Japon).</p>')
    ],
    ex: [['みみ', 'mimi', 'oreille', 'み répété.'], ['くるま', 'kuruma', 'voiture', 'る = r battu léger.'], ['にほん', 'nihon', 'Japon', 'ん termine la syllabe.']],
    traps: ['を ne sert QUE de particule d’objet : jamais dans un mot.', 'ね, れ, わ se ressemblent : regarde la fin du trait (boucle, crochet, arrondi).'],
    check: [['Comment se prononce を ?', ['wo', 'o', 'wa'], 1, 'Prononcé « o ».'], ['ん est particulier parce que…', ['il est muet', 'il n’a pas de voyelle', 'il se lit « m »'], 1, 'Le seul kana sans voyelle.'], ['くるま =', ['voiture', 'oreille', 'livre'], 0, 'kuruma = voiture.']]
  },
  'ja-h5': {
    goal: 'transformer les kana avec les petites marques ゛ et ゜ pour lire g, z, d, b, p.',
    steps: [
      S('Pas de nouveaux kana à apprendre', '<p>Les sons g, z, d, b, p s’écrivent avec les kana que tu connais déjà, plus une petite marque en haut à droite.</p>'),
      S('Le dakuten ゛ : le son devient sonore', '<p>Deux petits traits = on fait vibrer la gorge :</p><table class="tbl"><tr><td>か → <b>が</b> ga</td><td>さ → <b>ざ</b> za</td></tr><tr><td>た → <b>だ</b> da</td><td>は → <b>ば</b> ba</td></tr></table><p>Exceptions logiques : じ = ji, ぢ et づ sont rares (on écrit plutôt じ et ず).</p>'),
      S('Le handakuten ゜ : le petit rond', '<p>Uniquement sur la ligne H : は → <b>ぱ</b> pa, ひ → ぴ pi, ふ → ぷ pu…</p><p>Mots : がっこう (gakkō, école) · ごはん (gohan, riz/repas) · てんぷら (tenpura).</p>')
    ],
    ex: [['ごはん', 'gohan', 'riz cuit, repas', 'こ + ゛ = ご.'], ['かぜ', 'kaze', 'vent / rhume', 'せ + ゛ = ぜ.'], ['てんぷら', 'tenpura', 'tempura', 'ふ + ゜ = ぷ.']],
    traps: ['ば (ba) et ぱ (pa) se distinguent seulement par traits ou rond : regarde bien.', 'じ = ji, pas « zi ».'],
    check: [['か + ゛ =', ['が ga', 'ぱ pa', 'ざ za'], 0, 'Dakuten sur K → G.'], ['Le petit rond ゜ s’utilise sur…', ['toutes les lignes', 'la ligne H seulement'], 1, 'は→ぱ, ひ→ぴ…'], ['Comment lit-on ば ?', ['ha', 'ba', 'pa'], 1, 'は + ゛.']]
  },
  'ja-h6': {
    goal: 'lire les syllabes combinées (きゃ), le petit っ et les voyelles longues, qui changent le sens des mots.',
    steps: [
      S('Petits ゃ ゅ ょ : deux kana, une syllabe', '<p>Un kana en <b>-i</b> + un <b>petit</b> ゃ/ゅ/ょ = une seule syllabe : き + ゃ = <b>きゃ</b> kya · し + ゅ = <b>しゅ</b> shu · ち + ょ = <b>ちょ</b> cho.</p><p>Attention à la taille : きや (ki-ya, deux syllabes) ≠ きゃ (kya, une).</p>'),
      S('Le petit っ : une consonne doublée', '<p>Un petit っ ne se prononce pas : il crée une <b>mini-pause</b> et double la consonne suivante, comme en italien.</p><p>がっこう = ga<b>kk</b>ō (école) · きっぷ = ki<b>pp</b>u (billet).</p>'),
      S('Les voyelles longues', '<p>Une voyelle peut durer <b>deux temps</b>. En hiragana : おう / おお = ō, いい = ī, えい ≈ ē. En katakana : un trait <b>ー</b> (コーヒー).</p><p>La longueur change le sens ! おばさん (obasan, tante) ≠ おばあさん (obāsan, grand-mère).</p>')
    ],
    ex: [['がっこう', 'gakkō', 'école', 'っ double le k ; こう = kō long.'], ['きょう', 'kyō', 'aujourd’hui', 'きょ (kyo) + う qui allonge.'], ['おばあさん', 'obāsan', 'grand-mère', 'ばあ = bā long, à comparer avec おばさん (tante).']],
    traps: ['Pense au rythme : chaque kana (même っ et ー) compte pour un temps.', 'えい se prononce souvent « ē » : せんせい = sensē.'],
    check: [['きゃ se lit…', ['ki-ya', 'kya'], 1, 'Petit ゃ = une seule syllabe.'], ['Que fait le petit っ ?', ['il allonge la voyelle', 'il double la consonne suivante', 'il est prononcé « tsu »'], 1, 'Mini-pause + consonne doublée.'], ['おばあさん veut dire…', ['tante', 'grand-mère'], 1, 'Voyelle longue = grand-mère.']]
  },
  'ja-k1': {
    goal: 'lire les katakana de ア à ソ en les reliant aux hiragana que tu connais.',
    steps: [
      S('Mêmes sons, autre style', '<p>Les katakana notent <b>exactement les mêmes sons</b> que les hiragana, avec des traits droits. Tu n’apprends pas de nouveaux sons, juste de nouvelles formes.</p><p>On les utilise pour : les mots étrangers (テレビ), les noms étrangers (フランス), les onomatopées, et pour faire ressortir un mot (comme notre italique).</p>'),
      S('Des formes cousines', '<p>Beaucoup viennent du même morceau de kanji que leur hiragana : か / カ, き / キ, せ / セ se ressemblent beaucoup. Commence par ceux-là.</p>'),
      S('Les premiers', '<p>ア a · イ i · ウ u · エ e · オ o · カ ka · キ ki · ク ku · ケ ke · コ ko · サ sa · シ shi · ス su · セ se · ソ so.</p>')
    ],
    ex: [['アイス', 'aisu', 'glace (dessert)', 'De l’anglais « ice ».'], ['ケーキ', 'kēki', 'gâteau', 'ー = voyelle longue.'], ['スキー', 'sukī', 'ski', 'Le u de ス est presque muet.']],
    traps: ['シ (shi) et ソ (so) sont les confusions n°1 : traits de シ « couchés », ceux de ソ « debout ».'],
    check: [['Les katakana servent surtout à…', ['la grammaire', 'les mots étrangers', 'les verbes'], 1, 'Mots empruntés et noms étrangers.'], ['Comment lit-on カ ?', ['ka', 'ta', 'sa'], 0, 'Cousin de か.']]
  },
  'ja-k2': {
    goal: 'lire タ à ホ et ne plus confondre シ / ツ et ソ / ン.',
    steps: [
      S('Nouvelle série', '<p>タ ta · チ chi · ツ tsu · テ te · ト to · ナ na · ニ ni · ヌ nu · ネ ne · ノ no · ハ ha · ヒ hi · フ fu · ヘ he · ホ ho.</p><p>ヘ est presque identique à へ : facile !</p>'),
      S('Le piège des 4 formes', '<p><b>シ</b> shi et <b>ツ</b> tsu : regarde la direction des traits. シ : les deux petits traits sont à gauche, et le grand trait monte depuis le bas. ツ : les petits traits sont en haut, le grand trait descend.</p><p><b>ソ</b> so et <b>ン</b> n : même logique. ソ : trait principal qui descend du haut ; ン : trait qui monte depuis le bas.</p>'),
      S('Astuce mnémotechnique', '<p>シ et ン « regardent » vers la gauche et sont tracés <b>vers le haut</b> ; ツ et ソ sont tracés <b>vers le bas</b>. L’app suit tes confusions et te les fera réviser côte à côte.</p>')
    ],
    ex: [['テニス', 'tenisu', 'tennis', 'テ + ニ + ス.'], ['ホテル', 'hoteru', 'hôtel', 'ル = ru.'], ['ツナ', 'tsuna', 'thon (tuna)', 'ツ, pas シ.']],
    traps: ['ツ / シ et ソ / ン : la direction du dernier trait est la clé.'],
    check: [['Lequel se lit « tsu » ?', ['シ', 'ツ'], 1, 'Petits traits en haut.'], ['Lequel se lit « n » ?', ['ソ', 'ン'], 1, 'Trait qui monte depuis le bas.']]
  },
  'ja-k3': {
    goal: 'terminer les katakana (マ à ン) et lire des noms de pays et de villes.',
    steps: [
      S('La dernière série', '<p>マ ma · ミ mi · ム mu · メ me · モ mo · ヤ ya · ユ yu · ヨ yo · ラ ra · リ ri · ル ru · レ re · ロ ro · ワ wa · ヲ o · ン n.</p>'),
      S('Repères de forme', '<p>ミ = trois traits, comme le chiffre 3. ロ ressemble au kanji 口 (bouche) mais plus petit. リ ressemble beaucoup à り. ヨ = un E à l’envers.</p>'),
      S('Tu sais tout lire !', '<p>Avec les leçons précédentes, tu peux lire tous les mots étrangers : パリ (Pari, Paris) · ローマ (Rōma, Rome) · アメリカ (Amerika) · メロン (meron, melon).</p>')
    ],
    ex: [['パリ', 'Pari', 'Paris', 'ハ + ゜ = パ.'], ['メロン', 'meron', 'melon', 'Le l français devient r.'], ['ラーメン', 'rāmen', 'ramen', 'ー allonge le a.']],
    traps: ['ヲ est rarissime : on ne le voit presque jamais.', 'ル (ru) et レ (re) : レ est un seul trait en L.'],
    check: [['ミ se lit…', ['mi', 'shi', 'tsu'], 0, 'Trois traits.'], ['Comment s’écrit « Paris » ?', ['パリ', 'バリ', 'ハリ'], 0, 'パ = pa.']]
  },
  'ja-k4': {
    goal: 'deviner les mots empruntés en comprenant comment le japonais les adapte.',
    steps: [
      S('Le japonais adore emprunter', '<p>Des milliers de mots viennent de l’anglais, mais aussi du portugais (パン, pain), de l’allemand (アルバイト, petit boulot) et du français (アンケート, enquête/sondage).</p>'),
      S('La règle d’adaptation', '<p>Le japonais n’a presque que des syllabes <b>consonne + voyelle</b>. Donc :</p><p>• on ajoute une voyelle après les consonnes seules, souvent <b>u</b> (ou <b>o</b> après t/d) : restaurant → レストラン (re-su-to-ra-n).</p><p>• l et r → r : hotel → ホテル.</p><p>• v → b : télévision → テレビ (terebi).</p><p>• les sons longs → ー : taxi → タクシー.</p>'),
      S('Les mots raccourcis', '<p>Les Japonais raccourcissent volontiers : テレビ (television), アニメ (animation), コンビニ (convenience store, supérette).</p>')
    ],
    ex: [['レストラン', 'resutoran', 'restaurant', 'Voyelles ajoutées après s et t.'], ['テレビ', 'terebi', 'télévision', 'v → b, et mot raccourci.'], ['コンビニ', 'konbini', 'supérette', 'Raccourci de « convenience store ».']],
    traps: ['マンション = un appartement dans un immeuble, pas un manoir.', 'アルバイト = un job étudiant (de l’allemand Arbeit).'],
    check: [['« Taxi » en japonais :', ['タクシー', 'タクシ', 'ダクシー'], 0, 'Son long → ー.'], ['Pourquoi « restaurant » devient « resutoran » ?', ['Le japonais ajoute des voyelles après les consonnes seules', 'C’est un mot japonais'], 0, 'Syllabes consonne + voyelle.']]
  },
  'ja-a1': {
    goal: 'saluer au bon moment de la journée, remercier et t’excuser selon la personne.',
    steps: [
      S('Bonjour selon l’heure', '<p>• Matin : <b>おはよう</b> (ami) / <b>おはようございます</b> (poli).</p><p>• Journée : <b>こんにちは</b>.</p><p>• Soir : <b>こんばんは</b>.</p><p>• Avant de dormir : <b>おやすみ(なさい)</b>.</p>'),
      S('Allonger = être plus poli', '<p>Le japonais rend une expression plus polie en l’<b>allongeant</b> : ありがとう → ありがとう<b>ございます</b> (merci, poli). おはよう → おはようございます.</p>'),
      S('すみません, le mot magique', '<p>すみません sert à : s’excuser (« pardon »), attirer l’attention (« excusez-moi ! » au serveur), et même remercier quand quelqu’un s’est dérangé pour toi.</p><p>Entre amis : <b>ごめん</b> (désolée).</p>'),
      S('Au revoir', '<p>さようなら est assez solennel (on ne se reverra pas avant longtemps). Au quotidien : <b>じゃあね</b> / <b>またね</b> (à plus) entre amis, <b>失礼します</b> (shitsurei shimasu) en quittant un bureau.</p>')
    ],
    ex: [['おはようございます', 'ohayō gozaimasu', 'bonjour (le matin, poli)', 'Forme longue = polie.'], ['すみません！', 'sumimasen', 'Excusez-moi ! (au serveur)', 'Pour attirer l’attention.'], ['またね', 'mata ne', 'à plus !', 'Entre amis.']],
    traps: ['こんにちは se dit « konnichiwa » (は particule = wa).', 'Dire さようなら à un ami qu’on revoit demain sonne bizarre.'],
    check: [['Il est 20 h. Tu dis…', ['おはよう', 'こんにちは', 'こんばんは'], 2, 'Le soir : こんばんは.'], ['Pour appeler le serveur :', ['ごめん', 'すみません', 'さようなら'], 1, 'すみません !'], ['Merci, version polie :', ['ありがとう', 'ありがとうございます'], 1, 'La forme longue.']]
  },
  'ja-a2': {
    goal: 'te présenter avec la phrase de base « X は Y です » et dire « mon / de » avec の.',
    steps: [
      S('X は Y です = « X, c’est Y »', '<p>• <b>は</b> (lu « wa ») marque le <b>thème</b> : ce dont on parle.</p><p>• <b>です</b> (lu « dess ») termine la phrase poliment, comme « c’est / je suis ».</p><p>わたしは がくせいです = « Moi, (je suis) étudiante ».</p>'),
      S('Le verbe toujours à la fin', '<p>En japonais, le verbe (ou です) est <b>toujours en dernier</b>. Et le sujet « je » est souvent sous-entendu : がくせいです suffit si le contexte est clair.</p>'),
      S('Négation et question', '<p>• Négatif : です → <b>じゃないです</b> (ou ではありません, plus formel) : がくせいじゃないです.</p><p>• Question : ajoute <b>か</b> : がくせいですか (Tu es étudiante ?)</p>'),
      S('の : le « de » à l’envers', '<p>の relie deux noms, dans l’ordre <b>inverse</b> du français : わたし<b>の</b>ともだち = « moi-de ami » = mon ami. にほん<b>の</b>アニメ = l’anime du Japon.</p><p>Et pour finir une présentation : <b>よろしくおねがいします</b> (« je compte sur toi », enchantée).</p>')
    ],
    ex: [['わたしは ティルダです。', 'watashi wa Tiruda desu', 'Je suis Thilda.', 'は = wa ; です = dess.'], ['フランスじんです。', 'furansu-jin desu', 'Je suis Française.', '人 (jin) après un pays = nationalité.'], ['わたしの ともだちです。', 'watashi no tomodachi desu', 'C’est mon amie.', 'の : « de moi » → mon.']],
    traps: ['On ne dit pas « わたしは » à chaque phrase : c’est lourd.', 'Avec ton propre nom, n’ajoute jamais さん.'],
    check: [['Comment se prononce は dans わたしは ?', ['ha', 'wa'], 1, 'Particule = wa.'], ['« Je ne suis pas étudiante » :', ['がくせいです', 'がくせいじゃないです', 'がくせいですか'], 1, 'じゃないです = négatif.'], ['« Mon livre » :', ['ほんのわたし', 'わたしのほん'], 1, 'Possesseur + の + objet.']]
  },
  'ja-a3': {
    goal: 'comprendre comment marchent les kanji (sens + plusieurs lectures) et lire tes 15 premiers.',
    steps: [
      S('Un kanji = un sens', '<p>Un kanji n’indique pas un son mais une <b>idée</b>. Les plus simples sont des dessins stylisés : 山 (montagne, trois sommets), 川 (rivière, l’eau qui coule), 木 (arbre), 日 (soleil), 口 (bouche).</p>'),
      S('Plusieurs lectures', '<p>Chaque kanji a en général :</p><p>• une lecture <b>japonaise</b> (kun’yomi), souvent pour le mot seul : 山 = <b>やま</b> (yama).</p><p>• une lecture <b>chinoise</b> (on’yomi), souvent dans les mots composés : 富士山 = ふじ<b>さん</b> (Fuji-san).</p><p>Pas de panique : on apprend les lectures <b>dans des mots</b>, jamais en liste.</p>'),
      S('Les combinaisons', '<p>Les kanji se combinent pour former de nouveaux sens : 日 (soleil) + 本 (origine) = 日本 (<b>nihon</b>, le Japon : « l’origine du soleil »). 女 (femme) + 子 (enfant) = 女子 (fille). 火山 = « montagne de feu » = volcan.</p>'),
      S('Les furigana', '<p>Quand un kanji est difficile, on écrit sa lecture en petits hiragana au-dessus : ce sont les <b>furigana</b>. L’app les affiche pour toi.</p>')
    ],
    ex: [['日本', 'nihon', 'Japon', '日 (soleil) + 本 (origine).'], ['山', 'yama', 'montagne', 'Lecture japonaise, mot seul.'], ['火山', 'kazan', 'volcan', 'Lectures chinoises : ka + zan.']],
    traps: ['日 se lit ひ, び, にち, に… selon le mot : apprends le mot, pas le kanji seul.', '人 (personne) et 入 (entrer) sont des miroirs.'],
    check: [['Que représente 山 ?', ['un arbre', 'une montagne', 'une rivière'], 1, 'Trois sommets.'], ['日本 signifie…', ['Japon', 'soleil', 'livre'], 0, '« L’origine du soleil ».'], ['Les furigana sont…', ['des kanji compliqués', 'la lecture en petits hiragana'], 1, 'Une aide à la lecture.']]
  },
  'ja-a4': {
    goal: 'montrer des choses (ceci, cela), poser des questions (quoi, qui, où, combien).',
    steps: [
      S('Le système こ・そ・あ・ど', '<p>Quatre préfixes, toujours les mêmes :</p><table class="tbl"><tr><td><b>こ</b></td><td>près de moi</td><td>これ, この, ここ</td></tr><tr><td><b>そ</b></td><td>près de toi</td><td>それ, その, そこ</td></tr><tr><td><b>あ</b></td><td>loin des deux</td><td>あれ, あの, あそこ</td></tr><tr><td><b>ど</b></td><td>question</td><td>どれ, どの, どこ</td></tr></table>'),
      S('これ ou この ?', '<p>• <b>-れ</b> s’emploie <b>seul</b> : これは なんですか (Qu’est-ce que c’est ?).</p><p>• <b>-の</b> se met <b>devant un nom</b> : このねこ (ce chat-ci).</p><p>• <b>-こ</b> = lieu : ここ (ici), どこ (où).</p>'),
      S('Poser une question : ajoute か', '<p>Pas d’inversion : il suffit d’ajouter <b>か</b> en fin de phrase. なん (quoi) · だれ (qui) · どこ (où) · いくら (combien, prix).</p><p>これは いくらですか = C’est combien ?</p>'),
      S('も : aussi', '<p>も remplace は ou が pour dire « aussi » : わたし<b>も</b> がくせいです (moi aussi je suis étudiante).</p>')
    ],
    ex: [['これは なんですか。', 'kore wa nan desu ka', 'Qu’est-ce que c’est ?', 'これ seul + か.'], ['トイレは どこですか。', 'toire wa doko desu ka', 'Où sont les toilettes ?', 'どこ = où.'], ['あのひとは だれですか。', 'ano hito wa dare desu ka', 'Qui est cette personne là-bas ?', 'あの + nom.']],
    traps: ['この ne peut pas être seul : この ✗ → これ ✓.', 'なに devient なん devant です : なんですか.'],
    check: [['« Ce chat-ci » :', ['これねこ', 'このねこ'], 1, 'Devant un nom → この.'], ['« C’est combien ? » :', ['いくらですか', 'だれですか', 'どこですか'], 0, 'いくら = combien.'], ['« Moi aussi » :', ['わたしは', 'わたしも'], 1, 'も = aussi.']]
  },
  'ja-a5': {
    goal: 'conjuguer les verbes en forme polie -ます et construire une phrase avec を, に, で.',
    steps: [
      S('La forme -ます : le verbe poli', '<p>En conversation polie, les verbes finissent en <b>-ます</b> : たべます (je mange), のみます (je bois), いきます (je vais).</p><p>Une seule forme pour toutes les personnes et pour le présent <b>et</b> le futur.</p>'),
      S('Négatif et passé', '<table class="tbl"><tr><td>présent/futur</td><td>たべ<b>ます</b></td></tr><tr><td>négatif</td><td>たべ<b>ません</b></td></tr><tr><td>passé</td><td>たべ<b>ました</b></td></tr><tr><td>passé négatif</td><td>たべ<b>ませんでした</b></td></tr></table><p>Invitation : たべ<b>ませんか</b> ? (on mange ?)</p>'),
      S('Les particules qui donnent les rôles', '<p>• <b>を</b> (o) : l’objet — おちゃ<b>を</b> のみます (je bois du thé).</p><p>• <b>に / へ</b> : la destination — にほん<b>に</b> いきます (je vais au Japon).</p><p>• <b>で</b> : le lieu de l’action ou le moyen — いえ<b>で</b> たべます (je mange à la maison), でんしゃ<b>で</b> (en train).</p>'),
      S('L’ordre', '<p>Le verbe est à la fin ; le reste est assez libre car les particules disent qui fait quoi : 毎日 音楽を 聞きます (chaque jour, j’écoute de la musique).</p>')
    ],
    ex: [['おちゃを のみます。', 'ocha o nomimasu', 'Je bois du thé.', 'を = objet (prononcé o).'], ['あした にほんに いきます。', 'ashita nihon ni ikimasu', 'Demain je vais au Japon.', '-ます = aussi futur.'], ['きのう えいがを みました。', 'kinō eiga o mimashita', 'Hier j’ai vu un film.', 'Passé : -ました.']],
    traps: ['で et に ne se confondent pas : に = où l’on va / où l’on est ; で = où l’on fait quelque chose.', 'Les verbes du dictionnaire (たべる, のむ) sont la forme familière : on les verra plus tard.'],
    check: [['« Je ne mange pas » :', ['たべます', 'たべません', 'たべました'], 1, 'Négatif = -ません.'], ['« Je lis un livre » : ほん ___ よみます', ['を', 'に', 'で'], 0, 'Objet → を.'], ['« J’étudie à la bibliothèque » : としょかん ___ べんきょうします', ['に', 'で'], 1, 'Lieu d’action → で.']]
  },
  'ja-a6': {
    goal: 'décrire et donner ton avis avec les deux familles d’adjectifs (-い et -な), et dire ce que tu aimes.',
    steps: [
      S('Deux familles d’adjectifs', '<p>• Adjectifs en <b>-い</b> : たかい (cher), おいしい (délicieux), かわいい (mignon).</p><p>• Adjectifs en <b>-な</b> : きれい (beau), しずか (calme), すき (aimé).</p><p>Ils se comportent différemment : il faut savoir à quelle famille appartient chacun.</p>'),
      S('Devant un nom', '<p>• -い : directement : おいしい ラーメン.</p><p>• -な : on ajoute <b>な</b> : しずか<b>な</b> へや (une chambre calme), きれい<b>な</b> まち.</p>'),
      S('En fin de phrase et au négatif', '<p>• -い : たかいです / négatif : たか<b>くない</b>です (pas cher).</p><p>• -な : きれいです / négatif : きれい<b>じゃない</b>です.</p><p>Exception : いい (bien) → <b>よくない</b>.</p>'),
      S('Aimer : すき, un adjectif !', '<p>« J’aime X » = X が すきです (litt. « X est aimé »). On utilise <b>が</b>, pas を : ねこ<b>が</b> すきです. Adorer : だいすき. Détester : きらい.</p><p>Nuancer : とても (très), あまり + négatif (pas très).</p>')
    ],
    ex: [['このラーメンは おいしいです。', 'kono rāmen wa oishii desu', 'Ces ramen sont délicieux.', 'Adjectif en -い.'], ['しずかな へやです。', 'shizuka na heya desu', 'C’est une chambre calme.', '-な devant un nom.'], ['アニメが だいすきです。', 'anime ga daisuki desu', 'J’adore les anime.', 'が + すき.']],
    traps: ['きれい finit par い mais c’est un adjectif en -な ! (きれいな). Pareil pour きらい.', 'たかい = cher <b>ou</b> haut, selon le contexte.'],
    check: [['« Une jolie ville » :', ['きれいまち', 'きれいなまち'], 1, 'きれい est un adjectif en -な.'], ['« Pas cher » (やすい → négatif) :', ['やすくない', 'やすいじゃない'], 0, '-い → -くない.'], ['« J’aime le sushi » :', ['すしをすきです', 'すしがすきです'], 1, 'すき prend が.']]
  },
  'ja-a7': {
    goal: 'compter, demander un prix et dire l’heure.',
    steps: [
      S('Des nombres en blocs logiques', '<p>1 いち · 2 に · 3 さん · 4 よん · 5 ご · 6 ろく · 7 なな · 8 はち · 9 きゅう · 10 じゅう.</p><p>Ensuite, on assemble : 11 = じゅういち (10+1) · 20 = にじゅう (2×10) · 35 = さんじゅうご.</p>'),
      S('4, 7 et 9 ont deux lectures', '<p>4 = よん ou し, 7 = なな ou しち, 9 = きゅう ou く. し évoque la mort et く la souffrance : on préfère よん, なな, きゅう au quotidien.</p>'),
      S('Grands nombres et prix', '<p>100 ひゃく · 1 000 せん · 10 000 <b>まん</b>. Comme en coréen, on compte par 10 000 : 30 000 円 = さんまん えん.</p><p>Quelques sons changent : 300 = さん<b>び</b>ゃく, 600 = ろっぴゃく, 800 = はっぴゃく, 3 000 = さん<b>ぜ</b>ん.</p>'),
      S('L’heure', '<p>Nombre + <b>じ</b> (時) : 3 時 = さんじ. Minutes : <b>ふん / ぷん</b>. Demi : <b>はん</b> → 3 時半 = さんじはん.</p><p>Exceptions : 4 h = <b>よ</b>じ, 9 h = <b>く</b>じ. いま なんじですか = Quelle heure est-il ?</p>')
    ],
    ex: [['いくらですか。', 'ikura desu ka', 'C’est combien ?', 'Indispensable au magasin.'], ['せんごひゃく えんです。', 'sen gohyaku en desu', 'C’est 1 500 yens.', 'せん (1 000) + ごひゃく (500).'], ['いま くじはんです。', 'ima kuji han desu', 'Il est 9 h 30.', '9 h = くじ (exception).']],
    traps: ['円 se lit « en », pas « yen ».', '4 h = よじ (pas よんじ), 9 h = くじ (pas きゅうじ).'],
    check: [['20 en japonais :', ['じゅうに', 'にじゅう'], 1, '2 × 10 = にじゅう.'], ['« 3 h 30 » :', ['さんじはん', 'さんじさんじゅう'], 0, 'はん = et demie.'], ['10 000 se dit…', ['じゅうせん', 'まん'], 1, 'Unité de base : まん.']]
  },
  'ja-e1': {
    goal: 'exprimer tes émotions et parler de celles des autres sans être maladroite.',
    steps: [
      S('Les adjectifs d’émotion', '<p>うれしい (content) · かなしい (triste) · さびしい (seul, mélancolique) · こわい (avoir peur, effrayant) · いたい (avoir mal). Ce sont des adjectifs en -い.</p>'),
      S('Pour soi seulement', '<p>Règle culturelle et grammaticale : ces adjectifs décrivent ce que <b>je</b> ressens. On ne peut pas affirmer ce qu’un autre ressent.</p><p>Pour les autres, on ajoute <b>そう</b> (« avoir l’air ») : うれし<b>そう</b> (il a l’air content), かなし<b>そう</b>.</p>'),
      S('Exprimer avec nuance', '<p>Les Japonais évitent souvent de dire leurs émotions trop directement. On adoucit avec <b>ちょっと</b> (un peu) : ちょっと さびしい (je me sens un peu seule).</p><p>Et dans les animes : 気持ち (kimochi, sentiment), 心 (kokoro, cœur), 涙 (namida, larmes).</p>')
    ],
    ex: [['うれしい！', 'ureshii', 'Je suis trop contente !', 'Émotion personnelle.'], ['かれは かなしそうです。', 'kare wa kanashisō desu', 'Il a l’air triste.', '-そう pour quelqu’un d’autre.'], ['ちょっと さびしいです。', 'chotto sabishii desu', 'Je me sens un peu seule.', 'ちょっと adoucit.']],
    traps: ['かれは かなしいです (« il est triste ») sonne bizarre : préfère かなしそう.', 'こわい = « avoir peur » ou « être effrayant » selon la phrase.'],
    check: [['« Elle a l’air contente » :', ['かのじょは うれしいです', 'かのじょは うれしそうです'], 1, 'Pour les autres → -そう.'], ['さびしい veut dire…', ['effrayant', 'seul, mélancolique', 'douloureux'], 1, 'sabishii.']]
  },
  'ja-e2': {
    goal: 'reconnaître les « je » et « tu » des personnages d’anime et ce qu’ils révèlent.',
    steps: [
      S('Le japonais a plusieurs « je »', '<p>• <b>わたし</b> (私) : neutre, poli, pour tout le monde.</p><p>• <b>ぼく</b> (僕) : garçon doux, gentil.</p><p>• <b>おれ</b> (俺) : masculin, assuré, familier — le héros shōnen typique.</p><p>• <b>あたし</b> : féminin familier.</p><p>Le choix du pronom est un <b>trait de caractère</b> !</p>'),
      S('Et « tu » ?', '<p>Comme en coréen, on évite « tu ». On dit le <b>nom</b> + さん. Dans les animes : <b>きみ</b> (君, affectueux ou d’un supérieur), <b>おまえ</b> (お前, familier, parfois brusque), <b>あなた</b> (poli mais distant ; aussi « chéri » entre époux).</p>'),
      S('Senpai et kōhai', '<p><b>先輩</b> (senpai) = aîné à l’école/au club ; <b>後輩</b> (kōhai) = cadet. Le senpai protège, le kōhai respecte. 先輩！ est le cri classique des animes scolaires.</p>')
    ],
    ex: [['おれは まけない！', 'ore wa makenai', 'Je ne perdrai pas !', 'おれ + forme familière négative.'], ['ぼくが まもる。', 'boku ga mamoru', 'C’est moi qui protégerai.', 'ぼく = garçon doux.'], ['せんぱい、まって！', 'senpai, matte', 'Senpai, attends !', 'Appeler un aîné par son titre.']],
    traps: ['おまえ peut être vexant hors fiction.', 'あなた n’est pas un « vous » neutre : au quotidien on utilise le nom.'],
    check: [['Le héros assuré dit souvent…', ['わたし', 'おれ', 'あたし'], 1, 'おれ = assuré, viril.'], ['先輩 désigne…', ['un cadet', 'un aîné'], 1, 'senpai = aîné.']]
  }
};
