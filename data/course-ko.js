// Cours expliqués — coréen. Chaque leçon : objectif, étapes courtes, exemples décortiqués, pièges, mini-quiz.
const S = (h, p) => ({ h, p });
export const course = {
  'ko-h1': {
    goal: 'lire les 8 voyelles de base et écrire tes premières syllabes (아, 오, 이…).',
    steps: [
      S('Le hangeul, un alphabet', '<p>Contrairement au chinois ou au japonais, le coréen s’écrit avec un <b>alphabet</b> : chaque lettre = un son. Il y en a seulement 24 de base. La différence avec le français : les lettres ne s’alignent pas, elles se <b>rangent dans des carrés</b> appelés blocs syllabiques. Un bloc = une syllabe.</p><p>Exemple : 한 (han) = ㅎ (h) + ㅏ (a) + ㄴ (n), rangés dans un seul carré.</p>'),
      S('Les voyelles sont faites de traits', '<p>Trois éléments de base : un trait <b>vertical</b> ㅣ, un trait <b>horizontal</b> ㅡ, et un <b>petit trait</b> qui se colle dessus. Le petit trait indique la direction :</p><table class="tbl"><tr><td>ㅏ</td><td>petit trait à droite</td><td><b>a</b></td></tr><tr><td>ㅓ</td><td>petit trait à gauche</td><td><b>eo</b> (un « o » très ouvert, bouche grande ouverte, comme dans « bol »)</td></tr><tr><td>ㅗ</td><td>petit trait en haut</td><td><b>o</b> (« o » fermé de « eau »)</td></tr><tr><td>ㅜ</td><td>petit trait en bas</td><td><b>u</b> (« ou »)</td></tr><tr><td>ㅡ</td><td>trait seul</td><td><b>eu</b> (lèvres étirées, sans les arrondir)</td></tr><tr><td>ㅣ</td><td>trait seul</td><td><b>i</b></td></tr></table><p>Plus ㅐ (ae) et ㅔ (e), qui se prononcent aujourd’hui presque pareil : « è ».</p>'),
      S('Le ㅇ muet : une voyelle ne vit jamais seule', '<p>Règle d’or : un bloc commence <b>toujours par une consonne</b>. Pour écrire une voyelle seule, on met devant un cercle ㅇ qui, <b>au début</b>, ne se prononce pas. C’est une « place réservée ».</p><p>아 = a · 오 = o · 이 = i · 우 = ou</p>'),
      S('Où placer la voyelle ?', '<p>Ça dépend de sa forme :</p><p>• voyelles <b>verticales</b> (ㅏ ㅓ ㅣ ㅐ ㅔ) → à <b>droite</b> de la consonne : 아, 어, 이.</p><p>• voyelles <b>horizontales</b> (ㅗ ㅜ ㅡ) → <b>sous</b> la consonne : 오, 우, 으.</p><p>Tu sais déjà lire des mots : 아이 (a-i) = enfant, 오이 (o-i) = concombre, 우유 (u-yu) = lait.</p>')
    ],
    ex: [['아이', 'a-i', 'enfant', 'Deux blocs : 아 (ㅇ muet + ㅏ) et 이 (ㅇ muet + ㅣ).'], ['오이', 'o-i', 'concombre', '오 : la voyelle ㅗ est horizontale, donc sous le ㅇ.'], ['우유', 'u-yu', 'lait', '유 = ㅇ + ㅠ (« you ») : tu verras les voyelles en « y » dans la leçon 3.']],
    traps: ['ㅓ (eo) n’est pas un « e » : c’est un « o » ouvert. 어 se prononce comme le début de « or ».', 'ㅡ (eu) : ne pas arrondir les lèvres, sinon on entend « ou ». Souris un peu en le disant.', 'Le ㅇ est muet <b>en début</b> de syllabe seulement ; en fin de syllabe il se dit « ng » (leçon 3).'],
    check: [['Comment lit-on 오 ?', ['a', 'o', 'eo', 'ou'], 1, 'ㅇ muet + ㅗ (petit trait en haut) = « o ».'], ['Pourquoi écrit-on ㅇ devant une voyelle seule ?', ['Pour faire « ng »', 'Parce qu’un bloc commence toujours par une consonne', 'Pour allonger la voyelle'], 1, 'Le ㅇ initial est une place réservée, muette.'], ['Où se place la voyelle ㅜ dans un bloc ?', ['À droite de la consonne', 'Sous la consonne'], 1, 'ㅜ est horizontale : elle va sous la consonne (우).']]
  },
  'ko-h2': {
    goal: 'reconnaître 6 consonnes (ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ) et lire des mots comme 나라, 바다, 나무.',
    steps: [
      S('Des lettres qui dessinent la bouche', '<p>Le roi Sejong a dessiné les consonnes d’après la <b>position de la langue ou des lèvres</b> :</p><p>• ㄱ (g/k) : l’arrière de la langue qui bloque le fond de la bouche.</p><p>• ㄴ (n) : la pointe de la langue collée derrière les dents du haut.</p><p>• ㅁ (m) : la bouche fermée, vue de face (un carré = deux lèvres).</p><p>Les autres sont des variantes : ㄷ = ㄴ + un trait (plus « fort »), ㅂ = ㅁ « ouvert », ㄹ = ㄴ replié.</p>'),
      S('ㄱ ㄷ ㅂ : ni vraiment g, ni vraiment k', '<p>Ces trois consonnes sont <b>douces</b>. En <b>début de mot</b>, elles sonnent entre « k » et « g », « t » et « d », « p » et « b ». <b>Entre deux voyelles</b>, elles deviennent nettement g, d, b.</p><p>바다 (mer) : le premier ㅂ ≈ « p » léger, le ㄷ entre deux « a » = « d » → <b>pa-da</b>.</p>'),
      S('ㄹ : un « r » ou un « l »', '<p>Entre deux voyelles, ㄹ est un <b>r battu</b> (la langue frappe une fois, comme en espagnol « pero ») : 나라 = <b>na-ra</b> (pays). En fin de syllabe, c’est un <b>l</b> : 물 = mul (eau).</p>'),
      S('Assembler', '<p>Consonne + voyelle, comme une équation : ㄴ + ㅏ = 나, ㅁ + ㅜ = 무, ㄹ + ㅣ = 리.</p><p>나무 (na-mu) = arbre · 머리 (meo-ri) = tête, cheveux.</p>')
    ],
    ex: [['나라', 'na-ra', 'pays', 'ㄹ entre deux voyelles = r battu.'], ['바다', 'ba-da', 'mer', 'ㄷ entre deux voyelles devient un vrai « d ».'], ['머리', 'meo-ri', 'tête, cheveux', 'ㅓ = « eo » ouvert, pas « é ».']],
    traps: ['Ne pas prononcer ㄱ comme un « g » bien sonore en début de mot : c’est plus léger.', 'ㄹ n’est jamais un « r » de gorge français.'],
    check: [['Que représente la forme de ㅁ ?', ['La langue contre les dents', 'La bouche fermée', 'La gorge'], 1, 'Un carré : les deux lèvres fermées, d’où le son « m ».'], ['Comment se lit 나라 ?', ['na-la', 'na-ra (r battu)', 'na-gra'], 1, 'ㄹ entre deux voyelles = r battu.']]
  },
  'ko-h3': {
    goal: 'lire ㅅ ㅇ ㅈ ㅎ, les voyelles en « y » et un bloc complet avec consonne finale.',
    steps: [
      S('Quatre nouvelles consonnes', '<p>• ㅅ = <b>s</b> (devant ㅣ, il se mouille : 시 = « shi »).</p><p>• ㅈ = <b>dj</b> léger (entre « tch » et « dj »).</p><p>• ㅎ = <b>h</b> soufflé.</p><p>• ㅇ = muet au début, mais <b>« ng »</b> en fin de syllabe (comme dans « parking ») : 강 = gang.</p>'),
      S('Un petit trait en plus = un « y »', '<p>Double le petit trait d’une voyelle et tu ajoutes un « y » devant :</p><table class="tbl"><tr><td>ㅏ a → ㅑ <b>ya</b></td><td>ㅓ eo → ㅕ <b>yeo</b></td></tr><tr><td>ㅗ o → ㅛ <b>yo</b></td><td>ㅜ u → ㅠ <b>yu</b></td></tr></table><p>Une seule règle, quatre voyelles : rien à apprendre par cœur.</p>'),
      S('Le bloc complet : la consonne finale (batchim)', '<p>Un bloc peut avoir une <b>troisième lettre en dessous</b> : la consonne finale, appelée <b>batchim</b> (받침 = « support »). Ordre de lecture : <b>haut-gauche → droite → bas</b>.</p><p>사람 (personne) = 사 (s+a) + 람 (r+a+<b>m</b>) → <b>sa-ram</b>.</p>')
    ],
    ex: [['사람', 'sa-ram', 'personne', '람 a un batchim ㅁ, sous ㄹ + ㅏ.'], ['어머니', 'eo-meo-ni', 'mère', 'Trois blocs simples, sans batchim.'], ['우리', 'u-ri', 'nous, notre', '우리 s’utilise aussi pour « mon » : 우리 엄마 = ma mère (« notre mère »).']],
    traps: ['ㅇ change de rôle selon sa place : muet en haut, « ng » en bas.', '시 se dit « shi », pas « si ».'],
    check: [['Que vaut ㅇ en fin de syllabe (강) ?', ['Rien, il est muet', 'ng', 'o'], 1, 'En batchim, ㅇ = « ng ».'], ['Quelle voyelle se lit « yo » ?', ['ㅛ', 'ㅕ', 'ㅠ'], 0, 'ㅗ (o) + un trait = ㅛ (yo).'], ['Dans quel ordre lit-on un bloc ?', ['Bas puis haut', 'Haut-gauche, droite, puis bas', 'Droite puis gauche'], 1, 'Consonne, voyelle, puis batchim en dessous.']]
  },
  'ko-h4': {
    goal: 'distinguer les 3 séries de consonnes (douces, aspirées, tendues) et lire les diphtongues.',
    steps: [
      S('Trois versions d’un même son', '<p>Là où le français a 2 sons (k / g), le coréen en a <b>3</b>. C’est LE point difficile du hangeul, et il change le sens des mots :</p><table class="tbl"><tr><th>Douce</th><th>Aspirée</th><th>Tendue</th></tr><tr><td>ㄱ</td><td>ㅋ</td><td>ㄲ</td></tr><tr><td>ㄷ</td><td>ㅌ</td><td>ㄸ</td></tr><tr><td>ㅂ</td><td>ㅍ</td><td>ㅃ</td></tr><tr><td>ㅈ</td><td>ㅊ</td><td>ㅉ</td></tr><tr><td>ㅅ</td><td>—</td><td>ㅆ</td></tr></table>'),
      S('Comment les prononcer', '<p>• <b>Aspirées</b> (un trait en plus) : une vraie <b>bouffée d’air</b>. Test : une feuille devant la bouche doit bouger. 커피 (keo-pi) = café.</p><p>• <b>Tendues</b> (lettre doublée) : <b>aucun souffle</b>, gorge serrée, attaque sèche, voix un peu plus aiguë. 빵 (ppang) = pain.</p><p>• <b>Douces</b> : entre les deux, un tout petit souffle.</p><p>Paire célèbre : 불 (bul, feu) · 풀 (pul, herbe) · 뿔 (ppul, corne).</p>'),
      S('Les diphtongues : deux voyelles fusionnées', '<p>On colle deux voyelles et on les prononce d’un seul élan :</p><p>ㅗ + ㅏ = ㅘ <b>wa</b> (과일 gwa-il = fruit) · ㅜ + ㅓ = ㅝ <b>wo</b> · ㅚ <b>wé</b> · ㅟ <b>wi</b> (« oui ») · ㅢ <b>eui</b> (의사 eui-sa = médecin).</p>')
    ],
    ex: [['커피', 'keo-pi', 'café', 'ㅋ et ㅍ sont aspirées : deux bouffées d’air.'], ['빵', 'ppang', 'pain', 'ㅃ tendue : aucun souffle, attaque nette ; ㅇ final = ng.'], ['과일', 'gwa-il', 'fruit', '과 = ㄱ + ㅘ (wa) ; 일 : ㄹ final = « l ».']],
    traps: ['Les Français entendent mal la différence douce/tendue : exerce-toi avec le quiz de prononciation (Explorer › Prononciation).', '차 (cha) veut dire à la fois « thé » et « voiture » : le contexte tranche.'],
    check: [['Quelle lettre est aspirée ?', ['ㄲ', 'ㅌ', 'ㄷ'], 1, 'ㅌ = ㄷ + un trait : aspirée, avec souffle.'], ['Une consonne doublée (ㄸ) se prononce…', ['avec beaucoup de souffle', 'sans souffle, gorge serrée', 'deux fois'], 1, 'Les tendues n’ont pas de souffle.'], ['ㅗ + ㅏ donne…', ['ㅘ wa', 'ㅝ wo', 'ㅢ eui'], 0, 'o + a fusionnés = « wa ».']]
  },
  'ko-h5': {
    goal: 'comprendre pourquoi le coréen ne se lit pas toujours comme il s’écrit (batchim, liaison, nasalisation).',
    steps: [
      S('En fin de syllabe, seulement 7 sons', '<p>Une consonne en batchim ne « s’ouvre » pas : la bouche se ferme sans relâcher l’air. Résultat, toutes les consonnes finales se ramènent à <b>7 sons</b> :</p><table class="tbl"><tr><td><b>k</b></td><td>ㄱ ㅋ ㄲ</td></tr><tr><td><b>t</b></td><td>ㄷ ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ</td></tr><tr><td><b>p</b></td><td>ㅂ ㅍ</td></tr><tr><td><b>n, l, m, ng</b></td><td>ㄴ ㄹ ㅁ ㅇ</td></tr></table><p>옷 (vêtement) s’écrit avec ㅅ mais se dit <b>ot</b>.</p>'),
      S('La liaison', '<p>Si la syllabe suivante commence par ㅇ muet, la consonne finale <b>glisse</b> dans la case vide, comme notre liaison « les‿amis » :</p><p>한국어 → <b>han-gu-geo</b> (langue coréenne) · 먹어요 → <b>meo-geo-yo</b>.</p>'),
      S('La nasalisation', '<p>Devant ㄴ ou ㅁ, les sons k, t, p deviennent nasaux : <b>k → ng, t → n, p → m</b>. C’est pourquoi 감사합니다 se dit <b>gam-sa-ham-ni-da</b> (et pas « hap-ni-da »).</p>'),
      S('Le ㅎ qui disparaît ou qui souffle', '<p>Un ㅎ final <b>disparaît</b> devant une voyelle : 좋아요 → <b>jo-a-yo</b>. Devant ㄱ ㄷ ㅈ, il les rend <b>aspirées</b> : 좋다 → <b>jo-ta</b>.</p>')
    ],
    ex: [['감사합니다', 'gam-sa-ham-ni-da', 'merci (formel)', '합 + 니 : le p devient m devant ㄴ (nasalisation).'], ['한국어', 'han-gu-geo', 'langue coréenne', 'Le ㄱ de 국 glisse sur le ㅇ muet de 어 (liaison).'], ['같이', 'ga-chi', 'ensemble', 'Cas spécial : ㅌ + 이 → « chi ».']],
    traps: ['L’app affiche la romanisation <b>prononcée</b> : si elle diffère de l’écriture, c’est l’une de ces règles.', 'Ne cherche pas à tout retenir d’un coup : écoute les mots (▶︎) et les règles viendront à l’oreille.'],
    check: [['Comment se prononce 옷 seul ?', ['os', 'ot', 'och'], 1, 'ㅅ en fin de syllabe = son « t ».'], ['Pourquoi 한국어 se dit « han-gu-geo » ?', ['Liaison sur le ㅇ muet', 'Nasalisation', 'Le ㄱ est muet'], 0, 'Le batchim ㄱ passe dans la syllabe suivante.'], ['합니다 se dit…', ['hap-ni-da', 'ham-ni-da', 'ha-bi-da'], 1, 'p devant ㄴ → m.']]
  },
  'ko-a1': {
    goal: 'saluer, remercier et t’excuser au bon niveau de politesse.',
    steps: [
      S('Le coréen a des niveaux de politesse', '<p>En français on hésite entre « tu » et « vous ». En coréen, c’est la <b>fin du verbe</b> qui change selon la personne à qui tu parles :</p><p>• <b>Formel</b> (-습니다) : travail, annonces, discours. 감사합니다.</p><p>• <b>Poli</b> (-요) : le niveau standard avec quelqu’un que tu ne connais pas bien. 안녕하세요.</p><p>• <b>Familier</b> (반말, sans 요) : amis proches, plus jeunes. 고마워, 안녕.</p>'),
      S('Bonjour = « es-tu en paix ? »', '<p>안녕하세요 vient de 안녕 (paix, bien-être) + 하세요 (forme polie de « faire »). Il sert de <b>bonjour à toute heure</b>, et même au téléphone on dit plutôt 여보세요.</p><p>Entre amis : 안녕! (salut / ciao).</p>'),
      S('Deux « au revoir » selon qui part', '<p>• Tu restes, l’autre part : 안녕히 <b>가세요</b> (« allez en paix »).</p><p>• Tu pars, l’autre reste : 안녕히 <b>계세요</b> (« restez en paix »).</p><p>Astuce : 가다 = aller → c’est celui qui s’en va qu’on accompagne du verbe « aller ».</p>'),
      S('Merci, pardon, ça va', '<p>Merci : 감사합니다 (formel) / 고맙습니다 (formel, un peu plus chaleureux) / 고마워 (ami).</p><p>Pardon : 죄송합니다 (sincère, formel) / 미안해 (ami).</p><p>« Ce n’est pas grave / ça va » : 괜찮아요. Il sert aussi à refuser poliment : « non merci, ça va ».</p>')
    ],
    ex: [['안녕하세요', 'an-nyeong-ha-se-yo', 'bonjour', 'Poli, convient à presque tout le monde.'], ['안녕히 계세요', 'an-nyeong-hi gye-se-yo', 'au revoir (à celui qui reste)', 'Tu dis ça en quittant un magasin.'], ['괜찮아요', 'gwaen-cha-na-yo', 'ça va / ce n’est pas grave', 'ㅎ de 괜찮 disparaît devant 아.']],
    traps: ['Parler en 반말 (sans 요) à un inconnu plus âgé est vexant : dans le doute, garde -요.', '네 veut dire « oui » (et pas « non » !). « Non » = 아니요.'],
    check: [['Tu quittes un café, le serveur reste. Tu dis…', ['안녕히 가세요', '안녕히 계세요', '안녕'], 1, 'Celui qui reste : 계세요.'], ['Quel « merci » pour une amie proche ?', ['감사합니다', '고마워', '죄송합니다'], 1, '고마워 = familier.'], ['네 signifie…', ['non', 'oui'], 1, '네 = oui, 아니요 = non.']]
  },
  'ko-a2': {
    goal: 'te présenter (nom, nationalité, métier) avec la structure « X은/는 Y이에요 ».',
    steps: [
      S('Le coréen colle des « étiquettes » aux mots', '<p>Au lieu de l’ordre des mots, le coréen ajoute de petites <b>particules</b> après le nom pour dire son rôle. La première : <b>은/는</b>, la particule de <b>thème</b>. Elle veut dire « quant à… », « en ce qui concerne… ».</p><p>저<b>는</b> … = « Moi, … » / « Quant à moi, … »</p>'),
      S('은 ou 는 ? Ça dépend de la dernière lettre', '<p>• Le mot finit par une <b>consonne</b> → <b>은</b> : 이름<b>은</b> (le nom, quant à lui).</p><p>• Le mot finit par une <b>voyelle</b> → <b>는</b> : 저<b>는</b>.</p><p>C’est le même principe que « le / l’ » en français : on adapte pour que ça sonne bien.</p>'),
      S('« Être » : 이에요 / 예요', '<p>Pour dire « je suis + nom » : nom + <b>이에요</b> (après consonne) ou <b>예요</b> (après voyelle).</p><p>학생<b>이에요</b> = (je) suis étudiante · 프랑스 사람<b>이에요</b> = (je) suis Française · 제 이름은 틸다<b>예요</b> = mon nom est Thilda.</p><p>Le sujet « je » se sous-entend souvent : 학생이에요 suffit.</p>'),
      S('La négation : 아니에요', '<p>« Je ne suis pas X » : X + <b>이/가 아니에요</b>.</p><p>학생<b>이</b> 아니에요 (je ne suis pas étudiante) · 의사<b>가</b> 아니에요 (je ne suis pas médecin). 이 après consonne, 가 après voyelle.</p>')
    ],
    ex: [['저는 틸다예요.', 'jeo-neun til-da-ye-yo', 'Je suis Thilda.', '저 + 는 (voyelle) ; 틸다 finit par une voyelle → 예요.'], ['프랑스 사람이에요.', 'peu-rang-seu sa-ra-mi-e-yo', 'Je suis Française.', '사람 finit par ㅁ → 이에요, avec liaison : sa-ra-mi-e-yo.'], ['학생이 아니에요.', 'hak-saeng-i a-ni-e-yo', 'Je ne suis pas étudiante.', 'Négation : 이/가 아니에요.']],
    traps: ['저 (je, poli) et 제 (mon, poli) se ressemblent : 제 이름 = mon nom.', 'On répète rarement « je » : si le contexte est clair, on l’enlève.'],
    check: [['Complète : 이름___ 민지예요.', ['은', '는'], 0, '이름 finit par ㅁ (consonne) → 은.'], ['Complète : 의사___ (je suis médecin)', ['이에요', '예요'], 1, '의사 finit par une voyelle → 예요.'], ['« Je ne suis pas coréenne » :', ['한국 사람이에요', '한국 사람이 아니에요', '한국 사람은 없어요'], 1, 'X이/가 아니에요.']]
  },
  'ko-a3': {
    goal: 'dire où sont les choses, ce que tu as ou n’as pas : 있어요 / 없어요, ici / là / là-bas.',
    steps: [
      S('Trois distances : 이, 그, 저', '<p>Le coréen découpe l’espace en trois :</p><p>• <b>이</b> = près de <b>moi</b> → 이거 (ceci), 여기 (ici).</p><p>• <b>그</b> = près de <b>toi</b>, ou déjà mentionné → 그거 (ça), 거기 (là).</p><p>• <b>저</b> = loin de nous deux → 저거 (ça là-bas), 저기 (là-bas).</p>'),
      S('있어요 : il y a / j’ai / se trouver', '<p>Un seul verbe, trois sens français : 물 있어요? = « Il y a de l’eau ? / Vous avez de l’eau ? ». Son contraire : <b>없어요</b> (il n’y a pas, je n’ai pas).</p>'),
      S('La particule du sujet : 이/가', '<p>Avec 있어요/없어요, ce qui existe est marqué par <b>이</b> (après consonne) ou <b>가</b> (après voyelle) :</p><p>시간<b>이</b> 없어요 = je n’ai pas le temps (litt. « du temps, il n’y en a pas »).</p><p>Différence avec 은/는 : 이/가 met l’accent sur <b>quoi</b> ; 은/는 sur le sujet de conversation.</p>'),
      S('Où ? 어디 + 에', '<p>« Où est X ? » = X이/가 <b>어디에</b> 있어요? La particule <b>에</b> marque le lieu où l’on se trouve.</p><p>화장실이 어디에 있어요? → 저기에 있어요. (Où sont les toilettes ? — Là-bas.)</p>')
    ],
    ex: [['화장실이 어디에 있어요?', 'hwa-jang-si-ri eo-di-e i-sseo-yo', 'Où sont les toilettes ?', '화장실 + 이 (consonne) ; 어디 + 에 (lieu).'], ['시간이 없어요.', 'si-ga-ni eop-seo-yo', 'Je n’ai pas le temps.', '없어요 : ㅄ se dit « p » + ㅅ glisse : eop-seo-yo.'], ['이거 있어요?', 'i-geo i-sseo-yo', 'Vous avez ça ?', 'En montrant un objet près de toi, au magasin.']],
    traps: ['있어요 se prononce « i-sseo-yo » (ㅆ glisse).', 'En langue parlée on enlève souvent les particules : 물 있어요? au lieu de 물이 있어요?'],
    check: [['Le serveur montre un plat près de lui. Tu dis « ça » :', ['이거', '그거', '저거'], 1, 'Près de ton interlocuteur → 그거.'], ['« Je n’ai pas d’argent » :', ['돈이 있어요', '돈이 없어요', '돈은 이에요'], 1, '없어요 = ne pas avoir.'], ['Complète : 친구___ 있어요', ['이', '가'], 1, '친구 finit par une voyelle → 가.']]
  },
  'ko-a4': {
    goal: 'savoir quel système de nombres utiliser (sino-coréen ou natif) pour un prix, une heure, un âge.',
    steps: [
      S('Deux familles de nombres', '<p>Le coréen a <b>deux séries</b> de nombres :</p><p>• <b>Sino-coréens</b> (venus du chinois) : 일, 이, 삼, 사, 오, 육, 칠, 팔, 구, 십.</p><p>• <b>Natifs</b> (coréens d’origine) : 하나, 둘, 셋, 넷, 다섯, 여섯, 일곱, 여덟, 아홉, 열.</p><p>Ce n’est pas au choix : chaque situation a <b>sa</b> série.</p>'),
      S('Quand utiliser lesquels ?', '<table class="tbl"><tr><th>Sino-coréens</th><th>Natifs</th></tr><tr><td>prix (원), minutes, dates, téléphone, étages, numéros</td><td>compter des objets/personnes, âge (살), <b>heures</b> (시)</td></tr></table><p>Piège classique : <b>3 h 30</b> = 세 시 (natif) 삼십 분 (sino).</p>'),
      S('Les classificateurs', '<p>Pour compter, on ajoute un <b>mot-unité</b> après le nombre, comme « deux <i>tasses</i> de café » : 개 (objets), 명 (personnes), 살 (ans), 잔 (verres). Devant eux, 하나 → <b>한</b>, 둘 → <b>두</b>, 셋 → <b>세</b>, 넷 → <b>네</b>.</p><p>사과 두 개 = deux pommes · 커피 한 잔 = un café.</p>'),
      S('Les grands nombres : par 10 000', '<p>On compte par <b>만</b> (10 000), pas par mille : 만 원 = 10 000 ₩, 오만 원 = 50 000 ₩. 100 000 = 십만 (« dix dix-mille »).</p><p>얼마예요? = C’est combien ?</p>')
    ],
    ex: [['커피 두 잔 주세요.', 'keo-pi du jan ju-se-yo', 'Deux cafés, s’il vous plaît.', '둘 devient 두 devant le classificateur 잔.'], ['스무 살이에요.', 'seu-mu sa-ri-e-yo', 'J’ai 20 ans.', 'Âge = natif : 스물 → 스무 devant 살.'], ['만 오천 원이에요.', 'man o-cheon wo-ni-e-yo', 'C’est 15 000 wons.', 'Prix = sino-coréen : 만 (10 000) + 오천 (5 000).']],
    traps: ['Ne pas dire « 삼 시 » pour 3 h : les heures sont natives (세 시).', '이 = deux (sino) mais aussi « ce/ceci » et la particule sujet : le contexte tranche.'],
    check: [['« Il est 2 heures » :', ['이 시예요', '두 시예요', '둘 시예요'], 1, 'Heures = natifs, et 둘 → 두 devant 시.'], ['Pour un prix, on utilise…', ['les natifs', 'les sino-coréens'], 1, 'Prix, dates, minutes : sino-coréens.'], ['50 000 wons :', ['오십천 원', '오만 원', '다섯만 원'], 1, 'On compte par 만 : 5 × 10 000 = 오만.']]
  },
  'ko-a5': {
    goal: 'conjuguer n’importe quel verbe au présent poli (-아요 / -어요) et faire une phrase complète.',
    steps: [
      S('Le verbe va toujours à la fin', '<p>Ordre coréen : <b>Sujet – Objet – Verbe</b>. « Je bois du café » devient « Moi café bois » : 저는 커피를 마셔요.</p><p>L’objet reçoit la particule <b>을</b> (après consonne) ou <b>를</b> (après voyelle).</p>'),
      S('Trouver le radical', '<p>Dans le dictionnaire, tous les verbes finissent par <b>다</b> : 가다, 먹다, 하다. On enlève 다 → il reste le <b>radical</b> : 가-, 먹-, 하-.</p>'),
      S('Choisir -아요 ou -어요', '<p>On regarde la <b>dernière voyelle</b> du radical :</p><p>• ㅏ ou ㅗ → <b>-아요</b> : 가 + 아요 = <b>가요</b> (les deux ㅏ fusionnent) · 보 + 아요 = <b>봐요</b>.</p><p>• toutes les autres → <b>-어요</b> : 먹 + 어요 = <b>먹어요</b> · 마시 + 어요 = <b>마셔요</b>.</p><p>• 하다 → toujours <b>해요</b> : 공부하다 → 공부해요.</p>'),
      S('Une forme, plusieurs sens', '<p>먹어요 peut vouloir dire : je mange, tu manges, il mange… et aussi <b>« Mange ! »</b> ou <b>« On mange ? »</b> selon l’intonation. Montée de voix = question : 먹어요? ↗</p>')
    ],
    ex: [['저는 커피를 마셔요.', 'jeo-neun keo-pi-reul ma-syeo-yo', 'Je bois du café.', '커피 (voyelle) + 를 ; 마시 + 어요 → 마셔요.'], ['드라마를 봐요.', 'deu-ra-ma-reul bwa-yo', 'Je regarde un drama.', '보 + 아요 → 봐요 (ㅗ + ㅏ = ㅘ).'], ['한국어를 공부해요.', 'han-gu-geo-reul gong-bu-hae-yo', 'J’étudie le coréen.', 'Verbe en 하다 → 해요.']],
    traps: ['Les voyelles fusionnent : 마시어요 → 마셔요, 오아요 → 와요. Écoute plutôt que de calculer.', '좋아하다 (aimer) prend un objet en 을/를 : 커피를 좋아해요.'],
    check: [['Présent poli de 먹다 :', ['먹아요', '먹어요', '먹해요'], 1, 'Dernière voyelle ㅓ → -어요.'], ['Présent poli de 가다 :', ['가아요', '가요', '거요'], 1, '가 + 아요 fusionnent en 가요.'], ['Complète : 밥___ 먹어요', ['을', '를'], 0, '밥 finit par ㅂ (consonne) → 을.']]
  },
  'ko-a6': {
    goal: 'dire où tu vas, où tu fais quelque chose et comment tu t’y rends (에, 에서, (으)로), et dire non avec 안.',
    steps: [
      S('에 : la destination et l’endroit où l’on est', '<p>에 = « à » quand on <b>va</b> quelque part ou qu’on y <b>est</b> (sans action) :</p><p>학교<b>에</b> 가요 (je vais à l’école) · 서울<b>에</b> 살아요 (j’habite à Séoul) · 세 시<b>에</b> (à 3 h).</p>'),
      S('에서 : là où l’action se passe', '<p>에서 = le lieu où l’on <b>fait</b> quelque chose : 회사<b>에서</b> 일해요 (je travaille au bureau).</p><p>Il sert aussi pour la provenance : 프랑스<b>에서</b> 왔어요 (je viens de France).</p><p>Test : y a-t-il une action dans ce lieu ? Oui → 에서. Juste aller/être → 에.</p>'),
      S('(으)로 : par, en, vers', '<p>Le moyen ou la direction : 지하철<b>로</b> 가요 (j’y vais en métro). 으로 après consonne (sauf ㄹ) : 버스로, 손<b>으로</b> (à la main).</p>'),
      S('La négation 안', '<p>Pour dire « ne… pas », on met <b>안</b> juste <b>devant le verbe</b> : 안 가요 (je n’y vais pas), 안 먹어요.</p><p>Verbes en nom + 하다 : 안 se glisse entre les deux → 공부 <b>안</b> 해요.</p>')
    ],
    ex: [['회사에서 일해요.', 'hoe-sa-e-seo il-hae-yo', 'Je travaille à l’entreprise.', 'Action dans le lieu → 에서.'], ['지하철로 학교에 가요.', 'ji-ha-cheol-lo hak-gyo-e ga-yo', 'Je vais à l’école en métro.', '로 = moyen ; 에 = destination.'], ['오늘은 공부 안 해요.', 'o-neu-reun gong-bu an hae-yo', 'Aujourd’hui je n’étudie pas.', '안 entre 공부 et 해요.']],
    traps: ['« J’habite à Séoul » = 서울<b>에</b> 살아요 (pas 에서, même si les deux s’entendent).', '안 공부해요 est une faute fréquente : c’est 공부 안 해요.'],
    check: [['« Je mange au restaurant » : 식당___ 먹어요', ['에', '에서'], 1, 'Action (manger) dans le lieu → 에서.'], ['« Je vais à Busan » : 부산___ 가요', ['에', '에서'], 0, 'Destination → 에.'], ['« Je ne mange pas » :', ['먹어요 안', '안 먹어요', '먹안어요'], 1, '안 juste devant le verbe.']]
  },
  'ko-b1': {
    goal: 'raconter ce que tu as fait hier ou ce week-end avec le passé -았/었어요.',
    steps: [
      S('Le passé se construit comme le présent', '<p>Bonne nouvelle : tu connais déjà la règle ! Même choix selon la dernière voyelle du radical, avec un <b>ㅆ</b> en plus :</p><p>• ㅏ/ㅗ → <b>-았어요</b> : 가다 → <b>갔어요</b>, 보다 → <b>봤어요</b>.</p><p>• autres → <b>-었어요</b> : 먹다 → <b>먹었어요</b>, 마시다 → <b>마셨어요</b>.</p><p>• 하다 → <b>했어요</b>.</p>'),
      S('Astuce : pars du présent', '<p>Prends le présent poli, enlève 요, ajoute <b>ㅆ어요</b> : 가요 → 가 → 갔어요 · 봐요 → 봐 → 봤어요 · 해요 → 해 → 했어요.</p>'),
      S('Raconter sa journée', '<p>Les mots de temps se mettent souvent en tête : 어제 (hier), 주말에 (le week-end), 지난주에 (la semaine dernière).</p><p>주말에 친구를 만났어요. 영화를 봤어요. 재미있었어요! (Le week-end j’ai vu une amie. On a vu un film. C’était bien !)</p><p>Les adjectifs aussi se mettent au passé : 재미있다 → 재미있<b>었어요</b>.</p>')
    ],
    ex: [['어제 뭐 했어요?', 'eo-je mwo hae-sseo-yo', 'Qu’est-ce que tu as fait hier ?', '하다 → 했어요 ; 뭐 = quoi.'], ['친구를 만났어요.', 'chin-gu-reul man-na-sseo-yo', 'J’ai vu une amie.', '만나 + 았어요 → 만났어요. 만나다 prend 을/를 en coréen.'], ['재미있었어요.', 'jae-mi-i-sseo-sseo-yo', 'C’était amusant.', 'Adjectif au passé.']],
    traps: ['« Rencontrer quelqu’un » : 친구<b>를</b> 만나다 (particule objet), pas 친구와.', 'En familier on enlève 요 : 갔어, 먹었어, 했어.'],
    check: [['Passé poli de 보다 :', ['봤어요', '보었어요', '봐요'], 0, '봐요 → 봐 → 봤어요.'], ['Passé poli de 먹다 :', ['먹았어요', '먹었어요'], 1, 'Voyelle ㅓ → -었어요.'], ['« C’était délicieux » (맛있다) :', ['맛있어요', '맛있었어요', '맛있겠어요'], 1, 'Passé : 맛있 + 었어요.']]
  },
  'ko-b2': {
    goal: 'exprimer ce que tu veux faire (-고 싶어요) et tes projets (-(으)ㄹ 거예요).',
    steps: [
      S('-고 싶어요 : je veux…', '<p>Radical + <b>고 싶어요</b>. Pas de calcul de voyelle ici, c’est facile :</p><p>가다 → <b>가고 싶어요</b> (je veux y aller) · 먹다 → <b>먹고 싶어요</b>.</p><p>« Tu me manques » se dit <b>보고 싶어</b> : littéralement « je veux te voir ». C’est la phrase culte des dramas.</p>'),
      S('Pour quelqu’un d’autre : -고 싶어해요', '<p>On ne peut pas lire dans la tête des autres : pour « il/elle veut », on dit plutôt <b>-고 싶어해요</b> (« il/elle montre l’envie de ») : 동생이 한국에 가고 싶어해요.</p>'),
      S('-(으)ㄹ 거예요 : futur, intention', '<p>Radical + <b>ㄹ 거예요</b> (après voyelle) / <b>을 거예요</b> (après consonne) :</p><p>가다 → <b>갈 거예요</b> (j’irai) · 먹다 → <b>먹을 거예요</b> (je mangerai).</p><p>Ça exprime ce qu’on <b>compte</b> faire, ou une supposition : 내일 비가 올 거예요 (il va sûrement pleuvoir demain).</p>')
    ],
    ex: [['한국에 가고 싶어요.', 'han-gu-ge ga-go si-peo-yo', 'Je veux aller en Corée.', 'Radical 가 + 고 싶어요.'], ['보고 싶어.', 'bo-go si-peo', 'Tu me manques.', 'Familier (sans 요), entre proches.'], ['주말에 한국어를 배울 거예요.', 'ju-ma-re han-gu-geo-reul bae-ul geo-ye-yo', 'Ce week-end, je vais apprendre le coréen.', '배우 (voyelle) + ㄹ 거예요.']],
    traps: ['싶어요 se prononce « si-peo-yo » (le ㅍ glisse).', 'Avec un nom, on ne dit pas 커피 싶어요 : on dit 커피 마시고 싶어요 ou 커피를 원해요.'],
    check: [['« Je veux dormir » (자다) :', ['자고 싶어요', '잘 싶어요', '자요 싶어요'], 0, 'Radical + 고 싶어요.'], ['« Je mangerai » (먹다) :', ['먹ㄹ 거예요', '먹을 거예요'], 1, '먹 finit par une consonne → 을 거예요.'], ['보고 싶어 signifie surtout…', ['Je veux regarder', 'Tu me manques'], 1, 'Littéralement « je veux te voir ».']]
  },
  'ko-b3': {
    goal: 'relier deux idées en une phrase : « et », « mais », « parce que / donc ».',
    steps: [
      S('Deux façons de relier', '<p>Soit avec un <b>mot de liaison</b> en début de phrase (comme en français) : 그리고 (et), 하지만 (mais), 그래서 (donc).</p><p>Soit, plus naturel, en <b>collant une terminaison</b> au premier verbe. C’est ce qu’on apprend ici.</p>'),
      S('-고 : et', '<p>Radical + <b>고</b> : 싸<b>고</b> 맛있어요 (pas cher <b>et</b> bon). Pour des actions : 밥을 먹<b>고</b> 공부해요 (je mange et puis j’étudie).</p>'),
      S('-지만 : mais', '<p>Radical + <b>지만</b> : 비싸<b>지만</b> 맛있어요 (c’est cher <b>mais</b> bon).</p>'),
      S('-아서/어서 : parce que / alors', '<p>Même choix de voyelle que le présent : 피곤하다 → 피곤<b>해서</b> 자요 (je suis fatiguée <b>donc</b> je dors).</p><p>⚠️ Avec -아서, la deuxième partie ne peut pas être un ordre ni une proposition (on verra -(으)니까 pour ça).</p>')
    ],
    ex: [['싸고 맛있어요.', 'ssa-go ma-si-sseo-yo', 'C’est pas cher et c’est bon.', '싸다 → 싸 + 고.'], ['비싸지만 맛있어요.', 'bi-ssa-ji-man ma-si-sseo-yo', 'C’est cher mais c’est bon.', '비싸다 → 비싸 + 지만.'], ['너무 바빠서 못 갔어요.', 'neo-mu ba-ppa-seo mot ga-sseo-yo', 'J’étais trop occupée, donc je n’ai pas pu y aller.', '바쁘다 → 바빠서 (ㅡ disparaît). Le temps (passé) se met seulement à la fin.']],
    traps: ['Le passé se met seulement sur le <b>dernier</b> verbe avec -아서 : 바빠서 갔어요, jamais 바빴어서.', '그런데 = « mais » ou « au fait » pour changer de sujet.'],
    check: [['« C’est joli et pas cher » :', ['예쁘고 싸요', '예쁘지만 싸요', '예뻐서 싸요'], 0, '-고 = et.'], ['« Je suis fatiguée donc je rentre » :', ['피곤하고 집에 가요', '피곤해서 집에 가요', '피곤하지만 집에 가요'], 1, '-아서/어서 = cause.'], ['-지만 veut dire…', ['et', 'mais', 'donc'], 1, 'Opposition.']]
  },
  'ko-b4': {
    goal: 'demander poliment à quelqu’un de faire quelque chose (« asseyez-vous », « parlez lentement s’il vous plaît »).',
    steps: [
      S('-(으)세요 : invitation polie', '<p>Radical + <b>세요</b> (après voyelle) / <b>으세요</b> (après consonne) = une invitation respectueuse : 가<b>세요</b> (allez-y), 앉<b>으세요</b> (asseyez-vous).</p><p>C’est la forme du serveur, du professeur, de l’hôtesse.</p>'),
      S('-아/어 주세요 : fais-le pour moi', '<p>주다 = donner. Accroché à un verbe (forme -아/어 + 주세요), il signifie « faites-le <b>pour moi</b>, s’il vous plaît » :</p><p>천천히 말<b>해 주세요</b> (parlez lentement, s’il vous plaît) · 기다<b>려 주세요</b> (attendez-moi, s’il vous plaît).</p><p>Avec un nom : 물 <b>주세요</b> (de l’eau, s’il vous plaît).</p>'),
      S('Ne pas faire : -지 마세요', '<p>Radical + <b>지 마세요</b> = « ne faites pas » : 울<b>지 마세요</b> (ne pleurez pas). En familier : 가<b>지 마</b> (ne pars pas) — très fréquent en drama.</p>')
    ],
    ex: [['천천히 말해 주세요.', 'cheon-cheon-hi mal-hae ju-se-yo', 'Parlez lentement, s’il vous plaît.', '말하다 → 말해 + 주세요.'], ['여기 앉으세요.', 'yeo-gi an-jeu-se-yo', 'Asseyez-vous ici.', '앉 finit par une consonne → 으세요.'], ['가지 마.', 'ga-ji ma', 'Ne pars pas.', 'Familier : -지 마.']],
    traps: ['주세요 seul après un nom suffit au restaurant : 김치 주세요.', '-세요 peut aussi être une simple question polie : 어디 가세요? (Où allez-vous ?)'],
    check: [['« De l’eau, s’il vous plaît » :', ['물 주세요', '물 하세요', '물이에요'], 0, 'Nom + 주세요.'], ['« Ne pleure pas » (familier) :', ['울어 주세요', '울지 마', '안 울어요'], 1, '-지 마 = interdiction.'], ['« Aidez-moi » (도와주다) :', ['도와주세요', '도와요', '도와주지 마세요'], 0, '-아/어 주세요.']]
  },
  'ko-b5': {
    goal: 'dire ce que tu peux ou ne peux pas faire, et la différence entre 안 et 못.',
    steps: [
      S('-(으)ㄹ 수 있어요 : je peux', '<p>Radical + <b>ㄹ 수 있어요</b> (après voyelle) / <b>을 수 있어요</b> (après consonne). 수 = « moyen, possibilité » : littéralement « il existe un moyen de… ».</p><p>한국어를 말할 수 있어요 (je sais parler coréen) · 매운 음식을 먹을 수 있어요 (je peux manger épicé).</p>'),
      S('-(으)ㄹ 수 없어요 / 못 : je ne peux pas', '<p>Version longue : -(으)ㄹ 수 <b>없어요</b>. Version courte, plus orale : <b>못</b> + verbe : 못 가요 (je ne peux pas y aller).</p>'),
      S('안 ou 못 ?', '<p>• <b>안</b> = je ne le fais pas (choix) : 술을 안 마셔요 = je ne bois pas d’alcool (je ne veux pas).</p><p>• <b>못</b> = je ne peux pas (empêchement) : 술을 못 마셔요 = je ne peux pas boire (santé, religion, interdiction…).</p><p>Pour refuser poliment un verre, 못 마셔요 est plus doux : ça montre que tu n’as pas le choix.</p>')
    ],
    ex: [['한국어를 조금 할 수 있어요.', 'han-gu-geo-reul jo-geum hal su i-sseo-yo', 'Je parle un peu coréen.', '하 (voyelle) + ㄹ 수 있어요.'], ['술을 못 마셔요.', 'su-reul mot ma-syeo-yo', 'Je ne peux pas boire d’alcool.', '못 = empêchement.'], ['혹시 영어 할 수 있어요?', 'hok-si yeong-eo hal su i-sseo-yo', 'Par hasard, vous parlez anglais ?', '혹시 adoucit la question.']],
    traps: ['못 se prononce souvent « mon » devant ㄴ/ㅁ : 못 먹어요 → « mon meo-geo-yo ».', 'Pour une compétence on dit aussi -(으)ㄹ 줄 알아요 (savoir faire).'],
    check: [['« Je ne bois pas de café » (par choix) :', ['커피를 안 마셔요', '커피를 못 마셔요'], 0, 'Choix → 안.'], ['« Je peux venir » (오다) :', ['올 수 있어요', '오을 수 있어요', '오고 싶어요'], 0, '오 (voyelle) + ㄹ 수 있어요.'], ['못 exprime…', ['un refus volontaire', 'une impossibilité'], 1, '못 = ne pas pouvoir.']]
  },
  'ko-b6': {
    goal: 'parler d’une personne respectée (honorifique) et savoir quand passer au familier (반말).',
    steps: [
      S('Deux axes différents', '<p>Attention, il y a deux choses distinctes :</p><p>1. À <b>qui</b> je parle → la terminaison (-요, -습니다, ou rien).</p><p>2. <b>De qui</b> je parle → si c’est une personne respectée, j’ajoute l’honorifique <b>-(으)시-</b>.</p><p>Tu peux parler familièrement à ta sœur… de ta grand-mère : 할머니가 주무<b>셔</b>.</p>'),
      S('L’honorifique -(으)시-', '<p>Radical + 시 : 가다 → 가<b>세</b>요 (il/elle va, respectueux), 하다 → 하<b>셨</b>어요 (il/elle a fait).</p><p>Quelques verbes ont un mot spécial : 먹다 → <b>드시다</b> (manger), 있다 → <b>계시다</b> (être là), 자다 → <b>주무시다</b> (dormir).</p><p>Ex. 선생님이 <b>계세요</b>? (Le professeur est-il là ?)</p>'),
      S('Les titres', '<p>On ajoute <b>님</b> pour honorer : 선생님 (professeur), 사장님 (patron). <b>씨</b> après le prénom ou nom complet = M./Mme (jamais après son propre nom !).</p>'),
      S('Passer au 반말', '<p>Le familier = le poli <b>sans 요</b> : 가요 → 가, 먹었어요 → 먹었어. 이에요/예요 → <b>이야/야</b>.</p><p>On y passe <b>sur proposition</b> : 말 놓을까요? (« on se tutoie ? »), souvent proposé par l’aîné.</p>')
    ],
    ex: [['할머니, 진지 드셨어요?', 'hal-meo-ni, jin-ji deu-syeo-sseo-yo', 'Grand-mère, vous avez mangé ?', '드시다 (manger, honorifique) au passé ; 진지 = « repas » respectueux.'], ['사장님 계세요?', 'sa-jang-nim gye-se-yo', 'Le directeur est là ?', '계시다 = être là (honorifique).'], ['말 놓을까요?', 'mal no-eul-kka-yo', 'On se tutoie ?', 'Littéralement « on pose les mots ? ».']],
    traps: ['Ne jamais utiliser l’honorifique pour soi-même : 저는 가세요 ✗ → 저는 가요.', '씨 ne s’emploie pas pour un supérieur : on utilise son titre (부장님, 선생님).'],
    check: [['« Mon père dort » (respectueux) :', ['아버지가 자요', '아버지가 주무세요', '아버지가 드세요'], 1, '자다 → 주무시다.'], ['Familier de 학생이에요 :', ['학생이야', '학생이에', '학생이요'], 0, '이에요 → 이야.'], ['On peut dire « 저는 틸다 씨예요 » ?', ['Oui', 'Non, 씨 ne s’emploie pas pour soi'], 1, '씨 est pour les autres.']]
  },
  'ko-c1': {
    goal: 'utiliser -는데, le connecteur le plus fréquent de la langue parlée, pour poser un contexte.',
    steps: [
      S('Un « et alors » qui prépare la suite', '<p>-는데 pose un <b>arrière-plan</b> avant ce qui compte vraiment. En français, on dirait « …, et du coup », « …, mais », « Bon, … » selon les cas.</p>'),
      S('La forme', '<p>• Verbes d’action et 있다/없다 : radical + <b>는데</b> (가는데, 먹는데, 있는데).</p><p>• Adjectifs : radical + <b>(으)ㄴ데</b> (비싼데, 좋은데).</p><p>• Nom : 인데 (학생인데).</p><p>• Passé : -았/었는데 (갔는데).</p>'),
      S('Trois usages', '<p>1. <b>Contexte</b> : 비가 오는데 우산 있어? (Il pleut, tu as un parapluie ?)</p><p>2. <b>Contraste</b> : 비싼데 맛있어요 (c’est cher, mais c’est bon).</p><p>3. <b>Phrase en suspens</b>, par politesse : 저, 화장실이 어디인데요… (euh, les toilettes, c’est où…?). Laisser la phrase ouverte adoucit une demande.</p>')
    ],
    ex: [['비가 오는데 우산 있어?', 'bi-ga o-neun-de u-san i-sseo', 'Il pleut, tu as un parapluie ?', 'Contexte avant la question.'], ['날씨가 좋은데 산책할까요?', 'nal-ssi-ga jo-eun-de san-chae-kal-kka-yo', 'Il fait beau, on se balade ?', 'Adjectif 좋다 → 좋은데.'], ['어제 갔는데 문을 닫았어요.', 'eo-je gan-neun-de mu-neul da-da-sseo-yo', 'J’y suis allée hier, mais c’était fermé.', 'Passé + 는데 : contraste avec l’attente.']],
    traps: ['Ne pas confondre avec 그런데 (« mais / au fait ») en début de phrase : c’est la même idée, version mot séparé.', 'Adjectif → (으)ㄴ데, verbe → 는데 : 바쁜데 (occupée), 가는데 (je vais).'],
    check: [['Complète (adjectif 춥다 → 추운) : 날씨가 ___ 들어가자', ['추운데', '춥는데'], 0, 'Adjectif → (으)ㄴ데.'], ['Complète : 지금 밥 먹___ 나중에 전화할게', ['는데', 'ㄴ데'], 0, 'Verbe d’action → 는데.'], ['Laisser une phrase en -는데요… sert à…', ['être impoli', 'adoucir une demande'], 1, 'C’est une stratégie de politesse.']]
  },
  'ko-c2': {
    goal: 'dire « si… » et donner une raison de deux façons, selon qu’elle est partagée ou objective.',
    steps: [
      S('-(으)면 : si', '<p>Radical + <b>면</b> (après voyelle ou ㄹ) / <b>으면</b> (après consonne) :</p><p>시간이 있<b>으면</b> 같이 가요 (si tu as le temps, allons-y ensemble) · 피곤하<b>면</b> 자 (si tu es fatiguée, dors).</p>'),
      S('-(으)니까 : parce que (évident, suivi d’un conseil)', '<p>Pour une raison que l’autre peut constater, souvent suivie d’une <b>proposition ou d’un ordre</b> :</p><p>추우<b>니까</b> 들어가자 (il fait froid, rentrons).</p><p>Rappel : -아서 ne peut pas être suivi d’un ordre, -(으)니까 oui.</p>'),
      S('-기 때문에 : parce que (objectif, plus formel)', '<p>Radical + <b>기 때문에</b> : explication plus neutre, écrite : 아프<b>기 때문에</b> 회사에 못 가요 (comme je suis malade, je ne peux pas aller au travail). Avec un nom : 비 때문에 (à cause de la pluie).</p>')
    ],
    ex: [['시간이 있으면 전화해.', 'si-ga-ni i-sseu-myeon jeon-hwa-hae', 'Si tu as le temps, appelle-moi.', '있 (consonne) + 으면.'], ['추우니까 들어가자.', 'chu-u-ni-kka deu-reo-ga-ja', 'Il fait froid, rentrons.', '춥다 → 추우 (ㅂ irrégulier) + 니까, suivi d’une proposition.'], ['비 때문에 못 갔어요.', 'bi ttae-mu-ne mot ga-sseo-yo', 'Je n’ai pas pu y aller à cause de la pluie.', 'Nom + 때문에.']],
    traps: ['피곤해서 자자 ✗ (ordre après -아서) → 피곤하니까 자자 ✓.', 'Les adjectifs en ㅂ (춥다, 덥다) changent : 추우면, 더우니까.'],
    check: [['« S’il pleut, je reste à la maison » (비가 오다) :', ['비가 오면', '비가 와서', '비가 오니까'], 0, 'Condition → -(으)면.'], ['« Il est tard, dépêchons-nous » :', ['늦어서 빨리 가자', '늦었으니까 빨리 가자'], 1, 'Proposition après la raison → -(으)니까.'], ['« À cause du travail » :', ['일 때문에', '일이니까', '일으면'], 0, 'Nom + 때문에.']]
  },
  'ko-c3': {
    goal: 'décrire un nom avec une proposition entière (« la chanson que j’aime », « la fille qui est jolie »).',
    steps: [
      S('Tout ce qui décrit va AVANT le nom', '<p>En français : « la chanson <i>que j’aime</i> ». En coréen, l’ordre s’inverse : « <i>j’aime</i>-que chanson » → 좋아하<b>는</b> 노래. Le verbe se transforme pour se coller au nom.</p>'),
      S('Trois terminaisons selon le temps', '<table class="tbl"><tr><td><b>-는</b></td><td>présent (verbe d’action)</td><td>좋아하<b>는</b> 노래 — la chanson que j’aime</td></tr><tr><td><b>-(으)ㄴ</b></td><td>passé (verbe) / présent (adjectif)</td><td>어제 본 영화 — le film vu hier · 예쁜 꽃 — une jolie fleur</td></tr><tr><td><b>-(으)ㄹ</b></td><td>futur, à faire</td><td>내일 <b>할</b> 일 — ce que je ferai demain</td></tr></table>'),
      S('Avec 것 : « le fait de / la chose que »', '<p>것 (souvent 거 à l’oral) transforme toute une idée en nom : 제가 좋아하는 <b>거</b> (ce que j’aime) · 한국어를 배우는 <b>것</b>이 재미있어요 (apprendre le coréen, c’est amusant).</p>')
    ],
    ex: [['제가 좋아하는 노래예요.', 'je-ga jo-a-ha-neun no-rae-ye-yo', 'C’est une chanson que j’aime.', '좋아하 + 는 + 노래.'], ['어제 본 드라마 재미있었어?', 'eo-je bon deu-ra-ma jae-mi-i-sseo-sseo', 'Le drama que tu as vu hier, c’était bien ?', '보다 → 본 (passé).'], ['먹을 거 있어?', 'meo-geul geo i-sseo', 'Il y a quelque chose à manger ?', '먹 + 을 (à faire) + 거.']],
    traps: ['예쁜 (adjectif) = présent, pas passé : -(으)ㄴ a deux rôles selon le type de mot.', 'L’ordre inversé demande de la pratique : lis la phrase de la fin vers le début au début.'],
    check: [['« Le film que je regarde » :', ['보는 영화', '본 영화', '볼 영화'], 0, 'Présent → -는.'], ['« Une personne gentille » (착하다) :', ['착하는 사람', '착한 사람'], 1, 'Adjectif → -(으)ㄴ.'], ['« Le travail à faire demain » :', ['내일 하는 일', '내일 할 일'], 1, 'À venir → -(으)ㄹ.']]
  },
  'ko-c4': {
    goal: 'dire « j’ai déjà / je n’ai jamais… » et proposer d’essayer quelque chose.',
    steps: [
      S('-아/어 보다 : essayer', '<p>Verbe en -아/어 + <b>보다</b> (voir) = « faire pour voir », essayer : 먹어 <b>봐요</b> (goûte !), 입어 <b>보세요</b> (essayez-le, en boutique).</p><p>Au passé, ça veut dire « j’ai déjà fait » : 제주도에 가 <b>봤어요</b> (je suis déjà allée à Jeju).</p>'),
      S('-(으)ㄴ 적이 있다 : avoir déjà fait', '<p>Radical + <b>(으)ㄴ 적이 있어요</b> (= il existe une fois où…) : 한국에 간 적이 있어요? (Tu es déjà allée en Corée ?) Réponse négative : -(으)ㄴ 적이 <b>없어요</b> (jamais).</p><p>On combine souvent les deux : 먹어 본 적이 있어요 (j’ai déjà goûté).</p>'),
      S('Déjà, pas encore', '<p>벌써 = déjà (avec surprise) · 아직 = encore / <b>pas encore</b> avec une négation : 아직 안 먹었어요 (je n’ai pas encore mangé).</p>')
    ],
    ex: [['떡볶이 먹어 봤어요?', 'tteok-bo-kki meo-geo bwa-sseo-yo', 'Tu as déjà goûté le tteokbokki ?', '먹어 보다 au passé = avoir déjà goûté.'], ['한국에 간 적이 없어요.', 'han-gu-ge gan jeo-gi eop-seo-yo', 'Je ne suis jamais allée en Corée.', '가다 → 간 + 적이 없어요.'], ['아직 안 봤어요.', 'a-jik an bwa-sseo-yo', 'Je ne l’ai pas encore vu.', '아직 + négation = pas encore.']],
    traps: ['-아/어 보세요 en boutique = « essayez », pas « regardez ».', '적 s’utilise pour une <b>expérience</b>, pas pour une habitude quotidienne.'],
    check: [['« Essaie ce plat ! » :', ['이거 먹어 봐!', '이거 먹은 적 있어!'], 0, '-아/어 보다 = essayer.'], ['« Je n’ai jamais vu ce drama » :', ['이 드라마를 본 적이 없어요', '이 드라마를 아직 봐요'], 0, '-(으)ㄴ 적이 없어요 = jamais.'], ['아직 안 먹었어요 =', ['J’ai déjà mangé', 'Je n’ai pas encore mangé'], 1, '아직 + négation.']]
  },
  'ko-c5': {
    goal: 'promettre (-(으)ㄹ게요), annoncer une décision (-기로 했어요) et un changement (-게 됐어요).',
    steps: [
      S('-(으)ㄹ게요 : je m’engage envers toi', '<p>Radical + <b>ㄹ게요</b> / <b>을게요</b>. C’est un futur <b>tourné vers l’autre</b> : une promesse, ou une décision prise en tenant compte de lui.</p><p>기다릴게 (je t’attendrai) · 전화할게요 (je vous appellerai) · 제가 할게요 (je m’en occupe).</p><p>⚠️ Uniquement à la 1re personne.</p>'),
      S('-기로 했어요 : on a décidé', '<p>Radical + <b>기로 하다</b> = décider de : 같이 가<b>기로 했어요</b> (on a décidé d’y aller ensemble). Typique pour annoncer un plan.</p>'),
      S('-게 됐어요 : c’est arrivé comme ça', '<p>Radical + <b>게 되다</b> = « en venir à, il se trouve que » : un changement qui ne dépend pas (seulement) de toi. 서울에 살<b>게 됐어요</b> (je me retrouve à vivre à Séoul) · 좋아하<b>게 됐어</b> (j’ai fini par l’aimer).</p>')
    ],
    ex: [['꼭 기다릴게.', 'kkok gi-da-ril-ge', 'Je t’attendrai, c’est promis.', '꼭 = sans faute ; -ㄹ게 = promesse.'], ['다음 주에 만나기로 했어요.', 'da-eum ju-e man-na-gi-ro hae-sseo-yo', 'On a décidé de se voir la semaine prochaine.', '-기로 했어요 = décision prise.'], ['한국 회사에서 일하게 됐어요.', 'han-guk hoe-sa-e-seo il-ha-ge dwae-sseo-yo', 'Je vais travailler dans une entreprise coréenne.', 'Changement de situation.']],
    traps: ['« Il t’appellera » ne peut pas être 전화할게요 : on dit 전화할 거예요.', '-ㄹ게요 se prononce « -l-kke-yo ».'],
    check: [['« Je te rappelle » (promesse) :', ['다시 전화할게', '다시 전화할 거예요?', '다시 전화하게 됐어'], 0, 'Promesse → -ㄹ게.'], ['« On a décidé de partir en voyage » :', ['여행 가기로 했어요', '여행 갈게요'], 0, 'Décision → -기로 했어요.'], ['-게 됐어요 exprime…', ['un ordre', 'un changement de situation'], 1, '« En venir à ».']]
  },
  'ko-d1': {
    goal: 'comprendre et placer les interjections qu’on entend dans chaque drama.',
    steps: [
      S('Le coréen oral est très expressif', '<p>Dans les dramas, une bonne partie des répliques sont des <b>réactions</b>. Les reconnaître, c’est comprendre l’émotion avant même les mots.</p>'),
      S('Surprise et stupeur', '<p>• <b>대박</b> : « énorme ! », « trop fort ! » (positif, parfois ironique).</p><p>• <b>헐</b> : « hein ?! », stupeur (souvent négatif ou incrédule).</p><p>• <b>진짜?</b> : « sérieux ? » · <b>미쳤어?</b> : « t’es folle ? » (familier, entre amis seulement).</p>'),
      S('Panique, soupir, supplique', '<p>• <b>어떡해</b> : « qu’est-ce que je vais faire ?! » (panique, ou compassion : « oh non… »).</p><p>• <b>아이고</b> : soupir, douleur, compassion — typique des personnes âgées.</p><p>• <b>잠깐만</b> : « attends une seconde » · <b>제발</b> : « je t’en prie ».</p><p>• <b>됐어</b> : « laisse tomber / ça suffit » (sec) · <b>알았어</b> : « d’accord, compris ».</p>')
    ],
    ex: [['헐, 진짜?', 'heol, jin-jja', 'Hein, sérieux ?', 'Stupeur + incrédulité.'], ['어떡해…', 'eo-tteo-kae', 'Oh non, qu’est-ce que je fais…', 'Prononcé « eo-tteo-kae » (ㅎ aspire le ㄱ).'], ['됐어, 가.', 'dwae-sseo, ga', 'Laisse tomber, va-t’en.', 'Très sec : à éviter avec des inconnus.']],
    traps: ['미쳤어? et 됐어 sont du 반말 : avec des aînés, c’est vexant.', '대박 n’est pas toujours positif : 대박 망했어 = « je me suis complètement plantée ».'],
    check: [['Ton amie t’annonce une super nouvelle. Tu dis…', ['대박!', '아이고…', '됐어'], 0, '대박 = génial !'], ['Panique : « qu’est-ce que je vais faire ? »', ['헐', '어떡해', '알았어'], 1, '어떡해.'], ['아이고 est surtout associé…', ['aux enfants', 'aux personnes âgées / au soupir'], 1, 'Soupir, compassion.']]
  },
  'ko-d2': {
    goal: 'comprendre comment on parle d’amour dans les dramas : avouer, manquer, retenir, promettre.',
    steps: [
      S('좋아해 avant 사랑해', '<p>En coréen, on ne dit pas « je t’aime » tout de suite. <b>좋아해</b> (tu me plais / je t’aime bien) est l’aveu classique. <b>사랑해</b> (je t’aime) est plus lourd, souvent après des épisodes de tension.</p>'),
      S('Le manque et l’attente', '<p>• <b>보고 싶어</b> : tu me manques (« je veux te voir »).</p><p>• <b>기다릴게</b> : je t’attendrai (promesse en -ㄹ게).</p><p>• <b>가지 마 / 떠나지 마</b> : ne pars pas (-지 마 = interdiction familière).</p>'),
      S('Le cœur et la confiance', '<p><b>마음</b> = cœur, sentiments (pas l’organe) : 내 마음 알아? (tu sais ce que je ressens ?). <b>믿어</b> = je te crois / j’ai confiance en toi.</p><p>Et la phrase culte : <b>라면 먹고 갈래?</b> (« tu manges des ramyeon avant de partir ? ») — une invitation à rester, devenue un clin d’œil.</p>')
    ],
    ex: [['너 좋아해.', 'neo jo-a-hae', 'Tu me plais.', 'L’aveu classique, en 반말.'], ['가지 마. 보고 싶을 거야.', 'ga-ji ma. bo-go si-peul geo-ya', 'Ne pars pas. Tu vas me manquer.', '-지 마 + futur -(으)ㄹ 거야.'], ['내 마음 알잖아.', 'nae ma-eum al-ja-na', 'Tu sais bien ce que je ressens.', '-잖아 = « tu sais bien ».']],
    traps: ['사랑하다 se dit aussi pour la famille : 엄마 사랑해.', '좋아하다 s’utilise aussi pour les choses : 커피를 좋아해요 (j’aime le café).'],
    check: [['« Tu me manques » :', ['보고 싶어', '사랑해', '기다려'], 0, '보고 싶어.'], ['« Ne pars pas » :', ['가지 마', '안 가', '가 봐'], 0, '-지 마.'], ['마음 désigne…', ['le cœur (organe)', 'les sentiments'], 1, '마음 = cœur au sens émotionnel.']]
  },
  'ko-d3': {
    goal: 'savoir comment appeler les gens (오빠, 언니, 선배…) au lieu de « tu ».',
    steps: [
      S('Pas de « tu » en coréen', '<p>Le coréen évite les pronoms « tu/vous » (너 est familier, 당신 est rare ou agressif). On appelle les gens par un <b>titre</b> ou un <b>lien</b>, même s’ils ne sont pas de la famille.</p>'),
      S('Grands frères et grandes sœurs', '<table class="tbl"><tr><th></th><th>dit par une femme</th><th>dit par un homme</th></tr><tr><td>homme plus âgé</td><td><b>오빠</b></td><td><b>형</b></td></tr><tr><td>femme plus âgée</td><td><b>언니</b></td><td><b>누나</b></td></tr></table><p>Plus jeune (fille ou garçon) : <b>동생</b>, mais on l’appelle plutôt par son prénom.</p>'),
      S('École, travail, couple', '<p>• <b>선배</b> (aîné à l’école/au travail) · <b>후배</b> (cadet).</p><p>• Travail : titre + 님 → 팀장님, 사장님.</p><p>• Couple : <b>자기야</b> (mon cœur), ou 오빠 pour son copain plus âgé.</p><p>• Prénom + <b>씨</b> : poli entre collègues de même rang (민지 씨).</p>')
    ],
    ex: [['언니, 같이 가요!', 'eon-ni, ga-chi ga-yo', 'Grande sœur, viens avec moi !', 'Une fille à une amie plus âgée.'], ['선배님, 안녕하세요.', 'seon-bae-nim, an-nyeong-ha-se-yo', 'Bonjour (à un aîné).', '선배 + 님 : plus respectueux.'], ['자기야, 어디야?', 'ja-gi-ya, eo-di-ya', 'Mon cœur, t’es où ?', 'Entre amoureux.']],
    traps: ['Une fille ne dit pas 형 ni 누나 (sauf exception humoristique).', '당신 n’est pas un « vous » poli : évite-le.'],
    check: [['Tu es une fille. Ton ami plus âgé :', ['형', '오빠', '누나'], 1, 'Femme → homme plus âgé : 오빠.'], ['Un garçon parle à une femme plus âgée :', ['언니', '누나'], 1, 'Homme → femme plus âgée : 누나.'], ['Ton aîné à l’université :', ['후배', '선배', '동생'], 1, '선배 = aîné.']]
  }
};
