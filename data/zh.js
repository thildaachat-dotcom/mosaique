// Parcours MANDARIN — caractères simplifiés + pinyin. Contenus originaux.

// [id, caractères, pinyin, français, catégorie, exemple, traduction, extras]
const V = [
  // Tons
  ['ma1', '妈', 'mā', 'maman (1er ton : haut et plat)', 'nom', '妈妈 很 好 。', 'Maman va bien.', { deco: '女 (femme) + 马 (cheval, indice de prononciation « ma »).' }],
  ['ma2', '麻', 'má', 'chanvre / engourdi (2e ton : montant)', 'nom'],
  ['ma3', '马', 'mǎ', 'cheval (3e ton : descend puis remonte)', 'nom', { deco: 'Pictogramme stylisé d\u2019un cheval : la crinière en haut, les pattes en bas.' }],
  ['ma4', '骂', 'mà', 'gronder, insulter (4e ton : descendant)', 'verbe', { deco: '口口 (deux bouches) au-dessus de 马 : crier très fort.' }],
  ['ma0', '吗', 'ma', 'particule de question (ton neutre)', 'particule', '你 好 吗 ？', 'Tu vas bien ?', { deco: '口 (bouche) + 马 (son « ma »). Beaucoup de particules parlées ont la clé de la bouche.' }],
  ['mama', '妈妈', 'māma', 'maman', 'nom', '妈妈 很 好 。', 'Maman va bien.'],
  // Initiales
  ['zhong', '中', 'zhōng', 'milieu, centre', 'adjectif', { deco: 'Une flèche qui traverse le centre d\u2019une cible. 中国 = « le pays du milieu ».' }],
  ['chi', '吃', 'chī', 'manger', 'verbe', '你 吃 什么 ？', 'Qu\u2019est-ce que tu manges ?', { deco: '口 (bouche) + 乞 : l\u2019action de la bouche.' }],
  ['shi2', '十', 'shí', 'dix (10)', 'nombre'],
  ['ren', '人', 'rén', 'personne', 'nom', { deco: 'Une personne qui marche, vue de profil. Le r chinois ressemble au « j » de « je » avec la langue relevée.' }],
  ['ji3', '几', 'jǐ', 'combien (petit nombre)', 'interrogatif', '你 几 岁:suì ？', 'Quel âge as-tu ?'],
  ['qu', '去', 'qù', 'aller', 'verbe', '我 去 北京 。', 'Je vais à Pékin.'],
  ['xiao', '小', 'xiǎo', 'petit', 'adjectif', { deco: 'Un trait central et deux petits points : quelque chose qu\u2019on divise, petit.' }],
  ['zi', '字', 'zì', 'caractère (écrit)', 'nom', { deco: '宀 (toit) + 子 (enfant) : l\u2019enfant qui apprend ses caractères à la maison.' }],
  ['cai', '菜', 'cài', 'plat, légume', 'nom'],
  ['si4', '四', 'sì', 'quatre (4)', 'nombre'],
  ['nv', '女', 'nǚ', 'femme', 'nom', { deco: 'Silhouette d\u2019une femme agenouillée, bras croisés. Clé de nombreux caractères : 妈, 好, 她.' }],
  // Salutations
  ['nihao', '你好', 'nǐ hǎo', 'bonjour', 'expression', '你好 ， 我 叫 小美 。', 'Bonjour, je m\u2019appelle Xiaomei.', { deco: '你 (tu) + 好 (bien) : « tu (vas) bien ». Avec le sandhi, on prononce « ní hǎo ».' }],
  ['xiexie', '谢谢', 'xièxie', 'merci', 'expression', '谢谢 你 ！', 'Merci à toi !'],
  ['bukeqi', '不客气', 'bú kèqi', 'de rien', 'expression'],
  ['duibuqi', '对不起', 'duìbuqǐ', 'pardon, je suis désolé(e)', 'expression', '对不起 ， 我 来 晚 了 。', 'Désolé(e), je suis en retard.'],
  ['meiguanxi', '没关系', 'méi guānxi', 'ce n\u2019est pas grave', 'expression'],
  ['zaijian', '再见', 'zàijiàn', 'au revoir', 'expression', { deco: '再 (de nouveau) + 见 (voir) : « se revoir ».' }],
  ['zaoshanghao', '早上好', 'zǎoshang hǎo', 'bonjour (le matin)', 'expression'],
  ['wanan', '晚安', 'wǎn\u2019ān', 'bonne nuit', 'expression'],
  ['qing', '请', 'qǐng', 's\u2019il vous plaît / inviter', 'verbe', '请 进 。', 'Entrez, je vous prie.'],
  // Pronoms, personnes
  ['wo', '我', 'wǒ', 'je, moi', 'pronom', '我 是 学生 。', 'Je suis étudiant(e).'],
  ['ni', '你', 'nǐ', 'tu, toi', 'pronom', { deco: '亻 (personne) + 尔 (toi, ancien) : la personne en face.' }],
  ['nin', '您', 'nín', 'vous (politesse)', 'pronom', { deco: '你 + 心 (cœur) : « toi » avec respect.' }],
  ['ta_m', '他', 'tā', 'il, lui', 'pronom', '他 是 老师 。', 'Il est professeur.'],
  ['ta_f', '她', 'tā', 'elle', 'pronom', '她 很 漂亮 。', 'Elle est très belle.', { deco: '女 (femme) + 也. Se prononce exactement comme 他.' }],
  ['women', '我们', 'wǒmen', 'nous', 'pronom', '我们 一起 去 吧 。', 'Allons-y ensemble.'],
  ['nimen', '你们', 'nǐmen', 'vous (pluriel)', 'pronom'],
  ['xuesheng', '学生', 'xuésheng', 'étudiant(e), élève', 'nom', '我 是 学生 。', 'Je suis étudiant(e).'],
  ['laoshi', '老师', 'lǎoshī', 'professeur', 'nom', '他 是 老师 。', 'Il est professeur.'],
  ['pengyou', '朋友', 'péngyou', 'ami(e)', 'nom', '她 是 我 的 朋友 。', 'C\u2019est mon amie.', { deco: '朋 = deux lunes côte à côte : des compagnons.' }],
  ['faguoren', '法国人', 'Fǎguó rén', 'Français(e)', 'nom', '我 是 法国人 。', 'Je suis français(e).'],
  ['zhongguoren', '中国人', 'Zhōngguó rén', 'Chinois(e)', 'nom'],
  ['zhongguo', '中国', 'Zhōngguó', 'Chine', 'nom propre', { deco: '中 (milieu) + 国 (pays) : l\u2019Empire du Milieu.' }],
  ['faguo', '法国', 'Fǎguó', 'France', 'nom propre'],
  ['beijing', '北京', 'Běijīng', 'Pékin (Beijing)', 'nom propre', { deco: '北 (nord) + 京 (capitale) : la capitale du Nord. 南京 = capitale du Sud.' }],
  ['mingzi', '名字', 'míngzi', 'nom, prénom', 'nom', '你 叫 什么 名字 ？', 'Comment t\u2019appelles-tu ?'],
  ['xiaomei', '小美', 'Xiǎoměi', 'Xiaomei (prénom)', 'nom propre'],
  ['nanpengyou', '男朋友', 'nán péngyou', 'petit ami', 'nom'],
  ['nvpengyou', '女朋友', 'nǚ péngyou', 'petite amie', 'nom'],
  ['jiejie', '姐姐', 'jiějie', 'grande sœur', 'nom'],
  ['gege', '哥哥', 'gēge', 'grand frère (aussi : terme affectueux dans les dramas)', 'nom'],
  // Verbes de base
  ['shi4', '是', 'shì', 'être (A est B)', 'verbe', '我 是 学生 。', 'Je suis étudiant(e).'],
  ['jiao', '叫', 'jiào', 's\u2019appeler / appeler', 'verbe', '我 叫 小美 。', 'Je m\u2019appelle Xiaomei.'],
  ['bu', '不', 'bù', 'ne… pas (négation)', 'adverbe', '我 不 是 老师 。', 'Je ne suis pas professeur.'],
  ['he', '喝', 'hē', 'boire', 'verbe', '我 喝 茶 。', 'Je bois du thé.', { deco: '口 (bouche) + 曷.' }],
  ['kan', '看', 'kàn', 'regarder, lire', 'verbe', '我 喜欢 看 电视剧 。', 'J\u2019aime regarder des séries.', { deco: '手 (main) au-dessus de 目 (œil) : la main en visière pour regarder au loin.' }],
  ['ting', '听', 'tīng', 'écouter', 'verbe', '我 在 听 音乐 。', 'J\u2019écoute de la musique.'],
  ['xiang', '想', 'xiǎng', 'penser à, vouloir, manquer (quelqu\u2019un)', 'verbe', '我 想 你 。', 'Tu me manques.', { deco: '相 (mutuel) + 心 (cœur) : penser avec le cœur.' }],
  ['xihuan', '喜欢', 'xǐhuan', 'aimer, apprécier', 'verbe', '我 喜欢 你 。', 'Je t\u2019aime bien / tu me plais.'],
  ['ai4', '爱', 'ài', 'aimer (amour)', 'verbe', '我 爱 你 。', 'Je t\u2019aime.', { deco: 'Le caractère traditionnel 愛 contient 心 (cœur) ; la forme simplifiée 爱 l\u2019a remplacé par 友 (ami).' }],
  ['you', '有', 'yǒu', 'avoir, il y a', 'verbe', '你 有 时间 吗 ？', 'Tu as du temps ?'],
  ['meiyou', '没有', 'méiyǒu', 'ne pas avoir, il n\u2019y a pas', 'verbe', '我 没有 钱 。', 'Je n\u2019ai pas d\u2019argent.'],
  ['zai', '在', 'zài', 'être à (lieu) / en train de', 'verbe', '你 在 哪儿 ？', 'Où es-tu ?'],
  ['lai', '来', 'lái', 'venir', 'verbe', '对不起 ， 我 来 晚 了 。', 'Désolé(e), je suis en retard.'],
  ['deng', '等', 'děng', 'attendre', 'verbe', '我 等 你 。', 'Je t\u2019attends.'],
  ['yao', '要', 'yào', 'vouloir, avoir besoin de', 'verbe', '我 要 一 杯 咖啡 。', 'Je voudrais un café.'],
  ['mai3', '买', 'mǎi', 'acheter', 'verbe'],
  ['zhidao', '知道', 'zhīdào', 'savoir', 'verbe', '我 不 知道 。', 'Je ne sais pas.'],
  ['shuo', '说', 'shuō', 'parler, dire', 'verbe', '你 会 说 中文 吗 ？', 'Tu sais parler chinois ?'],
  ['hui', '会', 'huì', 'savoir faire / pouvoir (appris)', 'verbe'],
  ['zou', '走', 'zǒu', 'marcher, partir', 'verbe', '别 走 ！', 'Ne pars pas !'],
  ['bie', '别', 'bié', 'ne… pas (impératif)', 'adverbe', '别 走 ！', 'Ne pars pas !'],
  ['jin', '进', 'jìn', 'entrer', 'verbe'],
  ['zhu', '住', 'zhù', 'loger, habiter', 'verbe'],
  // Grammaire
  ['de', '的', 'de', 'particule de possession / détermination', 'particule', '她 是 我 的 朋友 。', 'C\u2019est mon amie.'],
  ['le', '了', 'le', 'particule d\u2019action accomplie / de changement', 'particule'],
  ['ne', '呢', 'ne', 'particule : « et toi ? » / question de suite', 'particule', '我 很 好 ， 你 呢 ？', 'Je vais bien, et toi ?'],
  ['ba', '吧', 'ba', 'particule de suggestion (« allez », « non ? »)', 'particule', '我们 一起 去 吧 。', 'Allons-y ensemble.'],
  ['hen', '很', 'hěn', 'très (souvent juste un lien devant l\u2019adjectif)', 'adverbe', '她 很 漂亮 。', 'Elle est très belle.'],
  ['ye', '也', 'yě', 'aussi', 'adverbe', '我 也 喜欢 。', 'Moi aussi, j\u2019aime ça.'],
  ['dou', '都', 'dōu', 'tous, tout', 'adverbe'],
  ['yiqi', '一起', 'yìqǐ', 'ensemble', 'adverbe', '我们 一起 去 吧 。', 'Allons-y ensemble.'],
  ['yongyuan', '永远', 'yǒngyuǎn', 'pour toujours', 'adverbe', '我 永远 爱 你 。', 'Je t\u2019aimerai pour toujours.'],
  ['zhen', '真', 'zhēn', 'vraiment', 'adverbe'],
  ['tai', '太', 'tài', 'trop', 'adverbe', '太 贵 了 ！', 'C\u2019est trop cher !'],
  // Questions
  ['shenme', '什么', 'shénme', 'quoi, quel', 'interrogatif', '你 吃 什么 ？', 'Qu\u2019est-ce que tu manges ?'],
  ['shei', '谁', 'shéi', 'qui', 'interrogatif', '他 是 谁 ？', 'Qui est-ce ?'],
  ['nar', '哪儿', 'nǎr', 'où', 'interrogatif', '你 在 哪儿 ？', 'Où es-tu ?'],
  ['duoshao', '多少', 'duōshao', 'combien', 'interrogatif', '多少 钱 ？', 'Combien ça coûte ?'],
  ['weishenme', '为什么', 'wèishénme', 'pourquoi', 'interrogatif', '为什么 ？', 'Pourquoi ?'],
  ['zenme', '怎么', 'zěnme', 'comment', 'interrogatif'],
  // Nombres
  ['yi1', '一', 'yī', 'un (1)', 'nombre'], ['er4', '二', 'èr', 'deux (2)', 'nombre'], ['san1', '三', 'sān', 'trois (3)', 'nombre'],
  ['wu3', '五', 'wǔ', 'cinq (5)', 'nombre'], ['liu4', '六', 'liù', 'six (6)', 'nombre'], ['qi1', '七', 'qī', 'sept (7)', 'nombre'],
  ['ba1', '八', 'bā', 'huit (8) — chiffre porte-bonheur', 'nombre'], ['jiu3', '九', 'jiǔ', 'neuf (9)', 'nombre'], ['bai3', '百', 'bǎi', 'cent (100)', 'nombre'],
  ['liang', '两', 'liǎng', 'deux (devant un classificateur)', 'nombre'],
  ['ge', '个', 'gè', 'classificateur général', 'classificateur', '一 个 人', 'une personne'],
  ['bei', '杯', 'bēi', 'tasse, verre (classificateur)', 'classificateur', '我 要 一 杯 咖啡 。', 'Je voudrais un café.'],
  ['kuai', '块', 'kuài', 'yuan (familier)', 'nom', '三十块:sānshí\u00a0kuài:kuai 。', '30 yuans.'],
  ['qian', '钱', 'qián', 'argent', 'nom', '多少 钱 ？', 'Combien ça coûte ?'],
  ['sui', '岁', 'suì', 'an (âge)', 'nom'],
  // Choses
  ['cha', '茶', 'chá', 'thé', 'nom', '我 喝 茶 。', 'Je bois du thé.'],
  ['kafei', '咖啡', 'kāfēi', 'café', 'nom'],
  ['shui', '水', 'shuǐ', 'eau', 'nom', { deco: 'Un courant central et des remous. Sous forme de clé : 氵 (trois gouttes), dans 河 (fleuve), 海 (mer), 江.' }],
  ['dianshiju', '电视剧', 'diànshìjù', 'série télévisée, drama', 'nom', '我 喜欢 看 电视剧 。', 'J\u2019aime regarder des séries.'],
  ['yinyue', '音乐', 'yīnyuè', 'musique', 'nom'],
  ['zhongwen', '中文', 'Zhōngwén', 'chinois (langue)', 'nom'],
  ['shijian', '时间', 'shíjiān', 'temps', 'nom'],
  ['jiudian', '酒店', 'jiǔdiàn', 'hôtel', 'nom', '我 住 酒店 。', 'Je loge à l\u2019hôtel.'],
  ['fangjian', '房间', 'fángjiān', 'chambre', 'nom'],
  ['huzhao', '护照', 'hùzhào', 'passeport', 'nom'],
  ['caidan', '菜单', 'càidān', 'menu', 'nom'],
  ['mifan', '米饭', 'mǐfàn', 'riz cuit', 'nom'],
  ['jiaozi', '饺子', 'jiǎozi', 'raviolis', 'nom'],
  ['chuzuche', '出租车', 'chūzūchē', 'taxi', 'nom'],
  ['ditie', '地铁', 'dìtiě', 'métro', 'nom'],
  ['zhan', '站', 'zhàn', 'station, gare', 'nom'],
  ['yifu', '衣服', 'yīfu', 'vêtements', 'nom'],
  ['xin', '心', 'xīn', 'cœur', 'nom', { deco: 'Pictogramme du cœur. Clé des émotions : 想 (penser), 爱 (forme traditionnelle 愛), 您 (vous respectueux).' }],
  ['tian', '天', 'tiān', 'ciel, jour', 'nom', { deco: '大 (une personne bras écartés) + un trait au-dessus de la tête : le ciel.' }],
  ['yueliang', '月亮', 'yuèliang', 'lune', 'nom', '今天 的 月亮 很 圆:yuán 。', 'La lune est bien ronde ce soir.'],
  ['wan3', '晚', 'wǎn', 'tard', 'adjectif'],
  ['zaoshang', '早上', 'zǎoshang', 'le matin', 'nom'],
  ['ninhao', '您好', 'nín hǎo', 'bonjour (poli)', 'expression'],
  ['jintian', '今天', 'jīntiān', 'aujourd\u2019hui', 'nom'],
  ['mingtian', '明天', 'míngtiān', 'demain', 'nom'],
  ['wanshang', '晚上', 'wǎnshang', 'le soir', 'nom'],
  ['youxiang', '右', 'yòu', 'droite', 'nom'],
  ['zuo', '左', 'zuǒ', 'gauche', 'nom'],
  ['qian2', '前', 'qián', 'devant', 'nom'],
  ['yizhi', '一直', 'yìzhí', 'tout droit / sans cesse', 'adverbe'],
  ['guai', '拐', 'guǎi', 'tourner', 'verbe'],
  // Adjectifs
  ['hao', '好', 'hǎo', 'bien, bon', 'adjectif', '你 好 吗 ？', 'Tu vas bien ?', { deco: '女 (femme) + 子 (enfant) : l\u2019image de ce qui est bon.' }],
  ['piaoliang', '漂亮', 'piàoliang', 'beau, belle', 'adjectif', '她 很 漂亮 。', 'Elle est très belle.'],
  ['da', '大', 'dà', 'grand', 'adjectif', { deco: 'Une personne qui écarte les bras : « grand comme ça ! »' }],
  ['gui', '贵', 'guì', 'cher', 'adjectif', '太 贵 了 ！', 'C\u2019est trop cher !'],
  ['pianyi', '便宜', 'piányi', 'bon marché', 'adjectif'],
  ['haochi', '好吃', 'hǎochī', 'délicieux (à manger)', 'adjectif', '饺子 很 好吃 。', 'Les raviolis sont délicieux.'],
  ['gaoxing', '高兴', 'gāoxìng', 'content', 'adjectif', '认识 你 很 高兴 。', 'Ravi(e) de te connaître.'],
  ['renshi', '认识', 'rènshi', 'connaître (quelqu\u2019un)', 'verbe'],
  ['lei', '累', 'lèi', 'fatigué', 'adjectif'],
  ['shaogua', '傻瓜', 'shǎguā', 'idiot(e), bêta (affectueux)', 'nom', '你 这个 傻瓜 。', 'Espèce d\u2019idiot(e).'],
  ['zhege', '这个', 'zhège', 'ce…-ci, celui-ci', 'pronom', '这个 多少 钱 ？', 'Combien coûte celui-ci ?'],
  ['nage', '那个', 'nàge', 'ce…-là, celui-là', 'pronom'],
  ['zhe', '这', 'zhè', 'ceci', 'pronom'],
  ['mei3', '美', 'měi', 'beau', 'adjectif'],
  // Pictogrammes et clés
  ['kou', '口', 'kǒu', 'bouche', 'nom', { deco: 'Pictogramme d\u2019une bouche ouverte. Clé de 吃 (manger), 喝 (boire), 吗, 叫.' }],
  ['ri', '日', 'rì', 'soleil, jour', 'nom', { deco: 'Le soleil, à l\u2019origine un cercle avec un point.' }],
  ['yue', '月', 'yuè', 'lune, mois', 'nom', { deco: 'Le croissant de lune.' }],
  ['shan', '山', 'shān', 'montagne', 'nom', { deco: 'Trois sommets.' }],
  ['huo', '火', 'huǒ', 'feu', 'nom', { deco: 'Une flamme. Sous forme de clé en bas : 灬 (quatre points), dans 热 (chaud).' }],
  ['mu', '木', 'mù', 'arbre, bois', 'nom', { deco: 'Un arbre avec branches et racines.' }],
  ['lin', '林', 'lín', 'bois, bosquet', 'nom', { deco: '木 + 木 : deux arbres = un bosquet.' }],
  ['sen', '森', 'sēn', 'forêt', 'nom', { deco: '木 ×3 : la forêt dense.' }],
  ['ming', '明', 'míng', 'clair, lumineux', 'adjectif', { deco: '日 (soleil) + 月 (lune) : les deux sources de lumière.' }],
  ['xiu', '休', 'xiū', 'se reposer', 'verbe', { deco: '亻 (personne) + 木 (arbre) : une personne adossée à un arbre.' }],
  // Drama historique / wuxia
  ['huangshang', '皇上', 'huángshang', 'Sa Majesté (l\u2019empereur)', 'nom', '皇上 ， 请 息怒:xīnù 。', 'Majesté, calmez votre colère.'],
  ['niangniang', '娘娘', 'niángniang', 'Votre Altesse (impératrice, concubine de haut rang)', 'nom'],
  ['nubi', '奴婢', 'núbì', '« votre servante » (une domestique parlant d\u2019elle-même)', 'pronom', '奴婢 知道 了 。', 'Votre servante a compris.'],
  ['zunming', '遵命', 'zūnmìng', 'à vos ordres', 'expression'],
  ['fangsi', '放肆', 'fàngsì', 'Insolent(e) ! / Quelle audace !', 'expression', '放肆 ！', 'Insolence !'],
  ['shifu', '师父', 'shīfu', 'maître (arts martiaux, enseignant)', 'nom', '师父 ， 我 想 学 武功:wǔgōng 。', 'Maître, je veux apprendre les arts martiaux.'],
  ['jianghu', '江湖', 'jiānghú', 'le jianghu, le monde des arts martiaux', 'nom', { deco: '江 (fleuve) + 湖 (lac) : « fleuves et lacs », le monde hors de la cour où vivent les héros errants.' }],
  ['xue', '学', 'xué', 'apprendre, étudier', 'verbe'],
  ['xiaoxin', '小心', 'xiǎoxīn', 'Attention ! / faire attention', 'expression', '小心 ！', 'Attention !'],
  ['jiuming', '救命', 'jiùmìng', 'Au secours !', 'expression'],
  ['jiayou', '加油', 'jiāyóu', 'Courage ! Allez !', 'expression', '加油 ！', 'Courage !', { deco: '加 (ajouter) + 油 (huile, carburant) : « remets du carburant ! »' }],
  ['meishi', '没事', 'méishì', 'ce n\u2019est rien, ça va', 'expression', '我 没事 。', 'Je vais bien, ce n\u2019est rien.'],
  ['heyue', '合同', 'hétong', 'contrat', 'nom'],
  ['zongcai', '总裁', 'zǒngcái', 'PDG (le « président » des dramas romantiques)', 'nom'],
  ['qianming', '签', 'qiān', 'signer', 'verbe'],
  ['jiehun', '结婚', 'jiéhūn', 'se marier', 'verbe'],
  ['chengren', '假', 'jiǎ', 'faux, factice', 'adjectif'],
];

const vocab = {};
for (const row of V) {
  const [id, w, r, fr, pos, ...rest] = row;
  const o = { w, r, fr, pos };
  for (const x of rest) if (typeof x === 'object') Object.assign(o, x);
  const strs = rest.filter(x => typeof x === 'string');
  if (strs[0]) { o.ex = strs[0]; o.exfr = strs[1]; }
  vocab[id] = o;
}

const units = [
  {
    id: 'zh-u1', title: 'Pinyin et tons', level: 'Débutant absolu', desc: 'Le système de transcription et les quatre tons, base de tout.',
    lessons: [
      { id: 'zh-p1', title: 'Les quatre tons et le ton neutre', skill: 'Prononciation', toneDrill: true, vocab: ['ma1', 'ma2', 'ma3', 'ma4', 'ma0', 'ba1', 'yi1', 'shi2', 'qu', 'hao'],
        cards: [
          { type: 'text', title: 'Une langue à tons', html: '<p>En mandarin, chaque syllabe porte une <b>mélodie</b> qui change le sens. « ma » peut vouloir dire maman, chanvre, cheval ou gronder !</p><p>Le <b>pinyin</b> est l\u2019alphabet latin officiel pour transcrire la prononciation. Les tons sont notés au-dessus de la voyelle.</p>' },
          { type: 'tones', title: 'Écoute les tons', items: [['妈', 'mā', '1er ton — haut et plat, comme une note tenue'], ['麻', 'má', '2e ton — montant, comme « hein ? »'], ['马', 'mǎ', '3e ton — descend puis remonte (souvent juste bas)'], ['骂', 'mà', '4e ton — chute franche, comme un ordre : « Non ! »'], ['吗', 'ma', 'ton neutre — court et léger']] },
          { type: 'text', title: 'Méthode', html: '<p>Écoute chaque ton plusieurs fois, en mode normal puis lent. Exagère au début : en mandarin, la voix monte et descend bien plus qu\u2019en français.</p>' }
        ] },
      { id: 'zh-p2', title: 'Les sons difficiles', skill: 'Prononciation', toneDrill: true, vocab: ['zhong', 'chi', 'shi2', 'ren', 'ji3', 'qu', 'xiao', 'zi', 'cai', 'si4', 'nv'],
        cards: [
          { type: 'text', title: 'Rétroflexes : zh, ch, sh, r', html: '<p>Langue <b>recourbée vers le palais</b>. zh ≈ « dj » sourd, ch ≈ « tch » aspiré, sh ≈ « ch » avec la langue relevée, r ≈ « j » de « je » avec la langue relevée.</p>' },
          { type: 'text', title: 'Palatales : j, q, x', html: '<p>Langue <b>à plat contre les dents du bas</b>, lèvres étirées comme pour sourire. j ≈ « dj » léger, q ≈ « tch » aspiré, x ≈ entre « s » et « ch ». Toujours suivies de i ou ü.</p>' },
          { type: 'text', title: 'z, c, s et ü', html: '<p><b>z</b> = « dz », <b>c</b> = « ts » aspiré (pas « k » !), <b>s</b> = « s ». Le <b>ü</b> est notre « u » français ! Après j, q, x, y, on l\u2019écrit u : 去 qù se prononce « tchu ».</p>' }
        ] },
      { id: 'zh-p3', title: 'Changements de tons', skill: 'Prononciation', vocab: ['nihao', 'bu', 'yi1', 'xiexie', 'mama', 'bukeqi'],
        cards: [
          { type: 'grammar', title: 'Deux 3e tons de suite', html: '<p>Quand deux 3e tons se suivent, le premier devient un <b>2e ton</b> : 你好 nǐ hǎo se prononce <b>ní hǎo</b>. Le pinyin garde la notation d\u2019origine.</p>', examples: [{ t: '你好', fr: 'bonjour' }] },
          { type: 'grammar', title: '不 et 一', html: '<p><b>不</b> bù devient <b>bú</b> devant un 4e ton : 不是 bú shì, 不客气 bú kèqi.</p><p><b>一</b> yī devient yí devant un 4e ton (一个 yí gè) et yì devant les autres (一起 yìqǐ). Seul ou en comptant, il reste yī.</p>', examples: [{ t: '我 不 是 老师 。', fr: 'Je ne suis pas professeur.' }] },
          { type: 'grammar', title: 'Le ton neutre', html: '<p>Les particules (吗, 呢, 的) et la 2e syllabe de certains mots (谢谢 xièxie, 妈妈 māma) sont <b>légères et courtes</b>.</p>', examples: [{ t: '谢谢 你 ！', fr: 'Merci à toi !' }] }
        ],
        sentences: [{ t: '你 好 吗 ？', fr: 'Tu vas bien ?' }, { t: '谢谢 你 ！', fr: 'Merci à toi !' }, { t: '我 不 是 老师 。', fr: 'Je ne suis pas professeur.' }] }
    ]
  },
  {
    id: 'zh-u2', title: 'Comprendre les caractères', level: 'Débutant absolu', desc: 'Pictogrammes, idéogrammes et clés : la logique des hanzi.',
    lessons: [
      { id: 'zh-c1', title: 'Les pictogrammes', skill: 'Lecture', vocab: ['ren', 'kou', 'ri', 'yue', 'shan', 'shui', 'huo', 'mu', 'da', 'xiao', 'nv', 'xin'],
        cards: [
          { type: 'text', title: 'Des dessins devenus écriture', html: '<p>Les plus anciens caractères chinois (sur os et carapaces, vers 1250 av. J.-C.) étaient des <b>dessins</b>. Ils se sont stylisés au fil des siècles.</p><p>Seule une petite partie des caractères sont des pictogrammes, mais ce sont les briques de tous les autres.</p>' },
          { type: 'chars', title: 'Les briques', items: '人:rén:Une personne qui marche|口:kǒu:Une bouche|日:rì:Le soleil|月:yuè:La lune|山:shān:Trois sommets|水:shuǐ:L\u2019eau qui coule|火:huǒ:Une flamme|木:mù:Un arbre|大:dà:Une personne bras écartés|女:nǚ:Une femme agenouillée' }
        ] },
      { id: 'zh-c2', title: 'Combinaisons et clés', skill: 'Lecture', vocab: ['lin', 'sen', 'ming', 'xiu', 'hao', 'ma1', 'ni', 'ta_f', 'chi', 'he', 'kan', 'xiang'],
        cards: [
          { type: 'text', title: 'Les idéogrammes composés', html: '<p>On combine des éléments pour créer un sens : <b>木</b> arbre → <b>林</b> bosquet → <b>森</b> forêt. <b>日 + 月</b> = <b>明</b> (lumineux). <b>亻 + 木</b> = <b>休</b> (se reposer contre un arbre).</p>' },
          { type: 'text', title: 'Les composés phonétiques (80 % des caractères)', html: '<p>La plupart des caractères associent une <b>clé</b> (le thème) et un <b>élément phonétique</b> (le son) : 妈 = <b>女</b> (femme, thème) + <b>马</b> (son « ma »). 吗 = <b>口</b> (bouche, mot parlé) + <b>马</b> (son « ma »).</p><p>Apprendre les ~50 clés les plus fréquentes rend la mémorisation beaucoup plus facile : 亻 personne, 氵 eau, 口 bouche, 女 femme, 心/忄 cœur, 木 bois, 扌 main, 讠 parole.</p>' }
        ] }
    ]
  },
  {
    id: 'zh-u3', title: 'Premiers pas', level: 'A1', desc: 'Saluer, se présenter, demander, compter.',
    lessons: [
      { id: 'zh-a1', title: 'Salutations', skill: 'Expression', vocab: ['nihao', 'xiexie', 'bukeqi', 'duibuqi', 'meiguanxi', 'zaijian', 'zaoshanghao', 'wanan', 'qing'],
        cards: [{ type: 'text', title: 'Des réponses en paires', html: '<p>Les formules vont souvent par deux : <b>谢谢 → 不客气</b> (merci → de rien), <b>对不起 → 没关系</b> (pardon → ce n\u2019est pas grave).</p><p>Entre proches, les Chinois se saluent souvent par une question concrète : « 吃了吗？ » (Tu as mangé ?).</p>' }],
        sentences: [{ t: '你好 ， 我 叫 小美 。', fr: 'Bonjour, je m\u2019appelle Xiaomei.' }, { t: '谢谢 你 ！', fr: 'Merci à toi !' }, { t: '对不起 ， 我 来 晚 了 。', fr: 'Désolé(e), je suis en retard.' }] },
      { id: 'zh-a2', title: 'Se présenter : 是 et 叫', skill: 'Grammaire', vocab: ['wo', 'ni', 'ta_m', 'ta_f', 'shi4', 'jiao', 'mingzi', 'xuesheng', 'laoshi', 'faguoren', 'zhongguoren', 'renshi', 'gaoxing'],
        cards: [
          { type: 'grammar', title: 'A 是 B', html: '<p><b>是</b> (shì) relie deux noms : 我是学生 (je suis étudiant). Pas de conjugaison : 我是, 你是, 他是. La négation : <b>不是</b>.</p>', examples: [{ t: '我 是 学生 。', fr: 'Je suis étudiant(e).' }, { t: '他 是 老师 。', fr: 'Il est professeur.' }] },
          { type: 'grammar', title: 'Le nom : 叫', html: '<p>我<b>叫</b>… = je m\u2019appelle… Question : 你叫什么名字？ L\u2019ordre des mots reste le même que dans la réponse : le mot interrogatif prend la place de l\u2019information.</p>', examples: [{ t: '你 叫 什么 名字 ？', fr: 'Comment t\u2019appelles-tu ?' }] }
        ],
        sentences: [{ t: '我 是 学生 。', fr: 'Je suis étudiant(e).' }, { t: '我 是 法国人 。', fr: 'Je suis français(e).' }, { t: '你 叫 什么 名字 ？', fr: 'Comment t\u2019appelles-tu ?' }, { t: '认识 你 很 高兴 。', fr: 'Ravi(e) de te connaître.' }] },
      { id: 'zh-a3', title: 'Poser des questions', skill: 'Grammaire', vocab: ['ma0', 'shenme', 'shei', 'nar', 'ne', 'bu', 'weishenme', 'zai'],
        cards: [{ type: 'grammar', title: 'Trois façons de questionner', html: '<ul><li>Ajouter <b>吗</b> à la fin d\u2019une affirmation : 你好吗？</li><li>Utiliser un mot interrogatif <b>à la place</b> de la réponse : 他是谁？ (Il est qui ?)</li><li><b>呢</b> pour renvoyer la question : 我很好，你呢？</li></ul>', examples: [{ t: '你 在 哪儿 ？', fr: 'Où es-tu ?' }] }],
        sentences: [{ t: '你 好 吗 ？', fr: 'Tu vas bien ?' }, { t: '他 是 谁 ？', fr: 'Qui est-ce ?' }, { t: '你 在 哪儿 ？', fr: 'Où es-tu ?' }, { t: '我 很 好 ， 你 呢 ？', fr: 'Je vais bien, et toi ?' }] },
      { id: 'zh-a4', title: 'Nombres et classificateurs', skill: 'Compréhension', vocab: ['yi1', 'er4', 'san1', 'si4', 'wu3', 'liu4', 'qi1', 'ba1', 'jiu3', 'shi2', 'bai3', 'ge', 'liang', 'duoshao', 'qian', 'kuai'],
        cards: [
          { type: 'grammar', title: 'Compter jusqu\u2019à 99', html: '<p>Logique parfaite : 十一 (11) = 10+1, 二十 (20) = 2×10, 九十九 = 99.</p><p><b>四</b> (sì, 4) ressemble à 死 (sǐ, mourir) : on l\u2019évite parfois. <b>八</b> (bā, 8) évoque 发 (fā, prospérer) : chiffre porte-bonheur.</p>', examples: [] },
          { type: 'grammar', title: 'Les classificateurs', html: '<p>Entre un nombre et un nom, il faut un <b>classificateur</b> : 一<b>个</b>人 (une personne), 一<b>杯</b>咖啡 (une tasse de café). 个 est le plus général. Pour « deux » devant un classificateur : <b>两</b> (两个人).</p>', examples: [{ t: '我 要 一 杯 咖啡 。', fr: 'Je voudrais un café.' }] }
        ],
        sentences: [{ t: '多少 钱 ？', fr: 'Combien ça coûte ?' }, { t: '我 要 一 杯 咖啡 。', fr: 'Je voudrais un café.' }, { t: '这个 多少 钱 ？', fr: 'Combien coûte celui-ci ?' }] },
      { id: 'zh-a5', title: 'Verbes du quotidien', skill: 'Expression', vocab: ['chi', 'he', 'kan', 'ting', 'qu', 'xiang', 'xihuan', 'cha', 'kafei', 'dianshiju', 'yinyue', 'beijing'],
        cards: [{ type: 'grammar', title: 'Sujet + verbe + objet', html: '<p>Comme en français : <b>我 喝 茶</b> (je bois du thé). Aucun verbe ne se conjugue ! Le temps est indiqué par des mots (今天, 明天) ou des particules (了).</p><p><b>在</b> + verbe = être en train de : 我在听音乐.</p>', examples: [{ t: '我 喜欢 看 电视剧 。', fr: 'J\u2019aime regarder des séries.' }] }],
        sentences: [{ t: '你 吃 什么 ？', fr: 'Qu\u2019est-ce que tu manges ?' }, { t: '我 喝 茶 。', fr: 'Je bois du thé.' }, { t: '我 喜欢 看 电视剧 。', fr: 'J\u2019aime regarder des séries.' }, { t: '我 在 听 音乐 。', fr: 'J\u2019écoute de la musique.' }, { t: '我 去 北京 。', fr: 'Je vais à Pékin.' }] },
      { id: 'zh-a6', title: '有, 的 et les adjectifs', skill: 'Grammaire', vocab: ['you', 'meiyou', 'de', 'hen', 'hao', 'piaoliang', 'gui', 'pianyi', 'haochi', 'tai', 'pengyou'],
        cards: [
          { type: 'grammar', title: '很 + adjectif', html: '<p>Avec un adjectif, <b>pas de 是</b> ! On dit 她<b>很</b>漂亮 (elle est belle). 很 signifie « très » mais sert surtout de lien.</p>', examples: [{ t: '她 很 漂亮 。', fr: 'Elle est très belle.' }] },
          { type: 'grammar', title: '的 et 有', html: '<p><b>的</b> marque la possession : 我<b>的</b>朋友 (mon ami). <b>有</b> = avoir ; sa négation est toujours <b>没有</b> (jamais 不有).</p>', examples: [{ t: '我 没有 钱 。', fr: 'Je n\u2019ai pas d\u2019argent.' }] }
        ],
        sentences: [{ t: '她 很 漂亮 。', fr: 'Elle est très belle.' }, { t: '她 是 我 的 朋友 。', fr: 'C\u2019est mon amie.' }, { t: '你 有 时间 吗 ？', fr: 'Tu as du temps ?' }, { t: '太 贵 了 ！', fr: 'C\u2019est trop cher !' }, { t: '饺子 很 好吃 。', fr: 'Les raviolis sont délicieux.' }] }
    ]
  },
  {
    id: 'zh-u4', title: 'Le chinois des C-dramas', level: 'A1 → A2', desc: 'Expressions de palais, de wuxia et de romance.',
    lessons: [
      { id: 'zh-d1', title: 'Au palais impérial', skill: 'Compréhension', vocab: ['huangshang', 'niangniang', 'nubi', 'zunming', 'fangsi', 'shifu', 'jianghu', 'xiaoxin', 'jiuming'],
        cards: [{ type: 'text', title: 'Le langage de la cour', html: '<p>Les dramas historiques (宫斗剧, « luttes de palais ») utilisent un registre ancien : on ne dit pas 我 devant l\u2019empereur mais <b>奴婢</b> (votre servante) ou 臣 (votre sujet). L\u2019impératrice parle d\u2019elle-même avec <b>本宫</b> (« ce palais »).</p><p><b>放肆！</b> (Insolence !) est la réplique culte des personnages offensés.</p>' }],
        sentences: [{ t: '奴婢 知道 了 。', fr: 'Votre servante a compris.' }, { t: '放肆 ！', fr: 'Insolence !' }, { t: '师父 ， 我 想 学 武功:wǔgōng 。', fr: 'Maître, je veux apprendre les arts martiaux.' }, { t: '小心 ！', fr: 'Attention !' }] },
      { id: 'zh-d2', title: 'Romance moderne', skill: 'Expression', vocab: ['xihuan', 'ai4', 'xiang', 'nanpengyou', 'nvpengyou', 'shaogua', 'deng', 'yiqi', 'yongyuan', 'bie', 'zou', 'meishi'],
        cards: [{ type: 'text', title: 'Dire ses sentiments', html: '<p><b>我喜欢你</b> (tu me plais) est la déclaration typique ; <b>我爱你</b> est très fort et rarement dit. <b>我想你</b> = tu me manques. <b>傻瓜</b> (« idiot(e) ») est un terme affectueux classique.</p>' }],
        sentences: [{ t: '我 喜欢 你 。', fr: 'Je t\u2019aime bien / tu me plais.' }, { t: '我 想 你 。', fr: 'Tu me manques.' }, { t: '别 走 ！', fr: 'Ne pars pas !' }, { t: '我 等 你 。', fr: 'Je t\u2019attends.' }, { t: '我 永远 爱 你 。', fr: 'Je t\u2019aimerai pour toujours.' }] }
    ]
  }
];

const scenes = [
  {
    id: 'zh-s1', title: '宫中的秘密', fr: 'Le secret du palais', genre: ['Historique', 'Romance', 'Intrigue'], level: 'A2',
    inspired: 'Univers des dramas de palais et de voyage dans le temps (Moon Lovers: Scarlet Heart Ryeo). Personnages et dialogue originaux.',
    cast: [{ id: 'ruo', name: 'Ruoxi', role: 'servante venue du futur' }, { id: 'prince', name: '4e prince', role: 'prince froid et secret' }],
    lines: [
      { who: 'prince', t: '你 是 谁 ？', fr: 'Qui es-tu ?' },
      { who: 'ruo', t: '奴婢 叫 若曦:Ruòxī 。', fr: 'Votre servante s\u2019appelle Ruoxi.' },
      { who: 'prince', t: '你 在 这儿:zhèr 做:zuò 什么 ？', fr: 'Que fais-tu ici ?' },
      { who: 'ruo', t: '我 … 我 在 看 月亮 。', fr: 'Je… je regarde la lune.' },
      { who: 'prince', t: '放肆 ！ 晚上 不 能:néng 来 这儿:zhèr 。', fr: 'Insolente ! On ne vient pas ici le soir.' },
      { who: 'ruo', t: '对不起 。 但是:dànshì 今天 的 月亮 很 美 。', fr: 'Pardon. Mais la lune est très belle ce soir.' },
      { who: 'prince', t: '… 是 很 美 。', fr: '… Elle est belle, c\u2019est vrai.' },
      { who: 'prince', t: '小心 ， 别 让:ràng 人 看见:kànjiàn 你 。', fr: 'Fais attention, que personne ne te voie.' }
    ],
    questions: [
      { q: 'Que fait Ruoxi quand le prince la trouve ?', opts: ['Elle regarde la lune', 'Elle boit du thé', 'Elle pleure'], a: 0 },
      { q: 'Pourquoi le prince dit-il 放肆 ?', opts: ['Elle a volé quelque chose', 'Elle est venue là le soir', 'Elle a menti sur son nom'], a: 1 },
      { q: 'Comment Ruoxi parle-t-elle d\u2019elle-même au début ?', opts: ['本宫', '奴婢', '朕'], a: 1 }
    ]
  },
  {
    id: 'zh-s2', title: '假 的 约会', fr: 'Le faux rendez-vous', genre: ['Romance', 'Comédie'], level: 'A1',
    inspired: 'Ressorts des comédies romantiques « faux couple / PDG » (Business Proposal). Dialogue original.',
    cast: [{ id: 'lin', name: 'Lin', role: 'employée' }, { id: 'boss', name: 'M. Zhao', role: 'le nouveau PDG' }],
    lines: [
      { who: 'boss', t: '你 好 。 你 叫 什么 名字 ？', fr: 'Bonjour. Comment vous appelez-vous ?' },
      { who: 'lin', t: '我 叫 林:Lín 小美 … 啊:a ！ 你 是 总裁 ？！', fr: 'Je m\u2019appelle Lin Xiaomei… Ah ! Vous êtes le PDG ?!' },
      { who: 'boss', t: '是 。 我们 认识 吗 ？', fr: 'Oui. On se connaît ?' },
      { who: 'lin', t: '不 认识 ！ 对不起 ， 我 走 了 ！', fr: 'Pas du tout ! Pardon, je m\u2019en vais !' },
      { who: 'boss', t: '等 一下:yíxià 。 你 喝 咖啡 吗 ？', fr: 'Attendez. Vous prenez un café ?' },
      { who: 'lin', t: '我 … 喝 茶 。', fr: 'Je… je bois du thé.' },
      { who: 'boss', t: '好 。 我们 一起 去 吧 。', fr: 'Bien. Allons-y ensemble.' }
    ],
    questions: [
      { q: 'Qui est l\u2019homme en face de Lin ?', opts: ['Son professeur', 'Le PDG', 'Son frère'], a: 1 },
      { q: 'Que boit Lin ?', opts: ['Du café', 'De l\u2019eau', 'Du thé'], a: 2 },
      { q: 'Que propose M. Zhao à la fin ?', opts: ['D\u2019y aller ensemble', 'De signer un contrat', 'De partir seul'], a: 0 }
    ]
  },
  {
    id: 'zh-s3', title: '师父 与 徒弟', fr: 'Le maître et la disciple', genre: ['Fantasy', 'Wuxia', 'Action'], level: 'A1',
    inspired: 'Univers fantasy et arts martiaux (Alchemy of Souls, dramas xianxia). Dialogue original.',
    cast: [{ id: 'nan', name: 'Nan', role: 'disciple' }, { id: 'shifu', name: 'Maître Yun', role: 'maître d\u2019arts martiaux' }],
    lines: [
      { who: 'nan', t: '师父 ， 我 想 学 武功:wǔgōng 。', fr: 'Maître, je veux apprendre les arts martiaux.' },
      { who: 'shifu', t: '为什么 ？', fr: 'Pourquoi ?' },
      { who: 'nan', t: '我 想 去 江湖 。', fr: 'Je veux partir dans le jianghu.' },
      { who: 'shifu', t: '江湖 很 大 ， 也 很 危险:wēixiǎn 。', fr: 'Le jianghu est vaste, et aussi très dangereux.' },
      { who: 'nan', t: '我 不 怕:pà ！', fr: 'Je n\u2019ai pas peur !' },
      { who: 'shifu', t: '好 。 明天 早上 来 山 上:shàng 。', fr: 'Bien. Viens sur la montagne demain matin.' },
      { who: 'nan', t: '遵命 ， 师父 ！', fr: 'À vos ordres, maître !' }
    ],
    questions: [
      { q: 'Que veut apprendre Nan ?', opts: ['La musique', 'Les arts martiaux', 'La médecine'], a: 1 },
      { q: 'Comment le maître décrit-il le jianghu ?', opts: ['Petit et calme', 'Vaste et dangereux', 'Beau et riche'], a: 1 },
      { q: 'Où Nan doit-il aller demain ?', opts: ['Sur la montagne', 'Au palais', 'À la gare'], a: 0 }
    ]
  },
  {
    id: 'zh-s4', title: '花园 里 的 重逢', fr: 'Retrouvailles au jardin', genre: ['School life', 'Romance'], level: 'A1',
    inspired: 'Ambiance des romances lycéennes (Boys Over Flowers / Hana Yori Dango et ses versions). Dialogue original.',
    cast: [{ id: 'shan', name: 'Shancai', role: 'élève' }, { id: 'lei', name: 'Lei', role: 'ami d\u2019enfance' }],
    lines: [
      { who: 'lei', t: '你 好 吗 ？', fr: 'Tu vas bien ?' },
      { who: 'shan', t: '我 很 好 ， 你 呢 ？', fr: 'Je vais bien, et toi ?' },
      { who: 'lei', t: '我 也 很 好 。 我 想 你 。', fr: 'Moi aussi. Tu m\u2019as manqué.' },
      { who: 'shan', t: '你 这个 傻瓜 。', fr: 'Espèce d\u2019idiot.' },
      { who: 'lei', t: '明天 你 有 时间 吗 ？', fr: 'Tu as du temps demain ?' },
      { who: 'shan', t: '有 。 为什么 ？', fr: 'Oui. Pourquoi ?' },
      { who: 'lei', t: '我们 一起 去 看 电影:diànyǐng 吧 。', fr: 'Allons voir un film ensemble.' }
    ],
    questions: [
      { q: 'Comment va Lei ?', opts: ['Il est fatigué', 'Il va bien', 'Il est triste'], a: 1 },
      { q: 'Que propose Lei ?', opts: ['Aller voir un film', 'Boire un café', 'Étudier'], a: 0 },
      { q: 'Que signifie 我想你 ?', opts: ['Je pense à toi / tu m\u2019as manqué', 'Je veux partir', 'Je t\u2019attends'], a: 0 }
    ]
  }
];

const travel = [
  {
    id: 'zh-t1', title: 'Arrivée à l\u2019hôtel', icon: '🏨', place: 'Shanghai, réception',
    nodes: [
      { npc: { t: '您好 ！ 欢迎:huānyíng 。', fr: 'Bonjour ! Bienvenue.' }, opts: [
        { t: '你好 ， 我 有 预订:yùdìng 。', fr: 'Bonjour, j\u2019ai une réservation.', ok: true },
        { t: '再见 。', fr: 'Au revoir.', ok: false, why: '再见 se dit en partant.' },
        { t: '晚安 。', fr: 'Bonne nuit.', ok: false, why: '晚安 se dit au coucher.' }] },
      { npc: { t: '请 给:gěi 我 您 的 护照 。', fr: 'Votre passeport, s\u2019il vous plaît.' }, opts: [
        { t: '好 ， 给:gěi 您 。', fr: 'D\u2019accord, tenez.', ok: true },
        { t: '我 没有 名字 。', fr: 'Je n\u2019ai pas de nom.', ok: false, why: 'On te demande ton passeport (护照).' },
        { t: '护照 很 好吃 。', fr: 'Le passeport est délicieux.', ok: false, why: '好吃 = délicieux (à manger) !' }] },
      { npc: { t: '您 的 房间 在 八 楼:lóu 。', fr: 'Votre chambre est au 8e étage.' }, opts: [
        { t: '谢谢 ！', fr: 'Merci !', ok: true },
        { t: '在 哪儿 ？', fr: 'Où ça ?', ok: false, why: 'On vient de te le dire : 八楼, 8e étage.' },
        { t: '没关系 。', fr: 'Ce n\u2019est pas grave.', ok: false, why: '没关系 répond à des excuses (对不起).' }] }
    ]
  },
  {
    id: 'zh-t2', title: 'Au restaurant', icon: '🥟', place: 'Pékin, restaurant de raviolis',
    nodes: [
      { npc: { t: '几 位:wèi ？', fr: 'Combien de personnes ?' }, opts: [
        { t: '两 个 人 。', fr: 'Deux personnes.', ok: true },
        { t: '二 个 人 。', fr: '(Deux personnes — incorrect)', ok: false, why: 'Devant un classificateur, « deux » se dit 两, pas 二.' },
        { t: '多少 钱 ？', fr: 'Combien ça coûte ?', ok: false, why: 'On te demande le nombre de personnes.' }] },
      { npc: { t: '这 是 菜单 。 您 要 什么 ？', fr: 'Voici le menu. Que désirez-vous ?' }, opts: [
        { t: '我 要 饺子 和:hé 米饭 。', fr: 'Je voudrais des raviolis et du riz.', ok: true },
        { t: '我 是 饺子 。', fr: 'Je suis un ravioli.', ok: false, why: 'Pour commander : 我要 + plat.' },
        { t: '我 不 知道 。', fr: 'Je ne sais pas.', ok: false, why: 'Possible, mais essaie de commander !' }] },
      { npc: { t: '喝 什么 ？', fr: 'Quelque chose à boire ?' }, opts: [
        { t: '一 杯 茶 ， 谢谢 。', fr: 'Un thé, merci.', ok: true },
        { t: '我 吃 茶 。', fr: 'Je mange du thé.', ok: false, why: 'On boit (喝) le thé.' },
        { t: '一 个 茶 。', fr: '(Un thé — classificateur inadapté)', ok: false, why: 'Pour une boisson en tasse, utilise 杯 : 一杯茶.' }] },
      { npc: { t: '一共:yígòng 六十块:liùshí\u00a0kuài:kuai 。', fr: 'Ça fait 60 yuans en tout.' }, opts: [
        { t: '好 ， 谢谢 。 很 好吃 ！', fr: 'D\u2019accord, merci. C\u2019était délicieux !', ok: true },
        { t: '太 贵 了 ！', fr: 'C\u2019est trop cher !', ok: true, why: 'Accepté — mais au restaurant, on ne marchande pas !' },
        { t: '我 爱 你 。', fr: 'Je t\u2019aime.', ok: false, why: 'Un peu rapide 😄' }] }
    ]
  },
  {
    id: 'zh-t3', title: 'En taxi et en métro', icon: '🚕', place: 'Chengdu',
    nodes: [
      { npc: { t: '您 去 哪儿 ？', fr: 'Vous allez où ?' }, opts: [
        { t: '我 去 地铁 站 。', fr: 'Je vais à la station de métro.', ok: true },
        { t: '我 在 哪儿 ？', fr: 'Où suis-je ?', ok: false, why: '去 = aller ; 在 = être à.' },
        { t: '我 是 出租车 。', fr: 'Je suis un taxi.', ok: false, why: 'Indique ta destination : 我去 + lieu.' }] },
      { npc: { t: '好 。 一直 走 ， 然后:ránhòu 右 拐 。', fr: 'D\u2019accord. Tout droit, puis à droite.' }, opts: [
        { t: '好 的 ， 谢谢 。', fr: 'D\u2019accord, merci.', ok: true },
        { t: '左 拐 吗 ？', fr: 'À gauche ?', ok: false, why: '右 = droite, 左 = gauche.' },
        { t: '对不起 。', fr: 'Pardon.', ok: false, why: 'Pas besoin de s\u2019excuser.' }] },
      { npc: { t: '到:dào 了 。 二十块:èrshí\u00a0kuài:kuai 。', fr: 'On est arrivés. 20 yuans.' }, opts: [
        { t: '给:gěi 你 。 再见 ！', fr: 'Tenez. Au revoir !', ok: true },
        { t: '多少 钱 ？', fr: 'Combien ?', ok: false, why: 'Le prix vient d\u2019être annoncé : 二十块.' },
        { t: '你好 ！', fr: 'Bonjour !', ok: false, why: 'Plutôt 再见 en partant.' }] }
    ]
  },
  {
    id: 'zh-t4', title: 'Au marché : marchander', icon: '🛍', place: 'Marché de Shanghai',
    nodes: [
      { npc: { t: '您 好 ！ 要 买 什么 ？', fr: 'Bonjour ! Vous voulez acheter quoi ?' }, opts: [
        { t: '这个 多少 钱 ？', fr: 'Combien coûte celui-ci ?', ok: true },
        { t: '我 是 法国人 。', fr: 'Je suis français(e).', ok: false, why: 'Vrai peut-être, mais demande plutôt le prix.' },
        { t: '谢谢 ， 再见 。', fr: 'Merci, au revoir.', ok: false, why: 'Tu pars déjà ?' }] },
      { npc: { t: '一百块:yìbǎi\u00a0kuài:kuai 。', fr: '100 yuans.' }, opts: [
        { t: '太 贵 了 ！ 五十块:wǔshí\u00a0kuài:kuai ， 好 吗 ？', fr: 'Trop cher ! 50 yuans, d\u2019accord ?', ok: true },
        { t: '很 便宜 ！', fr: 'Très bon marché !', ok: false, why: 'Au marché, on marchande ! Dis 太贵了.' },
        { t: '我 没有 时间 。', fr: 'Je n\u2019ai pas le temps.', ok: false, why: 'Hors sujet.' }] },
      { npc: { t: '七十块:qīshí\u00a0kuài:kuai 吧 。', fr: 'Disons 70 yuans.' }, opts: [
        { t: '好 ， 我 要 。', fr: 'D\u2019accord, je le prends.', ok: true },
        { t: '不 要 ， 谢谢 。', fr: 'Non merci.', ok: true, why: 'Accepté : partir poliment fait aussi partie du jeu !' },
        { t: '你 好 吗 ？', fr: 'Tu vas bien ?', ok: false, why: 'Hors sujet.' }] }
    ]
  }
];

const culture = [
  {
    id: 'zh-c1', cat: 'Géographie', title: 'Fleuves et régions', icon: '🏞',
    body: [
      'La Chine est le 4e plus grand pays du monde par la superficie et l\u2019un des plus peuplés (environ 1,4 milliard d\u2019habitants). Elle se divise en 34 entités administratives de niveau provincial (provinces, régions autonomes, municipalités et régions administratives spéciales comme Hong Kong et Macao).',
      'Deux fleuves structurent son histoire : le <b>Fleuve Jaune</b> (黄河, Huánghé), berceau de la civilisation chinoise, et le <b>Yangzi</b> (长江, Chángjiāng, « long fleuve »), le plus long d\u2019Asie (environ 6 300 km).',
      'Le relief descend d\u2019ouest en est : plateau du Tibet et Himalaya à l\u2019ouest, grandes plaines peuplées à l\u2019est. <b>Pékin</b> (北京, « capitale du Nord ») est la capitale ; <b>Shanghai</b> la plus grande ville.'
    ],
    reading: [{ t: '中国 很 大 。', fr: 'La Chine est très grande.' }, { t: '我 去 北京 。', fr: 'Je vais à Pékin.' }],
    vocab: ['zhongguo', 'beijing', 'shan', 'shui'],
    quiz: [{ q: 'Que signifie 长江 ?', opts: ['Fleuve jaune', 'Long fleuve', 'Grand lac'], a: 1 }, { q: '北京 signifie…', opts: ['Capitale du Nord', 'Ville du milieu', 'Capitale du Sud'], a: 0 }]
  },
  {
    id: 'zh-c2', cat: 'Dynasties', title: 'Les grandes dynasties', icon: '🐉',
    body: [
      '<b>Shang</b> (vers 1600-1046 av. J.-C.) : premières inscriptions sur os oraculaires, ancêtres directs des caractères actuels.',
      '<b>Qin</b> (221-206 av. J.-C.) : Qin Shi Huang unifie la Chine, standardise l\u2019écriture, les poids et mesures. Son mausolée est gardé par l\u2019armée de terre cuite. Le nom occidental « Chine » viendrait de Qin.',
      '<b>Han</b> (206 av. J.-C. – 220) : âge fondateur ; les Chinois majoritaires se nomment encore 汉族 (Hàn zú), et les caractères 汉字 (hànzì). Ouverture des routes de la soie.',
      '<b>Tang</b> (618-907) : apogée culturel et cosmopolite, grande poésie (Li Bai, Du Fu). <b>Song</b> (960-1279) : imprimerie, boussole, essor urbain. <b>Yuan</b> (1271-1368) : dynastie mongole. <b>Ming</b> (1368-1644) : Cité interdite, expéditions de Zheng He. <b>Qing</b> (1644-1912) : dernière dynastie, mandchoue — le décor de très nombreux dramas.',
      'En 1912, la République de Chine est proclamée ; en 1949, la République populaire de Chine. Les caractères simplifiés sont officiellement adoptés en Chine continentale dans les années 1950-1960 ; Taïwan et Hong Kong utilisent les caractères traditionnels.'
    ],
    reading: [{ t: '我 喜欢 看 电视剧 。', fr: 'J\u2019aime regarder des séries.' }],
    vocab: ['huangshang', 'zhongguo'],
    quiz: [{ q: 'Qui a unifié la Chine en 221 av. J.-C. ?', opts: ['Qin Shi Huang', 'Kublai Khan', 'Confucius'], a: 0 }, { q: 'Quelle est la dernière dynastie ?', opts: ['Ming', 'Tang', 'Qing'], a: 2 }]
  },
  {
    id: 'zh-c3', cat: 'Traditions', title: 'Fêtes du calendrier lunaire', icon: '🏮',
    body: [
      '<b>春节</b> (Chūnjié), la fête du Printemps ou Nouvel An lunaire, entre fin janvier et mi-février : retrouvailles familiales, raviolis (饺子) dans le Nord, enveloppes rouges (红包), et le vœu 新年快乐 (Bonne année).',
      '<b>中秋节</b> (Zhōngqiū jié), la fête de la mi-automne : on admire la pleine lune et on partage des gâteaux de lune (月饼). La lune ronde symbolise la famille réunie. La légende de <b>Chang\u2019e</b> (嫦娥), partie vivre sur la lune, est souvent racontée.',
      '<b>端午节</b> (Duānwǔ jié), la fête des bateaux-dragons : courses de bateaux et zongzi (riz gluant en feuilles de bambou), en mémoire, selon la tradition, du poète <b>Qu Yuan</b>.',
      'Le rouge (红) porte bonheur ; le chiffre 8 évoque la prospérité.'
    ],
    reading: [{ t: '今天 的 月亮 很 圆:yuán 。', fr: 'La lune est bien ronde ce soir.' }, { t: '饺子 很 好吃 。', fr: 'Les raviolis sont délicieux.' }],
    vocab: ['yueliang', 'jiaozi', 'ba1'],
    quiz: [{ q: 'Que mange-t-on à la fête de la mi-automne ?', opts: ['Des gâteaux de lune', 'Des zongzi', 'Des nouilles'], a: 0 }, { q: 'Quelle couleur porte bonheur ?', opts: ['Le blanc', 'Le rouge', 'Le noir'], a: 1 }]
  },
  {
    id: 'zh-c4', cat: 'Société', title: 'La Chine connectée', icon: '📱',
    body: [
      'Le quotidien passe par les applications mobiles : messagerie, paiement par QR code, livraison. Le paiement mobile est souvent plus courant que les espèces dans les grandes villes.',
      'L\u2019argot internet s\u2019appuie sur les nombres et les sons : <b>666</b> (liù liù liù, « trop fort », car 溜 liù = habile), <b>520</b> (wǔ èr líng ≈ 我爱你, « je t\u2019aime ») — le 20 mai est devenu une fête des amoureux.',
      '<b>加油</b> (jiāyóu, « remets de l\u2019essence ! ») sert à encourager : en sport, avant un examen, dans les dramas.'
    ],
    reading: [{ t: '加油 ！', fr: 'Courage !' }, { t: '我 爱 你 。', fr: 'Je t\u2019aime.' }],
    vocab: ['jiayou', 'ai4'],
    quiz: [{ q: 'Que signifie 520 en argot internet ?', opts: ['Je t\u2019aime', 'Bravo', 'Au revoir'], a: 0 }, { q: '加油 sert à…', opts: ['Encourager', 'S\u2019excuser', 'Commander'], a: 0 }]
  }
];

const placement = [
  { q: 'Écoute : quel ton entends-tu ?', say: '妈', opts: ['1er ton (haut, plat)', '2e ton (montant)', '3e ton (descend-monte)', '4e ton (descendant)'], a: 0, lvl: 0, skill: 'listening', mark: ['ma1'] },
  { q: 'Écoute : quel ton entends-tu ?', say: '骂', opts: ['1er ton', '2e ton', '3e ton', '4e ton'], a: 3, lvl: 0, skill: 'listening', mark: ['ma4'] },
  { q: 'Que signifie 人 ?', opts: ['arbre', 'personne', 'bouche', 'grand'], a: 1, lvl: 0, skill: 'reading', mark: ['ren'] },
  { q: 'Que signifie 你好 ?', opts: ['merci', 'au revoir', 'bonjour', 'pardon'], a: 2, lvl: 0, skill: 'reading', mark: ['nihao'] },
  { q: 'Quel est le pinyin de 谢谢 ?', opts: ['xièxie', 'zàijiàn', 'duìbuqǐ', 'nǐ hǎo'], a: 0, lvl: 1, skill: 'reading', mark: ['xiexie'] },
  { q: 'Complète : 我___学生。(je suis étudiant)', opts: ['是', '很', '有', '吗'], a: 0, lvl: 1, skill: 'writing', mark: ['shi4'] },
  { q: 'Complète : 她___漂亮。', opts: ['是', '很', '的', '吗'], a: 1, lvl: 1, skill: 'writing', mark: ['hen'] },
  { q: 'Écoute : que veut dire cette phrase ?', say: '多少钱', opts: ['Combien ça coûte ?', 'Où es-tu ?', 'Qui est-ce ?', 'Tu vas bien ?'], a: 0, lvl: 1, skill: 'listening', mark: ['duoshao', 'qian'] },
  { q: 'Comment dit-on « deux personnes » ?', opts: ['二个人', '两个人', '二人个', '两人'], a: 1, lvl: 1, skill: 'writing', mark: ['liang', 'ge'] },
  { q: 'Quelle est la négation de 有 ?', opts: ['不有', '没有', '别有', '不是'], a: 1, lvl: 1, skill: 'writing', mark: ['meiyou'] },
  { q: 'Que signifie « 我想你 » ?', opts: ['Tu me manques', 'Je veux un café', 'Je ne sais pas', 'Je t\u2019attends'], a: 0, lvl: 2, skill: 'reading', mark: ['xiang'] },
  { q: 'Dans un drama, une servante dit « 奴婢知道了 ». Cela signifie…', opts: ['Votre servante a compris', 'Je ne sais rien', 'Laissez-moi partir', 'Insolence !'], a: 0, lvl: 2, skill: 'reading', mark: ['nubi', 'zhidao'] }
];

export default { code: 'zh', vocab, units, scenes, travel, culture, placement };
