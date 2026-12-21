// Fiches culture & histoire supplémentaires : courtes, une idée par fiche, pour apprendre sans être submergé.
// `extend` ajoute des paragraphes à une fiche existante.
const C = (id, cat, title, icon, body, quiz) => ({ id, cat, title, icon, body, reading: [], vocab: [], quiz });
const Q = (q, opts, a) => ({ q, opts, a });

export const more = {
  ko: [
    C('ko-c8', 'Géographie', 'La DMZ, frontière devenue sanctuaire', '🦢', [
      'La <b>zone démilitarisée</b> (DMZ, 비무장지대) sépare les deux Corées depuis l’armistice de 1953 : une bande d’environ 4 km de large sur près de 250 km, l’une des frontières les plus surveillées au monde.',
      'Paradoxe : comme personne n’y vit ni n’y construit depuis plus de 70 ans, elle est devenue un <b>refuge naturel</b> exceptionnel. On y observe des espèces menacées comme la <b>grue de Mandchourie</b> (두루미) et le <b>cerf d’eau</b> (고라니), surnommé « cerf vampire » à cause de ses canines.'
    ], [Q('Pourquoi la DMZ est-elle devenue une réserve naturelle ?', ['Parce qu’on y a planté des forêts', 'Parce que personne n’y vit ni n’y construit depuis 70 ans', 'Parce que c’est un parc national depuis 1900'], 1)]),
    C('ko-c9', 'Géographie', 'Quatre saisons, mousson et fuseau horaire', '🌸', [
      '<b>Des saisons très marquées.</b> L’hiver est sec et glacial, avec des vents venus de Sibérie : Séoul descend facilement sous −10 °C. L’été est chaud et humide, avec la saison des pluies, le <b>jangma</b> (장마), de fin juin à fin juillet.',
      'Le <b>printemps</b> et l’<b>automne</b> sont les saisons préférées : cerisiers en fleurs (벚꽃) en avril, érables rouges (단풍) en octobre. Les dramas adorent ces décors.',
      '<b>L’heure.</b> Les deux Corées partagent aujourd’hui le fuseau horaire du Japon (UTC+9). Ce n’était pas le cas entre 2015 et 2018 : la Corée du Nord avait reculé son heure de 30 minutes, avant de revenir à l’heure du Sud.'
    ], [Q('Comment s’appelle la saison des pluies en Corée ?', ['Jangma', 'Hanok', 'Chuseok'], 0), Q('Entre 2015 et 2018, la Corée du Nord…', ['avait avancé son heure d’1 h', 'avait reculé son heure de 30 min', 'n’utilisait pas d’heure officielle'], 1)]),
    C('ko-c10', 'Histoire', 'Trois royaumes rivaux', '⚔️', [
      '<b>Goguryeo</b> (고구려), au nord, était une puissance militaire redoutable qui s’étendait jusqu’en Mandchourie.',
      '<b>Baekje</b> (백제), au sud-ouest, était raffiné et tourné vers la mer : il a transmis au Japon l’écriture chinoise, le bouddhisme et des artisans.',
      '<b>Silla</b> (신라), au sud-est, finit par l’emporter et unifie la majeure partie de la péninsule en 676. Sa capitale, <b>Gyeongju</b>, est surnommée le « musée sans murs » pour ses tombeaux royaux, son observatoire (Cheomseongdae) et ses temples.',
      'C’est sous Silla qu’apparaissent les <b>Hwarang</b> (화랑, « jeunes hommes fleurs ») : une élite de jeunes nobles formés aux arts martiaux, à la poésie et à la morale.'
    ], [Q('Quel royaume a unifié la péninsule ?', ['Goguryeo', 'Baekje', 'Silla'], 2), Q('Que sont les Hwarang ?', ['Des moines bouddhistes', 'Une élite de jeunes guerriers-poètes', 'Des marchands de Baekje'], 1)]),
    C('ko-c11', 'Histoire', 'Goryeo : céladons et Jikji', '🏺', [
      'La dynastie <b>Goryeo</b> (고려, 918-1392) a donné au pays son nom occidental, « Corée ». C’était une dynastie bouddhiste.',
      'Le <b>Jikji</b> (직지, 1377) est le <b>plus ancien livre conservé imprimé avec des caractères métalliques mobiles</b>, environ 78 ans avant la Bible de Gutenberg. L’unique exemplaire connu est aujourd’hui à la Bibliothèque nationale de France, à Paris.',
      'Goryeo est aussi célèbre pour ses <b>céladons</b> (청자), des céramiques d’un vert-bleu inimitable, souvent incrustées de motifs de grues et de nuages.'
    ], [Q('Où se trouve aujourd’hui le seul exemplaire connu du Jikji ?', ['À Séoul', 'À Paris', 'À Tokyo'], 1), Q('Le Jikji est le plus ancien livre conservé imprimé…', ['à la main', 'avec des caractères métalliques mobiles', 'sur bois gravé'], 1)]),
    C('ko-c12', 'Histoire', 'Joseon : yangban, concours et hanbok', '🏯', [
      'Sous <b>Joseon</b> (1392-1910), le néo-confucianisme organise toute la société. En haut, les <b>yangban</b> (양반), aristocratie de lettrés et de militaires, qui gouvernaient après avoir réussi le redoutable concours d’État, le <b>gwageo</b> (과거).',
      'Puis venaient les roturiers et, tout en bas, les <b>cheonmin</b> (천민) : esclaves, bouchers, gisaeng (artistes de cour)… Cette hiérarchie explique encore en partie l’importance accordée aujourd’hui aux diplômes, à la hiérarchie et au respect des aînés.',
      'La vie de cour, comme au palais de <b>Gyeongbokgung</b> (경복궁) à Séoul, était codifiée à l’extrême. Les couleurs et les motifs du <b>hanbok</b> (한복) indiquaient le statut social, l’âge, et si l’on était marié ou non.'
    ], [Q('Comment s’appelle le concours d’État de Joseon ?', ['Gwageo', 'Hwarang', 'Hangeul'], 0), Q('Qui étaient les yangban ?', ['Des paysans', 'L’aristocratie de lettrés et de militaires', 'Des artistes de cour'], 1)]),
    C('ko-c13', 'Histoire', 'L’amiral Yi Sun-sin et les bateaux-tortues', '🐢', [
      'De 1592 à 1598, le Japon envahit la Corée : c’est la guerre d’<b>Imjin</b> (임진왜란).',
      'L’amiral <b>Yi Sun-sin</b> (이순신) devient un héros national. Ses <b>geobukseon</b> (거북선, « bateaux-tortues ») étaient des navires couverts d’un toit hérissé de pointes en fer, très difficiles à aborder.',
      'Selon la tradition, il ne perdit aucune bataille navale. À <b>Myeongnyang</b> (1597), avec seulement 13 navires, il repoussa une flotte japonaise de plus de 130 bateaux. Sa statue domine la place Gwanghwamun, à Séoul.'
    ], [Q('Que sont les geobukseon ?', ['Des forteresses', 'Des bateaux-tortues', 'Des canons'], 1)]),
    C('ko-c14', 'Société', 'Jondaetmal et banmal', '🗣️', [
      'Le coréen change selon la relation. Le <b>jondaetmal</b> (존댓말) est la langue polie, avec des terminaisons comme -요 ou -습니다. Le <b>banmal</b> (반말) est la langue familière, entre amis proches ou envers quelqu’un de plus jeune.',
      'Passer au banmal est une vraie étape dans une relation. On ne le fait jamais sans se le demander : « 말 놓을까요? » (on se tutoie ?). Les dramas adorent cette scène.',
      '<b>Pourquoi on demande l’âge tout de suite.</b> En Corée, c’est souvent la première question après le prénom : sans savoir qui est né avant qui, impossible de choisir le niveau de politesse ni l’appellation (언니, 오빠, 형, 누나, 선배…).'
    ], [Q('Qu’est-ce que le banmal ?', ['La langue polie', 'La langue familière', 'Un dialecte du sud'], 1), Q('Pourquoi demande-t-on l’âge dès la première rencontre ?', ['Par curiosité', 'Pour choisir le niveau de politesse', 'C’est obligatoire par la loi'], 1)]),
    C('ko-c15', 'Société', 'Les deux mains, la cuillère et les plats partagés', '🥢', [
      '<b>Deux mains.</b> Face à un aîné ou un inconnu, on donne et on reçoit tout à deux mains : un cadeau, de l’argent, une carte de visite, une assiette. Si on n’utilise qu’une main, on soutient son avant-bras droit avec la main gauche.',
      '<b>Les plats partagés.</b> Beaucoup de plats sont posés au milieu de la table et partagés directement avec ses baguettes, avec de petits accompagnements, les <b>banchan</b> (반찬).',
      '<b>Baguettes et cuillère.</b> Les baguettes servent aux banchan, la cuillère au riz et à la soupe. Au Japon, au contraire, on boit la soupe au bol et on ne prend pas le riz à la cuillère.'
    ], [Q('Avec quoi mange-t-on le riz en Corée ?', ['Les baguettes', 'La cuillère', 'Les doigts'], 1), Q('Que sont les banchan ?', ['Des desserts', 'Des petits accompagnements partagés', 'Des boissons'], 1)]),
    C('ko-c16', 'Culture populaire', 'La Hallyu, une stratégie nationale', '🚀', [
      'Le succès mondial de la culture coréenne n’est pas un hasard. Après la <b>crise financière asiatique de 1997</b>, le gouvernement sud-coréen a fortement soutenu les industries culturelles (cinéma, musique, dramas, jeux vidéo) pour relancer l’économie et exporter l’image du pays : c’est du <b>soft power</b>.',
      '<b>Le Konglish.</b> Des mots anglais réinventés : <b>화이팅</b> (« fighting ! », courage !), <b>스킨십</b> (skinship, contact physique affectueux), <b>사이다</b> (« cider » : un moment satisfaisant où le méchant est remis à sa place), <b>핸드폰</b> (handphone, téléphone portable).'
    ], [Q('Que veut dire 사이다 (« cider ») dans un drama ?', ['Une boisson gazeuse uniquement', 'Un moment satisfaisant où le méchant est remis à sa place', 'Une scène de baiser'], 1), Q('Après quelle crise la Corée a-t-elle misé sur la culture ?', ['La crise de 1929', 'La crise asiatique de 1997', 'La crise de 2008'], 1)]),
    C('ko-c17', 'Culture populaire', 'Jeong et han : deux émotions intraduisibles', '💞', [
      'Le <b>jeong</b> (정) est un attachement profond qui se tisse avec le temps : entre amis, en famille, avec des voisins, même avec un rival. C’est ce qui fait qu’on partage, qu’on prend soin des autres sans compter.',
      'Le <b>han</b> (한) est un mélange de tristesse, de regret, de rancœur et de résilience face à l’injustice. On le dit omniprésent dans les ballades, les OST et le cinéma coréens.',
      'Quand une scène de drama te serre le cœur sans que tu saches pourquoi, il y a souvent un peu des deux.'
    ], [Q('Le jeong désigne…', ['un attachement qui se tisse avec le temps', 'la colère', 'un plat de fête'], 0)])
  ],
  zh: [
    C('zh-c5', 'Société', 'WeChat, la « super-app »', '📱', [
      'En Chine, on n’installe pas une application par besoin. <b>WeChat</b> (微信, Wēixìn) réunit messagerie, réseau social, paiement, taxi, rendez-vous médicaux, billets de train et démarches administratives.',
      'On paie presque tout en scannant un <b>QR code</b>, même chez un vendeur de rue. Le vocabulaire utile : 扫码 (sǎo mǎ, scanner le code), 付款 (fùkuǎn, payer).'
    ], [Q('Que veut dire 微信 ?', ['Weibo', 'WeChat', 'Alipay'], 1)]),
    C('zh-c6', 'Société', 'Un Internet à part', '🌐', [
      'Google, YouTube, Instagram, WhatsApp et la version internationale de TikTok ne sont pas accessibles en Chine sans VPN. Le pays a son propre écosystème.',
      '<b>Douyin</b> (抖音) est la version chinoise de TikTok. <b>Xiaohongshu</b> (小红书, « petit livre rouge », RedNote) mélange Instagram et Pinterest, très utilisé pour les avis et les tutos. <b>Bilibili</b> (哔哩哔哩) ressemble à YouTube, orienté pop culture et anime, avec des commentaires qui défilent sur la vidéo. <b>Baidu</b> (百度) est le moteur de recherche.'
    ], [Q('Quel est l’équivalent chinois de TikTok ?', ['Douyin', 'Baidu', 'Bilibili'], 0)]),
    C('zh-c7', 'Société', 'Enveloppes rouges et Double 11', '🧧', [
      'Au Nouvel An ou aux mariages, on offre de l’argent dans une <b>enveloppe rouge</b>, le <b>hóngbāo</b> (红包). Aujourd’hui, on l’envoie aussi sur WeChat. Dans les groupes d’amis, on lance des enveloppes « aléatoires » : chacun clique et reçoit un montant tiré au sort.',
      'Le e-commerce (Taobao, JD.com) est très rapide : dans les grandes villes, une commande peut arriver en moins d’une heure, et les livreurs déposent souvent les colis dans des casiers en bas des immeubles.',
      'Le <b>11 novembre</b> (11/11, 双十一), à l’origine la « fête des célibataires » (les quatre 1), est devenu le plus grand événement de shopping en ligne au monde.'
    ], [Q('Que signifie 红包 ?', ['Enveloppe rouge', 'Lanterne', 'Nouvel An'], 0), Q('Pourquoi le 11/11 était-il la fête des célibataires ?', ['À cause des quatre « 1 »', 'C’est la fin de l’automne', 'C’est un jour de deuil'], 0)]),
    C('zh-c8', 'Dynasties', 'Le Mandat du Ciel', '☁️', [
      'Le <b>Mandat du Ciel</b> (天命, tiānmìng) explique le cycle des dynasties. Un empereur ne régnait légitimement que s’il gouvernait avec justice.',
      'Famines, inondations ou révoltes à répétition étaient vues comme le signe qu’il avait <b>perdu le Mandat</b>. Le renverser devenait alors légitime, et une nouvelle dynastie pouvait naître. Les dramas historiques jouent souvent sur cette idée.'
    ], [Q('Que se passe-t-il quand un empereur perd le Mandat du Ciel ?', ['Il devient dieu', 'Le renverser devient légitime', 'Il doit changer de nom'], 1)]),
    C('zh-c9', 'Dynasties', 'Wu Zetian, la seule impératrice', '👑', [
      'Sous la dynastie <b>Tang</b>, une époque relativement ouverte pour les femmes de l’élite, <b>Wu Zetian</b> (武则天) passe du rang de concubine à celui d’impératrice.',
      'De <b>690 à 705</b>, elle règne en son propre nom comme « empereur », et fonde même sa dynastie, les Zhou. C’est la seule femme de l’histoire chinoise à l’avoir fait.'
    ], [Q('Sous quelle dynastie a vécu Wu Zetian ?', ['Han', 'Tang', 'Qing'], 1)]),
    C('zh-c10', 'Dynasties', 'La Grande Muraille et la natte des Qing', '🧱', [
      '<b>La Grande Muraille</b> (长城) n’a pas été construite d’un coup. Qin Shi Huang a relié d’anciens murs en terre pour se protéger des nomades du Nord. Mais les sections de brique et de pierre qu’on voit sur les photos datent surtout de la dynastie <b>Ming</b> (1368-1644).',
      '<b>La natte des Qing.</b> Dans les dramas de la dynastie Qing (les Mandchous), les hommes ont le front rasé et une longue natte. Ce n’était pas une mode : les Mandchous l’ont imposée aux Han comme signe de soumission, d’où le dicton « garde tes cheveux et perds ta tête, ou garde ta tête et perds tes cheveux » (留头不留发，留发不留头).'
    ], [Q('De quelle dynastie datent la plupart des sections en pierre de la Muraille ?', ['Qin', 'Ming', 'Tang'], 1)])
  ],
  ja: [
    C('ja-c5', 'Histoire', 'Heian : l’écriture des femmes', '🖌️', [
      'À l’époque de <b>Heian</b> (794-1185), le chinois classique était la langue des hommes, de l’administration et des moines. On n’attendait pas des femmes de la cour qu’elles l’écrivent : Murasaki Shikibu le connaissait, mais le cachait.',
      'Les femmes ont donc écrit en japonais avec les <b>hiragana</b>, qu’on surnommait <b>onnade</b> (女手, « la main de femme »).',
      'C’est ainsi qu’est né <b>Le Dit du Genji</b> (源氏物語) de Murasaki Shikibu, souvent considéré comme l’un des tout premiers romans psychologiques au monde, et les <b>Notes de chevet</b> de Sei Shōnagon.'
    ], [Q('Comment surnommait-on les hiragana ?', ['La main de femme', 'L’écriture des moines', 'Les lettres du shogun'], 0)]),
    C('ja-c6', 'Histoire', 'Empereur et shogun', '⛩️', [
      'Pendant près de 700 ans, de Kamakura à Edo, ce n’est pas l’<b>empereur</b> qui gouverne le Japon, mais le <b>shogun</b> (将軍), le chef militaire.',
      'L’empereur vit à Kyoto, figure sacrée et symbolique. En <b>1868</b>, la restauration de Meiji lui rend le pouvoir, et il s’installe à Edo, rebaptisée <b>Tokyo</b> (東京, « capitale de l’Est »).'
    ], [Q('Qui gouvernait réellement le Japon de Kamakura à Edo ?', ['L’empereur', 'Le shogun', 'Les moines'], 1)]),
    C('ja-c7', 'Histoire', 'Le pays fermé et le mot « manga »', '🌊', [
      'Pendant l’époque d’<b>Edo</b>, le Japon limite très fortement les contacts avec l’étranger : c’est le <b>sakoku</b> (鎖国, « pays enchaîné »). Une culture très originale s’y développe : kabuki, estampes, romans populaires.',
      'Hokusai, l’auteur de <b>La Grande Vague de Kanagawa</b>, publie à partir de 1814 des carnets de croquis intitulés <b>Hokusai Manga</b>. Le mot existait déjà, mais c’est lui qui l’a rendu célèbre. 漫画 signifie à peu près « dessins libres, au fil du pinceau ».'
    ], [Q('Que veut dire sakoku ?', ['Pays fermé', 'Grande vague', 'Ville de l’Est'], 0)]),
    C('ja-c8', 'Société', 'Les ères impériales : Reiwa', '📅', [
      'Au Japon, on compte encore les années en <b>ères impériales</b>, sur les formulaires, les billets de train ou les permis de conduire.',
      'L’ère actuelle est <b>Reiwa</b> (令和, « belle harmonie »). L’an 1 de Reiwa est 2019, donc <b>2026 = Reiwa 8</b> (令和8年, Reiwa hachi-nen).',
      'Pour la première fois, le nom a été tiré d’un recueil de poésie japonaise, le <b>Man’yōshū</b> (VIIIe siècle), et non d’un classique chinois.'
    ], [Q('Quelle année de Reiwa est 2026 ?', ['Reiwa 6', 'Reiwa 8', 'Reiwa 10'], 1), Q('D’où vient le nom Reiwa ?', ['D’un classique chinois', 'Du Man’yōshū, poésie japonaise', 'D’un manga'], 1)]),
    C('ja-c9', 'Littérature', 'Du waka au haïku', '🍁', [
      'Avant le haïku, il y avait le <b>tanka</b> (短歌) : 5-7-5-7-7, soit 31 mores. À la cour de Heian, on s’envoyait des tanka pour déclarer sa flamme ou montrer son esprit. Un poème raté pouvait ruiner une histoire d’amour !',
      'Le haïku garde un <b>kigo</b> (季語), un mot de saison très codifié, recensé dans des dictionnaires appelés <b>saijiki</b>. 桜 (sakura, cerisier) = printemps, 蝉 (semi, cigale) = été, 紅葉 (momiji, érable rouge) = automne, 雪 (yuki, neige) = hiver.',
      'Dans le haïku de Bashō sur le vieil étang, c’est 蛙 (kawazu, la grenouille) qui indique le printemps.'
    ], [Q('Combien de mores compte un tanka ?', ['17', '31', '50'], 1), Q('Quel kigo évoque l’automne ?', ['桜', '紅葉', '雪'], 1)]),
    C('ja-c10', 'Littérature', 'Lire de haut en bas, et mono no aware', '📖', [
      'Romans, journaux et mangas se lisent traditionnellement <b>de haut en bas et de droite à gauche</b>. Un manga japonais s’ouvre donc « à l’envers » pour un lecteur français.',
      'Les petits kana posés à côté des kanji pour en donner la lecture s’appellent les <b>furigana</b> : très pratiques quand on apprend (l’app les affiche aussi).',
      'Le <b>mono no aware</b> (物の哀れ) est une douce mélancolie devant ce qui passe : les cerisiers sont si beaux justement parce qu’ils ne durent que quelques jours. On le retrouve des poèmes anciens jusqu’aux animes.'
    ], [Q('Que sont les furigana ?', ['Des signes de ponctuation', 'De petits kana qui donnent la lecture des kanji', 'Des kanji anciens'], 1)]),
    C('ja-c11', 'Littérature', 'Quatre auteurs modernes', '📚', [
      '<b>Natsume Sōseki</b> : <i>Je suis un chat</i> (1905), la société de Meiji vue par un chat ironique.',
      '<b>Osamu Dazai</b> : <i>La Déchéance d’un homme</i> (1948), un classique sur le mal-être, très lu par les jeunes Japonais.',
      '<b>Haruki Murakami</b> : <i>Kafka sur le rivage</i>, entre réalisme et rêve. <b>Banana Yoshimoto</b> : <i>Kitchen</i>, sur le deuil et la tendresse, court et facile à lire.'
    ], [Q('Qui a écrit « Je suis un chat » ?', ['Natsume Sōseki', 'Haruki Murakami', 'Bashō'], 0)]),
    C('ja-c12', 'Manga & anime', 'D’où viennent les mots manga et anime ?', '✏️', [
      '<b>Manga</b> (漫画) : 漫 (libre, au fil de l’inspiration) + 画 (image). Hokusai l’a popularisé au XIXe siècle. Le manga moderne naît après 1945 avec <b>Osamu Tezuka</b> (<i>Astro Boy</i>), qui invente un découpage des cases inspiré du cinéma.',
      '<b>Anime</b> (アニメ) : abréviation de l’anglais animation (アニメーション). Au Japon, le mot désigne tous les dessins animés, Disney compris. En Occident, il désigne l’animation japonaise.'
    ], [Q('Qui est considéré comme le père du manga moderne ?', ['Hokusai', 'Osamu Tezuka', 'Hayao Miyazaki'], 1)]),
    C('ja-c13', 'Manga & anime', 'Shōnen, shōjo, seinen, josei', '🎯', [
      'Les mangas paraissent d’abord par chapitres dans des magazines. Ces quatre mots ne sont pas des genres, mais des <b>publics</b>.',
      '<b>Shōnen</b> (少年, garçons ados) : action, amitié, dépassement de soi. Ex. <i>Rave Master</i> et <i>Fairy Tail</i>, tous deux de Hiro Mashima.',
      '<b>Shōjo</b> (少女, filles ados) : émotions, romance, magie et transformations. Ex. <i>Tokyo Mew Mew</i> (Mew Mew Power), <i>Mermaid Melody</i>, <i>Kilari</i>.',
      '<b>Seinen</b> (青年, jeunes adultes) : thèmes plus mûrs. Ex. <i>Ah! My Goddess</i>, <i>Mahoromatic</i>, <i>Ikkitousen</i> (ce dernier pour public averti).',
      '<b>Josei</b> (女性, jeunes femmes et adultes) : vie réelle, amours, travail. Ex. <i>Paradise Kiss</i>, <i>Nodame Cantabile</i>, <i>Chihayafuru</i>. <i>Nana</i> d’Ai Yazawa, publié dans un magazine shōjo, est souvent rangé avec le josei pour ses thèmes adultes.'
    ], [Q('Shōnen, shōjo, seinen et josei désignent…', ['des genres', 'des publics cibles', 'des studios'], 1), Q('Pour quel public est le shōjo ?', ['Les garçons ados', 'Les filles ados', 'Les adultes'], 1)]),
    C('ja-c14', 'Manga & anime', 'Le Studio Ghibli', '🌳', [
      'Fondé en 1985 par <b>Hayao Miyazaki</b>, <b>Isao Takahata</b> et le producteur <b>Toshio Suzuki</b>. Sa signature : une animation surtout dessinée à la main, la nature, le vent, des repas appétissants, des héroïnes fortes et des « méchants » qui ont leurs raisons.',
      '<i>Mon voisin Totoro</i> (1988) · <i>Le Tombeau des lucioles</i> (1988, Takahata), bouleversant sur la guerre · <i>Princesse Mononoke</i> (1997) · <i>Le Voyage de Chihiro</i> (2001), Oscar du meilleur film d’animation · <i>Le Château ambulant</i> (2004).'
    ], [Q('Quel film Ghibli a reçu l’Oscar du meilleur film d’animation ?', ['Totoro', 'Le Voyage de Chihiro', 'Ponyo'], 1)]),
    C('ja-c15', 'Manga & anime', 'Mangaka : un métier de passion', '🖋️', [
      'Un <b>mangaka</b> (漫画家 : manga + 家, « spécialiste ») publié dans un hebdomadaire comme le <i>Weekly Shōnen Jump</i> livre environ <b>19 pages par semaine</b>. Nuits courtes, douleurs au dos et au poignet, et pression des sondages de lecteurs : une série peu populaire peut être arrêtée brutalement.',
      'Il n’est jamais seul : des <b>assistants</b> font les décors, les trames, les foules, l’encrage, et un <b>éditeur</b> (担当, tantō) relit les brouillons (ネーム, name), conseille et surveille les délais.',
      '<b>Qui fait quoi ?</b> 原作者 (gensakusha) : le scénariste · 作画 (sakuga) : le dessin (souvent le mangaka fait les deux) · 監督 (kantoku) : le réalisateur de l’anime · 声優 (seiyū) : les comédiens de doublage, de vraies stars au Japon.'
    ], [Q('Combien de pages par semaine pour un mangaka d’hebdomadaire ?', ['Environ 5', 'Environ 19', 'Environ 60'], 1), Q('Que fait le 監督 (kantoku) ?', ['Il dessine les décors', 'Il réalise l’anime', 'Il double les voix'], 1)])
  ],
  ar: [
    C('ar-c10', 'Langue', 'Arabe et musulman : deux choses différentes', '🧭', [
      'Être <b>arabe</b> est une identité culturelle et linguistique, pas une religion. Il existe des millions d’Arabes chrétiens, ainsi que des druzes et d’autres communautés.',
      'À l’inverse, la plupart des <b>musulmans</b> du monde ne sont pas arabes : les pays qui comptent le plus de musulmans sont l’<b>Indonésie</b>, le <b>Pakistan</b> et l’<b>Inde</b>.'
    ], [Q('Quel pays compte le plus de musulmans ?', ['L’Arabie saoudite', 'L’Indonésie', 'L’Égypte'], 1)]),
    C('ar-c11', 'Langue', 'Fusha et dialectes', '🎙️', [
      'Personne ne parle vraiment l’<b>arabe littéraire</b> (الفصحى, fuṣḥā) dans la rue : c’est la langue des livres, des médias et des discours officiels. Au quotidien, chaque pays a son dialecte, la <b>dārija</b> au Maghreb, l’<b>ʿāmmiyya</b> au Machrek. C’est la <b>diglossie</b>.',
      'Un Marocain et un Irakien peuvent avoir du mal à se comprendre en dialecte. Ils passent alors par l’arabe littéraire… ou par l’égyptien.',
      'Pendant des décennies, l’Égypte a été le « Hollywood » du monde arabe : films, séries et chansons ont rendu le <b>dialecte égyptien</b> compréhensible presque partout.'
    ], [Q('Comment s’appelle l’arabe littéraire ?', ['Dārija', 'Fuṣḥā', 'ʿĀmmiyya'], 1), Q('Quel dialecte est compris presque partout grâce au cinéma ?', ['Le marocain', 'L’égyptien', 'L’irakien'], 1)]),
    C('ar-c12', 'Langue', 'Tu connais déjà des mots arabes', '🍬', [
      'Le français a emprunté plusieurs centaines de mots à l’arabe, souvent par l’espagnol, l’italien ou le latin des savants.',
      '<b>algèbre</b> ← الجبر (al-jabr) · <b>zéro</b> et <b>chiffre</b> ← صفر (ṣifr, « vide ») · <b>café</b> ← قهوة (qahwa) · <b>sucre</b> ← سكر (sukkar) · <b>sirop</b> ← شراب (sharāb, « boisson ») · <b>coton</b> ← قطن (quṭn) · <b>matelas</b> ← مطرح (maṭraḥ) · <b>amiral</b> ← أمير (amīr, « chef ») · <b>hasard</b> ← الزهر (az-zahr, « le dé ») · <b>alchimie</b> ← الكيمياء (al-kīmiyāʾ).',
      'Rassurant pour débuter : tu reconnais déjà une partie du vocabulaire !'
    ], [Q('D’où vient le mot « zéro » ?', ['De صفر (ṣifr)', 'De سكر (sukkar)', 'De قطن (quṭn)'], 0), Q('« Hasard » vient d’un mot arabe qui veut dire…', ['la chance', 'le dé', 'le vent'], 1)]),
    C('ar-c13', 'Écriture', 'La magie des racines', '🌱', [
      'Presque tous les mots arabes se construisent sur une <b>racine de trois consonnes</b> qui porte un sens général.',
      'Avec <b>K-T-B</b> (ك ت ب, « écrire ») : كِتَاب (kitāb, livre), كَاتِب (kātib, écrivain), مَكْتَب (maktab, bureau), مَكْتَبَة (maktaba, bibliothèque), كَتَبَ (kataba, il a écrit).',
      'Avec <b>D-R-S</b> (« étudier ») : دَرْس (dars, leçon), مَدْرَسَة (madrasa, école), مُدَرِّس (mudarris, professeur). Repérer la racine aide à deviner le sens d’un mot nouveau.'
    ], [Q('Que veut dire مكتبة (maktaba) ?', ['Écrivain', 'Bibliothèque', 'Livre'], 1)]),
    C('ar-c14', 'Écriture', 'Un abjad, et deux sortes de chiffres', '🔢', [
      'L’arabe est un <b>abjad</b> : on écrit les consonnes et les voyelles longues. Les voyelles courtes (les petits signes au-dessus et au-dessous des lettres, les ḥarakāt) apparaissent dans le Coran et les livres pour apprendre, mais disparaissent dans les journaux et les messages.',
      'Les chiffres que nous appelons « arabes » (1, 2, 3) sont utilisés au <b>Maghreb</b>. En <b>Égypte</b>, au <b>Levant</b> et dans le <b>Golfe</b>, on utilise souvent les chiffres indo-arabes : ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩.'
    ], [Q('Où utilise-t-on surtout les chiffres ١ ٢ ٣ ?', ['Au Maroc', 'En Égypte et dans le Golfe', 'En France'], 1), Q('Dans un journal arabe, les voyelles courtes…', ['sont toujours écrites', 'sont le plus souvent absentes', 'sont écrites en rouge'], 1)]),
    C('ar-c15', 'Traditions', 'Main droite, insistance et rapport au temps', '🤝', [
      '<b>L’hospitalité</b> (الكرم, al-karam) : refuser un thé ou un café peut être mal pris. À table, l’hôte insiste pour resservir ; souvent, par politesse, on refuse une première fois avant d’accepter.',
      '<b>La main droite</b> : on mange, on donne et on reçoit de la main droite, par tradition et par respect. Pour les musulmans, c’est aussi une pratique enseignée par le Prophète ﷺ.',
      '<b>Le temps</b> : dans beaucoup de pays arabes, la ponctualité est plus souple qu’en Europe du Nord. Un rendez-vous « à 14 h » peut vouloir dire « dans l’après-midi ».'
    ], [Q('Avec quelle main mange-t-on par tradition ?', ['La gauche', 'La droite', 'Les deux'], 1)]),
    C('ar-c16', 'Histoire', 'L’âge d’or et la Maison de la Sagesse', '🔭', [
      'Du VIIIe au XIIIe siècle, Bagdad abrite la <b>Maison de la Sagesse</b> (بيت الحكمة, Bayt al-Ḥikma). Des savants de toutes origines y traduisent les textes grecs, persans et indiens, et font avancer les sciences.',
      '<b>Al-Khwārizmī</b> écrit le traité qui donne son nom à l’<b>algèbre</b> (al-jabr) ; son propre nom a donné le mot « algorithme ». <b>Ibn al-Haytham</b> pose des bases de l’optique moderne. En médecine, les ouvrages écrits en arabe sont enseignés en Europe pendant des siècles.'
    ], [Q('Quel mot vient du nom d’al-Khwārizmī ?', ['Alchimie', 'Algorithme', 'Amiral'], 1)]),
    C('ar-c17', 'Histoire', 'Al Quaraouiyine et le nom des étoiles', '✨', [
      'L’université <b>Al Quaraouiyine</b> (جامعة القرويين), à Fès, est considérée comme la plus ancienne université encore en activité. Elle a été fondée en <b>859</b> par une femme, <b>Fāṭima al-Fihriyya</b>.',
      'Beaucoup d’étoiles brillantes portent encore un nom arabe : <b>Aldébaran</b> (الدبران, « celle qui suit »), <b>Altaïr</b> (الطائر, « celui qui vole »), <b>Véga</b> (الواقع, « qui tombe »), <b>Deneb</b> (ذنب, « la queue »), <b>Bételgeuse</b> (de يد الجوزاء, « la main d’al-Jawzāʾ »).'
    ], [Q('Qui a fondé l’université Al Quaraouiyine ?', ['Un calife', 'Fāṭima al-Fihriyya', 'Ibn Battûta'], 1), Q('Que veut dire Altaïr ?', ['Celui qui vole', 'La queue', 'La main'], 0)]),
    C('ar-c18', 'Géographie', 'Pas que du désert', '🏔️', [
      'Le <b>Liban</b> a des stations de ski. Le <b>Maroc</b> a les sommets enneigés de l’Atlas et des plages de surf. L’<b>Irak</b>, l’ancienne Mésopotamie, est l’un des berceaux de l’agriculture et de l’écriture. Les <b>Comores</b> sont des îles tropicales de l’océan Indien.',
      'Le monde arabe abrite aussi d’autres peuples et langues bien vivants : les <b>Amazighs</b> (Berbères) au Maghreb, dont la langue est officielle au Maroc et en Algérie, ou les <b>Kurdes</b> au Moyen-Orient.'
    ], [Q('Dans quel pays arabe peut-on faire du ski ?', ['Le Liban', 'Le Qatar', 'Les Comores'], 0), Q('Comment s’appellent les Berbères dans leur langue ?', ['Les Amazighs', 'Les Kurdes', 'Les Nubiens'], 0)]),
    C('ar-p1', 'Littérature', 'Al-Khansāʾ, la poétesse', '🌙', [
      '<b>Al-Khansāʾ</b> (<bdi>الخَنْسَاء</bdi>, VIIe siècle) est la plus célèbre poétesse arabe. Elle est connue pour ses <b>élégies</b> (رِثَاء, <i>rithāʾ</i>), écrites pour pleurer ses frères Ṣakhr et Muʿāwiya. Elle a embrassé l\u2019islam et fait partie des Compagnons du Prophète ﷺ.',
      '<span class="verse" lang="ar" dir="rtl">وَإِنَّ صَخْرًا لَتَأْتَمُّ الهُدَاةُ بِهِ ... كَأَنَّهُ عَلَمٌ فِي رَأْسِهِ نَارُ</span>',
      '« Et Ṣakhr, même les guides le prennent pour modèle, comme une montagne au sommet de laquelle brûle un feu. » Le feu allumé en haut d\u2019une montagne guidait les voyageurs dans la nuit : son frère était pour elle un repère.'
    ], [{ q: 'Quel genre a rendu al-Khansāʾ célèbre ?', opts: ['L\u2019élégie (rithāʾ)', 'La comédie', 'Le roman'], a: 0 }, { q: 'Pour qui a-t-elle écrit ses poèmes les plus connus ?', opts: ['Ses frères', 'Un roi', 'Sa ville'], a: 0 }]),
    C('ar-p2', 'Littérature', 'Al-Mutanabbī, le plus cité', '⚔️', [
      '<b>Al-Mutanabbī</b> (<bdi>المُتَنَبِّي</bdi>, 915-965), né à Koufa en Irak, est souvent considéré comme le plus grand poète de langue arabe. Beaucoup de ses vers sont devenus des proverbes.',
      '<span class="verse" lang="ar" dir="rtl">الخَيْلُ وَاللَّيْلُ وَالبَيْدَاءُ تَعْرِفُنِي ... وَالسَّيْفُ وَالرُّمْحُ وَالقِرْطَاسُ وَالقَلَمُ</span>',
      '« Les chevaux, la nuit et le désert me connaissent, ainsi que l\u2019épée, la lance, le papier et la plume. »',
      '<span class="verse" lang="ar" dir="rtl">مَا كُلُّ مَا يَتَمَنَّى المَرْءُ يُدْرِكُهُ ... تَجْرِي الرِّيَاحُ بِمَا لَا تَشْتَهِي السُّفُنُ</span>',
      '« L\u2019homme n\u2019obtient pas tout ce qu\u2019il désire : les vents soufflent dans un sens que les navires ne souhaitent pas. » On le cite encore aujourd\u2019hui quand les choses ne se passent pas comme prévu.'
    ], [{ q: 'D\u2019où venait al-Mutanabbī ?', opts: ['De Koufa (Irak)', 'Du Caire', 'De Fès'], a: 0 }, { q: 'Dans le second vers, que font les vents ?', opts: ['Ils poussent les navires vers le port', 'Ils soufflent là où les navires ne le veulent pas', 'Ils s\u2019arrêtent'], a: 1 }]),
    C('ar-p3', 'Littérature', 'Aḥmad Shawqī, le prince des poètes', '👑', [
      '<b>Aḥmad Shawqī</b> (<bdi>أَحْمَد شَوْقِي</bdi>, 1868-1932), poète égyptien, a reçu en 1927 le titre de <b>« prince des poètes »</b> (أَمِير الشُّعَرَاء). Ses vers sur l\u2019éducation et la morale sont appris dans les écoles du monde arabe.',
      '<span class="verse" lang="ar" dir="rtl">قُمْ لِلْمُعَلِّمِ وَفِّهِ التَّبْجِيلَا ... كَادَ المُعَلِّمُ أَنْ يَكُونَ رَسُولَا</span>',
      '« Lève-toi pour le maître et rends-lui tout l\u2019honneur qu\u2019il mérite : le maître est presque un messager. »',
      '<span class="verse" lang="ar" dir="rtl">وَإِنَّمَا الأُمَمُ الأَخْلَاقُ مَا بَقِيَتْ ... فَإِنْ هُمُ ذَهَبَتْ أَخْلَاقُهُمْ ذَهَبُوا</span>',
      '« Les nations ne durent que tant que dure leur morale : si leur morale disparaît, elles disparaissent aussi. »'
    ], [{ q: 'Quel titre a reçu Aḥmad Shawqī ?', opts: ['Prince des poètes', 'Roi du désert', 'Père de la grammaire'], a: 0 }, { q: 'Selon son vers, à qui doit-on se lever ?', opts: ['Au maître (l\u2019enseignant)', 'Au roi', 'Au voisin'], a: 0 }]),
    C('ar-p4', 'Littérature', 'Livres à lire', '📚', [
      '<b>Le Prophète</b> de Khalil Gibran (1923) : 26 courts poèmes en prose sur l\u2019amour, le mariage, les enfants, l\u2019amitié, le travail… Gibran était libanais ; le livre, écrit en anglais, existe en français et en arabe (النَّبِيّ).',
      '<b>Les Mille et Une Nuits</b> (أَلْف لَيْلَة وَلَيْلَة) : Shéhérazade raconte chaque nuit une histoire pour sauver sa vie. Choisis une édition pour la jeunesse ou des contes choisis pour commencer.',
      'Pour la poésie classique, une anthologie bilingue (arabe-français) permet de lire les vers d\u2019al-Khansāʾ, d\u2019al-Mutanabbī ou de Shawqī avec la traduction en face.'
    ], [{ q: 'Qui a écrit « Le Prophète » (1923) ?', opts: ['Khalil Gibran', 'Aḥmad Shawqī', 'Al-Mutanabbī'], a: 0 }])
  ]
};

export const extend = {
  'ko-c2': ['Les lettrés étaient hostiles au projet : une écriture que tout le monde peut apprendre leur faisait perdre le monopole du savoir. Sejong voulait justement que les gens du peuple puissent lire, écrire et comprendre les lois.']
};
