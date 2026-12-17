// Parcours CORÉEN — hangeul + romanisation révisée (calculée automatiquement). Contenus originaux.
// Phrases : eojeol (mots) séparés par des espaces ; « + » sépare une particule ou une terminaison
// collée au mot (저+는 = 저는). Les formes conjuguées des verbes sont générées ci-dessous.

// ---------- Outils hangeul (pour générer les conjugaisons) ----------
const dec = ch => { const n = ch.charCodeAt(0) - 0xAC00; return { l: Math.floor(n / 588), v: Math.floor((n % 588) / 28), t: n % 28 }; };
const enc = (l, v, t = 0) => String.fromCharCode(0xAC00 + l * 588 + v * 28 + t);
const last = s => dec(s[s.length - 1]);
const setLast = (s, f) => { const d = last(s); const r = f(d); return s.slice(0, -1) + enc(r.l, r.v, r.t); };
const hasB = s => last(s).t !== 0;
const T_L = 8, T_SS = 20, T_N = 4, T_B = 17;

// Forme familière au présent (-아/어), base de presque toutes les autres.
function casual(stem, irr) {
  if (stem.endsWith('하')) return stem.slice(0, -1) + '해';
  const d = last(stem);
  if (irr === 'b') { const s = setLast(stem, x => ({ ...x, t: 0 })); return s + '워'; }
  if (irr === 'd') { const s = setLast(stem, x => ({ ...x, t: T_L })); return s + (d.v === 0 || d.v === 8 ? '아' : '어'); }
  if (d.t) return stem + (d.v === 0 || d.v === 8 ? '아' : '어');
  if (stem.endsWith('르') && stem.length > 1) {
    const prev = dec(stem[stem.length - 2]);
    const base = stem.slice(0, -2) + enc(prev.l, prev.v, T_L);
    return base + (prev.v === 0 || prev.v === 8 ? '라' : '러');
  }
  const map = { 0: 0, 4: 4, 1: 1, 5: 5, 6: 6, 8: 9, 13: 14, 20: 6, 11: 10, 16: 16 };
  if (d.v === 18) { // ㅡ tombe
    const prev = stem.length > 1 ? dec(stem[stem.length - 2]) : null;
    return setLast(stem, x => ({ ...x, v: prev && (prev.v === 0 || prev.v === 8) ? 0 : 4 }));
  }
  if (d.v === 20 && d.l === 11) return stem.slice(0, -1) + '여'; // 이 → 여 (rare)
  if (d.v in map) return setLast(stem, x => ({ ...x, v: map[d.v] }));
  return stem + '어';
}
function conj(w, { irr, adj } = {}) {
  const stem = w.slice(0, -1);
  const c = casual(stem, irr);
  const pastStem = setLast(c, x => ({ ...x, t: T_SS }));
  const past = pastStem + '어';
  const dropL = last(stem).t === T_L;
  const sNoL = dropL ? setLast(stem, x => ({ ...x, t: 0 })) : stem;
  const uStem = irr === 'b' ? setLast(stem, x => ({ ...x, t: 0 })) + '우' : irr === 'd' ? setLast(stem, x => ({ ...x, t: T_L })) + '으' : (hasB(stem) && !dropL ? stem + '으' : null);
  const vStem = uStem || sNoL; // radical + 으 éventuel
  const withT = (s, t) => setLast(s, x => ({ ...x, t }));
  const isItda = /있$|없$/.test(stem);
  const f = new Set([
    c, c + '요', past, past + '요', stem + '고', stem + '지만', stem + '지', stem + '지요', stem + '죠', stem + '네요', hasB(stem) ? stem + '습니다' : '',
    c + '서', c + '도', c + '야', c + '줘', c + '줘요', c + '주세요', c + '봐', c + '봐요',
    (uStem ? uStem + '세요' : sNoL + '세요'), (uStem ? uStem + '셨어요' : sNoL + '셨어요'),
    (uStem ? uStem + '면' : stem + '면'), (uStem ? uStem + '니까' : sNoL + '니까'),
    (uStem ? withT(uStem, T_L) : withT(stem, T_L)), (uStem ? withT(uStem, T_L) + '게' : withT(stem, T_L) + '게'), (uStem ? withT(uStem, T_L) + '게요' : withT(stem, T_L) + '게요'),
    (uStem ? withT(uStem, T_L) + '까요' : withT(stem, T_L) + '까요'), (uStem ? withT(uStem, T_L) + '래' : withT(stem, T_L) + '래'),
    stem + '고', stem + '기', stem + '지', stem + '자', stem + '다',
    pastStem + '는데', pastStem + '는데요', pastStem + '습니다', pastStem + '다', pastStem + '지만', pastStem + '고', stem + '기로', (uStem || stem) + '러', stem + '게', stem + '겠다', stem + '겠어', stem + '겠어요', stem + '겠습니다', stem + '지 마', (uStem ? withT(uStem, T_L) : withT(stem, T_L)) + '래요'
  ]);
  if (!hasB(stem)) { f.add(withT(stem, T_B) + '니다'); f.add(withT(stem, T_B) + '니까'); }
  if (adj && !isItda) { const m = uStem ? withT(uStem, T_N) : withT(sNoL, T_N); f.add(m); f.add(m + '데'); }
  else { f.add(sNoL + '는'); f.add(sNoL + '는데'); f.add(sNoL + '는데요'); if (!adj && !isItda) { const m = uStem ? withT(uStem, T_N) : withT(sNoL, T_N); f.add(m); } }
  f.delete(w);
  return [...f].filter(x => x && !/[ㄱ-ㅎ]/.test(x));
}

// ---------- Lettres (jamo) ----------
// [id, jamo, romanisation, nom / remarque, syllabe à prononcer, astuce, variantes acceptées]
const J = [
  ['j_a', 'ㅏ', 'a', 'a — trait vertical, branche vers l’extérieur', '아', 'Le soleil se lève à droite : « a » ouvert.'],
  ['j_eo', 'ㅓ', 'eo', 'eo — « o » ouvert de « porte »', '어', 'Branche vers l’intérieur : bouche ronde mais ouverte.', ['o']],
  ['j_o', 'ㅗ', 'o', 'o — « o » fermé de « beau »', '오', 'Le trait pointe vers le ciel : lèvres arrondies.'],
  ['j_u', 'ㅜ', 'u', 'u — « ou »', '우', 'Le trait pointe vers la terre : « ou ».', ['ou']],
  ['j_eu', 'ㅡ', 'eu', 'eu — « eu » lèvres étirées', '으', 'Une ligne plate = la terre : lèvres plates, sans les arrondir.'],
  ['j_i', 'ㅣ', 'i', 'i — « i »', '이', 'Une ligne debout = l’humain.'],
  ['j_ae', 'ㅐ', 'ae', 'ae — « è »', '애', 'ㅏ + ㅣ. Aujourd’hui prononcé comme ㅔ.', ['e']],
  ['j_e', 'ㅔ', 'e', 'e — « é/è »', '에', 'ㅓ + ㅣ.'],
  ['j_ya', 'ㅑ', 'ya', 'ya — deux branches = un « y » ajouté', '야', 'Deux petits traits : ajoute « y ».'],
  ['j_yeo', 'ㅕ', 'yeo', 'yeo — « yo » ouvert', '여', '', ['yo']],
  ['j_yo', 'ㅛ', 'yo', 'yo — « yo » fermé', '요', ''],
  ['j_yu', 'ㅠ', 'yu', 'yu — « you »', '유', '', ['you']],
  ['j_yae', 'ㅒ', 'yae', 'yae — « yè »', '얘', '', ['ye']],
  ['j_ye', 'ㅖ', 'ye', 'ye — « yé »', '예', ''],
  ['j_wa', 'ㅘ', 'wa', 'wa — ㅗ + ㅏ', '와', 'o + a glissés = « wa ».'],
  ['j_wo', 'ㅝ', 'wo', 'wo — ㅜ + ㅓ', '워', 'ou + eo = « wo ».'],
  ['j_wae', 'ㅙ', 'wae', 'wae — ㅗ + ㅐ', '왜', 'Comme dans 왜 (pourquoi).', ['we']],
  ['j_we', 'ㅞ', 'we', 'we — ㅜ + ㅔ', '웨', '', ['wae']],
  ['j_oe', 'ㅚ', 'oe', 'oe — prononcé « wé »', '외', '', ['we']],
  ['j_wi', 'ㅟ', 'wi', 'wi — « oui »', '위', '', ['oui']],
  ['j_ui', 'ㅢ', 'ui', 'ui — « eu-i » glissé', '의', 'Lu « é » quand c’est la particule 의.'],
  ['j_g', 'ㄱ', 'g', 'g (k en fin de syllabe) — giyeok', '가', 'La langue touche le fond du palais : la forme dessine ce mouvement.', ['k']],
  ['j_n', 'ㄴ', 'n', 'n — nieun', '나', 'La pointe de la langue contre les dents du haut.'],
  ['j_d', 'ㄷ', 'd', 'd (t en fin) — digeut', '다', 'ㄴ avec un trait en plus : son plus fort.', ['t']],
  ['j_r', 'ㄹ', 'r', 'r / l — rieul', '라', '« r » roulé léger entre deux voyelles, « l » en fin de syllabe.', ['l']],
  ['j_m', 'ㅁ', 'm', 'm — mieum', '마', 'Une bouche fermée, carrée.'],
  ['j_b', 'ㅂ', 'b', 'b (p en fin) — bieup', '바', '', ['p']],
  ['j_s', 'ㅅ', 's', 's — siot', '사', 'Une dent : devant ㅣ il se prononce « shi ».'],
  ['j_ng', 'ㅇ', 'ng', 'muet en début, « ng » en fin — ieung', '아', 'Un rond : la gorge. Muet au début d’une syllabe (il garde la place).', ['']],
  ['j_j', 'ㅈ', 'j', 'j — « dj » léger — jieut', '자', '', ['dj']],
  ['j_h', 'ㅎ', 'h', 'h — hieut', '하', ''],
  ['j_k', 'ㅋ', 'k', 'k aspiré — kieuk', '카', 'ㄱ + un trait = un souffle.'],
  ['j_t', 'ㅌ', 't', 't aspiré — tieut', '타', 'ㄷ + un trait = un souffle.'],
  ['j_p', 'ㅍ', 'p', 'p aspiré — pieup', '파', ''],
  ['j_ch', 'ㅊ', 'ch', 'tch aspiré — chieut', '차', 'ㅈ + un trait = un souffle.', ['tch']],
  ['j_kk', 'ㄲ', 'kk', 'k tendu (sans souffle) — ssang-giyeok', '까', 'Lettre doublée = consonne tendue, gorge serrée, aucun souffle.'],
  ['j_tt', 'ㄸ', 'tt', 't tendu — ssang-digeut', '따', ''],
  ['j_pp', 'ㅃ', 'pp', 'p tendu — ssang-bieup', '빠', ''],
  ['j_ss', 'ㅆ', 'ss', 's tendu — ssang-siot', '싸', ''],
  ['j_jj', 'ㅉ', 'jj', 'tch tendu — ssang-jieut', '짜', '']
];

// ---------- Vocabulaire ----------
// [id, mot, français, catégorie, exemple, traduction, extras]   (la romanisation est calculée)
// extras : { v: 1 } verbe, { a: 1 } adjectif, { irr: 'b' | 'd' }, { forms: [...] }, { note }, { deco }
const V = [
  // Mots du hangeul
  ['ai', '아이', 'enfant', 'nom'],
  ['oi', '오이', 'concombre', 'nom'],
  ['uyu', '우유', 'lait', 'nom', '우유+를 마셔요 .', 'Je bois du lait.'],
  ['nara', '나라', 'pays', 'nom'],
  ['bada', '바다', 'mer', 'nom', '바다+가 정말 예뻐요 .', 'La mer est vraiment belle.'],
  ['namu', '나무', 'arbre', 'nom'],
  ['meori', '머리', 'tête, cheveux', 'nom'],
  ['saram', '사람', 'personne', 'nom', '좋은 사람+이에요 .', 'C’est quelqu’un de bien.'],
  ['eomeoni', '어머니', 'mère', 'nom'],
  ['hana_k', '한국', 'Corée', 'nom', '한국+에 가고 싶어요 .', 'Je veux aller en Corée.'],
  ['hangugeo', '한국어', 'langue coréenne', 'nom', '한국어+를 공부해요 .', 'J’étudie le coréen.'],
  ['kopi', '커피', 'café', 'nom', '커피 한 잔 주세요 .', 'Un café, s’il vous plaît.'],
  ['cha', '차', 'thé / voiture', 'nom', '차+를 마실래요 ?', 'Tu veux boire un thé ?', { note: 'Même mot pour « thé » (茶) et « voiture » (車) : le contexte tranche.' }],
  ['ttal', '딸기', 'fraise', 'nom'],
  ['ppang', '빵', 'pain', 'nom'],
  ['ssal', '쌀', 'riz (cru)', 'nom'],
  ['jjigae', '찌개', 'ragoût coréen', 'nom'],
  ['kal', '칼', 'couteau', 'nom'],
  ['pa', '파', 'ciboule', 'nom'],
  ['gwail', '과일', 'fruit', 'nom'],
  ['ui_sa', '의사', 'médecin', 'nom'],
  ['gachi', '같이', 'ensemble', 'adverbe', '같이 가요 !', 'Allons-y ensemble !', { note: 'Se prononce « gachi » : ㅌ + 이 devient « chi » (palatalisation).' }],
  // Salutations, expressions
  ['annyeonghaseyo', '안녕하세요', 'bonjour (poli)', 'expression', '안녕하세요 ? 저+는 레아+예요 .', 'Bonjour ! Je suis Léa.', { deco: '안녕 (paix, bien-être) + 하세요 : « êtes-vous en paix ? ». Sert le matin, le midi et le soir.' }],
  ['annyeong', '안녕', 'salut / ciao (familier)', 'expression', '안녕 ! 잘 지냈어 ?', 'Salut ! Tu vas bien ?'],
  ['gamsahamnida', '감사합니다', 'merci (formel)', 'expression'],
  ['gomawo', '고마워', 'merci (familier)', 'expression', { forms: ['고마워요', '고맙습니다'] }],
  ['joesong', '죄송합니다', 'je suis désolé(e) (très poli)', 'expression', { forms: ['죄송해요'] }],
  ['mianhae', '미안해', 'pardon (familier)', 'expression', '늦어서 미안해 .', 'Désolé(e) d’être en retard.', { forms: ['미안해요', '미안합니다'] }],
  ['gwaenchanta', '괜찮다', 'aller bien, ne pas être grave', 'adjectif', '괜찮아요 ?', 'Ça va ? / Ce n’est pas grave ?', { a: 1, forms: ['괜찮아', '괜찮아요'] }],
  ['ne', '네', 'oui (poli)', 'expression'],
  ['aniyo', '아니요', 'non (poli)', 'expression'],
  ['eung', '응', 'ouais (familier)', 'expression'],
  ['ani', '아니', 'non (familier)', 'expression'],
  ['annyeonghi_gaseyo', '안녕히 가세요', 'au revoir (à celui qui part)', 'expression'],
  ['annyeonghi_gyeseyo', '안녕히 계세요', 'au revoir (à celui qui reste)', 'expression'],
  ['banga', '반갑습니다', 'enchanté(e)', 'expression', { forms: ['반가워요', '반가워'] }],
  ['cheoeum', '처음 뵙겠습니다', 'enchanté(e) (première rencontre, très poli)', 'expression'],
  ['jal_meokgetseumnida', '잘 먹겠습니다', 'bon appétit (avant de manger)', 'expression', { note: 'Littéralement « je vais bien manger » : on remercie celui qui offre le repas.' }],
  ['sugo', '수고하셨습니다', 'merci pour ton travail', 'expression', { forms: ['수고하세요', '수고했어'] }],
  ['hwaiting', '화이팅', 'courage ! / allez !', 'expression', '오늘+도 화이팅 !', 'Courage pour aujourd’hui aussi !'],
  ['daebak', '대박', 'génial ! / énorme !', 'expression', '대박 ! 진짜 ?', 'Énorme ! Sérieux ?'],
  ['jinjja', '진짜', 'vraiment, sérieux', 'adverbe', '진짜 ?', 'Sérieux ?'],
  ['heol', '헐', 'oh là là / hein ?! (stupeur)', 'expression'],
  ['aigo', '아이고', 'aïe / oh là là (fatigue, pitié)', 'expression'],
  ['eotteokae', '어떡해', 'qu’est-ce que je fais ?! (panique)', 'expression', '어떡해 … 늦었어 !', 'Oh non… je suis en retard !', { forms: ['어떡해요', '어떡하지'] }],
  ['jamkkanman', '잠깐만', 'attends une seconde', 'expression', '잠깐만+요 !', 'Attendez une seconde !'],
  ['jebal', '제발', 'je t’en prie, par pitié', 'adverbe'],
  ['geurae', '그래', 'd’accord / ah bon', 'expression', { forms: ['그래요', '그래서'] }],
  ['chukha', '축하해', 'félicitations', 'expression', '생일 축하해 !', 'Joyeux anniversaire !', { forms: ['축하해요', '축하합니다'] }],
  ['jalja', '잘 자', 'bonne nuit (familier)', 'expression'],
  // Personnes
  ['jeo', '저', 'je, moi (poli)', 'pronom', '저+는 학생+이에요 .', 'Je suis étudiant(e).'],
  ['na', '나', 'je, moi (familier)', 'pronom', '나+도 !', 'Moi aussi !'],
  ['je', '제', 'mon, ma (poli)', 'déterminant', '제 이름+은 레아+예요 .', 'Je m’appelle Léa.'],
  ['nae', '내', 'mon, ma (familier)', 'déterminant', '내 거+야 .', 'C’est à moi.'],
  ['uri', '우리', 'nous, notre', 'pronom', '우리 집+에 가자 .', 'Allons chez nous.', { note: 'On dit « notre maman », « notre pays » même seul : 우리 exprime l’appartenance au groupe.' }],
  ['neo', '너', 'tu, toi (familier)', 'pronom', '너+는 ?', 'Et toi ?'],
  ['dangsin', '당신', 'vous / mon chéri (époux)', 'pronom', { note: 'Peu employé pour « vous » : on répète plutôt le nom ou le titre de la personne.' }],
  ['chingu', '친구', 'ami(e)', 'nom', '제 친구+예요 .', 'C’est mon ami(e).'],
  ['gajok', '가족', 'famille', 'nom'],
  ['eomma', '엄마', 'maman', 'nom'],
  ['appa', '아빠', 'papa', 'nom'],
  ['oppa', '오빠', 'grand frère (dit par une fille) / chéri', 'nom', '오빠 , 같이 가 !', 'Oppa, viens avec moi !', { note: 'Utilisé par une femme pour un frère ou un homme plus âgé proche. En drama, souvent romantique.' }],
  ['eonni', '언니', 'grande sœur (dit par une fille)', 'nom'],
  ['hyeong', '형', 'grand frère (dit par un garçon)', 'nom'],
  ['nuna', '누나', 'grande sœur (dit par un garçon)', 'nom'],
  ['dongsaeng', '동생', 'petit frère / petite sœur, cadet(te)', 'nom'],
  ['seonbae', '선배', 'aîné(e) (école, travail)', 'nom', '선배 , 고마워요 .', 'Merci, senpai.'],
  ['hubae', '후배', 'cadet(te) (école, travail)', 'nom'],
  ['seonsaengnim', '선생님', 'professeur(e), maître', 'nom'],
  ['haksaeng', '학생', 'étudiant(e), élève', 'nom'],
  ['namja', '남자', 'homme', 'nom'],
  ['yeoja', '여자', 'femme', 'nom'],
  ['namjachingu', '남자친구', 'petit ami', 'nom', { note: 'Souvent abrégé 남친.' }],
  ['yeojachingu', '여자친구', 'petite amie', 'nom', { note: 'Souvent abrégé 여친.' }],
  ['sajangnim', '사장님', 'patron(ne), directeur (titre poli)', 'nom', { note: 'Aussi employé pour s’adresser au patron d’un restaurant ou d’une boutique.' }],
  ['ssi', '씨', 'M. / Mme (après le prénom)', 'suffixe', '지우 씨 , 안녕하세요 .', 'Bonjour, Jiu.'],
  ['jagiya', '자기야', 'mon cœur (couple)', 'expression'],
  // Démonstratifs, lieux
  ['igeo', '이거', 'ceci', 'pronom', '이거 얼마+예요 ?', 'Combien coûte ceci ?'],
  ['geugeo', '그거', 'cela (près de toi)', 'pronom'],
  ['jeogeo', '저거', 'cela (là-bas)', 'pronom'],
  ['yeogi', '여기', 'ici', 'pronom', '여기+요 !', 'Excusez-moi ! (pour appeler)'],
  ['geogi', '거기', 'là (près de toi)', 'pronom'],
  ['jeogi', '저기', 'là-bas', 'pronom', '저기+요 !', 'S’il vous plaît ! (pour interpeller)'],
  ['eodi', '어디', 'où', 'interrogatif', '화장실+이 어디+예요 ?', 'Où sont les toilettes ?'],
  ['mwo', '뭐', 'quoi', 'interrogatif', '뭐 먹어 ?', 'Tu manges quoi ?', { forms: ['뭘', '뭐가'] }],
  ['nugu', '누구', 'qui', 'interrogatif', '누구+예요 ?', 'Qui est-ce ?', { forms: ['누가'] }],
  ['eonje', '언제', 'quand', 'interrogatif'],
  ['wae', '왜', 'pourquoi', 'interrogatif', '왜 울어 ?', 'Pourquoi tu pleures ?'],
  ['eotteoke', '어떻게', 'comment', 'interrogatif', '어떻게 알았어 ?', 'Comment tu l’as su ?'],
  ['eolma', '얼마', 'combien (prix)', 'interrogatif'],
  ['myeot', '몇', 'combien (nombre)', 'interrogatif', '몇 살+이에요 ?', 'Quel âge as-tu ?'],
  ['jip', '집', 'maison, chez soi', 'nom', '집+에 가요 .', 'Je rentre à la maison.'],
  ['hakgyo', '학교', 'école', 'nom'],
  ['hoesa', '회사', 'entreprise, bureau', 'nom', '회사+에서 일해요 .', 'Je travaille dans une entreprise.'],
  ['byeongwon', '병원', 'hôpital', 'nom'],
  ['yeok', '역', 'gare, station', 'nom'],
  ['jihacheol', '지하철', 'métro', 'nom', '지하철+로 가요 .', 'J’y vais en métro.'],
  ['beoseu', '버스', 'bus', 'nom'],
  ['taeksi', '택시', 'taxi', 'nom'],
  ['gonghang', '공항', 'aéroport', 'nom'],
  ['hotel', '호텔', 'hôtel', 'nom'],
  ['bang', '방', 'chambre, pièce', 'nom'],
  ['hwajangsil', '화장실', 'toilettes', 'nom'],
  ['sikdang', '식당', 'restaurant', 'nom'],
  ['kape', '카페', 'café (lieu)', 'nom'],
  ['sijang', '시장', 'marché', 'nom'],
  ['gage', '가게', 'boutique', 'nom'],
  ['pyeonuijeom', '편의점', 'supérette 24h/24', 'nom'],
  ['oreunjjok', '오른쪽', 'droite', 'nom', '오른쪽+으로 가세요 .', 'Allez à droite.'],
  ['oenjjok', '왼쪽', 'gauche', 'nom'],
  ['ap', '앞', 'devant', 'nom', '역 앞+에서 만나요 .', 'Retrouvons-nous devant la gare.'],
  ['dwi', '뒤', 'derrière', 'nom'],
  ['yeop', '옆', 'à côté', 'nom'],
  ['jjok', '쭉', 'tout droit', 'adverbe', '쭉 가세요 .', 'Allez tout droit.'],
  ['seoul', '서울', 'Séoul', 'nom'],
  ['busan', '부산', 'Busan', 'nom'],
  ['peurangseu', '프랑스', 'France', 'nom', '프랑스+에서 왔어요 .', 'Je viens de France.'],
  ['peurangseu_saram', '프랑스 사람', 'Français(e)', 'nom'],
  // Choses
  ['mul', '물', 'eau', 'nom', '물 좀 주세요 .', 'De l’eau, s’il vous plaît.'],
  ['bap', '밥', 'riz cuit / repas', 'nom', '밥 먹었어 ?', 'Tu as mangé ?', { note: '« Tu as mangé ? » est une salutation affectueuse courante.' }],
  ['gimchi', '김치', 'kimchi', 'nom'],
  ['gogi', '고기', 'viande', 'nom'],
  ['ramyeon', '라면', 'nouilles instantanées', 'nom', '라면 먹고 갈래 ?', 'Tu veux manger des ramyeon avant de partir ?', { note: 'Phrase culte des dramas : une invitation sous-entendue à rester.' }],
  ['tteokbokki', '떡볶이', 'tteokbokki (gâteaux de riz épicés)', 'nom'],
  ['chikin', '치킨', 'poulet frit', 'nom'],
  ['sul', '술', 'alcool', 'nom'],
  ['soju', '소주', 'soju', 'nom'],
  ['maekju', '맥주', 'bière', 'nom'],
  ['menyu', '메뉴', 'menu, carte', 'nom'],
  ['ireum', '이름', 'nom, prénom', 'nom', '이름+이 뭐+예요 ?', 'Comment tu t’appelles ?'],
  ['sarang', '사랑', 'amour', 'nom'],
  ['maeum', '마음', 'cœur, sentiments', 'nom', '내 마음+을 몰라 ?', 'Tu ne comprends pas ce que je ressens ?'],
  ['nun', '눈', 'œil / neige', 'nom', '눈+이 와요 .', 'Il neige.'],
  ['kkum', '꿈', 'rêve', 'nom', '꿈+이 뭐+예요 ?', 'Quel est ton rêve ?'],
  ['haneul', '하늘', 'ciel', 'nom'],
  ['byeol', '별', 'étoile', 'nom'],
  ['dal', '달', 'lune / mois', 'nom'],
  ['bam', '밤', 'nuit', 'nom'],
  ['achim', '아침', 'matin / petit-déjeuner', 'nom'],
  ['jeomsim', '점심', 'midi / déjeuner', 'nom'],
  ['jeonyeok', '저녁', 'soir / dîner', 'nom'],
  ['oneul', '오늘', 'aujourd’hui', 'nom'],
  ['naeil', '내일', 'demain', 'nom', '내일 봐 !', 'À demain !'],
  ['eoje', '어제', 'hier', 'nom'],
  ['jigeum', '지금', 'maintenant', 'nom', '지금 어디+야 ?', 'T’es où, là ?'],
  ['sigan', '시간', 'temps, heure(s)', 'nom', '시간+이 없어요 .', 'Je n’ai pas le temps.'],
  ['jumal', '주말', 'week-end', 'nom'],
  ['saengil', '생일', 'anniversaire', 'nom'],
  ['don', '돈', 'argent', 'nom'],
  ['won', '원', 'won (monnaie)', 'nom'],
  ['chaek', '책', 'livre', 'nom'],
  ['haendeupon', '핸드폰', 'téléphone portable', 'nom'],
  ['norae', '노래', 'chanson', 'nom', '이 노래 좋아해요 .', 'J’aime cette chanson.'],
  ['yeonghwa', '영화', 'film', 'nom'],
  ['deurama', '드라마', 'drama, série', 'nom'],
  ['eumak', '음악', 'musique', 'nom'],
  ['bi', '비', 'pluie', 'nom', '비+가 와요 .', 'Il pleut.'],
  ['nalssi', '날씨', 'temps (météo)', 'nom'],
  ['yeogwon', '여권', 'passeport', 'nom'],
  ['yeyak', '예약', 'réservation', 'nom'],
  ['pyo', '표', 'billet, ticket', 'nom'],
  ['ot', '옷', 'vêtement', 'nom'],
  ['yaksok', '약속', 'promesse / rendez-vous', 'nom', '약속+해 .', 'Promets-le.'],
  ['geu', '그', 'ce…-là / il', 'déterminant'],
  ['i_this', '이', 'ce, cette (ici)', 'déterminant'],
  ['geureonde', '그런데', 'mais, au fait', 'conjonction', { forms: ['근데'] }],
  ['geuraeseo', '그래서', 'donc, c’est pourquoi', 'conjonction'],
  ['geurigo', '그리고', 'et, et puis', 'conjonction'],
  ['hajiman', '하지만', 'mais', 'conjonction'],
  ['jeok', '적', 'fois (expérience)', 'nom', { note: 'Dans -(으)ㄴ 적이 있다 : « avoir déjà fait ».' }],
  ['su', '수', 'moyen, possibilité', 'nom', { note: 'Dans -(으)ㄹ 수 있다 : « pouvoir ».' }],
  ['geot', '것', 'chose, le fait de', 'nom', { forms: ['거', '걸', '거예요', '거야', '겁니다'] }],
  ['ttaemun', '때문', 'à cause de', 'nom', { forms: ['때문에'] }],
  ['ttae', '때', 'moment, quand', 'nom'],
  // Nombres
  ['il', '일', 'un (1, sino-coréen) / travail', 'nombre'],
  ['i2', '이', 'deux (2, sino-coréen)', 'nombre'],
  ['sam', '삼', 'trois (3, sino)', 'nombre'],
  ['sa', '사', 'quatre (4, sino)', 'nombre'],
  ['o5', '오', 'cinq (5, sino)', 'nombre'],
  ['yuk', '육', 'six (6, sino)', 'nombre'],
  ['chil', '칠', 'sept (7, sino)', 'nombre'],
  ['pal', '팔', 'huit (8, sino) / bras', 'nombre'],
  ['gu', '구', 'neuf (9, sino)', 'nombre'],
  ['sip', '십', 'dix (10, sino)', 'nombre'],
  ['baek', '백', 'cent', 'nombre'],
  ['cheon', '천', 'mille', 'nombre'],
  ['man', '만', 'dix mille', 'nombre', { note: 'Les grands nombres se comptent par 10 000 : 오만 원 = 50 000 wons.' }],
  ['hana', '하나', 'un (natif)', 'nombre', { forms: ['한'] }],
  ['dul', '둘', 'deux (natif)', 'nombre', { forms: ['두'] }],
  ['set', '셋', 'trois (natif)', 'nombre', { forms: ['세'] }],
  ['net', '넷', 'quatre (natif)', 'nombre', { forms: ['네'] }],
  ['daseot', '다섯', 'cinq (natif)', 'nombre'],
  ['yeol', '열', 'dix (natif)', 'nombre'],
  ['seumul', '스물', 'vingt (natif)', 'nombre', { forms: ['스무'] }],
  ['gae', '개', 'classificateur : objets', 'classificateur'],
  ['myeong', '명', 'classificateur : personnes', 'classificateur', '두 명+이에요 .', 'Nous sommes deux.'],
  ['sal', '살', 'classificateur : ans (âge)', 'classificateur', '스물 살+이에요 .', 'J’ai vingt ans.'],
  ['jan', '잔', 'classificateur : verres, tasses', 'classificateur'],
  ['si', '시', 'heure (avec nombres natifs)', 'classificateur', '세 시+에 만나요 .', 'On se voit à 3 h.'],
  ['bun', '분', 'minute / personne (honorifique)', 'classificateur'],
  // Adverbes
  ['neomu', '너무', 'trop, tellement', 'adverbe', '너무 좋아 !', 'J’adore ! (c’est tellement bien)'],
  ['aju', '아주', 'très', 'adverbe'],
  ['jogeum', '조금', 'un peu', 'adverbe', { forms: ['좀'] }],
  ['mani', '많이', 'beaucoup', 'adverbe', '많이 드세요 .', 'Mangez bien (servez-vous).'],
  ['jal', '잘', 'bien', 'adverbe'],
  ['mot', '못', 'ne pas pouvoir', 'adverbe', '못 가요 .', 'Je ne peux pas y aller.'],
  ['an', '안', 'ne… pas (négation)', 'adverbe', '안 먹어요 .', 'Je ne mange pas.'],
  ['dasi', '다시', 'de nouveau', 'adverbe', '다시 만나요 .', 'Revoyons-nous.'],
  ['ppalli', '빨리', 'vite', 'adverbe', '빨리 와 !', 'Viens vite !'],
  ['cheoncheonhi', '천천히', 'lentement', 'adverbe', '천천히 말해 주세요 .', 'Parlez lentement, s’il vous plaît.'],
  ['beolsseo', '벌써', 'déjà', 'adverbe'],
  ['ajik', '아직', 'encore, pas encore', 'adverbe'],
  ['hangsang', '항상', 'toujours', 'adverbe'],
  ['hoksi', '혹시', 'par hasard, est-ce que…', 'adverbe', '혹시 영어 하세요 ?', 'Est-ce que par hasard vous parlez anglais ?'],
  ['jeongmal', '정말', 'vraiment', 'adverbe'],
  ['ije', '이제', 'maintenant, désormais', 'adverbe'],
  ['kkok', '꼭', 'absolument, sans faute', 'adverbe', '꼭 와 !', 'Viens absolument !'],
  // Verbes
  ['gada', '가다', 'aller', 'verbe', '어디 가요 ?', 'Où vas-tu ?', { v: 1 }],
  ['oda', '오다', 'venir', 'verbe', '빨리 와 !', 'Viens vite !', { v: 1 }],
  ['meokda', '먹다', 'manger', 'verbe', '같이 먹어요 .', 'Mangeons ensemble.', { v: 1 }],
  ['masida', '마시다', 'boire', 'verbe', '커피+를 마셔요 .', 'Je bois un café.', { v: 1 }],
  ['boda', '보다', 'voir, regarder', 'verbe', '드라마+를 봐요 .', 'Je regarde un drama.', { v: 1 }],
  ['hada', '하다', 'faire', 'verbe', '뭐 해 ?', 'Tu fais quoi ?', { v: 1 }],
  ['itda', '있다', 'y avoir, avoir, être (quelque part)', 'verbe', '시간+이 있어요 ?', 'Tu as le temps ?', { v: 1 }],
  ['eopda', '없다', 'ne pas y avoir, ne pas avoir', 'verbe', '돈+이 없어요 .', 'Je n’ai pas d’argent.', { v: 1 }],
  ['joahada', '좋아하다', 'aimer (bien), apprécier', 'verbe', '너+를 좋아해 .', 'Je t’aime bien (tu me plais).', { v: 1 }],
  ['saranghada', '사랑하다', 'aimer (d’amour)', 'verbe', '사랑해 .', 'Je t’aime.', { v: 1 }],
  ['alda', '알다', 'savoir, connaître', 'verbe', '알았어 .', 'D’accord, compris.', { v: 1 }],
  ['moreuda', '모르다', 'ne pas savoir', 'verbe', '몰라요 .', 'Je ne sais pas.', { v: 1 }],
  ['salda', '살다', 'vivre, habiter', 'verbe', '서울+에 살아요 .', 'J’habite à Séoul.', { v: 1 }],
  ['jada', '자다', 'dormir', 'verbe', { v: 1 }],
  ['ireonada', '일어나다', 'se lever', 'verbe', { v: 1 }],
  ['gongbuhada', '공부하다', 'étudier', 'verbe', { v: 1 }],
  ['ilhada', '일하다', 'travailler', 'verbe', { v: 1 }],
  ['mannada', '만나다', 'rencontrer, voir (quelqu’un)', 'verbe', '만나서 반가워요 .', 'Ravi(e) de te rencontrer.', { v: 1 }],
  ['gidarida', '기다리다', 'attendre', 'verbe', '기다릴게 .', 'Je t’attendrai.', { v: 1 }],
  ['juda', '주다', 'donner', 'verbe', '물 좀 주세요 .', 'De l’eau, s’il vous plaît.', { v: 1 }],
  ['batda', '받다', 'recevoir', 'verbe', { v: 1 }],
  ['sada', '사다', 'acheter', 'verbe', { v: 1 }],
  ['deutda', '듣다', 'écouter', 'verbe', '음악+을 들어요 .', 'J’écoute de la musique.', { v: 1, irr: 'd' }],
  ['malhada', '말하다', 'parler, dire', 'verbe', { v: 1 }],
  ['ilkda', '읽다', 'lire', 'verbe', { v: 1 }],
  ['sseuda', '쓰다', 'écrire / utiliser', 'verbe', { v: 1 }],
  ['anjda', '앉다', 's’asseoir', 'verbe', '여기 앉으세요 .', 'Asseyez-vous ici.', { v: 1 }],
  ['tada', '타다', 'monter (dans un véhicule)', 'verbe', { v: 1 }],
  ['naerida', '내리다', 'descendre (d’un véhicule) / tomber (pluie)', 'verbe', { v: 1 }],
  ['baeuda', '배우다', 'apprendre', 'verbe', '한국어+를 배워요 .', 'J’apprends le coréen.', { v: 1 }],
  ['gareuchida', '가르치다', 'enseigner', 'verbe', { v: 1 }],
  ['ulda', '울다', 'pleurer', 'verbe', '울지 마 .', 'Ne pleure pas.', { v: 1 }],
  ['utda', '웃다', 'rire, sourire', 'verbe', { v: 1 }],
  ['georeda', '걷다', 'marcher', 'verbe', { v: 1, irr: 'd' }],
  ['chatda', '찾다', 'chercher, trouver', 'verbe', { v: 1 }],
  ['doeda', '되다', 'devenir / être possible', 'verbe', '됐어 .', 'Laisse tomber. / Ça suffit.', { v: 1 }],
  ['mitda', '믿다', 'croire, avoir confiance', 'verbe', '나+를 믿어 .', 'Fais-moi confiance.', { v: 1 }],
  ['itda2', '잊다', 'oublier', 'verbe', { v: 1 }],
  ['tteonada', '떠나다', 'partir, quitter', 'verbe', '떠나지 마 .', 'Ne pars pas.', { v: 1 }],
  ['jikida', '지키다', 'protéger, tenir (une promesse)', 'verbe', '내+가 지킬게 .', 'Je te protégerai.', { v: 1 }],
  ['sipda', '싶다', 'vouloir (après -고)', 'auxiliaire', '보고 싶어 .', 'Tu me manques.', { a: 1, note: 'Toujours après un verbe + 고 : 가고 싶어요 = je veux y aller. 보고 싶어 = « je veux te voir » = tu me manques.' }],
  ['mianhada', '미안하다', 'être désolé', 'adjectif', { a: 1 }],
  ['jeonhwahada', '전화하다', 'téléphoner', 'verbe', '전화할게 .', 'Je t’appellerai.', { v: 1 }],
  ['yaksokhada', '약속하다', 'promettre', 'verbe', '약속해 ?', 'Tu promets ?', { v: 1 }],
  ['deusida', '드시다', 'manger, boire (honorifique)', 'verbe', '많이 드세요 .', 'Bon appétit (servez-vous bien).', { v: 1, forms: ['드세요', '드셨어요', '드실래요', '드세요?'] }],
  ['gyesida', '계시다', 'être, se trouver (honorifique)', 'verbe', { v: 1, forms: ['계세요', '계셨어요', '계십니다'] }],
  ['jumusida', '주무시다', 'dormir (honorifique)', 'verbe', '안녕히 주무세요 .', 'Bonne nuit (poli).', { v: 1, forms: ['주무세요', '주무셨어요'] }],
  ['jinaeda', '지내다', 'passer (le temps), aller (bien)', 'verbe', '잘 지냈어요 ?', 'Tu vas bien ? (depuis le temps)', { v: 1 }],
  // Adjectifs
  ['jota', '좋다', 'être bien, bon', 'adjectif', '좋아요 !', 'D’accord ! / C’est bien !', { a: 1 }],
  ['sireota', '싫다', 'ne pas aimer, détester', 'adjectif', '싫어 !', 'Non ! / Je n’en veux pas !', { a: 1 }],
  ['keuda', '크다', 'être grand', 'adjectif', { a: 1 }],
  ['jakda', '작다', 'être petit', 'adjectif', { a: 1 }],
  ['manta', '많다', 'être nombreux', 'adjectif', '사람+이 많아요 .', 'Il y a beaucoup de monde.', { a: 1 }],
  ['masitda', '맛있다', 'être délicieux', 'adjectif', '진짜 맛있어요 !', 'C’est vraiment délicieux !', { a: 1 }],
  ['yeppeuda', '예쁘다', 'être joli(e)', 'adjectif', '정말 예뻐요 .', 'C’est vraiment joli.', { a: 1 }],
  ['gilda', '길다', 'être long(ue)', 'adjectif', '밤+이 너무 길어 .', 'La nuit est trop longue.', { a: 1 }],
  ['ganghada', '강하다', 'être fort(e)', 'adjectif', '나+는 강해 .', 'Je suis fort(e).', { a: 1 }],
  ['himnaeda', '힘내다', 'reprendre courage, tenir bon', 'verbe', '힘내 !', 'Courage ! Tiens bon !', { v: 1 }],
  ['meositda', '멋있다', 'être classe, beau (style)', 'adjectif', { a: 1 }],
  ['bissada', '비싸다', 'être cher', 'adjectif', '너무 비싸요 .', 'C’est trop cher.', { a: 1 }],
  ['ssada', '싸다', 'être bon marché', 'adjectif', { a: 1 }],
  ['deopda', '덥다', 'faire chaud', 'adjectif', '오늘 너무 더워요 .', 'Il fait trop chaud aujourd’hui.', { a: 1, irr: 'b' }],
  ['chupda', '춥다', 'faire froid', 'adjectif', { a: 1, irr: 'b' }],
  ['bappeuda', '바쁘다', 'être occupé', 'adjectif', { a: 1 }],
  ['pigonhada', '피곤하다', 'être fatigué', 'adjectif', { a: 1 }],
  ['haengbokhada', '행복하다', 'être heureux', 'adjectif', '너무 행복해 .', 'Je suis si heureuse.', { a: 1 }],
  ['seulpeuda', '슬프다', 'être triste', 'adjectif', { a: 1 }],
  ['apeuda', '아프다', 'avoir mal, être malade', 'adjectif', '머리+가 아파요 .', 'J’ai mal à la tête.', { a: 1 }],
  ['jaemitda', '재미있다', 'être amusant, intéressant', 'adjectif', '이 드라마 재미있어요 .', 'Ce drama est génial.', { a: 1 }],
  ['eoryeopda', '어렵다', 'être difficile', 'adjectif', { a: 1, irr: 'b' }],
  ['swipda', '쉽다', 'être facile', 'adjectif', { a: 1, irr: 'b' }],
  ['meolda', '멀다', 'être loin', 'adjectif', { a: 1 }],
  ['gakkapda', '가깝다', 'être proche', 'adjectif', { a: 1, irr: 'b' }],
  ['michida', '미치다', 'devenir fou', 'verbe', '미쳤어 ?', 'T’es folle ?!', { v: 1 }],
  // Mots des scènes et du voyage
  ['annyeonghi', '안녕히', 'en paix (dans les formules d’adieu)', 'adverbe'],
  ['yeongeo', '영어', 'anglais (langue)', 'nom'],
  ['neutda', '늦다', 'être en retard, tard', 'verbe', '늦어서 미안해 .', 'Désolé(e) d’être en retard.', { v: 1 }],
  ['museun', '무슨', 'quel (genre de)', 'déterminant', '무슨 일+이에요 ?', 'Qu’est-ce qui se passe ?'],
  ['il_work', '일', 'affaire, travail, chose', 'nom'],
  ['haru', '하루', 'une journée', 'nom'],
  ['moim', '모임', 'réunion, rassemblement', 'nom'],
  ['halmeoni', '할머니', 'grand-mère', 'nom'],
  ['geokjeonghada', '걱정하다', 's’inquiéter', 'verbe', '걱정하지 마 .', 'Ne t’inquiète pas.', { v: 1 }],
  ['geureom', '그럼', 'alors, dans ce cas', 'conjonction'],
  ['ajeossi', '아저씨', 'monsieur (homme d’âge mûr)', 'nom'],
  ['ttaraoda', '따라오다', 'suivre', 'verbe', { v: 1 }],
  ['cheoeum2', '처음', 'début, première fois', 'nom', '처음+이에요 .', 'C’est la première fois.'],
  ['nyeon', '년', 'an, année', 'classificateur'],
  ['dongan', '동안', 'pendant', 'nom'],
  ['gieok', '기억', 'souvenir, mémoire', 'nom', '기억 안 나요 .', 'Je ne m’en souviens pas.'],
  ['nada', '나다', 'sortir, se produire (기억이 나다 : se souvenir)', 'verbe', { v: 1 }],
  ['ibeon', '이번', 'cette fois', 'nom'],
  ['amugeotdo', '아무것도', 'rien (avec négation)', 'pronom'],
  ['sueop', '수업', 'cours, classe', 'nom'],
  ['sijakhada', '시작하다', 'commencer', 'verbe', { v: 1 }],
  ['geunyang', '그냥', 'juste, comme ça', 'adverbe'],
  ['siheom', '시험', 'examen', 'nom'],
  ['mangchida', '망치다', 'rater, gâcher', 'verbe', { v: 1 }],
  ['eoseo', '어서', 'vite, je vous en prie', 'adverbe', '어서 오세요 .', 'Bienvenue.'],
  ['kkeutnada', '끝나다', 'se terminer', 'verbe', { v: 1 }],
  ['gyeran', '계란', 'œuf', 'nom'],
  ['neota', '넣다', 'mettre dedans', 'verbe', { v: 1 }],
  ['seongham', '성함', 'nom (honorifique)', 'nom'],
  ['boida', '보이다', 'montrer, être visible', 'verbe', '여권 좀 보여 주세요 .', 'Montrez-moi votre passeport, s’il vous plaît.', { v: 1 }],
  ['cheung', '층', 'étage', 'classificateur'],
  ['ilgop', '일곱', 'sept (natif)', 'nombre'],
  ['gimchijjigae', '김치찌개', 'ragoût au kimchi', 'nom'],
  ['baegopeuda', '배고프다', 'avoir faim', 'adjectif', '배고파요 .', 'J’ai faim.', { a: 1 }],
  ['maepda', '맵다', 'être épicé', 'adjectif', '너무 매워요 !', 'C’est trop épicé !', { a: 1, irr: 'b' }],
  ['dopda', '돕다', 'aider', 'verbe', '도와 주세요 !', 'Aidez-moi !', { v: 1, forms: ['도와', '도와요', '도와줘', '도와 주세요', '도왔어요', '도울게요'] }],
  ['deurida', '드리다', 'donner (humble, à un supérieur)', 'verbe', '뭐 드릴까요 ?', 'Qu’est-ce que je vous sers ?', { v: 1 }],
  ['hoseon', '호선', 'ligne (de métro)', 'classificateur'],
  ['jeonggeojang', '정거장', 'arrêt, station', 'nom'],
  ['garatada', '갈아타다', 'changer (de ligne)', 'verbe', { v: 1 }],
  ['gyotongkadeu', '교통카드', 'carte de transport', 'nom'],
  ['kadeu', '카드', 'carte (bancaire)', 'nom'],
  ['gugyeonghada', '구경하다', 'regarder, flâner', 'verbe', { v: 1 }],
  ['boepda', '뵙다', 'voir, rencontrer (humble)', 'verbe', { forms: ['뵙겠습니다', '뵐게요', '뵈어요', '봬요'] }],
  ['kkakda', '깎다', 'baisser le prix, couper', 'verbe', { v: 1 }],
  ['haesuyokjang', '해수욕장', 'plage (baignade)', 'nom'],
  ['jeongdo', '정도', 'environ', 'nom'],
  ['geollida', '걸리다', 'prendre (du temps)', 'verbe', { v: 1 }],
  ['najung', '나중', 'plus tard', 'nom'],
  ['da_all', '다', 'tout, entièrement', 'adverbe'],
  ['malda', '말다', '(-지 말다) ne pas…, arrêter', 'auxiliaire', '울지 마 .', 'Ne pleure pas.', { forms: ['마', '마세요', '마요', '말고', '말아요', '말아'] }],
  ['n_15', '십오', 'quinze (15, sino)', 'nombre'],
  ['n_20', '이십', 'vingt (20, sino)', 'nombre'],
  ['n_2000', '이천', 'deux mille', 'nombre'],
  ['n_5000', '오천', 'cinq mille', 'nombre'],
  ['dawatda', '다 왔다', 'on est arrivés', 'expression', { forms: ['다 왔습니다', '다 왔어요'] }],
  ['jal_meogeotseumnida', '잘 먹었습니다', 'merci pour le repas (après)', 'expression'],
  // Particules et terminaisons (à la fin : priorité aux mots pleins pour les formes identiques)
  ['p_eun', '은', 'thème (après consonne)', 'particule', { note: 'Présente le thème, souvent avec une nuance de contraste : « quant à… ».' }],
  ['p_neun', '는', 'thème (après voyelle)', 'particule'],
  ['p_i', '이', 'sujet (après consonne)', 'particule', { note: 'Marque le sujet grammatical, l’information nouvelle.' }],
  ['p_ga', '가', 'sujet (après voyelle)', 'particule'],
  ['p_eul', '을', 'objet (après consonne)', 'particule'],
  ['p_reul', '를', 'objet (après voyelle)', 'particule', { forms: ['ㄹ'] }],
  ['p_e', '에', 'à, vers (lieu, temps)', 'particule'],
  ['p_eseo', '에서', 'à, dans (lieu d’une action) / depuis', 'particule'],
  ['p_do', '도', 'aussi, même', 'particule'],
  ['p_ui', '의', 'de (possession)', 'particule', { note: 'Prononcé « é » dans l’usage courant. Souvent omis à l’oral.' }],
  ['p_wa', '와', 'et, avec (après voyelle)', 'particule'],
  ['p_gwa', '과', 'et, avec (après consonne)', 'particule'],
  ['p_hago', '하고', 'et, avec (oral)', 'particule'],
  ['p_ro', '로', 'par, en, vers (après voyelle ou ㄹ)', 'particule'],
  ['p_euro', '으로', 'par, en, vers (après consonne)', 'particule'],
  ['p_seo', '서', 'à, dans (forme courte de 에서)', 'particule'],
  ['p_kkaji', '까지', 'jusqu’à', 'particule'],
  ['p_buteo', '부터', 'à partir de', 'particule'],
  ['p_hante', '한테', 'à (une personne)', 'particule'],
  ['p_ege', '에게', 'à (une personne, écrit)', 'particule'],
  ['p_boda', '보다', 'que (comparaison)', 'particule'],
  ['p_man', '만', 'seulement', 'particule', '너+만 사랑해 .', 'Je n’aime que toi.'],
  ['p_cheoreom', '처럼', 'comme', 'particule'],
  ['p_yo', '요', 'marque de politesse', 'terminaison'],
  ['p_ieyo', '이에요', 'être (poli, après consonne)', 'copule', { forms: ['이세요', '세요', '이었어요', '였어요'] }],
  ['p_yeyo', '예요', 'être (poli, après voyelle)', 'copule'],
  ['p_imnida', '입니다', 'être (formel)', 'copule'],
  ['p_ya', '야', 'être (familier, après voyelle) / appel', 'copule', { forms: ['이야'] }],
  ['p_aniyeyo', '아니에요', 'ne pas être (poli)', 'copule', { forms: ['아니야', '아닙니다'] }]
];

const vocab = {};
for (const [id, ch, ro, fr, say, tip, alt] of J) vocab[id] = { w: ch, r: ro, fr, pos: 'lettre', say, tip: tip || '', alt: alt || [] };
for (const row of V) {
  const [id, w, fr, pos, ...rest] = row;
  const o = { w, fr, pos };
  for (const x of rest) if (typeof x === 'object') Object.assign(o, x);
  const strs = rest.filter(x => typeof x === 'string');
  if (strs[0]) { o.ex = strs[0]; o.exfr = strs[1]; }
  if (o.v || o.a) {
    const gen = conj(w, { irr: o.irr, adj: !!o.a });
    o.forms = [...new Set([...(o.forms || []), ...gen])];
    delete o.v; delete o.a;
  }
  vocab[id] = o;
}
export const particleIds = Object.keys(vocab).filter(k => ['particule', 'copule', 'terminaison'].includes(vocab[k].pos));

const units = [
  {
    id: 'ko-u1', title: 'Le hangeul', level: 'Débutant absolu', desc: 'L’alphabet le plus logique du monde : lettres, syllabes, règles de prononciation. À revoir vite si tu le maîtrises déjà.',
    lessons: [
      { id: 'ko-h1', title: 'Les voyelles de base', skill: 'Écriture', vocab: ['j_a', 'j_eo', 'j_o', 'j_u', 'j_eu', 'j_i', 'j_ae', 'j_e', 'ai', 'oi', 'uyu'],
        cards: [
          { type: 'text', title: 'Un alphabet inventé exprès', html: '<p>Le hangeul a été créé sous le roi <b>Sejong</b> et promulgué en <b>1446</b> pour que tout le monde puisse lire. Ses lettres se combinent en <b>blocs syllabiques</b> : 한 = ㅎ + ㅏ + ㄴ.</p><p>Les voyelles reposent sur trois symboles : le point (le ciel), la ligne horizontale ㅡ (la terre) et la ligne verticale ㅣ (l’humain).</p>' },
          { type: 'chars', title: 'Six voyelles simples', items: 'ㅏ:a:Branche à droite|ㅓ:eo:Branche à gauche, « o » ouvert|ㅗ:o:Trait vers le haut|ㅜ:u:Trait vers le bas, « ou »|ㅡ:eu:Ligne plate, lèvres étirées|ㅣ:i:Ligne debout' },
          { type: 'grammar', title: 'Le ㅇ muet', html: '<p>Une syllabe commence toujours par une consonne. Pour écrire une voyelle seule, on met <b>ㅇ</b>, muet au début : 아 = a, 오 = o, 이 = i.</p><p>Voyelles verticales (ㅏ ㅓ ㅣ) : à droite de la consonne. Horizontales (ㅗ ㅜ ㅡ) : en dessous.</p>', examples: [{ t: '아이', fr: 'enfant' }, { t: '오이', fr: 'concombre' }, { t: '우유', fr: 'lait' }] }
        ],
        sentences: [{ t: '아이', fr: 'enfant' }, { t: '우유', fr: 'lait' }] },
      { id: 'ko-h2', title: 'Les consonnes de base (1)', skill: 'Écriture', vocab: ['j_g', 'j_n', 'j_d', 'j_r', 'j_m', 'j_b', 'nara', 'bada', 'namu', 'meori'],
        cards: [
          { type: 'text', title: 'Des lettres qui dessinent la bouche', html: '<p>Les consonnes de base représentent la position de la langue ou des lèvres : <b>ㄱ</b> la langue qui bloque le fond de la gorge, <b>ㄴ</b> la langue contre les dents, <b>ㅁ</b> la bouche fermée.</p>' },
          { type: 'chars', title: 'Six consonnes', items: 'ㄱ:g/k:giyeok|ㄴ:n:nieun|ㄷ:d/t:digeut|ㄹ:r/l:rieul|ㅁ:m:mieum|ㅂ:b/p:bieup' },
          { type: 'grammar', title: 'Sons doux', html: '<p>ㄱ ㄷ ㅂ sont entre « k/g », « t/d », « p/b » : doux en début de mot, plus sonores entre deux voyelles. ㄹ est un « r » battu entre voyelles et un « l » en fin de syllabe.</p>', examples: [{ t: '나라', fr: 'pays' }, { t: '바다', fr: 'mer' }, { t: '나무', fr: 'arbre' }] }
        ],
        sentences: [{ t: '바다', fr: 'la mer' }, { t: '나무', fr: 'un arbre' }] },
      { id: 'ko-h3', title: 'Consonnes (2) et voyelles en « y »', skill: 'Écriture', vocab: ['j_s', 'j_ng', 'j_j', 'j_h', 'j_ya', 'j_yeo', 'j_yo', 'j_yu', 'saram', 'eomeoni', 'uri'],
        cards: [
          { type: 'chars', title: 'Quatre consonnes', items: 'ㅅ:s:siot (« shi » devant ㅣ)|ㅇ:-/ng:ieung, muet ou « ng »|ㅈ:j:jieut|ㅎ:h:hieut' },
          { type: 'chars', title: 'Le petit trait en plus = « y »', items: 'ㅑ:ya:ㅏ + trait|ㅕ:yeo:ㅓ + trait|ㅛ:yo:ㅗ + trait|ㅠ:yu:ㅜ + trait' },
          { type: 'text', title: 'Lire un bloc', html: '<p>On lit toujours <b>de gauche à droite, puis de haut en bas</b> : consonne, voyelle, puis éventuelle consonne finale (batchim) en dessous. 사람 = 사 (sa) + 람 (ram).</p>' }
        ],
        sentences: [{ t: '사람', fr: 'une personne' }, { t: '우리', fr: 'nous' }] },
      { id: 'ko-h4', title: 'Aspirées, tendues et diphtongues', skill: 'Prononciation', vocab: ['j_k', 'j_t', 'j_p', 'j_ch', 'j_kk', 'j_tt', 'j_pp', 'j_ss', 'j_jj', 'j_wa', 'j_wo', 'j_oe', 'j_wi', 'j_ui', 'kopi', 'cha', 'ppang', 'ssal', 'gwail', 'ui_sa'],
        cards: [
          { type: 'text', title: 'Trois séries de consonnes', html: '<p>Le coréen oppose trois manières de prononcer la même consonne :</p><ul><li><b>Douces</b> ㄱ ㄷ ㅂ ㅈ ㅅ : légèrement soufflées.</li><li><b>Aspirées</b> ㅋ ㅌ ㅍ ㅊ : un fort souffle (main devant la bouche : elle sent l’air).</li><li><b>Tendues</b> ㄲ ㄸ ㅃ ㅉ ㅆ : gorge serrée, aucun souffle, son sec.</li></ul><p>가 / 카 / 까 : trois mots différents ! Écoute-les en mode lent.</p>' },
          { type: 'chars', title: 'Aspirées et tendues', items: 'ㅋ:k:k soufflé|ㅌ:t:t soufflé|ㅍ:p:p soufflé|ㅊ:ch:tch soufflé|ㄲ:kk:k tendu|ㄸ:tt:t tendu|ㅃ:pp:p tendu|ㅆ:ss:s tendu|ㅉ:jj:tch tendu' },
          { type: 'chars', title: 'Diphtongues', items: 'ㅘ:wa:ㅗ+ㅏ|ㅝ:wo:ㅜ+ㅓ|ㅙ:wae:ㅗ+ㅐ|ㅞ:we:ㅜ+ㅔ|ㅚ:oe:« wé »|ㅟ:wi:« oui »|ㅢ:ui:« eu-i »' }
        ],
        sentences: [{ t: '커피', fr: 'café' }, { t: '빵', fr: 'pain' }, { t: '과일', fr: 'fruit' }] },
      { id: 'ko-h5', title: 'Batchim et règles de prononciation', skill: 'Prononciation', vocab: ['hana_k', 'hangugeo', 'gamsahamnida', 'jota', 'eopda', 'gachi', 'jip', 'bap', 'ot'],
        cards: [
          { type: 'grammar', title: 'Les 7 sons de fin de syllabe', html: '<p>En fin de syllabe, toutes les consonnes se ramènent à 7 sons : <b>k</b> (ㄱㅋㄲ), <b>n</b>, <b>t</b> (ㄷㅅㅆㅈㅊㅌㅎ), <b>l</b>, <b>m</b>, <b>p</b> (ㅂㅍ), <b>ng</b>. 옷 (vêtement) se dit « ot ».</p>', examples: [{ t: '옷', fr: 'vêtement' }, { t: '밥', fr: 'riz' }] },
          { type: 'grammar', title: 'La liaison', html: '<p>Si la syllabe suivante commence par ㅇ muet, la consonne finale <b>glisse</b> dessus : 한국어 → « han-gu-geo », 먹어요 → « meo-geo-yo ».</p>', examples: [{ t: '한국어', fr: 'le coréen' }] },
          { type: 'grammar', title: 'Nasalisation et ㅎ', html: '<p>Devant ㄴ ou ㅁ, ㄱ → ng, ㄷ → n, ㅂ → m : 감사합니다 → « gam-sa-ham-ni-da ». Le ㅎ final disparaît devant une voyelle (좋아요 → « jo-a-yo ») et rend aspirée la consonne suivante (좋다 → « jo-ta »).</p><p>La romanisation de l’application applique ces règles : elle note ce que tu entends.</p>', examples: [{ t: '감사합니다', fr: 'merci' }, { t: '좋아요', fr: 'c’est bien' }, { t: '같이', fr: 'ensemble' }] }
        ],
        sentences: [{ t: '감사합니다 .', fr: 'Merci.' }, { t: '좋아요 !', fr: 'D’accord !' }, { t: '같이 가요 !', fr: 'Allons-y ensemble !' }] }
    ]
  },
  {
    id: 'ko-u2', title: 'Premiers pas', level: 'A1', desc: 'Politesse, présentation, objets et lieux, nombres, présent.',
    lessons: [
      { id: 'ko-a1', title: 'Saluer et remercier', skill: 'Expression', vocab: ['annyeonghaseyo', 'annyeong', 'gamsahamnida', 'gomawo', 'joesong', 'mianhae', 'gwaenchanta', 'ne', 'aniyo', 'annyeonghi_gaseyo', 'annyeonghi_gyeseyo', 'banga'],
        cards: [
          { type: 'text', title: 'Trois niveaux de politesse', html: '<p>Chaque phrase coréenne choisit un niveau :</p><ul><li><b>Formel</b> (-습니다/-ㅂ니다) : annonces, travail, inconnus haut placés.</li><li><b>Poli</b> (-요) : le niveau de tous les jours avec les inconnus et les aînés. <b>C’est celui à utiliser par défaut.</b></li><li><b>Familier</b> (반말) : amis du même âge, plus jeunes, proches.</li></ul>' },
          { type: 'grammar', title: 'Deux « au revoir »', html: '<p>À quelqu’un qui part : <b>안녕히 가세요</b> (« allez en paix »). À quelqu’un qui reste : <b>안녕히 계세요</b> (« restez en paix »).</p>', examples: [{ t: '안녕히 가세요 .', fr: 'Au revoir (tu pars).' }, { t: '안녕히 계세요 .', fr: 'Au revoir (tu restes).' }] }
        ],
        sentences: [{ t: '안녕하세요 ?', fr: 'Bonjour !' }, { t: '감사합니다 .', fr: 'Merci.' }, { t: '괜찮아요 .', fr: 'Ce n’est pas grave.' }, { t: '안녕히 가세요 .', fr: 'Au revoir.' }, { t: '만나서 반가워요 .', fr: 'Ravie de te rencontrer.' }] },
      { id: 'ko-a2', title: 'Se présenter', skill: 'Expression', vocab: ['jeo', 'je', 'ireum', 'haksaeng', 'peurangseu', 'peurangseu_saram', 'p_eun', 'p_neun', 'p_ieyo', 'p_yeyo', 'p_aniyeyo', 'saram'],
        cards: [
          { type: 'grammar', title: 'X은/는 Y이에요/예요', html: '<p><b>은/는</b> marque le thème (« quant à X »). <b>은</b> après consonne, <b>는</b> après voyelle.</p><p><b>이에요/예요</b> = « être » poli. <b>이에요</b> après consonne, <b>예요</b> après voyelle. La négation : <b>아니에요</b> (avec 이/가 avant le nom).</p>', examples: [{ t: '저+는 학생+이에요 .', fr: 'Je suis étudiante.' }, { t: '제 이름+은 레아+예요 .', fr: 'Je m’appelle Léa.' }, { t: '저+는 한국 사람+이 아니에요 .', fr: 'Je ne suis pas coréenne.' }] }
        ],
        sentences: [{ t: '저+는 학생+이에요 .', fr: 'Je suis étudiante.' }, { t: '제 이름+은 레아+예요 .', fr: 'Je m’appelle Léa.' }, { t: '프랑스 사람+이에요 .', fr: 'Je suis française.' }, { t: '이름+이 뭐+예요 ?', fr: 'Comment tu t’appelles ?' }, { t: '저+는 한국 사람+이 아니에요 .', fr: 'Je ne suis pas coréenne.' }] },
      { id: 'ko-a3', title: 'Objets et lieux : 있어요 / 없어요', skill: 'Lecture', vocab: ['igeo', 'geugeo', 'jeogeo', 'yeogi', 'geogi', 'jeogi', 'eodi', 'itda', 'eopda', 'p_i', 'p_ga', 'hwajangsil', 'mul', 'sigan'],
        cards: [
          { type: 'grammar', title: 'Ici, là, là-bas', html: '<p><b>이</b> = près de moi, <b>그</b> = près de toi (ou déjà mentionné), <b>저</b> = loin de nous deux. D’où 이거/그거/저거 (ceci/cela) et 여기/거기/저기 (ici/là/là-bas).</p>' },
          { type: 'grammar', title: 'Sujet + 있어요 / 없어요', html: '<p><b>이/가</b> marque le sujet. <b>있어요</b> = « il y a, j’ai, se trouver », <b>없어요</b> = « il n’y a pas, je n’ai pas ».</p>', examples: [{ t: '시간+이 있어요 ?', fr: 'Tu as le temps ?' }, { t: '화장실+이 어디+예요 ?', fr: 'Où sont les toilettes ?' }, { t: '물+이 없어요 .', fr: 'Il n’y a pas d’eau.' }] }
        ],
        sentences: [{ t: '화장실+이 어디+예요 ?', fr: 'Où sont les toilettes ?' }, { t: '여기+에 있어요 .', fr: 'C’est ici.' }, { t: '시간+이 없어요 .', fr: 'Je n’ai pas le temps.' }, { t: '이거 뭐+예요 ?', fr: 'Qu’est-ce que c’est ?' }] },
      { id: 'ko-a4', title: 'Deux systèmes de nombres', skill: 'Compréhension', vocab: ['il', 'i2', 'sam', 'sa', 'o5', 'sip', 'baek', 'cheon', 'man', 'hana', 'dul', 'set', 'net', 'daseot', 'yeol', 'gae', 'myeong', 'sal', 'jan', 'won', 'eolma', 'myeot', 'si'],
        cards: [
          { type: 'grammar', title: 'Sino-coréens et natifs', html: '<p><b>Sino-coréens</b> (일, 이, 삼…) : prix, minutes, dates, numéros, étages.</p><p><b>Natifs</b> (하나, 둘, 셋…) : compter des objets ou des personnes, l’âge, les heures. Devant un classificateur, 하나→<b>한</b>, 둘→<b>두</b>, 셋→<b>세</b>, 넷→<b>네</b>, 스물→<b>스무</b>.</p>', examples: [{ t: '커피 한 잔 주세요 .', fr: 'Un café, s’il vous plaît.' }, { t: '세 시+에 만나요 .', fr: 'On se voit à 3 h.' }, { t: '오천 원+이에요 .', fr: 'C’est 5 000 wons.' }] },
          { type: 'text', title: 'Compter par 10 000', html: '<p>Les grands nombres se regroupent par <b>만</b> (10 000) : 만 원 = 10 000 ₩, 오만 원 = 50 000 ₩. Il n’y a pas de mot simple pour « cent mille » : on dit 십만 (10 × 10 000).</p>' }
        ],
        sentences: [{ t: '이거 얼마+예요 ?', fr: 'Combien coûte ceci ?' }, { t: '오천 원+이에요 .', fr: 'C’est 5 000 wons.' }, { t: '커피 두 잔 주세요 .', fr: 'Deux cafés, s’il vous plaît.' }, { t: '몇 살+이에요 ?', fr: 'Quel âge as-tu ?' }, { t: '스무 살+이에요 .', fr: 'J’ai vingt ans.' }] },
      { id: 'ko-a5', title: 'Le présent poli -아요/어요', skill: 'Expression', vocab: ['gada', 'oda', 'meokda', 'masida', 'boda', 'hada', 'joahada', 'gongbuhada', 'p_eul', 'p_reul', 'kopi', 'bap', 'deurama'],
        cards: [
          { type: 'grammar', title: 'Conjuguer au poli', html: '<p>On enlève <b>다</b> et on regarde la dernière voyelle du radical :</p><ul><li>ㅏ ou ㅗ → <b>-아요</b> : 가다 → 가요, 보다 → 봐요</li><li>autres → <b>-어요</b> : 먹다 → 먹어요, 마시다 → 마셔요</li><li>하다 → <b>해요</b> : 공부하다 → 공부해요</li></ul><p>Le même verbe sert d’affirmation, de question (intonation montante) et d’invitation.</p>', examples: [{ t: '밥 먹어요 .', fr: 'Je mange.' }, { t: '밥 먹어요 ?', fr: 'Tu manges ?' }, { t: '같이 먹어요 !', fr: 'Mangeons ensemble !' }] },
          { type: 'grammar', title: 'L’ordre de la phrase', html: '<p>Le verbe est <b>toujours à la fin</b>. L’objet est marqué par <b>을</b> (après consonne) ou <b>를</b> (après voyelle) : Sujet – Objet – Verbe.</p>', examples: [{ t: '저+는 커피+를 마셔요 .', fr: 'Je bois du café.' }] }
        ],
        sentences: [{ t: '저+는 커피+를 마셔요 .', fr: 'Je bois du café.' }, { t: '드라마+를 봐요 .', fr: 'Je regarde un drama.' }, { t: '한국어+를 공부해요 .', fr: 'J’étudie le coréen.' }, { t: '어디 가요 ?', fr: 'Où vas-tu ?' }, { t: '같이 먹어요 !', fr: 'Mangeons ensemble !' }] },
      { id: 'ko-a6', title: 'Lieux et déplacements', skill: 'Expression', vocab: ['p_e', 'p_eseo', 'p_ro', 'p_euro', 'an', 'jip', 'hakgyo', 'hoesa', 'jihacheol', 'salda', 'ilhada', 'seoul'],
        cards: [
          { type: 'grammar', title: '에 ou 에서 ?', html: '<p><b>에</b> : destination, lieu où l’on <i>est</i>, moment (집에 가요, 서울에 살아요, 세 시에).</p><p><b>에서</b> : lieu où l’on <i>fait</i> une action (회사에서 일해요), ou point de départ (프랑스에서 왔어요).</p><p><b>(으)로</b> : moyen ou direction (지하철로, 오른쪽으로).</p>', examples: [{ t: '회사+에서 일해요 .', fr: 'Je travaille dans une entreprise.' }, { t: '지하철+로 가요 .', fr: 'J’y vais en métro.' }] },
          { type: 'grammar', title: 'La négation 안', html: '<p>Placer <b>안</b> devant le verbe : 안 가요 (je n’y vais pas), 안 먹어요. Pour les verbes en 하다 avec un nom : 공부 안 해요.</p>', examples: [{ t: '오늘+은 학교+에 안 가요 .', fr: 'Aujourd’hui je ne vais pas à l’école.' }] }
        ],
        sentences: [{ t: '서울+에 살아요 .', fr: 'J’habite à Séoul.' }, { t: '회사+에서 일해요 .', fr: 'Je travaille dans une entreprise.' }, { t: '지하철+로 가요 .', fr: 'J’y vais en métro.' }, { t: '오늘+은 학교+에 안 가요 .', fr: 'Aujourd’hui je ne vais pas à l’école.' }, { t: '집+에 가요 .', fr: 'Je rentre à la maison.' }] }
    ]
  },
  {
    id: 'ko-u3', title: 'Raconter, vouloir, demander', level: 'A2', desc: 'Passé, futur, envies, liaisons de phrases, demandes polies, registres.',
    lessons: [
      { id: 'ko-b1', title: 'Le passé -았/었어요', skill: 'Expression', vocab: ['eoje', 'jumal', 'yeonghwa', 'chingu', 'mannada', 'jaemitda', 'meokda', 'boda', 'gada'],
        cards: [
          { type: 'grammar', title: 'Former le passé', html: '<p>Même logique que le présent, avec <b>ㅆ</b> : 가요 → <b>갔어요</b>, 봐요 → <b>봤어요</b>, 먹어요 → <b>먹었어요</b>, 해요 → <b>했어요</b>.</p><p>En familier, on enlève 요 : 갔어, 먹었어, 했어.</p>', examples: [{ t: '어제 친구+를 만났어요 .', fr: 'Hier j’ai vu un ami.' }, { t: '주말+에 뭐 했어요 ?', fr: 'Qu’as-tu fait ce week-end ?' }] }
        ],
        sentences: [{ t: '어제 친구+를 만났어요 .', fr: 'Hier j’ai vu un ami.' }, { t: '주말+에 뭐 했어요 ?', fr: 'Qu’as-tu fait ce week-end ?' }, { t: '영화+를 봤어요 .', fr: 'J’ai vu un film.' }, { t: '정말 재미있었어요 .', fr: 'C’était vraiment bien.' }, { t: '밥 먹었어 ?', fr: 'Tu as mangé ?' }] },
      { id: 'ko-b2', title: 'Envies et projets', skill: 'Expression', vocab: ['sipda', 'hana_k', 'naeil', 'jumal', 'gada', 'boda', 'baeuda', 'kkum'],
        cards: [
          { type: 'grammar', title: '-고 싶어요 : vouloir', html: '<p>Radical + <b>고 싶어요</b> : 가다 → 가고 싶어요 (je veux y aller). <b>보고 싶어</b> (« je veux te voir ») est la façon coréenne de dire « tu me manques ».</p>', examples: [{ t: '한국+에 가고 싶어요 .', fr: 'Je veux aller en Corée.' }, { t: '보고 싶어 .', fr: 'Tu me manques.' }] },
          { type: 'grammar', title: '-(으)ㄹ 거예요 : futur, intention', html: '<p>Radical + <b>ㄹ 거예요</b> (après voyelle) ou <b>을 거예요</b> (après consonne) : 갈 거예요 (j’irai), 먹을 거예요 (je mangerai). Exprime une intention ou une supposition.</p>', examples: [{ t: '내일 서울+에 갈 거예요 .', fr: 'Demain j’irai à Séoul.' }] }
        ],
        sentences: [{ t: '한국+에 가고 싶어요 .', fr: 'Je veux aller en Corée.' }, { t: '보고 싶어 .', fr: 'Tu me manques.' }, { t: '내일 서울+에 갈 거예요 .', fr: 'Demain j’irai à Séoul.' }, { t: '한국어+를 배우고 싶어요 .', fr: 'Je veux apprendre le coréen.' }, { t: '주말+에 뭐 할 거예요 ?', fr: 'Que vas-tu faire ce week-end ?' }] },
      { id: 'ko-b3', title: 'Relier les idées', skill: 'Lecture', vocab: ['geurigo', 'hajiman', 'geuraeseo', 'geureonde', 'bissada', 'masitda', 'pigonhada', 'bappeuda', 'neomu'],
        cards: [
          { type: 'grammar', title: '-고 / -지만 / -아서·어서', html: '<ul><li><b>-고</b> : « et » (actions ou qualités) — 싸고 맛있어요 (pas cher et bon).</li><li><b>-지만</b> : « mais » — 비싸지만 맛있어요.</li><li><b>-아서/어서</b> : « parce que » ou « puis » (enchaînement) — 피곤해서 자요 (fatiguée, donc je dors).</li></ul><p>Attention : -아서/어서 ne se met <b>pas</b> au passé : 늦어서 미안해 (désolé d’être en retard).</p>', examples: [{ t: '싸고 맛있어요 .', fr: 'C’est bon marché et délicieux.' }, { t: '비싸지만 맛있어요 .', fr: 'C’est cher mais délicieux.' }, { t: '피곤해서 자요 .', fr: 'Je suis fatiguée, donc je dors.' }] }
        ],
        sentences: [{ t: '싸고 맛있어요 .', fr: 'C’est bon marché et délicieux.' }, { t: '비싸지만 맛있어요 .', fr: 'C’est cher mais délicieux.' }, { t: '피곤해서 자요 .', fr: 'Je suis fatiguée, donc je dors.' }, { t: '늦어서 미안해 .', fr: 'Désolé(e) d’être en retard.' }, { t: '바빠요 . 그래서 못 가요 .', fr: 'Je suis occupée. Donc je ne peux pas venir.' }] },
      { id: 'ko-b4', title: 'Demander poliment', skill: 'Expression', vocab: ['juda', 'anjda', 'cheoncheonhi', 'ulda', 'tteonada', 'jogeum', 'mul', 'malhada'],
        cards: [
          { type: 'grammar', title: '-(으)세요 et -아/어 주세요', html: '<p><b>-(으)세요</b> : invitation polie à faire quelque chose — 앉으세요 (asseyez-vous), 가세요 (allez).</p><p><b>-아/어 주세요</b> : « fais-le pour moi, s’il te plaît » — 천천히 말해 주세요 (parlez lentement, s’il vous plaît).</p><p><b>-지 마세요 / -지 마</b> : « ne… pas » — 울지 마 (ne pleure pas).</p>', examples: [{ t: '여기 앉으세요 .', fr: 'Asseyez-vous ici.' }, { t: '천천히 말해 주세요 .', fr: 'Parlez lentement, s’il vous plaît.' }, { t: '울지 마 .', fr: 'Ne pleure pas.' }] }
        ],
        sentences: [{ t: '여기 앉으세요 .', fr: 'Asseyez-vous ici.' }, { t: '천천히 말해 주세요 .', fr: 'Parlez lentement, s’il vous plaît.' }, { t: '물 좀 주세요 .', fr: 'De l’eau, s’il vous plaît.' }, { t: '울지 마 .', fr: 'Ne pleure pas.' }, { t: '떠나지 마세요 .', fr: 'Ne partez pas.' }] },
      { id: 'ko-b5', title: 'Pouvoir et ne pas pouvoir', skill: 'Expression', vocab: ['su', 'mot', 'hangugeo', 'malhada', 'masida', 'sul', 'hoksi'],
        cards: [
          { type: 'grammar', title: '-(으)ㄹ 수 있어요 / 없어요', html: '<p>Radical + <b>ㄹ/을 수 있어요</b> = « je peux » ; <b>없어요</b> = « je ne peux pas ». Plus court à l’oral : <b>못</b> + verbe (못 가요).</p><p>Différence : <b>안</b> = je ne veux pas / je ne le fais pas ; <b>못</b> = je ne peux pas.</p>', examples: [{ t: '한국어+를 할 수 있어요 ?', fr: 'Tu sais parler coréen ?' }, { t: '술+을 못 마셔요 .', fr: 'Je ne peux pas boire d’alcool.' }] }
        ],
        sentences: [{ t: '한국어+를 할 수 있어요 ?', fr: 'Tu sais parler coréen ?' }, { t: '조금 할 수 있어요 .', fr: 'Je peux un peu.' }, { t: '술+을 못 마셔요 .', fr: 'Je ne peux pas boire d’alcool.' }, { t: '혹시 영어 하세요 ?', fr: 'Est-ce que par hasard vous parlez anglais ?' }] },
      { id: 'ko-b6', title: 'Registres et honorifiques', skill: 'Culture', vocab: ['deusida', 'gyesida', 'jumusida', 'seonsaengnim', 'sajangnim', 'ssi', 'jinaeda', 'oppa', 'eonni', 'hyeong', 'nuna'],
        cards: [
          { type: 'grammar', title: 'L’honorifique -(으)시-', html: '<p>Pour parler <b>d’une personne respectée</b> (aîné, client, professeur), on ajoute <b>-(으)시-</b> au verbe : 가세요, 하셨어요. Certains verbes ont leur propre forme : 먹다 → <b>드시다</b>, 있다 → <b>계시다</b>, 자다 → <b>주무시다</b>.</p>', examples: [{ t: '많이 드세요 .', fr: 'Servez-vous bien.' }, { t: '선생님+은 지금 안 계세요 .', fr: 'Le professeur n’est pas là en ce moment.' }, { t: '안녕히 주무세요 .', fr: 'Bonne nuit (poli).' }] },
          { type: 'text', title: '반말 : passer au familier', html: '<p>Le familier se forme en enlevant <b>요</b> : 가요 → 가, 먹었어요 → 먹었어. Les copules deviennent <b>야 / 이야</b>. On ne passe au 반말 qu’avec l’accord de l’autre (« 말 놓을까요? » = « on se tutoie ? »).</p>' }
        ],
        sentences: [{ t: '많이 드세요 .', fr: 'Servez-vous bien.' }, { t: '안녕히 주무세요 .', fr: 'Bonne nuit (poli).' }, { t: '잘 지냈어요 ?', fr: 'Tu vas bien ? (depuis le temps)' }, { t: '지우 씨 , 안녕하세요 .', fr: 'Bonjour, Jiu.' }] }
    ]
  },
  {
    id: 'ko-u4', title: 'Nuancer comme dans un drama', level: 'B1', desc: 'Contexte, conditions, propositions relatives, expériences, promesses.',
    lessons: [
      { id: 'ko-c1', title: '-는데 : poser le contexte', skill: 'Compréhension', vocab: ['geureonde', 'bi', 'jigeum', 'nalssi', 'deopda', 'chupda'],
        cards: [
          { type: 'grammar', title: 'Un connecteur très fréquent', html: '<p><b>-는데</b> (verbes, 있다/없다) / <b>-(으)ㄴ데</b> (adjectifs) pose un arrière-plan avant la suite : contexte, contraste, ou phrase laissée en suspens par politesse.</p><ul><li>비가 오는데 우산 있어? — Il pleut : tu as un parapluie ?</li><li>맛있는데 비싸요. — C’est bon, mais cher.</li><li>저기요, 길을 잃었는데요… — Excusez-moi, je me suis perdue… (et j’ai besoin d’aide)</li></ul>', examples: [{ t: '비+가 오는데 같이 가요 .', fr: 'Il pleut, allons-y ensemble.' }, { t: '맛있는데 비싸요 .', fr: 'C’est bon, mais cher.' }] }
        ],
        sentences: [{ t: '비+가 오는데 같이 가요 .', fr: 'Il pleut, allons-y ensemble.' }, { t: '맛있는데 비싸요 .', fr: 'C’est bon, mais cher.' }, { t: '지금 바쁜데 나중+에 전화할게 .', fr: 'Je suis occupée là, je t’appelle plus tard.' }, { t: '날씨+가 추운데 괜찮아 ?', fr: 'Il fait froid, ça va ?' }] },
      { id: 'ko-c2', title: 'Conditions et raisons', skill: 'Expression', vocab: ['ttaemun', 'sigan', 'pigonhada', 'apeuda', 'jada', 'jeonhwahada'],
        cards: [
          { type: 'grammar', title: '-(으)면 : si', html: '<p>Radical + <b>면</b> (après voyelle ou ㄹ) / <b>으면</b> (après consonne) : 시간이 있으면 (si tu as le temps), 피곤하면 자 (si tu es fatiguée, dors).</p>' },
          { type: 'grammar', title: '-(으)니까 et -기 때문에 : parce que', html: '<p><b>-(으)니까</b> : raison évidente ou partagée, souvent suivie d’un ordre ou d’une proposition — 추우니까 들어가자 (il fait froid, rentrons). <b>-기 때문에</b> : raison plus objective, registre plus soutenu. -아서/어서, lui, ne se combine pas avec un ordre.</p>', examples: [{ t: '시간+이 있으면 전화해 .', fr: 'Si tu as le temps, appelle-moi.' }, { t: '아프니까 집+에 가세요 .', fr: 'Puisque vous êtes malade, rentrez chez vous.' }] }
        ],
        sentences: [{ t: '시간+이 있으면 전화해 .', fr: 'Si tu as le temps, appelle-moi.' }, { t: '피곤하면 자 .', fr: 'Si tu es fatiguée, dors.' }, { t: '아프니까 집+에 가세요 .', fr: 'Puisque vous êtes malade, rentrez chez vous.' }, { t: '비+가 오기 때문에 못 가요 .', fr: 'Comme il pleut, je ne peux pas y aller.' }] },
      { id: 'ko-c3', title: 'Les propositions relatives', skill: 'Lecture', vocab: ['geot', 'saram', 'norae', 'yeppeuda', 'joahada', 'boda'],
        cards: [
          { type: 'grammar', title: 'Le verbe devant le nom', html: '<p>En coréen, ce qui décrit le nom se place <b>avant</b> lui, avec une terminaison qui indique le temps :</p><ul><li><b>-는</b> (présent) : 좋아하는 노래 — la chanson que j’aime</li><li><b>-(으)ㄴ</b> (passé pour les verbes, présent pour les adjectifs) : 어제 본 영화 — le film vu hier ; 예쁜 꽃 — une jolie fleur</li><li><b>-(으)ㄹ</b> (futur) : 먹을 거 — de quoi manger</li></ul>', examples: [{ t: '제+가 좋아하는 노래+예요 .', fr: 'C’est une chanson que j’aime.' }, { t: '어제 본 영화 재미있었어 .', fr: 'Le film que j’ai vu hier était bien.' }] }
        ],
        sentences: [{ t: '제+가 좋아하는 노래+예요 .', fr: 'C’est une chanson que j’aime.' }, { t: '어제 본 영화 재미있었어 .', fr: 'Le film que j’ai vu hier était bien.' }, { t: '좋은 사람+이에요 .', fr: 'C’est quelqu’un de bien.' }, { t: '먹을 거 있어 ?', fr: 'Il y a quelque chose à manger ?' }] },
      { id: 'ko-c4', title: 'Expériences et tentatives', skill: 'Expression', vocab: ['jeok', 'boda', 'meokda', 'hana_k', 'tteokbokki', 'beolsseo', 'ajik'],
        cards: [
          { type: 'grammar', title: '-아/어 보다 et -(으)ㄴ 적이 있다', html: '<p><b>-아/어 봐요</b> : essayer — 먹어 봐요 (goûte !). Au passé : 가 봤어요 (j’y suis déjà allée).</p><p><b>-(으)ㄴ 적이 있어요 / 없어요</b> : avoir déjà / n’avoir jamais fait — 한국에 간 적이 있어요?</p>', examples: [{ t: '이거 먹어 봐 !', fr: 'Goûte ça !' }, { t: '한국+에 간 적+이 있어요 ?', fr: 'Es-tu déjà allée en Corée ?' }] }
        ],
        sentences: [{ t: '이거 먹어 봐 !', fr: 'Goûte ça !' }, { t: '한국+에 간 적+이 있어요 ?', fr: 'Es-tu déjà allée en Corée ?' }, { t: '아직 없어요 .', fr: 'Pas encore.' }, { t: '떡볶이 먹어 봤어요 ?', fr: 'Tu as déjà goûté les tteokbokki ?' }] },
      { id: 'ko-c5', title: 'Promettre et décider', skill: 'Expression', vocab: ['yaksok', 'yaksokhada', 'gidarida', 'jikida', 'jeonhwahada', 'kkok', 'doeda'],
        cards: [
          { type: 'grammar', title: '-(으)ㄹ게요 : je m’engage', html: '<p>Promesse ou décision prise <b>en tenant compte de l’autre</b> : 기다릴게 (je t’attendrai), 전화할게요 (je vous appellerai). Uniquement à la 1re personne.</p>' },
          { type: 'grammar', title: '-기로 하다 et -게 되다', html: '<p><b>-기로 했어요</b> : « on a décidé de » — 같이 가기로 했어요. <b>-게 됐어요</b> : « il se trouve que, j’en suis venue à » (changement indépendant de ma volonté) — 서울에 살게 됐어요.</p>', examples: [{ t: '기다릴게 .', fr: 'Je t’attendrai.' }, { t: '같이 가기로 했어요 .', fr: 'On a décidé d’y aller ensemble.' }] }
        ],
        sentences: [{ t: '기다릴게 .', fr: 'Je t’attendrai.' }, { t: '내+가 지킬게 .', fr: 'Je te protégerai.' }, { t: '같이 가기로 했어요 .', fr: 'On a décidé d’y aller ensemble.' }, { t: '서울+에 살게 됐어요 .', fr: 'Je me suis retrouvée à vivre à Séoul.' }, { t: '꼭 전화할게요 .', fr: 'Je vous appellerai sans faute.' }] }
    ]
  },
  {
    id: 'ko-u5', title: 'K-drama & K-pop', level: 'A2', desc: 'Les expressions qu’on entend dans chaque épisode, et les appellations.',
    lessons: [
      { id: 'ko-d1', title: 'Les cris du cœur', skill: 'Compréhension', vocab: ['daebak', 'heol', 'eotteokae', 'jinjja', 'michida', 'aigo', 'jamkkanman', 'jebal', 'doeda', 'alda'],
        cards: [
          { type: 'text', title: 'Interjections', html: '<p><b>대박</b> (énorme !), <b>헐</b> (stupeur), <b>어떡해</b> (panique), <b>진짜?</b> (sérieux ?), <b>미쳤어?</b> (t’es fou ?), <b>아이고</b> (soupir, compassion), <b>잠깐만</b> (attends), <b>됐어</b> (laisse tomber), <b>알았어</b> (compris).</p><p>Elles sont familières : avec un aîné, on ajoute 요 quand c’est possible (진짜요?, 잠깐만요!).</p>' }
        ],
        sentences: [{ t: '대박 ! 진짜 ?', fr: 'Énorme ! Sérieux ?' }, { t: '어떡해 … 늦었어 !', fr: 'Oh non… je suis en retard !' }, { t: '미쳤어 ?', fr: 'T’es fou ?!' }, { t: '잠깐만+요 !', fr: 'Attendez une seconde !' }, { t: '됐어 .', fr: 'Laisse tomber.' }] },
      { id: 'ko-d2', title: 'L’amour en drama', skill: 'Expression', vocab: ['saranghada', 'joahada', 'sipda', 'tteonada', 'gidarida', 'yaksokhada', 'maeum', 'mitda', 'ramyeon'],
        cards: [
          { type: 'text', title: 'Déclarer, retenir, promettre', html: '<p><b>좋아해</b> (tu me plais) précède souvent <b>사랑해</b> (je t’aime). <b>보고 싶어</b> = tu me manques. <b>가지 마</b> / <b>떠나지 마</b> = ne pars pas. <b>기다릴게</b> = je t’attendrai. <b>라면 먹고 갈래?</b> = une invitation à rester, devenue culte grâce au cinéma.</p>' }
        ],
        sentences: [{ t: '너+를 좋아해 .', fr: 'Tu me plais.' }, { t: '사랑해 .', fr: 'Je t’aime.' }, { t: '가지 마 .', fr: 'Ne pars pas.' }, { t: '나+를 믿어 .', fr: 'Fais-moi confiance.' }, { t: '라면 먹고 갈래 ?', fr: 'Tu veux manger des ramyeon avant de partir ?' }, { t: '너+만 사랑해 .', fr: 'Je n’aime que toi.' }] },
      { id: 'ko-d3', title: 'Appellations et hiérarchie', skill: 'Culture', vocab: ['oppa', 'eonni', 'hyeong', 'nuna', 'seonbae', 'hubae', 'dongsaeng', 'jagiya', 'ssi', 'sajangnim'],
        cards: [
          { type: 'text', title: 'Appeler quelqu’un', html: '<p>On appelle rarement quelqu’un « tu » : on utilise un titre ou un lien. Une femme dit <b>오빠</b> (homme plus âgé) et <b>언니</b> (femme plus âgée) ; un homme dit <b>형</b> et <b>누나</b>. À l’école ou au travail : <b>선배</b> / <b>후배</b>. Entre adultes : prénom + <b>씨</b>, ou titre + <b>님</b> (사장님, 선생님).</p><p>L’âge compte : c’est pourquoi on demande vite « 몇 살이에요? ».</p>' }
        ],
        sentences: [{ t: '오빠 , 같이 가 !', fr: 'Oppa, viens avec moi !' }, { t: '선배 , 고마워요 .', fr: 'Merci, senpai.' }, { t: '언니 , 이거 예뻐요 !', fr: 'Unnie, c’est joli !' }, { t: '사장님 , 여기+요 !', fr: 'Patron, s’il vous plaît !' }] }
    ]
  }
];

const scenes = [
  {
    id: 'ko-s1', title: '계약 연애', fr: 'Le contrat', genre: ['Romance', 'Comédie', 'Bureau'], level: 'A2',
    inspired: 'Ressorts des comédies romantiques de bureau (faux couple, patron froid). Personnages et dialogue originaux.',
    cast: [{ id: 'jiu', name: 'Jiu', role: 'employée débordée' }, { id: 'taeho', name: 'Taeho', role: 'le nouveau directeur' }],
    lines: [
      { who: 'taeho', t: '지우 씨 , 잠깐만+요 .', fr: 'Jiu, un instant.' },
      { who: 'jiu', t: '네 ? 무슨 일+이세요 ?', fr: 'Oui ? Que se passe-t-il ?' },
      { who: 'taeho', t: '오늘 저녁+에 시간+이 있어요 ?', fr: 'Vous avez du temps ce soir ?' },
      { who: 'jiu', t: '헐 … 왜+요 ?', fr: 'Hein… pourquoi ?' },
      { who: 'taeho', t: '제 여자친구+가 돼 주세요 .', fr: 'Soyez ma petite amie.' },
      { who: 'jiu', t: '미쳤어+요 ?', fr: 'Vous êtes fou ?' },
      { who: 'taeho', t: '하루+만 요 . 가족 모임+이 있는데 , 할머니+가 걱정하세요 .', fr: 'Juste une journée. Il y a une réunion de famille, et ma grand-mère s’inquiète.' },
      { who: 'jiu', t: '… 그럼 저녁+은 사장님+이 사 주세요 .', fr: '… Alors c’est vous qui m’offrez le dîner.' },
      { who: 'taeho', t: '약속할게+요 .', fr: 'Je vous le promets.' }
    ],
    questions: [
      { q: 'Que demande Taeho à Jiu ?', opts: ['De faire semblant d’être sa petite amie', 'De travailler ce soir', 'De lui prêter de l’argent'], a: 0 },
      { q: 'Pourquoi en a-t-il besoin ?', opts: ['Pour une soirée d’entreprise', 'Sa grand-mère s’inquiète', 'Pour rendre jalouse son ex'], a: 1 },
      { q: 'Quelle est la condition de Jiu ?', opts: ['Un jour de congé', 'Qu’il lui offre le dîner', 'Une augmentation'], a: 1 }
    ]
  },
  {
    id: 'ko-s2', title: '천 년의 약속', fr: 'La promesse de mille ans', genre: ['Fantastique', 'Romance', 'Mélancolie'], level: 'B1',
    inspired: 'Atmosphère des dramas fantastiques (gardien immortel, réincarnation). Dialogue original.',
    cast: [{ id: 'eunseo', name: 'Eunseo', role: 'lycéenne qui voit les esprits' }, { id: 'muyeong', name: 'Muyeong', role: 'gardien immortel' }],
    lines: [
      { who: 'eunseo', t: '아저씨 , 누구+예요 ? 왜 항상 저+를 따라와요 ?', fr: 'Monsieur, qui êtes-vous ? Pourquoi me suivez-vous toujours ?' },
      { who: 'muyeong', t: '나+를 볼 수 있어 ?', fr: 'Tu peux me voir ?' },
      { who: 'eunseo', t: '네 . 처음+부터 봤어요 .', fr: 'Oui. Je vous vois depuis le début.' },
      { who: 'muyeong', t: '천 년 동안 기다렸어 .', fr: 'J’ai attendu pendant mille ans.' },
      { who: 'eunseo', t: '뭐+를 기다렸는데+요 ?', fr: 'Vous attendiez quoi ?' },
      { who: 'muyeong', t: '너 . 그리고 네 약속 .', fr: 'Toi. Et ta promesse.' },
      { who: 'eunseo', t: '저+는 아무것도 기억 안 나요 .', fr: 'Je ne me souviens de rien.' },
      { who: 'muyeong', t: '괜찮아 . 이번+에+는 내+가 지킬게 .', fr: 'Ce n’est pas grave. Cette fois, c’est moi qui te protégerai.' }
    ],
    questions: [
      { q: 'Depuis quand Eunseo voit-elle Muyeong ?', opts: ['Depuis le début', 'Depuis hier', 'Elle ne le voit pas'], a: 0 },
      { q: 'Combien de temps Muyeong a-t-il attendu ?', opts: ['Cent ans', 'Mille ans', 'Dix ans'], a: 1 },
      { q: 'Que signifie 내가 지킬게 ?', opts: ['Je vais partir', 'Je te protégerai', 'Je t’oublierai'], a: 1 }
    ]
  },
  {
    id: 'ko-s3', title: '옥상에서', fr: 'Sur le toit du lycée', genre: ['Jeunesse', 'Amitié', 'Romance'], level: 'A2',
    inspired: 'Ambiance des dramas de jeunesse et de lycée. Dialogue original.',
    cast: [{ id: 'hana', name: 'Hana', role: 'élève de terminale' }, { id: 'minjun', name: 'Minjun', role: 'son meilleur ami' }],
    lines: [
      { who: 'minjun', t: '여기+서 뭐 해 ? 수업 시작했어 .', fr: 'Tu fais quoi ici ? Le cours a commencé.' },
      { who: 'hana', t: '그냥 … 하늘 봐 .', fr: 'Rien… je regarde le ciel.' },
      { who: 'minjun', t: '무슨 일+있어 ? 울었어 ?', fr: 'Il y a un problème ? Tu as pleuré ?' },
      { who: 'hana', t: '아니 . 시험 망쳤어 .', fr: 'Non. J’ai raté mon examen.' },
      { who: 'minjun', t: '아이고 . 떡볶이 먹으러 갈래 ? 내+가 살게 .', fr: 'Oh là là. On va manger des tteokbokki ? C’est moi qui paie.' },
      { who: 'hana', t: '진짜 ? 너 돈+있어 ?', fr: 'Sérieux ? T’as de l’argent ?' },
      { who: 'minjun', t: '조금 . 빨리 와 !', fr: 'Un peu. Viens vite !' }
    ],
    questions: [
      { q: 'Pourquoi Hana est-elle sur le toit ?', opts: ['Elle a raté un examen', 'Elle attend quelqu’un', 'Elle a perdu son téléphone'], a: 0 },
      { q: 'Que propose Minjun ?', opts: ['Aller au cinéma', 'Manger des tteokbokki', 'Rentrer à la maison'], a: 1 },
      { q: 'Que veut dire 내가 살게 ?', opts: ['Je vais vivre', 'C’est moi qui paie', 'J’achète un livre'], a: 1 }
    ]
  },
  {
    id: 'ko-s4', title: '심야 식당', fr: 'Le petit restaurant de nuit', genre: ['Tranche de vie', 'Cuisine'], level: 'A1',
    inspired: 'Esprit des séries « tranche de vie » autour d’un repas. Dialogue original.',
    cast: [{ id: 'client', name: 'La cliente', role: 'employée qui finit tard' }, { id: 'boss', name: 'Le patron', role: 'cuisinier taciturne' }],
    lines: [
      { who: 'boss', t: '어서 오세요 .', fr: 'Bienvenue.' },
      { who: 'client', t: '사장님 , 라면 하나 주세요 .', fr: 'Patron, un ramyeon s’il vous plaît.' },
      { who: 'boss', t: '오늘+도 늦게 끝났어요 ?', fr: 'Vous avez encore fini tard aujourd’hui ?' },
      { who: 'client', t: '네 … 너무 피곤해요 .', fr: 'Oui… je suis tellement fatiguée.' },
      { who: 'boss', t: '여기+요 . 계란+도 넣었어요 .', fr: 'Voilà. J’ai aussi mis un œuf.' },
      { who: 'client', t: '와 , 맛있겠다 ! 잘 먹겠습니다 .', fr: 'Waouh, ça a l’air délicieux ! Bon appétit (merci).' },
      { who: 'boss', t: '천천히 드세요 .', fr: 'Prenez votre temps.' }
    ],
    questions: [
      { q: 'Que commande la cliente ?', opts: ['Un ramyeon', 'Du kimchi', 'Un café'], a: 0 },
      { q: 'Qu’a ajouté le patron ?', opts: ['De la viande', 'Un œuf', 'Du riz'], a: 1 },
      { q: 'Quand dit-on 잘 먹겠습니다 ?', opts: ['Avant de manger', 'En partant', 'En payant'], a: 0 }
    ]
  }
];

const travel = [
  {
    id: 'ko-t1', title: 'Arrivée à l’hôtel', icon: '🏨', place: 'Séoul, Myeongdong',
    nodes: [
      { npc: { t: '안녕하세요 ! 어서 오세요 .', fr: 'Bonjour ! Bienvenue.' }, opts: [
        { t: '안녕하세요 . 예약+했어요 .', fr: 'Bonjour. J’ai réservé.', ok: true },
        { t: '안녕히 계세요 .', fr: 'Au revoir.', ok: false, why: '안녕히 계세요 se dit en partant.' },
        { t: '잘 먹겠습니다 .', fr: 'Bon appétit.', ok: false, why: '잘 먹겠습니다 se dit avant un repas.' }] },
      { npc: { t: '성함+이 어떻게 되세요 ?', fr: 'Quel est votre nom, s’il vous plaît ?' }, opts: [
        { t: '레아 마르탱+이에요 .', fr: 'Léa Martin.', ok: true },
        { t: '서울+이에요 .', fr: 'C’est Séoul.', ok: false, why: '성함 est le mot honorifique pour « nom ».' },
        { t: '스무 살+이에요 .', fr: 'J’ai vingt ans.', ok: false, why: 'On te demande ton nom, pas ton âge.' }] },
      { npc: { t: '여권 좀 보여 주세요 .', fr: 'Montrez-moi votre passeport, s’il vous plaît.' }, opts: [
        { t: '네 , 여기+요 .', fr: 'Oui, voilà.', ok: true },
        { t: '여권+이 맛있어요 .', fr: 'Le passeport est délicieux.', ok: false, why: '맛있어요 = c’est délicieux !' },
        { t: '몰라요 .', fr: 'Je ne sais pas.', ok: false, why: 'On attend que tu tendes ton passeport (여권).' }] },
      { npc: { t: '방+은 칠 층+이에요 . 아침+은 일곱 시+부터+예요 .', fr: 'Votre chambre est au 7e étage. Le petit-déjeuner est à partir de 7 h.' }, opts: [
        { t: '감사합니다 !', fr: 'Merci !', ok: true },
        { t: '어디+예요 ?', fr: 'C’est où ?', ok: false, why: 'On vient de te le dire : 칠 층 (7e étage).' },
        { t: '미안해 .', fr: 'Pardon (familier).', ok: false, why: 'Rien à excuser, et le familier est déplacé ici.' }] }
    ]
  },
  {
    id: 'ko-t2', title: 'Au restaurant', icon: '🍲', place: 'Séoul, restaurant de quartier',
    nodes: [
      { npc: { t: '몇 분+이세요 ?', fr: 'Vous êtes combien ?' }, opts: [
        { t: '두 명+이에요 .', fr: 'Nous sommes deux.', ok: true },
        { t: '이 명+이에요 .', fr: '(nombre sino-coréen)', ok: false, why: 'Pour compter les personnes, on utilise les nombres natifs : 두 명.' },
        { t: '두 시+예요 .', fr: 'Il est deux heures.', ok: false, why: '시 = heure. Les personnes se comptent avec 명.' }] },
      { npc: { t: '뭐 드릴까요 ?', fr: 'Qu’est-ce que je vous sers ?' }, opts: [
        { t: '김치찌개 하나 하고 떡볶이 하나 주세요 .', fr: 'Un ragoût au kimchi et des tteokbokki, s’il vous plaît.', ok: true },
        { t: '배고파요 .', fr: 'J’ai faim.', ok: false, why: 'C’est vrai, mais il faut commander !' },
        { t: '화장실+이 어디+예요 ?', fr: 'Où sont les toilettes ?', ok: false, why: 'Utile, mais le serveur attend ta commande.' }] },
      { npc: { t: '맵게 해 드릴까요 ?', fr: 'Je vous le fais épicé ?' }, opts: [
        { t: '조금+만 맵게 해 주세요 .', fr: 'Seulement un peu épicé, s’il vous plaît.', ok: true },
        { t: '네 , 감사합니다 .', fr: 'Oui, merci.', ok: true },
        { t: '안녕히 가세요 .', fr: 'Au revoir.', ok: false, why: 'Ce n’est pas le moment de partir.' }] },
      { npc: { t: '맛있게 드세요 !', fr: 'Bon appétit !' }, opts: [
        { t: '잘 먹겠습니다 !', fr: 'Merci, bon appétit !', ok: true },
        { t: '잘 먹었습니다 .', fr: 'Merci pour le repas.', ok: false, why: '잘 먹었습니다 se dit APRÈS le repas.' },
        { t: '수고하세요 .', fr: 'Bon courage.', ok: false, why: '수고하세요 se dit en partant d’un commerce.' }] }
    ]
  },
  {
    id: 'ko-t3', title: 'Dans le métro', icon: '🚇', place: 'Séoul, station Hongik University',
    nodes: [
      { npc: { t: '도와 드릴까요 ?', fr: 'Je peux vous aider ?' }, opts: [
        { t: '네 . 강남역+에 어떻게 가요 ?', fr: 'Oui. Comment aller à la station Gangnam ?', ok: true },
        { t: '아니요 , 배고파요 .', fr: 'Non, j’ai faim.', ok: false, why: 'Hors sujet : profite de l’aide pour demander ton chemin.' },
        { t: '안녕히 주무세요 .', fr: 'Bonne nuit.', ok: false, why: '주무세요 = dormez (honorifique).' }] },
      { npc: { t: '이 호선 타세요 . 열 정거장 가면 돼요 .', fr: 'Prenez la ligne 2. C’est à dix stations.' }, opts: [
        { t: '갈아타야 돼요 ?', fr: 'Il faut changer ?', ok: true },
        { t: '열 개+예요 ?', fr: 'Dix objets ?', ok: false, why: '개 compte des objets ; ici on parle de stations.' },
        { t: '비싸요 !', fr: 'C’est cher !', ok: false, why: 'Il n’a pas parlé de prix.' }] },
      { npc: { t: '아니요 , 안 갈아타도 돼요 . 교통카드 있어요 ?', fr: 'Non, pas besoin de changer. Vous avez une carte de transport ?' }, opts: [
        { t: '아니요 , 어디+서 사요 ?', fr: 'Non, où est-ce que j’en achète ?', ok: true },
        { t: '네 , 있어요 . 감사합니다 !', fr: 'Oui, j’en ai une. Merci !', ok: true },
        { t: '교통카드+를 먹어요 .', fr: 'Je mange la carte.', ok: false, why: '먹다 = manger !' }] },
      { npc: { t: '편의점+에서 살 수 있어요 .', fr: 'Vous pouvez en acheter à la supérette.' }, opts: [
        { t: '감사합니다 ! 안녕히 계세요 .', fr: 'Merci ! Au revoir.', ok: true },
        { t: '감사합니다 ! 안녕히 가세요 .', fr: 'Merci ! Au revoir (à celui qui part).', ok: true },
        { t: '미쳤어 ?', fr: 'T’es fou ?', ok: false, why: 'Très impoli avec un inconnu qui t’aide !' }] }
    ]
  },
  {
    id: 'ko-t4', title: 'Au marché', icon: '🛍', place: 'Séoul, marché de Namdaemun',
    nodes: [
      { npc: { t: '어서 오세요 ! 구경하세요 .', fr: 'Bienvenue ! Regardez, je vous en prie.' }, opts: [
        { t: '이거 얼마+예요 ?', fr: 'Combien coûte ceci ?', ok: true },
        { t: '이거 누구+예요 ?', fr: 'Qui est-ce ?', ok: false, why: '누구 = qui. Pour un prix : 얼마.' },
        { t: '처음 뵙겠습니다 .', fr: 'Enchantée (très formel).', ok: false, why: 'Trop formel pour un marché.' }] },
      { npc: { t: '만 오천 원+이에요 .', fr: 'C’est 15 000 wons.' }, opts: [
        { t: '너무 비싸요 . 좀 깎아 주세요 .', fr: 'C’est trop cher. Faites-moi un prix, s’il vous plaît.', ok: true },
        { t: '와 , 싸요 ! 두 개 주세요 .', fr: 'Waouh, pas cher ! J’en prends deux.', ok: true },
        { t: '십오 원+이에요 ?', fr: '15 wons ?', ok: false, why: '만 오천 = 15 000 (만 = 10 000).' }] },
      { npc: { t: '그럼 만 이천 원+에 드릴게요 .', fr: 'Alors je vous le fais à 12 000 wons.' }, opts: [
        { t: '좋아요 ! 카드 돼요 ?', fr: 'D’accord ! La carte, ça passe ?', ok: true },
        { t: '싫어 !', fr: 'Non ! (familier, brusque)', ok: false, why: 'Trop brusque et familier avec un commerçant.' },
        { t: '사랑해요 .', fr: 'Je vous aime.', ok: false, why: 'Un peu excessif pour une réduction !' }] }
    ]
  },
  {
    id: 'ko-t5', title: 'En taxi', icon: '🚕', place: 'Busan, devant la gare',
    nodes: [
      { npc: { t: '어디+로 가세요 ?', fr: 'Où allez-vous ?' }, opts: [
        { t: '해운대 해수욕장+으로 가 주세요 .', fr: 'À la plage de Haeundae, s’il vous plaît.', ok: true },
        { t: '저+는 학생+이에요 .', fr: 'Je suis étudiante.', ok: false, why: 'Le chauffeur demande ta destination.' },
        { t: '어디+예요 ?', fr: 'C’est où ?', ok: false, why: 'C’est à toi de donner l’adresse.' }] },
      { npc: { t: '네 . 이십 분 정도 걸려요 .', fr: 'D’accord. Ça prend environ vingt minutes.' }, opts: [
        { t: '네 , 알겠습니다 .', fr: 'Très bien, compris.', ok: true },
        { t: '스무 살+이에요 ?', fr: 'Vingt ans ?', ok: false, why: '분 = minutes, pas l’âge.' },
        { t: '빨리 가 !', fr: 'Va vite ! (familier)', ok: false, why: 'Familier et impoli avec un chauffeur.' }] },
      { npc: { t: '다 왔습니다 . 만 이천 원+입니다 .', fr: 'Nous sommes arrivés. C’est 12 000 wons.' }, opts: [
        { t: '카드+로 할게요 . 감사합니다 !', fr: 'Je paie par carte. Merci !', ok: true },
        { t: '여기+서 내려 주세요 .', fr: 'Déposez-moi ici.', ok: false, why: 'Vous êtes déjà arrivés : il faut payer.' },
        { t: '몰라요 .', fr: 'Je ne sais pas.', ok: false, why: 'Il te donne le prix : à toi de payer.' }] }
    ]
  }
];

const culture = [
  {
    id: 'ko-c1', cat: 'Géographie', title: 'Une péninsule, deux pays', icon: '🗺',
    body: [
      'La péninsule coréenne s’avance entre la Chine, la Russie et le Japon. Elle est <b>divisée depuis 1945</b> : la Corée du Nord et la Corée du Sud. La Corée du Sud compte environ 51 millions d’habitants, dont près de la moitié dans l’agglomération de <b>Séoul</b> (서울).',
      'Le relief est surtout montagneux (environ 70 % du territoire), ce qui explique la passion nationale pour la randonnée. <b>Busan</b> (부산), grand port du sud-est, est la deuxième ville ; l’île volcanique de <b>Jeju</b> (제주도) est la destination de vacances favorite des Coréens.',
      'Séoul est traversée par le fleuve <b>Han</b> (한강) : ses rives et ses parcs, où l’on mange du ramyeon de supérette ou du poulet frit livré, apparaissent dans d’innombrables dramas.'
    ],
    reading: [{ t: '서울+에 살아요 .', fr: 'J’habite à Séoul.' }, { t: '부산+에 가고 싶어요 .', fr: 'Je veux aller à Busan.' }],
    vocab: ['seoul', 'busan', 'hana_k', 'bada'],
    quiz: [{ q: 'Depuis quand la péninsule est-elle divisée ?', opts: ['1945', '1910', '1988'], a: 0 }, { q: 'Quelle part du territoire sud-coréen est montagneuse ?', opts: ['Environ 70 %', 'Environ 20 %', 'Environ 40 %'], a: 0 }]
  },
  {
    id: 'ko-c2', cat: 'Écriture', title: 'Le roi Sejong et le hangeul', icon: '✍️',
    body: [
      'Jusqu’au XVe siècle, les Coréens écrivaient en <b>caractères chinois</b>, réservés à une élite lettrée. Le roi <b>Sejong le Grand</b> (règne 1418-1450), de la dynastie Joseon, fait concevoir un alphabet simple : le <b>Hunminjeongeum</b> (« les sons corrects pour instruire le peuple »), promulgué en <b>1446</b>.',
      'La préface explique qu’« un homme sage peut l’apprendre en une matinée, et un homme moins sage en dix jours ». Les consonnes dessinent les organes de la parole ; les voyelles s’appuient sur le ciel, la terre et l’humain.',
      'Longtemps méprisé par les lettrés, le hangeul ne devient l’écriture officielle qu’à la fin du XIXe siècle. Le <b>9 octobre</b> est aujourd’hui le jour du Hangeul (한글날), jour férié en Corée du Sud.'
    ],
    reading: [{ t: '한국어+를 배워요 .', fr: 'J’apprends le coréen.' }],
    vocab: ['hangugeo', 'chaek', 'ilkda', 'sseuda'],
    quiz: [{ q: 'En quelle année le hangeul a-t-il été promulgué ?', opts: ['1446', '1592', '1910'], a: 0 }, { q: 'Quel jour célèbre-t-on le hangeul en Corée du Sud ?', opts: ['Le 9 octobre', 'Le 1er mars', 'Le 25 décembre'], a: 0 }]
  },
  {
    id: 'ko-c3', cat: 'Histoire', title: 'Des Trois Royaumes à Joseon', icon: '🏯',
    body: [
      'Vers le début de notre ère se forment les <b>Trois Royaumes</b> : Goguryeo au nord, Baekje au sud-ouest et Silla au sud-est. Silla unifie la majeure partie de la péninsule à la fin du VIIe siècle.',
      'La dynastie <b>Goryeo</b> (918-1392) donne son nom occidental au pays (« Corée »). Puis vient <b>Joseon</b> (1392-1910), fondée par Yi Seong-gye : capitale à Hanyang (l’actuelle Séoul), État fondé sur le néo-confucianisme. C’est l’univers des <b>sageuk</b>, les dramas historiques.',
      'En 1910, la Corée est <b>annexée par le Japon</b> jusqu’en 1945. Le 1er mars 1919, un vaste mouvement d’indépendance se lève ; ce jour est aujourd’hui férié (삼일절).'
    ],
    reading: [{ t: '드라마+를 봐요 .', fr: 'Je regarde un drama.' }],
    vocab: ['deurama', 'nara', 'hana_k'],
    quiz: [{ q: 'Quelle dynastie a donné son nom à la « Corée » ?', opts: ['Goryeo', 'Joseon', 'Silla'], a: 0 }, { q: 'Quelle était la capitale de Joseon ?', opts: ['Hanyang (Séoul)', 'Busan', 'Gyeongju'], a: 0 }]
  },
  {
    id: 'ko-c4', cat: 'Histoire contemporaine', title: 'Guerre, division et « miracle du fleuve Han »', icon: '🕊',
    body: [
      'Après 1945, la péninsule est partagée le long du <b>38e parallèle</b> entre une zone soviétique au nord et une zone américaine au sud. Deux États naissent en 1948.',
      'La <b>guerre de Corée</b> (1950-1953) fait des millions de victimes. Elle s’achève par un <b>armistice</b>, pas par un traité de paix : une zone démilitarisée (DMZ) sépare toujours les deux pays, et de nombreuses familles restent séparées.',
      'En quelques décennies, la Corée du Sud passe de la pauvreté à l’une des grandes économies mondiales (le « miracle du fleuve Han »), puis à la démocratie à la fin des années 1980. Les Jeux olympiques de Séoul en <b>1988</b> marquent cette ouverture.'
    ],
    reading: [{ t: '정말 어려웠어요 .', fr: 'C’était vraiment difficile.' }],
    vocab: ['nara', 'saram', 'gajok'],
    quiz: [{ q: 'Comment s’est terminée la guerre de Corée ?', opts: ['Par un armistice', 'Par un traité de paix', 'Par la réunification'], a: 0 }, { q: 'En quelle année Séoul a-t-elle accueilli les Jeux olympiques ?', opts: ['1988', '2002', '1964'], a: 0 }]
  },
  {
    id: 'ko-c5', cat: 'Société', title: 'Âge, politesse et table', icon: '🥢',
    body: [
      'La hiérarchie d’âge structure la langue : on adapte le niveau de politesse et les appellations (오빠, 언니, 선배…). Depuis <b>juin 2023</b>, l’âge officiel en Corée du Sud est l’âge « international » ; l’ancien âge coréen (un an à la naissance, +1 au Nouvel An) reste courant dans la conversation.',
      'À table, on attend que la personne la plus âgée commence. On sert les autres avant soi, on reçoit un verre <b>à deux mains</b>, et l’on se détourne légèrement pour boire face à un aîné. Les baguettes ne se plantent jamais dans le riz (geste funéraire).',
      '<b>잘 먹겠습니다</b> avant le repas, <b>잘 먹었습니다</b> après : on remercie celui qui a cuisiné ou invité. Celui qui invite paie souvent pour tout le monde.'
    ],
    reading: [{ t: '잘 먹겠습니다 .', fr: 'Bon appétit (merci pour le repas).' }, { t: '많이 드세요 .', fr: 'Servez-vous bien.' }],
    vocab: ['jal_meokgetseumnida', 'deusida', 'sal', 'myeot'],
    quiz: [{ q: 'Comment reçoit-on un verre servi par un aîné ?', opts: ['À deux mains', 'D’une main', 'On le pose sur la table'], a: 0 }, { q: 'Que dit-on APRÈS le repas ?', opts: ['잘 먹었습니다', '잘 먹겠습니다', '안녕히 가세요'], a: 0 }]
  },
  {
    id: 'ko-c6', cat: 'Culture populaire', title: 'Hallyu : la vague coréenne', icon: '🌊',
    body: [
      'Le mot <b>hallyu</b> (한류, « vague coréenne ») apparaît à la fin des années 1990 quand les dramas coréens deviennent populaires en Chine. Il désigne aujourd’hui la diffusion mondiale des dramas, de la K-pop, du cinéma, de la cuisine et de la beauté coréennes.',
      'La K-pop repose sur des agences qui forment des stagiaires (연습생) pendant des années avant leurs débuts. Les fans ont leurs codes : light sticks, noms de fandom, slogans scandés pendant les concerts.',
      'Les chansons mélangent souvent coréen et anglais : un excellent terrain pour repérer des tournures familières (반말), des interjections et des formes poétiques. Dans le Music Lab, colle les paroles d’une chanson pour la décortiquer.'
    ],
    reading: [{ t: '이 노래 좋아해요 .', fr: 'J’aime cette chanson.' }, { t: '이 드라마 재미있어요 .', fr: 'Ce drama est génial.' }],
    vocab: ['norae', 'deurama', 'eumak', 'joahada'],
    quiz: [{ q: 'Que signifie 한류 ?', opts: ['La vague coréenne', 'La langue coréenne', 'Le fleuve Han'], a: 0 }, { q: 'Comment appelle-t-on les stagiaires des agences de K-pop ?', opts: ['연습생', '선배', '사장님'], a: 0 }]
  },
  {
    id: 'ko-c7', cat: 'Fêtes', title: 'Seollal et Chuseok', icon: '🌕',
    body: [
      '<b>Seollal</b> (설날), le Nouvel An lunaire, réunit les familles : on porte parfois le hanbok, on salue les aînés par une grande révérence (세배) et on reçoit de l’argent en échange de vœux. On mange la soupe de gâteaux de riz (떡국) : en manger un bol, c’est « prendre un an ».',
      '<b>Chuseok</b> (추석), la fête des récoltes à la pleine lune du 8e mois lunaire, est l’occasion de rendre hommage aux ancêtres (차례) et de partager des <b>songpyeon</b> (송편), petits gâteaux de riz en demi-lune.',
      'Ces fêtes provoquent de gigantesques migrations : toute la Corée prend la route vers la ville natale de la famille.'
    ],
    reading: [{ t: '가족+을 만나요 .', fr: 'Je vois ma famille.' }],
    vocab: ['gajok', 'dal', 'bap'],
    quiz: [{ q: 'Quel plat mange-t-on à Seollal ?', opts: ['La soupe de gâteaux de riz (떡국)', 'Le poulet frit', 'Le bibimbap'], a: 0 }, { q: 'Chuseok célèbre…', opts: ['Les récoltes et les ancêtres', 'L’indépendance', 'Le hangeul'], a: 0 }]
  }
];

// lvl : 0 = hangeul, 1 = A1, 2 = A2, 3 = B1
const placement = [
  { q: 'Comment se lit 나라 ?', opts: ['nara', 'mara', 'naga', 'dara'], a: 0, lvl: 0, skill: 'reading', mark: ['nara', 'j_n', 'j_r'] },
  { q: 'Quelle lettre est une voyelle ?', opts: ['ㅓ', 'ㄱ', 'ㅁ', 'ㅎ'], a: 0, lvl: 0, skill: 'reading', mark: ['j_eo'] },
  { q: 'Écoute : quel mot entends-tu ?', say: '커피', opts: ['커피', '거피', '꺼피', '코피'], a: 0, lvl: 0, skill: 'listening', mark: ['kopi', 'j_k'] },
  { q: 'Comment se prononce 한국어 ?', opts: ['hangugeo', 'hangukeo', 'han-guk-eo', 'hangeuk'], a: 0, lvl: 0, skill: 'reading', mark: ['hangugeo'] },
  { q: 'Que signifie 감사합니다 ?', opts: ['merci', 'pardon', 'bonjour', 'au revoir'], a: 0, lvl: 1, skill: 'reading', mark: ['gamsahamnida'] },
  { q: 'Complète : 저___ 학생이에요.', opts: ['는', '은', '를', '에'], a: 0, lvl: 1, skill: 'writing', mark: ['p_neun'] },
  { q: 'Complète : 화장실___ 어디예요?', opts: ['이', '가', '을', '도'], a: 0, lvl: 1, skill: 'writing', mark: ['p_i'] },
  { q: 'Écoute : que veut dire cette phrase ?', say: '이거 얼마예요?', opts: ['Combien coûte ceci ?', 'Qu’est-ce que c’est ?', 'Où est-ce ?', 'Qui est-ce ?'], a: 0, lvl: 1, skill: 'listening', mark: ['eolma', 'igeo'] },
  { q: '« Deux cafés, s’il vous plaît » :', opts: ['커피 두 잔 주세요', '커피 이 잔 주세요', '커피 둘 잔 주세요', '커피 두 개 잔 주세요'], a: 0, lvl: 2, skill: 'writing', mark: ['dul', 'jan'] },
  { q: 'Le passé poli de 먹다 est…', opts: ['먹었어요', '먹어요', '먹을 거예요', '먹고 싶어요'], a: 0, lvl: 2, skill: 'writing', mark: ['meokda'] },
  { q: 'Que signifie 보고 싶어 ?', opts: ['Tu me manques', 'Je veux regarder la télé', 'Je l’ai vu', 'Regarde !'], a: 0, lvl: 2, skill: 'reading', mark: ['sipda'] },
  { q: 'Complète : 피곤___ 자요. (Je suis fatiguée, donc je dors.)', opts: ['해서', '하지만', '하고', '하면'], a: 0, lvl: 2, skill: 'writing', mark: ['pigonhada'] },
  { q: 'Écoute : que veut dire cette phrase ?', say: '천천히 말해 주세요', opts: ['Parlez lentement, s’il vous plaît', 'Venez vite', 'Je ne comprends pas', 'Répétez encore'], a: 0, lvl: 2, skill: 'listening', mark: ['cheoncheonhi'] },
  { q: '비가 오는데 우산 있어? Que signifie -는데 ici ?', opts: ['Il pose le contexte (il pleut…)', 'Il exprime le futur', 'Il marque une condition « si »', 'Il exprime une promesse'], a: 0, lvl: 3, skill: 'reading', mark: [] },
  { q: '« Le film que j’ai vu hier » :', opts: ['어제 본 영화', '어제 보는 영화', '어제 볼 영화', '영화 어제 봤어'], a: 0, lvl: 3, skill: 'writing', mark: ['boda'] },
  { q: 'Que signifie 기다릴게 ?', opts: ['Je t’attendrai (promesse)', 'Attends-moi !', 'J’ai attendu', 'Tu attendras ?'], a: 0, lvl: 3, skill: 'reading', mark: ['gidarida'] },
  { q: 'Un collègue dit « 선생님은 지금 안 계세요 ». Cela signifie…', opts: ['Le professeur n’est pas là en ce moment', 'Le professeur ne mange pas maintenant', 'Le professeur dort', 'Je ne suis pas professeur'], a: 0, lvl: 3, skill: 'reading', mark: ['gyesida'] }
];
export const placementLevels = ['Hangeul', 'A1', 'A2', 'B1'];

export default { code: 'ko', vocab, units, scenes, travel, culture, placement, placementLevels, particleIds };
