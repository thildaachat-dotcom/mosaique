// Parcours JAPONAIS — contenus originaux.
// Phrases : jetons séparés par des espaces ; "forme:lecture:id" pour les formes conjuguées.

const vocab = {};
const H = 'あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をwo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo';
const ALT = { shi: ['si'], chi: ['ti'], tsu: ['tu'], fu: ['hu'], ji: ['zi', 'di'], zu: ['du'], wo: ['o'], n: ['nn'] };
for (const pair of H.split(' ')) {
  const ch = pair[0], ro = pair.slice(1);
  const kata = String.fromCharCode(ch.charCodeAt(0) + 0x60);
  const say = ch === 'を' ? 'を' : ch;
  vocab['h_' + ro + (ch === 'ぢ' || ch === 'づ' ? '2' : '')] = { w: ch, r: ch, fr: ro, pos: 'hiragana', say, alt: ALT[ro] };
  vocab['k_' + ro + (ch === 'ぢ' || ch === 'づ' ? '2' : '')] = { w: kata, r: ch, fr: ro, pos: 'katakana', say: kata, alt: ALT[ro] };
}
const kanaIds = (script, list) => list.split(' ').map(r => script + '_' + r);

// [id, mot, lecture (kana), français, catégorie, exemple, traduction de l'exemple, extras]
const V = [
  // Salutations
  ['ohayou', 'おはよう', '', 'bonjour (le matin, familier)', 'expression', 'おはよう 、 先輩 ！', 'Bonjour, senpai !', { forms: ['おはようございます'] }],
  ['konnichiwa', 'こんにちは', '', 'bonjour (la journée)', 'expression', 'こんにちは 、 田中 さん 。', 'Bonjour, monsieur/madame Tanaka.'],
  ['konbanwa', 'こんばんは', '', 'bonsoir', 'expression'],
  ['arigatou', 'ありがとう', '', 'merci', 'expression', '本当に ありがとう 。', 'Merci vraiment.', { forms: ['ありがとうございます'] }],
  ['sumimasen', 'すみません', '', 'excusez-moi / pardon', 'expression', 'すみません 、 駅 は どこ です か 。', 'Excusez-moi, où est la gare ?'],
  ['sayounara', 'さようなら', '', 'au revoir', 'expression'],
  ['oyasumi', 'おやすみ', '', 'bonne nuit', 'expression', { forms: ['おやすみなさい'] }],
  ['hai', 'はい', '', 'oui', 'interjection'],
  ['iie', 'いいえ', '', 'non', 'interjection'],
  ['yoroshiku', 'よろしく', '', 'enchanté(e) / je compte sur toi', 'expression', 'よろしく お願いします 。', 'Enchanté(e) (je compte sur vous).'],
  ['onegaishimasu', 'お願いします', 'おねがいします', 's\u2019il vous plaît (pour une demande)', 'expression', 'コーヒー を お願いします 。', 'Un café, s\u2019il vous plaît.'],
  ['gomen', 'ごめん', '', 'désolé(e) (familier)', 'expression', 'ごめん 、 遅れた 。', 'Désolé(e), je suis en retard.', { forms: ['ごめんなさい'] }],
  ['daijoubu', '大丈夫', 'だいじょうぶ', 'ça va / pas de problème', 'na-adjectif', '大丈夫 です か 。', 'Ça va ? / Tout va bien ?'],
  // Personnes
  ['watashi', '私', 'わたし', 'je, moi', 'pronom', '私 は 学生 です 。', 'Je suis étudiant(e).', { deco: 'Kanji 私 : « privé, soi ». À gauche 禾 (céréale), à droite ム (soi).' }],
  ['boku', '僕', 'ぼく', 'je (masculin, doux)', 'pronom', '僕 は 君 を 守る 。', 'Je te protégerai.'],
  ['ore', '俺', 'おれ', 'je (masculin, familier, assuré)', 'pronom', '俺 は 負けない 。', 'Je ne perdrai pas.'],
  ['anata', 'あなた', '', 'tu, vous', 'pronom'],
  ['kimi', '君', 'きみ', 'toi (familier, affectueux)', 'pronom', '君 が 好き だ 。', 'C\u2019est toi que j\u2019aime.'],
  ['kare', '彼', 'かれ', 'il, lui / petit ami', 'pronom', '彼 は 先生 です 。', 'Il est professeur.'],
  ['kanojo', '彼女', 'かのじょ', 'elle / petite amie', 'pronom', '彼女 は 歌手 です 。', 'Elle est chanteuse.'],
  ['gakusei', '学生', 'がくせい', 'étudiant(e), élève', 'nom', '私 は 学生 です 。', 'Je suis étudiant(e).', { deco: '学 (étudier) + 生 (vie, naître).' }],
  ['sensei', '先生', 'せんせい', 'professeur, maître', 'nom', '先生 は どこ です か 。', 'Où est le professeur ?', { deco: '先 (avant) + 生 (naître) : « celui né avant ».' }],
  ['senpai', '先輩', 'せんぱい', 'senpai (aîné à l\u2019école, au travail)', 'nom', '先輩 、 待って ！', 'Senpai, attends !'],
  ['kouhai', '後輩', 'こうはい', 'kōhai (cadet à l\u2019école, au travail)', 'nom'],
  ['tomodachi', '友達', 'ともだち', 'ami(e)', 'nom', '彼 は 私 の 友達 です 。', 'Il est mon ami.'],
  ['kazoku', '家族', 'かぞく', 'famille', 'nom', '家族 が 大切 です 。', 'La famille est importante.'],
  ['koibito', '恋人', 'こいびと', 'amoureux, amoureuse', 'nom'],
  ['nihonjin', '日本人', 'にほんじん', 'Japonais(e) (personne)', 'nom', '田中 さん は 日本人 です 。', 'M./Mme Tanaka est japonais(e).'],
  ['furansujin', 'フランス人', 'ふらんすじん', 'Français(e) (personne)', 'nom', '私 は フランス人 です 。', 'Je suis français(e).'],
  ['kashu', '歌手', 'かしゅ', 'chanteur, chanteuse', 'nom'],
  ['tanaka', '田中', 'たなか', 'Tanaka (nom de famille)', 'nom propre'],
  ['san', 'さん', '', 'M./Mme (suffixe de politesse)', 'suffixe', '田中 さん', 'M./Mme Tanaka'],
  ['namae', '名前', 'なまえ', 'nom, prénom', 'nom', 'お名前:おなまえ は 何:なん:nan です か 。', 'Quel est votre nom ?', { forms: ['お名前'] }],
  // Particules et grammaire
  ['wa', 'は', 'は', 'particule de thème (« quant à »), se lit « wa »', 'particule'],
  ['ga', 'が', '', 'particule de sujet', 'particule'],
  ['wo', 'を', 'を', 'particule de complément d\u2019objet, se lit « o »', 'particule'],
  ['ni', 'に', '', 'particule : vers, à (lieu, temps, destinataire)', 'particule'],
  ['de', 'で', '', 'particule : à (lieu d\u2019action), avec (moyen)', 'particule'],
  ['he', 'へ', 'へ', 'particule de direction, se lit « e »', 'particule'],
  ['no', 'の', '', 'particule de possession / liaison (« de »)', 'particule'],
  ['to', 'と', '', 'et / avec (quelqu\u2019un)', 'particule'],
  ['mo', 'も', '', 'aussi', 'particule'],
  ['ka', 'か', '', 'particule interrogative (fin de phrase)', 'particule'],
  ['yo', 'よ', '', 'particule d\u2019affirmation (« tu sais »)', 'particule'],
  ['ne', 'ね', '', 'particule de connivence (« n\u2019est-ce pas »)', 'particule'],
  ['kara', 'から', '', 'depuis / parce que', 'particule'],
  ['made', 'まで', '', 'jusqu\u2019à', 'particule'],
  ['desu', 'です', '', 'être (copule polie)', 'copule', { forms: ['でした', 'でしょう'] }],
  ['da', 'だ', '', 'être (copule familière)', 'copule'],
  ['ja_nai', 'じゃない', '', 'ne pas être (familier)', 'copule', { forms: ['じゃありません'] }],
  // Démonstratifs / questions
  ['kore', 'これ', '', 'ceci (près de moi)', 'pronom', 'これ は 何:なん:nan です か 。', 'Qu\u2019est-ce que c\u2019est ?'],
  ['sore', 'それ', '', 'cela (près de toi)', 'pronom'],
  ['are', 'あれ', '', 'cela là-bas', 'pronom'],
  ['kono', 'この', '', 'ce… -ci (devant un nom)', 'déterminant', 'この 本 は 高い です 。', 'Ce livre est cher.'],
  ['nani', '何', 'なに', 'quoi', 'interrogatif', '何 を 食べます か 。', 'Que manges-tu ?', { forms: ['なん'] }],
  ['nan', '何', 'なん', 'quoi (devant です, の…)', 'interrogatif'],
  ['dare', '誰', 'だれ', 'qui', 'interrogatif', 'あの 人 は 誰 です か 。', 'Qui est cette personne ?'],
  ['doko', 'どこ', '', 'où', 'interrogatif', 'トイレ は どこ です か 。', 'Où sont les toilettes ?'],
  ['itsu', 'いつ', '', 'quand', 'interrogatif'],
  ['ikura', 'いくら', '', 'combien (prix)', 'interrogatif', 'これ は いくら です か 。', 'Combien coûte ceci ?'],
  ['ano', 'あの', '', 'ce… -là (devant un nom)', 'déterminant'],
  // Kanji de base
  ['hito', '人', 'ひと', 'personne', 'kanji-base', 'あの 人 は 誰 です か 。', 'Qui est cette personne ?', { deco: 'Pictogramme d\u2019une personne de profil qui marche. Lectures : ひと (kun), ジン / ニン (on).' }],
  ['hi', '日', 'ひ', 'soleil, jour', 'kanji-base', { deco: 'Pictogramme du soleil. Lectures : ひ / か (kun), ニチ / ジツ (on). Dans 日本 (Japon) : « l\u2019origine du soleil ».' }],
  ['tsuki', '月', 'つき', 'lune, mois', 'kanji-base', '月 が 綺麗 です ね 。', 'La lune est belle, n\u2019est-ce pas ?', { deco: 'Pictogramme d\u2019un croissant de lune. Lectures : つき (kun), ゲツ / ガツ (on). 「月が綺麗ですね」 est une célèbre façon détournée de dire « je t\u2019aime », attribuée (sans preuve) à Natsume Sōseki.' }],
  ['yama', '山', 'やま', 'montagne', 'kanji-base', '山 は 高い です 。', 'La montagne est haute.', { deco: 'Pictogramme de trois sommets. Lectures : やま (kun), サン (on) — comme dans 富士山 (Fuji-san).' }],
  ['kawa', '川', 'かわ', 'rivière', 'kanji-base', { deco: 'Trois traits qui coulent : l\u2019eau d\u2019une rivière. Lectures : かわ (kun), セン (on).' }],
  ['kuchi', '口', 'くち', 'bouche', 'kanji-base', { deco: 'Une bouche ouverte, carrée. Lectures : くち (kun), コウ (on). Se retrouve dans 入口 (entrée), 出口 (sortie).' }],
  ['ki', '木', 'き', 'arbre', 'kanji-base', { deco: 'Un tronc, des branches et des racines. Deux arbres 林 = bosquet, trois 森 = forêt.' }],
  ['mizu', '水', 'みず', 'eau', 'kanji-base', '水 を ください 。', 'De l\u2019eau, s\u2019il vous plaît.', { deco: 'Un courant central et des éclaboussures. Lectures : みず (kun), スイ (on).' }],
  ['hikanji', '火', 'ひ', 'feu', 'kanji-base', { deco: 'Une flamme avec deux étincelles. Lectures : ひ (kun), カ (on). 火曜日 = mardi.' }],
  ['hon', '本', 'ほん', 'livre / origine', 'kanji-base', 'この 本 は 高い です 。', 'Ce livre est cher.', { deco: '木 (arbre) + un trait à la base : la racine, l\u2019origine. Par extension : livre. 日本 = « origine du soleil ».' }],
  ['nihon', '日本', 'にほん', 'Japon', 'nom propre', '日本 へ 行きます 。', 'Je vais au Japon.', { deco: '日 (soleil) + 本 (origine) : le pays du soleil levant.' }],
  ['onna', '女', 'おんな', 'femme', 'kanji-base', { deco: 'Silhouette d\u2019une femme agenouillée. Se retrouve dans 好 (aimer) = 女 + 子.' }],
  ['ko', '子', 'こ', 'enfant', 'kanji-base', { deco: 'Un nourrisson aux bras ouverts.' }],
  ['kokoro', '心', 'こころ', 'cœur, esprit', 'kanji-base', '心 が 痛い 。', 'J\u2019ai mal au cœur (émotionnellement).', { deco: 'Pictogramme du cœur. Clé des émotions : 思 (penser), 愛 (amour), 悲 (tristesse).' }],
  // Nombres
  ['ichi', '一', 'いち', 'un (1)', 'nombre'], ['ni_2', '二', 'に', 'deux (2)', 'nombre'], ['san_3', '三', 'さん', 'trois (3)', 'nombre'],
  ['yon', '四', 'よん', 'quatre (4)', 'nombre', { forms: ['し'] }], ['go', '五', 'ご', 'cinq (5)', 'nombre'], ['roku', '六', 'ろく', 'six (6)', 'nombre'],
  ['nana', '七', 'なな', 'sept (7)', 'nombre', { forms: ['しち'] }], ['hachi', '八', 'はち', 'huit (8)', 'nombre'], ['kyuu', '九', 'きゅう', 'neuf (9)', 'nombre'],
  ['juu', '十', 'じゅう', 'dix (10)', 'nombre'], ['hyaku', '百', 'ひゃく', 'cent (100)', 'nombre'], ['sen_1000', '千', 'せん', 'mille (1000)', 'nombre'],
  ['en', '円', 'えん', 'yen', 'nom', '五百円:ごひゃくえん:en です 。', 'C\u2019est 500 yens.'],
  ['ji', '時', 'じ', 'heure (… heures)', 'suffixe', '今 、 何時:なんじ です か 。', 'Quelle heure est-il ?', { forms: ['何時'] }],
  ['ima', '今', 'いま', 'maintenant', 'nom', '今 、 何時:なんじ です か 。', 'Quelle heure est-il maintenant ?'],
  ['kyou', '今日', 'きょう', 'aujourd\u2019hui', 'nom', '今日 は 暑い です ね 。', 'Il fait chaud aujourd\u2019hui, hein.'],
  ['ashita', '明日', 'あした', 'demain', 'nom', '明日 、 学校 に 行きます 。', 'Demain, je vais à l\u2019école.'],
  ['kinou', '昨日', 'きのう', 'hier', 'nom'],
  // Objets / lieux
  ['neko', '猫', 'ねこ', 'chat', 'nom', '猫 が 好き です 。', 'J\u2019aime les chats.'],
  ['inu', '犬', 'いぬ', 'chien', 'nom'],
  ['gakkou', '学校', 'がっこう', 'école', 'nom', '明日 、 学校 に 行きます 。', 'Demain, je vais à l\u2019école.'],
  ['eki', '駅', 'えき', 'gare, station', 'nom', '駅 は どこ です か 。', 'Où est la gare ?'],
  ['ie', '家', 'いえ', 'maison', 'nom', { forms: ['うち'] }],
  ['heya', '部屋', 'へや', 'chambre, pièce', 'nom', '部屋 は 何階:なんがい です か 。', 'À quel étage est la chambre ?'],
  ['mise', '店', 'みせ', 'magasin', 'nom'],
  ['toire', 'トイレ', 'といれ', 'toilettes', 'nom'],
  ['okujou', '屋上', 'おくじょう', 'toit (terrasse d\u2019un bâtiment)', 'nom', '屋上 で 待って います 。', 'Je t\u2019attends sur le toit.'],
  ['sora', '空', 'そら', 'ciel', 'nom', '空 が 青い 。', 'Le ciel est bleu.'],
  ['hoshi', '星', 'ほし', 'étoile', 'nom'],
  ['yume', '夢', 'ゆめ', 'rêve', 'nom', '夢 を 見ました 。', 'J\u2019ai fait un rêve.'],
  ['yoru', '夜', 'よる', 'nuit, soir', 'nom', '夜 に 駆ける 。', 'Courir dans la nuit.'],
  ['ame', '雨', 'あめ', 'pluie', 'nom', '雨 が 降って います 。', 'Il pleut.'],
  ['kaze', '風', 'かぜ', 'vent', 'nom'],
  ['hana', '花', 'はな', 'fleur', 'nom', '花 が 綺麗 です 。', 'Les fleurs sont belles.'],
  ['sakura', '桜', 'さくら', 'cerisier, fleurs de cerisier', 'nom'],
  ['natsu', '夏', 'なつ', 'été', 'nom'],
  ['kusuri', '薬', 'くすり', 'médicament, remède', 'nom', 'この 薬 は 毒 です 。', 'Ce remède est un poison.'],
  ['doku', '毒', 'どく', 'poison', 'nom'],
  ['ocha', 'お茶', 'おちゃ', 'thé (vert)', 'nom', 'お茶 を 飲みます 。', 'Je bois du thé.'],
  ['ki_qi', '気', 'き', 'énergie, esprit (ki)', 'nom'],
  ['kimochi', '気持ち', 'きもち', 'sentiment, ressenti', 'nom', '君 の 気持ち が 分かる 。', 'Je comprends ce que tu ressens.'],
  ['ai', '愛', 'あい', 'amour', 'nom'],
  ['namida', '涙', 'なみだ', 'larmes', 'nom'],
  ['yakusoku', '約束', 'やくそく', 'promesse', 'nom', '約束 する 。', 'Je te le promets.'],
  ['tsuyosa', '強さ', 'つよさ', 'force', 'nom'],
  ['shiken', '試験', 'しけん', 'examen', 'nom'],
  // Katakana
  ['koohii', 'コーヒー', 'こーひー', 'café (boisson)', 'nom', 'コーヒー を お願いします 。', 'Un café, s\u2019il vous plaît.'],
  ['terebi', 'テレビ', 'てれび', 'télévision', 'nom'],
  ['pan', 'パン', 'ぱん', 'pain', 'nom'],
  ['kamera', 'カメラ', 'かめら', 'appareil photo', 'nom'],
  ['hoteru', 'ホテル', 'ほてる', 'hôtel', 'nom', 'ホテル は どこ です か 。', 'Où est l\u2019hôtel ?'],
  ['takushii', 'タクシー', 'たくしー', 'taxi', 'nom'],
  ['resutoran', 'レストラン', 'れすとらん', 'restaurant', 'nom'],
  ['anime', 'アニメ', 'あにめ', 'anime, dessin animé', 'nom', 'アニメ が 大好き です 。', 'J\u2019adore les anime.'],
  ['dorama', 'ドラマ', 'どらま', 'drama, série', 'nom'],
  ['furansu', 'フランス', 'ふらんす', 'France', 'nom propre'],
  ['meron', 'メロンパン', 'めろんぱん', 'melonpan (brioche sucrée)', 'nom'],
  ['menyuu', 'メニュー', 'めにゅー', 'menu, carte', 'nom', 'メニュー を ください 。', 'La carte, s\u2019il vous plaît.'],
  ['kaado', 'カード', 'かーど', 'carte (bancaire)', 'nom', 'カード で いい です か 。', 'Je peux payer par carte ?'],
  ['raamen', 'ラーメン', 'らーめん', 'ramen', 'nom'],
  ['paspooto', 'パスポート', 'ぱすぽーと', 'passeport', 'nom'],
  // Verbes (forme dictionnaire + formes polies)
  ['taberu', '食べる', 'たべる', 'manger', 'verbe (ichidan)', '何 を 食べます か 。', 'Que manges-tu ?', { forms: ['食べます', '食べた', '食べて', '食べたい'] }],
  ['nomu', '飲む', 'のむ', 'boire', 'verbe (godan)', 'お茶 を 飲みます 。', 'Je bois du thé.', { forms: ['飲みます', '飲んだ', '飲んで'] }],
  ['iku', '行く', 'いく', 'aller', 'verbe (godan)', '日本 へ 行きます 。', 'Je vais au Japon.', { forms: ['行きます', '行った', '行って', '行こう'] }],
  ['kuru', '来る', 'くる', 'venir', 'verbe (irrégulier)', '彼 は 来ません 。', 'Il ne vient pas.', { forms: ['来ます', '来た', '来て', '来ません'] }],
  ['miru', '見る', 'みる', 'regarder, voir', 'verbe (ichidan)', 'ドラマ を 見ます 。', 'Je regarde un drama.', { forms: ['見ます', '見た', '見て', '見ました'] }],
  ['kiku', '聞く', 'きく', 'écouter / demander', 'verbe (godan)', '音楽 を 聞きます 。', 'J\u2019écoute de la musique.', { forms: ['聞きます', '聞いた', '聞いて'] }],
  ['yomu', '読む', 'よむ', 'lire', 'verbe (godan)', '本 を 読みます 。', 'Je lis un livre.', { forms: ['読みます', '読んだ'] }],
  ['matsu', '待つ', 'まつ', 'attendre', 'verbe (godan)', '先輩 、 待って ！', 'Senpai, attends !', { forms: ['待って', '待ちます', '待った'] }],
  ['suru', 'する', '', 'faire', 'verbe (irrégulier)', '約束 する 。', 'Je te le promets.', { forms: ['します', 'した', 'して'] }],
  ['aru', 'ある', '', 'il y a, se trouver (objets)', 'verbe (godan)', { forms: ['あります'] }],
  ['iru', 'いる', '', 'il y a, être là (êtres vivants)', 'verbe (ichidan)', { forms: ['います'] }],
  ['wakaru', '分かる', 'わかる', 'comprendre', 'verbe (godan)', '君 の 気持ち が 分かる 。', 'Je comprends ce que tu ressens.', { forms: ['分かります', '分かった', '分からない'] }],
  ['mamoru', '守る', 'まもる', 'protéger', 'verbe (godan)', '僕 は 君 を 守る 。', 'Je te protégerai.', { forms: ['守ります'] }],
  ['makeru', '負ける', 'まける', 'perdre (un combat)', 'verbe (ichidan)', '俺 は 負けない 。', 'Je ne perdrai pas.', { forms: ['負けない', '負けた'] }],
  ['kakeru', '駆ける', 'かける', 'courir, s\u2019élancer (littéraire)', 'verbe (ichidan)', '夜 に 駆ける 。', 'Courir dans la nuit.'],
  ['furu', '降る', 'ふる', 'tomber (pluie, neige)', 'verbe (godan)', { forms: ['降って'] }],
  ['hanasu', '話す', 'はなす', 'parler', 'verbe (godan)', { forms: ['話します', '話して'] }],
  ['kaeru', '帰る', 'かえる', 'rentrer chez soi', 'verbe (godan)', '一緒 に 帰ろう 。', 'Rentrons ensemble.', { forms: ['帰ろう', '帰ります'] }],
  ['okureru', '遅れる', 'おくれる', 'être en retard', 'verbe (ichidan)', { forms: ['遅れた'] }],
  ['kudasai', 'ください', '', 'donnez-moi, s\u2019il vous plaît', 'expression', '水 を ください 。', 'De l\u2019eau, s\u2019il vous plaît.'],
  ['tomaru', '泊まる', 'とまる', 'séjourner (à l\u2019hôtel)', 'verbe (godan)', { forms: ['泊まります'] }],
  ['kau', '買う', 'かう', 'acheter', 'verbe (godan)', { forms: ['買います'] }],
  ['magaru', '曲がる', 'まがる', 'tourner (à un coin)', 'verbe (godan)', { forms: ['曲がって'] }],
  // Adjectifs
  ['ookii', '大きい', 'おおきい', 'grand', 'i-adjectif'],
  ['chiisai', '小さい', 'ちいさい', 'petit', 'i-adjectif'],
  ['takai', '高い', 'たかい', 'haut / cher', 'i-adjectif', 'この 本 は 高い です 。', 'Ce livre est cher.'],
  ['yasui', '安い', 'やすい', 'bon marché', 'i-adjectif'],
  ['oishii', 'おいしい', '', 'délicieux', 'i-adjectif', 'この ラーメン は おいしい です ！', 'Ces ramen sont délicieux !'],
  ['atsui', '暑い', 'あつい', 'chaud (temps)', 'i-adjectif'],
  ['aoi', '青い', 'あおい', 'bleu', 'i-adjectif'],
  ['ureshii', '嬉しい', 'うれしい', 'heureux, content', 'i-adjectif', '本当に 嬉しい 。', 'Je suis vraiment heureux(se).'],
  ['kanashii', '悲しい', 'かなしい', 'triste', 'i-adjectif'],
  ['kowai', '怖い', 'こわい', 'effrayant / avoir peur', 'i-adjectif'],
  ['sabishii', '寂しい', 'さびしい', 'seul(e), mélancolique', 'i-adjectif', '君 が いない と 寂しい 。', 'Sans toi, je me sens seul(e).'],
  ['itai', '痛い', 'いたい', 'douloureux, avoir mal', 'i-adjectif'],
  ['tsuyoi', '強い', 'つよい', 'fort', 'i-adjectif', '彼 は 強い 。', 'Il est fort.'],
  ['kawaii', '可愛い', 'かわいい', 'mignon', 'i-adjectif', { forms: ['かわいい'] }],
  ['kirei', '綺麗', 'きれい', 'beau, joli / propre', 'na-adjectif', '月 が 綺麗 です ね 。', 'La lune est belle, n\u2019est-ce pas ?', { forms: ['きれい'] }],
  ['suki', '好き', 'すき', 'aimer, apprécier', 'na-adjectif', '君 が 好き だ 。', 'C\u2019est toi que j\u2019aime.', { deco: '好 = 女 (femme) + 子 (enfant) : l\u2019affection.' }],
  ['daisuki', '大好き', 'だいすき', 'adorer', 'na-adjectif'],
  ['kirai', '嫌い', 'きらい', 'détester, ne pas aimer', 'na-adjectif'],
  ['shizuka', '静か', 'しずか', 'calme, silencieux', 'na-adjectif'],
  ['taisetsu', '大切', 'たいせつ', 'précieux, important', 'na-adjectif'],
  ['hontou', '本当', 'ほんとう', 'vrai, vraiment', 'nom', { forms: ['本当に'] }],
  ['totemo', 'とても', '', 'très', 'adverbe'],
  ['issho', '一緒', 'いっしょ', 'ensemble', 'nom', '一緒 に 帰ろう 。', 'Rentrons ensemble.'],
  ['mada', 'まだ', '', 'encore, pas encore', 'adverbe'],
  ['mou', 'もう', '', 'déjà / encore (plus)', 'adverbe'],
  ['zutto', 'ずっと', '', 'toujours, tout le temps', 'adverbe', 'ずっと 一緒 に いよう 。', 'Restons toujours ensemble.'],
  ['ongaku', '音楽', 'おんがく', 'musique', 'nom', '音楽 を 聞きます 。', 'J\u2019écoute de la musique.'],
  ['kaidan', '何階', 'なんがい', 'quel étage', 'interrogatif'],
  ['migi', '右', 'みぎ', 'droite', 'nom'],
  ['hidari', '左', 'ひだり', 'gauche', 'nom'],
  ['massugu', 'まっすぐ', '', 'tout droit', 'adverbe'],
  ['yoyaku', '予約', 'よやく', 'réservation', 'nom'],
  ['kippu', '切符', 'きっぷ', 'billet, ticket', 'nom'],
  ['ippaku', '一泊', 'いっぱく', 'une nuit (à l\u2019hôtel)', 'nom'],
  ['futari', '二人', 'ふたり', 'deux personnes', 'nom'],
  ['hitori', '一人', 'ひとり', 'une personne / seul(e)', 'nom'],
  ['ii', 'いい', '', 'bien, bon', 'i-adjectif'],
  ['sou', 'そう', '', 'ainsi, comme ça', 'adverbe'],
  ['demo', 'でも', '', 'mais', 'conjonction'],
  ['dakara', 'だから', '', 'c\u2019est pourquoi', 'conjonction'],
  ['jaa', 'じゃあ', '', 'alors, bon', 'interjection'],
];
for (const row of V) {
  const [id, w, r, fr, pos, ...rest] = row;
  const o = { w, r: r || w, fr, pos };
  for (const x of rest) {
    if (typeof x === 'object') Object.assign(o, x);
  }
  const strs = rest.filter(x => typeof x === 'string');
  if (strs[0]) { o.ex = strs[0]; o.exfr = strs[1]; }
  vocab[id] = o;
}

const units = [
  {
    id: 'ja-u1', title: 'Les hiragana', level: 'Débutant absolu', desc: 'L\u2019alphabet syllabique de base : 46 signes + variantes.',
    lessons: [
      { id: 'ja-h1', title: 'Voyelles et K', skill: 'Écriture', vocab: kanaIds('h', 'a i u e o ka ki ku ke ko'),
        cards: [
          { type: 'text', title: 'Trois écritures, un système', html: `<p>Le japonais combine <b>trois écritures</b> :</p><ul><li><b>Hiragana</b> (ひらがな) : syllabaire arrondi pour les mots japonais et la grammaire.</li><li><b>Katakana</b> (カタカナ) : syllabaire anguleux pour les mots étrangers.</li><li><b>Kanji</b> (漢字) : caractères d\u2019origine chinoise qui portent le sens.</li></ul><p>Chaque kana = une syllabe. Tu vas commencer par les 5 voyelles, base de tout le reste.</p>` },
          { type: 'chars', title: 'Les voyelles', items: 'あ:a:Un « a » avec une croix — comme un acrobate|い:i:Deux traits, comme deux « i »|う:u:Une bouche qui fait « ou »|え:e:Un danseur exotique|お:o:Un « o » avec un trait qui traverse' },
          { type: 'text', title: 'Prononciation', html: '<p>Les voyelles sont <b>courtes et nettes</b> : a (papa), i (lit), <b>u</b> (entre « ou » et « eu », lèvres peu arrondies), e (été), o (pot).</p>' },
          { type: 'chars', title: 'La ligne K', items: 'か:ka:« ka » — une lame (katana) et un trait|き:ki:Une clé (key) à deux dents|く:ku:Un bec d\u2019oiseau — « kou kou »|け:ke:Une silhouette en kimono|こ:ko:Deux traits, comme deux koï' }
        ] },
      { id: 'ja-h2', title: 'Lignes S et T', skill: 'Écriture', vocab: kanaIds('h', 'sa shi su se so ta chi tsu te to'),
        cards: [
          { type: 'chars', title: 'La ligne S', items: 'さ:sa:Comme き sans le trait du haut|し:shi:Un hameçon — attention : « shi », pas « si »|す:su:Une boucle comme une balançoire|せ:se:Une bouche qui dit « say »|そ:so:Un zigzag de couture (sew)' },
          { type: 'chars', title: 'La ligne T', items: 'た:ta:« t » + « a »|ち:chi:Un 5 inversé ; se dit « tchi »|つ:tsu:Une vague (tsunami) ; se dit « tsou »|て:te:Un bras tendu (te = main)|と:to:Un orteil (toe) avec une épine' },
          { type: 'text', title: 'Les exceptions à retenir', html: '<p>し = <b>shi</b>, ち = <b>chi</b> (tchi), つ = <b>tsu</b>. Ce sont les trois irrégularités de ces lignes. L\u2019application accepte aussi si/ti/tu quand tu tapes.</p>' }
        ] },
      { id: 'ja-h3', title: 'Lignes N et H', skill: 'Écriture', vocab: kanaIds('h', 'na ni nu ne no ha hi fu he ho'),
        cards: [
          { type: 'chars', title: 'La ligne N', items: 'な:na:Une nonne qui prie devant une croix|に:ni:Un genou (knee) et deux traits|ぬ:nu:Des nouilles avec une boucle|ね:ne:Un chat (neko) couché, queue enroulée|の:no:Un panneau d\u2019interdiction — « no ! »' },
          { type: 'chars', title: 'La ligne H', items: 'は:ha:« ha » — se lit aussi « wa » quand c\u2019est la particule de thème|ひ:hi:Un sourire « hi hi »|ふ:fu:Le mont Fuji ; se dit entre « fou » et « hou »|へ:he:Une colline ; particule de direction lue « e »|ほ:ho:は avec un trait de plus' },
          { type: 'text', title: 'Les particules piégeuses', html: '<p>Quand は sert de <b>particule de thème</b>, il se prononce <b>wa</b> : 私は (watashi <b>wa</b>). Quand へ indique une direction, il se prononce <b>e</b>. C\u2019est un vestige de l\u2019orthographe ancienne.</p>' }
        ] },
      { id: 'ja-h4', title: 'Lignes M, Y, R, W et ん', skill: 'Écriture', vocab: kanaIds('h', 'ma mi mu me mo ya yu yo ra ri ru re ro wa wo n'),
        cards: [
          { type: 'chars', title: 'La ligne M', items: 'ま:ma:Une maman avec un nœud|み:mi:Le chiffre 21 — « mi »|む:mu:Une vache qui fait « mou »|め:me:Un œil (me = œil)|も:mo:Un hameçon avec plus (more) de traits' },
          { type: 'chars', title: 'Les lignes Y et W', items: 'や:ya:Un yak avec ses cornes|ゆ:yu:Un poisson (U-turn)|よ:yo:Un yo-yo|わ:wa:Comme ね mais sans boucle|を:wo:Particule d\u2019objet, prononcée « o »|ん:n:Le seul son sans voyelle : « n »' },
          { type: 'chars', title: 'La ligne R', items: 'ら:ra:Un rappeur avec sa casquette|り:ri:Deux roseaux (reeds)|る:ru:Une route qui boucle (loop)|れ:re:Un « re » avec un genou plié|ろ:ro:Une route sans boucle' },
          { type: 'text', title: 'Le R japonais', html: '<p>Le <b>r</b> japonais est un battement léger de la langue derrière les dents, entre « r », « l » et « d ». Ni le r français roulé, ni le r anglais.</p>' }
        ] },
      { id: 'ja-h5', title: 'Dakuten : G, Z, D, B, P', skill: 'Écriture', vocab: kanaIds('h', 'ga gi gu ge go za ji zu ze zo da de do ba bi bu be bo pa pi pu pe po'),
        cards: [
          { type: 'text', title: 'Deux petites marques', html: '<p>Le <b>dakuten</b> ゛ (deux petits traits) rend le son sonore : か→が (ka→<b>ga</b>), さ→ざ, た→だ, は→ば (ha→<b>ba</b>).</p><p>Le <b>handakuten</b> ゜ (petit rond) transforme は en ぱ (<b>pa</b>).</p><p>Pas besoin de nouveaux signes : tu connais déjà la base !</p>' },
          { type: 'chars', title: 'Exemples', items: 'が:ga:か + ゛|ざ:za:さ + ゛|だ:da:た + ゛|ば:ba:は + ゛|ぱ:pa:は + ゜' }
        ] },
      { id: 'ja-h6', title: 'Sons combinés, っ et voyelles longues', skill: 'Lecture', vocab: ['gakkou', 'kippu', 'ippaku', 'hyaku', 'kyuu', 'okujou', 'issho', 'kyou'],
        cards: [
          { type: 'grammar', title: 'Petits ゃ ゅ ょ', html: '<p>Un kana en -i + un petit ゃ/ゅ/ょ forme une seule syllabe : き + ゃ = <b>きゃ</b> (kya), し + ゅ = <b>しゅ</b> (shu), ち + ょ = <b>ちょ</b> (cho).</p>', examples: [{ t: '百', fr: 'cent' }, { t: '今日', fr: 'aujourd\u2019hui' }] },
          { type: 'grammar', title: 'Le petit っ : consonne double', html: '<p>Un petit っ marque une <b>pause</b> et double la consonne suivante : がっこう = <b>gakkō</b> (école), きっぷ = <b>kippu</b> (billet).</p>', examples: [{ t: '学校', fr: 'école' }, { t: '切符', fr: 'billet' }] },
          { type: 'grammar', title: 'Voyelles longues', html: '<p>Une voyelle peut durer deux temps : おう / おお = ō, いい = ī, えい ≈ ē. En katakana on utilise le trait <b>ー</b> : コーヒー (kōhī). La longueur change le sens : おばさん (tante) ≠ おばあさん (grand-mère) !</p>', examples: [{ t: '一緒', fr: 'ensemble' }] }
        ],
        sentences: [
          { t: '明日 、 学校 に 行きます 。', fr: 'Demain, je vais à l\u2019école.' },
          { t: '今日 は 暑い です ね 。', fr: 'Il fait chaud aujourd\u2019hui, hein.' }
        ] }
    ]
  },
  {
    id: 'ja-u2', title: 'Les katakana', level: 'Débutant absolu', desc: 'Pour les mots étrangers, les noms, les onomatopées.',
    lessons: [
      { id: 'ja-k1', title: 'ア à ソ', skill: 'Écriture', vocab: kanaIds('k', 'a i u e o ka ki ku ke ko sa shi su se so'),
        cards: [
          { type: 'text', title: 'Les mêmes sons, un autre style', html: '<p>Les katakana représentent <b>exactement les mêmes sons</b> que les hiragana, mais avec des traits droits et anguleux. Ils servent pour les mots empruntés (コーヒー, café), les noms étrangers, et pour <b>mettre en relief</b> (comme notre italique), très courant dans les mangas.</p>' },
          { type: 'chars', title: 'Premiers katakana', items: 'ア:a:Un « A » penché|イ:i:Un « i » qui s\u2019appuie|ウ:u:う en version anguleuse|カ:ka:Presque identique à か|サ:sa:Une fourche|シ:shi:Un smiley qui regarde vers le haut (ne pas confondre avec ツ)' }
        ] },
      { id: 'ja-k2', title: 'タ à ホ', skill: 'Écriture', vocab: kanaIds('k', 'ta chi tsu te to na ni nu ne no ha hi fu he ho'),
        cards: [
          { type: 'chars', title: 'Les pièges', items: 'シ:shi:Les traits tombent vers le haut, de gauche à droite|ツ:tsu:Les traits tombent du haut vers le bas|ソ:so:Un trait court, un long vers le bas|ン:n:Un trait court, un long qui remonte|ヘ:he:Identique à へ !' },
          { type: 'text', title: 'Astuce', html: '<p><b>シ et ツ</b>, <b>ソ et ン</b> sont les confusions les plus fréquentes. L\u2019application suivra ces confusions et te les fera réviser côte à côte.</p>' }
        ] },
      { id: 'ja-k3', title: 'マ à ン', skill: 'Écriture', vocab: kanaIds('k', 'ma mi mu me mo ya yu yo ra ri ru re ro wa wo n'),
        cards: [{ type: 'chars', title: 'Dernière série', items: 'マ:ma:Un triangle penché|ミ:mi:Trois traits : « mi » = 3 en coréen pour s\u2019en souvenir|ラ:ra:Un chapeau sur un crochet|ン:n:Le « n » final|ー:—:Allonge la voyelle (cōhī)' }] },
      { id: 'ja-k4', title: 'Mots empruntés', skill: 'Lecture', vocab: ['koohii', 'terebi', 'pan', 'kamera', 'hoteru', 'takushii', 'resutoran', 'anime', 'dorama', 'raamen', 'menyuu', 'furansu'],
        cards: [{ type: 'text', title: 'Le japonais « à la française »', html: '<p>Beaucoup de mots viennent de l\u2019anglais, du portugais (パン, pain) ou du français. Ils s\u2019adaptent aux syllabes japonaises : <i>restaurant</i> → レストラン (resutoran), <i>caméra</i> → カメラ.</p>' }],
        sentences: [
          { t: 'コーヒー を お願いします 。', fr: 'Un café, s\u2019il vous plaît.' },
          { t: 'ホテル は どこ です か 。', fr: 'Où est l\u2019hôtel ?' },
          { t: 'アニメ が 大好き です 。', fr: 'J\u2019adore les anime.' },
          { t: 'この ラーメン は おいしい です ！', fr: 'Ces ramen sont délicieux !' }
        ] }
    ]
  },
  {
    id: 'ja-u3', title: 'Premiers pas', level: 'A1', desc: 'Saluer, se présenter, poser des questions.',
    lessons: [
      { id: 'ja-a1', title: 'Saluer et remercier', skill: 'Expression', vocab: ['ohayou', 'konnichiwa', 'konbanwa', 'arigatou', 'sumimasen', 'sayounara', 'oyasumi', 'hai', 'iie', 'gomen'],
        cards: [{ type: 'text', title: 'La politesse, un code social', html: '<p>Le japonais module les mots selon <b>à qui l\u2019on parle</b>. おはよう entre amis devient おはようございます avec un professeur. ありがとう → ありがとうございます.</p><p>すみません est un mot magique : « excusez-moi », « pardon » et même « merci (pour la peine) ».</p>' }],
        sentences: [
          { t: 'おはよう 、 先輩 ！', fr: 'Bonjour, senpai !' },
          { t: '本当に ありがとう 。', fr: 'Merci vraiment.' },
          { t: 'ごめん 、 遅れた 。', fr: 'Désolé(e), je suis en retard.' },
          { t: 'すみません 、 駅 は どこ です か 。', fr: 'Excusez-moi, où est la gare ?' }
        ] },
      { id: 'ja-a2', title: 'Se présenter : X は Y です', skill: 'Grammaire', vocab: ['watashi', 'gakusei', 'sensei', 'nihonjin', 'furansujin', 'namae', 'wa', 'desu', 'no', 'yoroshiku', 'tomodachi'],
        cards: [
          { type: 'grammar', title: 'X は Y です', html: '<p>La phrase de base : <b>X は Y です</b> = « X, c\u2019est Y ». は (lu <b>wa</b>) marque le thème, です termine la phrase poliment.</p><p>Le verbe est <b>toujours à la fin</b> en japonais.</p>', examples: [{ t: '私 は 学生 です 。', fr: 'Je suis étudiant(e).' }, { t: '私 は フランス人 です 。', fr: 'Je suis français(e).' }] },
          { type: 'grammar', title: 'の : le « de » japonais', html: '<p>の relie deux noms, l\u2019ordre est inverse du français : 私の友達 = « de moi + ami » = <b>mon ami</b>.</p>', examples: [{ t: '彼 は 私 の 友達 です 。', fr: 'Il est mon ami.' }] }
        ],
        sentences: [
          { t: '私 は 学生 です 。', fr: 'Je suis étudiant(e).' },
          { t: '私 は フランス人 です 。', fr: 'Je suis français(e).' },
          { t: '田中 さん は 日本人 です 。', fr: 'M./Mme Tanaka est japonais(e).' },
          { t: '彼 は 私 の 友達 です 。', fr: 'Il est mon ami.' },
          { t: 'よろしく お願いします 。', fr: 'Enchanté(e) (je compte sur vous).' }
        ] },
      { id: 'ja-a3', title: 'Premiers kanji', skill: 'Lecture', vocab: ['hito', 'hi', 'tsuki', 'yama', 'kawa', 'kuchi', 'ki', 'mizu', 'hikanji', 'hon', 'onna', 'ko', 'kokoro', 'nihon'],
        cards: [
          { type: 'text', title: 'Comment fonctionnent les kanji', html: '<p>Un kanji porte un <b>sens</b> et plusieurs <b>lectures</b> :</p><ul><li><b>kun\u2019yomi</b> : lecture japonaise, souvent pour le mot seul (山 = やま).</li><li><b>on\u2019yomi</b> : lecture d\u2019origine chinoise, souvent dans les mots composés (富士山 = ふじ<b>さん</b>).</li></ul><p>Beaucoup de kanji simples sont des <b>pictogrammes</b>. Les kanji complexes combinent des éléments : 木 (arbre) → 林 (bosquet) → 森 (forêt).</p>' },
          { type: 'chars', title: 'Pictogrammes', items: '人:hito:Une personne qui marche|山:yama:Trois sommets|川:kawa:De l\u2019eau qui coule|日:hi:Le soleil|月:tsuki:Le croissant de lune|木:ki:Un arbre et ses racines|口:kuchi:Une bouche|心:kokoro:Le cœur' }
        ],
        sentences: [
          { t: '山 は 高い です 。', fr: 'La montagne est haute.' },
          { t: '月 が 綺麗 です ね 。', fr: 'La lune est belle, n\u2019est-ce pas ?' },
          { t: '水 を ください 。', fr: 'De l\u2019eau, s\u2019il vous plaît.' },
          { t: '日本 へ 行きます 。', fr: 'Je vais au Japon.' }
        ] },
      { id: 'ja-a4', title: 'Ceci, cela, questions', skill: 'Grammaire', vocab: ['kore', 'sore', 'are', 'kono', 'nani', 'dare', 'doko', 'ka', 'mo', 'neko', 'ikura'],
        cards: [
          { type: 'grammar', title: 'こ・そ・あ・ど', html: '<p>Le système des démonstratifs : <b>こ</b> (près de moi), <b>そ</b> (près de toi), <b>あ</b> (loin des deux), <b>ど</b> (question).</p><p>これ/それ/あれ/どれ · この/その/あの/どの + nom · ここ/そこ/あそこ/どこ (lieux).</p>', examples: [{ t: 'これ は 何:なん:nan です か 。', fr: 'Qu\u2019est-ce que c\u2019est ?' }] },
          { type: 'grammar', title: 'La question avec か', html: '<p>Pour poser une question, il suffit d\u2019ajouter <b>か</b> à la fin. Pas d\u2019inversion, pas de point d\u2019interrogation obligatoire.</p>', examples: [{ t: 'トイレ は どこ です か 。', fr: 'Où sont les toilettes ?' }] }
        ],
        sentences: [
          { t: 'これ は 何:なん:nan です か 。', fr: 'Qu\u2019est-ce que c\u2019est ?' },
          { t: 'あの 人 は 誰 です か 。', fr: 'Qui est cette personne ?' },
          { t: 'これ は いくら です か 。', fr: 'Combien coûte ceci ?' },
          { t: '猫 が 好き です 。', fr: 'J\u2019aime les chats.' }
        ] },
      { id: 'ja-a5', title: 'Verbes en -masu et particules', skill: 'Grammaire', vocab: ['taberu', 'nomu', 'iku', 'miru', 'kiku', 'yomu', 'wo', 'ni', 'de', 'he', 'ongaku'],
        cards: [
          { type: 'grammar', title: 'La forme polie -ます', html: '<p>Les verbes se terminent par <b>-ます</b> en registre poli. 食べる (taberu) → 食べ<b>ます</b>, 飲む (nomu) → 飲<b>みます</b>.</p><p>Négatif : -ません. Passé : -ました.</p>', examples: [{ t: '何 を 食べます か 。', fr: 'Que manges-tu ?' }] },
          { type: 'grammar', title: 'を, に, で, へ', html: '<ul><li><b>を</b> (o) : l\u2019objet de l\u2019action — お茶<b>を</b>飲みます.</li><li><b>に / へ</b> : la destination — 日本<b>へ</b>行きます.</li><li><b>で</b> : le lieu où se fait l\u2019action, ou le moyen.</li></ul>', examples: [{ t: 'お茶 を 飲みます 。', fr: 'Je bois du thé.' }] }
        ],
        sentences: [
          { t: '何 を 食べます か 。', fr: 'Que manges-tu ?' },
          { t: 'お茶 を 飲みます 。', fr: 'Je bois du thé.' },
          { t: 'ドラマ を 見ます 。', fr: 'Je regarde un drama.' },
          { t: '音楽 を 聞きます 。', fr: 'J\u2019écoute de la musique.' },
          { t: '本 を 読みます 。', fr: 'Je lis un livre.' }
        ] },
      { id: 'ja-a6', title: 'Adjectifs et goûts', skill: 'Grammaire', vocab: ['ookii', 'chiisai', 'takai', 'yasui', 'oishii', 'kirei', 'suki', 'kirai', 'shizuka', 'totemo', 'kawaii'],
        cards: [{ type: 'grammar', title: 'Adjectifs en -い et en -な', html: '<p>Deux familles d\u2019adjectifs :</p><ul><li><b>-い</b> : 高い, おいしい — se conjuguent eux-mêmes.</li><li><b>-な</b> : 綺麗, 静か — prennent な devant un nom (静かな部屋).</li></ul><p><b>好き</b> (aimer) est un adjectif en -な : ce qu\u2019on aime est marqué par が : 猫<b>が</b>好きです.</p>', examples: [{ t: '月 が 綺麗 です ね 。', fr: 'La lune est belle, n\u2019est-ce pas ?' }] }],
        sentences: [
          { t: 'この 本 は 高い です 。', fr: 'Ce livre est cher.' },
          { t: 'この ラーメン は おいしい です ！', fr: 'Ces ramen sont délicieux !' },
          { t: '花 が 綺麗 です 。', fr: 'Les fleurs sont belles.' },
          { t: '君 が 好き だ 。', fr: 'C\u2019est toi que j\u2019aime.' }
        ] },
      { id: 'ja-a7', title: 'Nombres, prix et heure', skill: 'Compréhension', vocab: ['ichi', 'ni_2', 'san_3', 'yon', 'go', 'roku', 'nana', 'hachi', 'kyuu', 'juu', 'hyaku', 'en', 'ji', 'ima'],
        cards: [{ type: 'grammar', title: 'Compter', html: '<p>Les nombres se construisent comme des blocs : 十一 (11) = 10+1, 二十 (20) = 2×10, 三百 (300). 4 et 7 ont deux lectures (よん/し, なな/しち) : préfère よん et なな.</p><p>Heure : 数字 + 時 : 三時 (3 h). Attention 四時 = <b>よじ</b>.</p>', examples: [{ t: '今 、 何時:なんじ です か 。', fr: 'Quelle heure est-il ?' }] }],
        sentences: [
          { t: '今 、 何時:なんじ です か 。', fr: 'Quelle heure est-il ?' },
          { t: '五百円:ごひゃくえん:en です 。', fr: 'C\u2019est 500 yens.' },
          { t: 'これ は いくら です か 。', fr: 'Combien coûte ceci ?' }
        ] }
    ]
  },
  {
    id: 'ja-u4', title: 'Émotions et relations', level: 'A1 → A2', desc: 'Le vocabulaire des dramas, des animes et des chansons.',
    lessons: [
      { id: 'ja-e1', title: 'Dire ce qu\u2019on ressent', skill: 'Expression', vocab: ['ureshii', 'kanashii', 'kowai', 'sabishii', 'kimochi', 'kokoro', 'namida', 'ai', 'daisuki', 'itai'],
        cards: [{ type: 'text', title: 'Les émotions en japonais', html: '<p>Les adjectifs d\u2019émotion (嬉しい, 悲しい, 寂しい) décrivent en principe <b>ce que ressent le locuteur</b>. Pour parler des sentiments des autres, on ajoute souvent そう (« avoir l\u2019air ») : 悲しそう.</p><p>Dans les chansons, 心 (cœur), 涙 (larmes) et 夢 (rêve) reviennent sans cesse.</p>' }],
        sentences: [
          { t: '本当に 嬉しい 。', fr: 'Je suis vraiment heureux(se).' },
          { t: '君 が いない と 寂しい 。', fr: 'Sans toi, je me sens seul(e).' },
          { t: '心 が 痛い 。', fr: 'J\u2019ai mal au cœur (émotionnellement).' },
          { t: '君 の 気持ち が 分かる 。', fr: 'Je comprends ce que tu ressens.' }
        ] },
      { id: 'ja-e2', title: 'Pronoms et caractère', skill: 'Compréhension', vocab: ['boku', 'ore', 'kimi', 'kanojo', 'senpai', 'kouhai', 'yakusoku', 'mamoru', 'makeru', 'tsuyoi'],
        cards: [{ type: 'text', title: 'Choisir son « je »', html: '<p>Le choix du pronom révèle le personnage : <b>私</b> (neutre, poli), <b>僕</b> (garçon doux), <b>俺</b> (assuré, viril — le héros shōnen typique), <b>あたし</b> (féminin familier). En japonais naturel, on omet souvent le pronom.</p><p><b>君</b> (kimi) est très fréquent dans les chansons pour « toi ».</p>' }],
        sentences: [
          { t: '僕 は 君 を 守る 。', fr: 'Je te protégerai.' },
          { t: '俺 は 負けない 。', fr: 'Je ne perdrai pas.' },
          { t: '先輩 、 待って ！', fr: 'Senpai, attends !' },
          { t: '約束 する 。', fr: 'Je te le promets.' },
          { t: '一緒 に 帰ろう 。', fr: 'Rentrons ensemble.' }
        ] }
    ]
  }
];

const scenes = [
  {
    id: 'ja-s1', title: '屋上の約束', fr: 'La promesse sur le toit', genre: ['Romance', 'School life', 'Shōjo'], level: 'A1',
    inspired: 'Ambiance des romances scolaires (Itazura na Kiss, Maid Sama, Hana Yori Dango). Dialogue original.',
    cast: [{ id: 'yui', name: 'Yui', role: 'élève de 2e année' }, { id: 'ren', name: 'Ren', role: 'son senpai' }],
    lines: [
      { who: 'yui', t: '先輩 、 待って ！', fr: 'Senpai, attends !' },
      { who: 'ren', t: 'どう した ？', fr: 'Qu\u2019est-ce qu\u2019il y a ?' },
      { who: 'yui', t: 'これ 、 先輩 の 本 です か 。', fr: 'C\u2019est ton livre, senpai ?' },
      { who: 'ren', t: 'そう だ 。 ありがとう 。', fr: 'Oui. Merci.' },
      { who: 'yui', t: '先輩 は 本 が 好き です か 。', fr: 'Tu aimes les livres, senpai ?' },
      { who: 'ren', t: 'うん 。 でも 、 君 の 方:ほう が 好き だ 。', fr: 'Oui. Mais je te préfère, toi.' },
      { who: 'yui', t: 'え ！？', fr: 'Hein !?' },
      { who: 'ren', t: '明日 も 屋上 で 待って いる 。', fr: 'Demain aussi, je t\u2019attendrai sur le toit.' },
      { who: 'yui', t: '約束 です よ 。', fr: 'C\u2019est promis, hein.' }
    ],
    questions: [
      { q: 'Qu\u2019est-ce que Yui rapporte à Ren ?', opts: ['Un livre', 'Un parapluie', 'Un café'], a: 0 },
      { q: 'Où Ren attendra-t-il demain ?', opts: ['À la gare', 'Sur le toit', 'En classe'], a: 1 },
      { q: 'Que signifie « 君の方が好きだ » ?', opts: ['Je préfère les livres', 'Je te préfère, toi', 'Tu aimes les livres'], a: 1 }
    ]
  },
  {
    id: 'ja-s2', title: '修行の夜', fr: 'La nuit de l\u2019entraînement', genre: ['Shōnen', 'Action'], level: 'A1',
    inspired: 'Esprit des shōnen (Naruto, Bleach, Jujutsu Kaisen) : rivalité, dépassement de soi. Dialogue original.',
    cast: [{ id: 'kai', name: 'Kai', role: 'jeune combattant' }, { id: 'master', name: 'Maître Sora', role: 'son mentor' }],
    lines: [
      { who: 'master', t: 'もう 夜 だ 。 帰ろう 。', fr: 'Il fait déjà nuit. Rentrons.' },
      { who: 'kai', t: 'まだ です ！ 俺 は 強く:つよく なりたい:なりたい 。', fr: 'Pas encore ! Je veux devenir fort.' },
      { who: 'master', t: 'なぜ だ ？', fr: 'Pourquoi ?' },
      { who: 'kai', t: '友達 を 守りたい:まもりたい:mamoru から です 。', fr: 'Parce que je veux protéger mes amis.' },
      { who: 'master', t: 'いい 答え:こたえ だ 。', fr: 'Bonne réponse.' },
      { who: 'kai', t: '明日 の 試験 、 俺 は 負けない ！', fr: 'À l\u2019examen de demain, je ne perdrai pas !' },
      { who: 'master', t: '強さ は 心 から 来る 。 忘れる:わすれる な 。', fr: 'La force vient du cœur. Ne l\u2019oublie pas.' }
    ],
    questions: [
      { q: 'Pourquoi Kai veut-il devenir fort ?', opts: ['Pour être célèbre', 'Pour protéger ses amis', 'Pour battre son maître'], a: 1 },
      { q: 'D\u2019où vient la force, selon le maître ?', opts: ['Du cœur', 'De l\u2019entraînement', 'Des rêves'], a: 0 },
      { q: 'Quand a lieu l\u2019examen ?', opts: ['Ce soir', 'Demain', 'La semaine prochaine'], a: 1 }
    ]
  },
  {
    id: 'ja-s3', title: '薬屋の秘密', fr: 'Le secret de l\u2019apothicaire', genre: ['Mystère', 'Historique'], level: 'A2',
    inspired: 'Atmosphère d\u2019enquête au palais (The Apothecary Diaries). Personnages et dialogue originaux.',
    cast: [{ id: 'rin', name: 'Rin', role: 'apothicaire' }, { id: 'kou', name: 'Kō', role: 'officier du palais' }],
    lines: [
      { who: 'kou', t: 'この お茶 は 何 だ ？', fr: 'Qu\u2019est-ce que c\u2019est que ce thé ?' },
      { who: 'rin', t: '飲まない:のまない で ください 。', fr: 'Ne le buvez pas, s\u2019il vous plaît.' },
      { who: 'kou', t: 'なぜ ？', fr: 'Pourquoi ?' },
      { who: 'rin', t: 'この 薬 は 毒 です 。', fr: 'Ce remède est un poison.' },
      { who: 'kou', t: '本当 か ！？ 誰 が 入れた:いれた ？', fr: 'Vraiment !? Qui l\u2019a mis ?' },
      { who: 'rin', t: 'まだ 分からない 。 でも 、 花 の 匂い:におい が します 。', fr: 'Je ne sais pas encore. Mais ça sent la fleur.' },
      { who: 'kou', t: '花 ？', fr: 'La fleur ?' },
      { who: 'rin', t: 'はい 。 犯人:はんにん は 庭:にわ に いる 。', fr: 'Oui. Le coupable est dans le jardin.' }
    ],
    questions: [
      { q: 'Pourquoi Rin interdit-elle de boire le thé ?', opts: ['Il est trop chaud', 'Il contient du poison', 'Il est trop cher'], a: 1 },
      { q: 'Quel indice Rin remarque-t-elle ?', opts: ['Une odeur de fleur', 'Une couleur bleue', 'Un bruit'], a: 0 },
      { q: 'Où est le coupable selon elle ?', opts: ['À la cuisine', 'Dans le jardin', 'Au marché'], a: 1 }
    ]
  },
  {
    id: 'ja-s4', title: '雨の日のバス停', fr: 'L\u2019arrêt de bus sous la pluie', genre: ['Slice of life', 'Fantasy'], level: 'A1',
    inspired: 'Poésie douce des films d\u2019animation japonais à la campagne (esprit Ghibli). Scène originale.',
    cast: [{ id: 'mei', name: 'Mei', role: 'petite fille' }, { id: 'obaa', name: 'Grand-mère', role: 'sa grand-mère' }],
    lines: [
      { who: 'mei', t: 'おばあちゃん 、 雨 が 降って います 。', fr: 'Mamie, il pleut.' },
      { who: 'obaa', t: 'そう だ ね 。 傘:かさ は ？', fr: 'Oui, c\u2019est vrai. Et ton parapluie ?' },
      { who: 'mei', t: 'ない 。 でも 、 あそこ に 大きい 何か:なにか が いる よ ！', fr: 'Je n\u2019en ai pas. Mais là-bas, il y a quelque chose de grand !' },
      { who: 'obaa', t: 'それ は 森:もり の 神様:かみさま かも:かも しれない:しれない ね 。', fr: 'C\u2019est peut-être l\u2019esprit de la forêt.' },
      { who: 'mei', t: '怖い ？', fr: 'Il fait peur ?' },
      { who: 'obaa', t: '大丈夫 。 優しい:やさしい 神様:かみさま だ よ 。', fr: 'Ne t\u2019inquiète pas. C\u2019est un esprit gentil.' }
    ],
    questions: [
      { q: 'Quel temps fait-il ?', opts: ['Il neige', 'Il pleut', 'Il fait chaud'], a: 1 },
      { q: 'Qu\u2019est-ce que Mei voit ?', opts: ['Un chat', 'Quelque chose de grand', 'Un bus'], a: 1 },
      { q: 'Comment est l\u2019esprit, selon la grand-mère ?', opts: ['Gentil', 'Méchant', 'Triste'], a: 0 }
    ]
  }
];

const travel = [
  {
    id: 'ja-t1', title: 'Arrivée à l\u2019hôtel', icon: '🏨', place: 'Tokyo, réception',
    nodes: [
      { npc: { t: 'いらっしゃいませ 。', fr: 'Bienvenue.' }, opts: [
        { t: 'こんにちは 。 予約 が あります 。', fr: 'Bonjour. J\u2019ai une réservation.', ok: true },
        { t: 'さようなら 。', fr: 'Au revoir.', ok: false, why: 'On dit さようなら en partant, pas en arrivant.' },
        { t: 'おやすみ 。', fr: 'Bonne nuit.', ok: false, why: 'おやすみ se dit au coucher, et c\u2019est familier.' }] },
      { npc: { t: 'お名前:おなまえ は ？', fr: 'Votre nom ?' }, opts: [
        { t: '私 は マリー です 。', fr: 'Je m\u2019appelle Marie.', ok: true },
        { t: '私 は ホテル です 。', fr: 'Je suis un hôtel.', ok: false, why: 'Il faut donner ton nom : 私は + nom + です.' },
        { t: 'はい 、 そう です 。', fr: 'Oui, c\u2019est ça.', ok: false, why: 'On te demande ton nom, pas une confirmation.' }] },
      { npc: { t: '一泊 です ね 。 パスポート を お願いします 。', fr: 'Une nuit, c\u2019est bien ça. Votre passeport, s\u2019il vous plaît.' }, opts: [
        { t: 'はい 、 どうぞ 。', fr: 'Oui, tenez.', ok: true },
        { t: 'いいえ 、 一泊 です 。', fr: 'Non, une nuit.', ok: false, why: 'Contradiction : いいえ veut dire « non ».' },
        { t: 'パスポート を ください 。', fr: 'Donnez-moi un passeport.', ok: false, why: 'C\u2019est l\u2019hôtel qui te demande ton passeport.' }] },
      { npc: { t: 'お部屋:おへや は 五階:ごかい です 。', fr: 'Votre chambre est au 5e étage.' }, opts: [
        { t: 'ありがとう ございます 。', fr: 'Merci beaucoup.', ok: true },
        { t: '何階:なんがい です か 。', fr: 'À quel étage ?', ok: false, why: 'L\u2019employé vient de dire 五階 (5e étage). Écoute bien !' },
        { t: 'ごめん 。', fr: 'Désolé.', ok: false, why: 'Pas besoin de t\u2019excuser ici, et ごめん est familier.' }] }
    ]
  },
  {
    id: 'ja-t2', title: 'Au restaurant de ramen', icon: '🍜', place: 'Osaka, petit restaurant',
    nodes: [
      { npc: { t: 'いらっしゃいませ ！ 何名様:なんめいさま です か 。', fr: 'Bienvenue ! Combien de personnes ?' }, opts: [
        { t: '二人 です 。', fr: 'Deux personnes.', ok: true },
        { t: '二 円 です 。', fr: 'Deux yens.', ok: false, why: '円 = yen. Pour compter les personnes : 一人, 二人.' },
        { t: 'ラーメン です 。', fr: 'Des ramen.', ok: false, why: 'On te demande le nombre de personnes, pas la commande.' }] },
      { npc: { t: 'メニュー です 。 どうぞ 。', fr: 'Voici la carte.' }, opts: [
        { t: 'ラーメン を 二つ:ふたつ お願いします 。', fr: 'Deux ramen, s\u2019il vous plaît.', ok: true },
        { t: 'ラーメン は どこ です か 。', fr: 'Où sont les ramen ?', ok: false, why: 'Pour commander : [plat] を お願いします.' },
        { t: '私 は ラーメン です 。', fr: 'Je suis un ramen.', ok: false, why: 'Classique ! (Même si les Japonais disent parfois 僕はラーメン en commandant, mieux vaut を お願いします.)' }] },
      { npc: { t: 'お飲み物:おのみもの は ？', fr: 'Et comme boisson ?' }, opts: [
        { t: '水 を ください 。', fr: 'De l\u2019eau, s\u2019il vous plaît.', ok: true },
        { t: 'お茶 を 食べます 。', fr: 'Je mange du thé.', ok: false, why: 'On boit (飲みます) le thé, on ne le mange pas.' },
        { t: '大丈夫 です 。', fr: 'Ça va.', ok: true, why: 'Accepté : 大丈夫です peut signifier « non merci, ça ira ».' }] },
      { npc: { t: '千二百円:せんにひゃくえん:en です 。', fr: 'Ça fait 1 200 yens.' }, opts: [
        { t: 'カード で いい です か 。', fr: 'Je peux payer par carte ?', ok: true },
        { t: 'いくら です か 。', fr: 'Combien ?', ok: false, why: 'Le prix vient d\u2019être annoncé : 千二百円.' },
        { t: 'おいしい です ！', fr: 'C\u2019est délicieux !', ok: true, why: 'Accepté, c\u2019est gentil ! Mais il faudra aussi payer 😉' }] }
    ]
  },
  {
    id: 'ja-t3', title: 'Demander son chemin', icon: '🗺', place: 'Kyoto, dans la rue',
    nodes: [
      { npc: { t: 'はい 、 何:なん:nan です か 。', fr: 'Oui, qu\u2019y a-t-il ?' }, opts: [
        { t: 'すみません 、 駅 は どこ です か 。', fr: 'Excusez-moi, où est la gare ?', ok: true },
        { t: '駅 を 食べます 。', fr: 'Je mange la gare.', ok: false, why: 'Le verbe ne convient pas ! Pour demander où : X は どこ です か.' },
        { t: 'ありがとう 。', fr: 'Merci.', ok: false, why: 'Tu n\u2019as encore rien demandé.' }] },
      { npc: { t: 'まっすぐ 行って 、 右 に 曲がって ください 。', fr: 'Allez tout droit puis tournez à droite.' }, opts: [
        { t: 'まっすぐ 、 右 です ね 。', fr: 'Tout droit, puis à droite, c\u2019est ça ?', ok: true },
        { t: '左 です ね 。', fr: 'À gauche, c\u2019est ça ?', ok: false, why: '右 = droite, 左 = gauche.' },
        { t: 'いいえ 。', fr: 'Non.', ok: false, why: 'Une reformulation pour vérifier serait plus utile.' }] },
      { npc: { t: 'はい 、 そう です 。', fr: 'Oui, c\u2019est ça.' }, opts: [
        { t: 'ありがとう ございます ！', fr: 'Merci beaucoup !', ok: true },
        { t: 'いただきます 。', fr: '(Formule avant de manger)', ok: false, why: 'いただきます se dit avant un repas.' },
        { t: 'よろしく 。', fr: 'Enchanté.', ok: false, why: 'On remercie plutôt à la fin d\u2019une aide.' }] }
    ]
  },
  {
    id: 'ja-t4', title: 'Une rencontre au café', icon: '☕', place: 'Tokyo, café de Shibuya',
    nodes: [
      { npc: { t: 'こんにちは 。 フランス人 です か 。', fr: 'Bonjour. Vous êtes français(e) ?' }, opts: [
        { t: 'はい 、 フランス人 です 。', fr: 'Oui, je suis français(e).', ok: true },
        { t: 'はい 、 日本 です 。', fr: 'Oui, Japon.', ok: false, why: 'Nationalité = pays + 人 : フランス人.' },
        { t: 'いいえ 、 学生 です 。', fr: 'Non, je suis étudiant(e).', ok: false, why: 'La question portait sur la nationalité.' }] },
      { npc: { t: '日本 の アニメ が 好き です か 。', fr: 'Vous aimez les anime japonais ?' }, opts: [
        { t: 'はい 、 大好き です ！', fr: 'Oui, j\u2019adore !', ok: true },
        { t: 'はい 、 アニメ を 飲みます 。', fr: 'Oui, je bois des anime.', ok: false, why: 'On regarde (見ます) les anime !' },
        { t: 'いいえ 、 大好き です 。', fr: 'Non, j\u2019adore.', ok: false, why: 'Contradiction entre いいえ (non) et 大好き (adorer).' }] },
      { npc: { t: '私 も ！ 一緒 に コーヒー を 飲みます か 。', fr: 'Moi aussi ! On prend un café ensemble ?' }, opts: [
        { t: 'はい 、 いい です ね 。', fr: 'Oui, bonne idée.', ok: true },
        { t: 'コーヒー は いくら です か 。', fr: 'Combien coûte le café ?', ok: false, why: 'Pas faux, mais peu naturel comme réponse à une invitation.' },
        { t: 'さようなら 。', fr: 'Au revoir.', ok: false, why: 'Plutôt brusque !' }] }
    ]
  }
];

const culture = [
  {
    id: 'ja-c1', cat: 'Géographie', title: 'L\u2019archipel japonais', icon: '🗾',
    body: [
      'Le Japon (日本, Nihon) est un archipel de plus de 14 000 îles. Quatre îles principales concentrent l\u2019essentiel de la population : <b>Honshū</b> (la plus grande, avec Tokyo, Kyoto et Osaka), <b>Hokkaidō</b> au nord, <b>Kyūshū</b> et <b>Shikoku</b> au sud-ouest. L\u2019archipel d\u2019<b>Okinawa</b> s\u2019étire encore plus au sud.',
      'Environ trois quarts du territoire sont montagneux, ce qui explique la forte densité des plaines côtières. Le <b>mont Fuji</b> (富士山, 3 776 m) est un volcan actif dont la dernière éruption date de 1707.',
      'Situé sur la « ceinture de feu » du Pacifique, le pays connaît de nombreux séismes. Les noms de lieux se lisent avec les kanji : 東京 (Tōkyō) = « capitale de l\u2019Est », 京都 (Kyōto) = « ville capitale ».'
    ],
    reading: [{ t: '日本 は 山 が 多い:おおい です 。', fr: 'Le Japon a beaucoup de montagnes.' }, { t: '山 は 高い です 。', fr: 'La montagne est haute.' }],
    vocab: ['nihon', 'yama', 'kawa', 'sora'],
    quiz: [
      { q: 'Quelle est la plus grande île du Japon ?', opts: ['Hokkaidō', 'Honshū', 'Kyūshū'], a: 1 },
      { q: 'Que signifie 東京 ?', opts: ['Capitale de l\u2019Est', 'Montagne sacrée', 'Origine du soleil'], a: 0 }
    ]
  },
  {
    id: 'ja-c2', cat: 'Histoire', title: 'Les grandes périodes', icon: '🏯',
    body: [
      '<b>Heian</b> (794-1185) : la cour s\u2019installe à Heian-kyō (Kyoto). C\u2019est l\u2019âge d\u2019or de la littérature de cour : Murasaki Shikibu écrit le <i>Dit du Genji</i> (源氏物語) au début du XIe siècle. Les kana se développent à cette époque.',
      '<b>Kamakura</b> et <b>Muromachi</b> (1185-1573) : le pouvoir passe aux guerriers, avec le shogunat. Le bouddhisme zen influence l\u2019art et la cérémonie du thé.',
      '<b>Edo</b> (1603-1868) : le shogunat Tokugawa unifie le pays et limite fortement les contacts avec l\u2019étranger. Les villes s\u2019épanouissent : kabuki, estampes ukiyo-e, haïkus de Bashō.',
      '<b>Meiji</b> (1868-1912) : modernisation rapide et ouverture. Puis le XXe siècle : guerres, défaite de 1945, reconstruction et essor économique. Le Japon compte ses années selon les ères impériales : depuis 2019, c\u2019est l\u2019ère <b>Reiwa</b> (令和).'
    ],
    reading: [{ t: '日本 の 本 を 読みます 。', fr: 'Je lis un livre japonais.' }],
    vocab: ['hon', 'yomu'],
    quiz: [
      { q: 'Quelle œuvre a été écrite à l\u2019époque Heian ?', opts: ['Le Dit du Genji', 'Les haïkus de Bashō', 'Le kabuki'], a: 0 },
      { q: 'Comment s\u2019appelle l\u2019ère actuelle ?', opts: ['Meiji', 'Heisei', 'Reiwa'], a: 2 }
    ]
  },
  {
    id: 'ja-c3', cat: 'Traditions', title: 'L\u2019année en fêtes', icon: '🌸',
    body: [
      '<b>お正月</b> (oshōgatsu) : le Nouvel An, la fête la plus importante. On visite un sanctuaire (初詣, hatsumōde), on mange des plats spéciaux et on reçoit des cartes de vœux.',
      '<b>花見</b> (hanami) : fin mars-début avril, on pique-nique sous les cerisiers en fleurs (桜). La fragilité des fleurs évoque le <i>mono no aware</i>, la beauté mélancolique de l\u2019éphémère — un thème omniprésent dans les chansons et les animes.',
      '<b>七夕</b> (tanabata), le 7 juillet : selon la légende, deux amants célestes séparés par la Voie lactée se retrouvent une fois par an. On écrit ses vœux sur des bandes de papier.',
      '<b>お盆</b> (obon), en août : on honore les ancêtres, avec des danses (盆踊り) et des lanternes. C\u2019est aussi la saison des festivals d\u2019été (夏祭り) et des feux d\u2019artifice — décor classique des scènes romantiques en yukata.'
    ],
    reading: [{ t: '花 が 綺麗 です 。', fr: 'Les fleurs sont belles.' }, { t: '夏 の 夜 、 星 が 綺麗 です 。', fr: 'Les nuits d\u2019été, les étoiles sont belles.' }],
    vocab: ['sakura', 'hana', 'natsu', 'hoshi'],
    quiz: [
      { q: 'Que fait-on pendant le hanami ?', opts: ['On admire les cerisiers', 'On honore les ancêtres', 'On écrit des vœux'], a: 0 },
      { q: 'Tanabata célèbre…', opts: ['Le Nouvel An', 'Deux amants célestes', 'La récolte du riz'], a: 1 }
    ]
  },
  {
    id: 'ja-c4', cat: 'Littérature', title: 'Le haïku', icon: '🖋',
    body: [
      'Le haïku est un poème très bref de 17 mores (5-7-5), qui saisit un instant et contient souvent un <b>mot de saison</b> (季語, kigo).',
      'Le plus célèbre est de <b>Matsuo Bashō</b> (1644-1694), texte du domaine public :<br><span lang="ja" class="quote">古池や　蛙飛び込む　水の音</span><br><i>furu ike ya / kawazu tobikomu / mizu no oto</i><br>« Un vieil étang — une grenouille plonge, le bruit de l\u2019eau. »',
      'Tu y reconnais 水 (eau) et の (de). Le や final est un <i>kireji</i>, un « mot de coupure » qui crée une pause et une émotion.'
    ],
    reading: [{ t: '水 を ください 。', fr: 'De l\u2019eau, s\u2019il vous plaît.' }],
    vocab: ['mizu', 'no'],
    quiz: [
      { q: 'Combien de mores compte un haïku ?', opts: ['17', '31', '14'], a: 0 },
      { q: 'Dans le haïku de Bashō, quel animal plonge ?', opts: ['Un poisson', 'Une grenouille', 'Un oiseau'], a: 1 }
    ]
  }
];

const placement = [
  { q: 'Comment se lit あ ?', opts: ['a', 'o', 'e', 'i'], a: 0, lvl: 0, skill: 'reading', mark: ['h_a'] },
  { q: 'Comment se lit し ?', opts: ['tsu', 'shi', 'chi', 'su'], a: 1, lvl: 0, skill: 'reading', mark: ['h_shi'] },
  { q: 'Comment se lit ね ?', opts: ['re', 'wa', 'ne', 'nu'], a: 2, lvl: 0, skill: 'reading', mark: ['h_ne'] },
  { q: 'Comment se lit ツ ?', opts: ['shi', 'so', 'n', 'tsu'], a: 3, lvl: 0, skill: 'reading', mark: ['k_tsu'] },
  { q: 'Comment se lit コーヒー ?', opts: ['kōhī', 'kamera', 'terebi', 'kōra'], a: 0, lvl: 0, skill: 'reading', mark: ['koohii'] },
  { q: 'Écoute : quel mot entends-tu ?', say: 'ありがとう', opts: ['ありがとう', 'おはよう', 'さようなら', 'すみません'], a: 0, lvl: 1, skill: 'listening', mark: ['arigatou'] },
  { q: 'Que signifie 学生 ?', opts: ['professeur', 'étudiant(e)', 'école', 'ami(e)'], a: 1, lvl: 1, skill: 'reading', mark: ['gakusei'] },
  { q: 'Complète : 私___学生です。', opts: ['を', 'は', 'に', 'で'], a: 1, lvl: 1, skill: 'writing', mark: ['wa'] },
  { q: 'Que signifie 山 ?', opts: ['rivière', 'arbre', 'montagne', 'soleil'], a: 2, lvl: 1, skill: 'reading', mark: ['yama'] },
  { q: 'Complète : お茶___飲みます。', opts: ['を', 'が', 'へ', 'の'], a: 0, lvl: 1, skill: 'writing', mark: ['wo'] },
  { q: 'Écoute : que veut dire cette phrase ?', say: 'トイレはどこですか', opts: ['Où sont les toilettes ?', 'Combien ça coûte ?', 'Quelle heure est-il ?', 'Qui est-ce ?'], a: 0, lvl: 1, skill: 'listening', mark: ['doko'] },
  { q: 'Que signifie « 君の気持ちが分かる » ?', opts: ['Je comprends ce que tu ressens', 'Je t\u2019attends ici', 'Je ne perdrai pas', 'Rentrons ensemble'], a: 0, lvl: 2, skill: 'reading', mark: ['kimochi', 'wakaru'] },
  { q: 'Quelle forme est polie ?', opts: ['食べる', '食べます', '食べた', '食べて'], a: 1, lvl: 2, skill: 'writing', mark: ['taberu'] },
  { q: 'Que signifie « 明日も屋上で待っている » ?', opts: ['Demain aussi, je t\u2019attendrai sur le toit', 'Hier, j\u2019ai attendu à la gare', 'Je n\u2019attends plus personne', 'Le toit est fermé demain'], a: 0, lvl: 2, skill: 'reading', mark: ['okujou', 'matsu'] }
];

export default { code: 'ja', vocab, units, scenes, travel, culture, placement };
