// Parcours ARABE — arabe standard moderne (fuṣḥā), avec voyelles. Contenus originaux.

const LETTERS = [
  // lettre, translit, nom arabe, nom latin, conseil, se lie à gauche ?, alternatives tapables
  ['ا', 'ā', 'أَلِف', 'alif', 'Support du « a » long ; porte aussi la hamza (أ). Ne se lie jamais à la lettre suivante.', false, ['a', 'alif']],
  ['ب', 'b', 'بَاء', 'bāʾ', 'Un bateau avec un point dessous : « b ».', true, ['ba']],
  ['ت', 't', 'تَاء', 'tāʾ', 'Même forme, deux points dessus : « t ».', true, ['ta']],
  ['ث', 'th', 'ثَاء', 'thāʾ', 'Trois points dessus : « th » de l\u2019anglais <i>think</i>.', true, ['tha']],
  ['ج', 'j', 'جِيم', 'jīm', 'Un crochet avec un point dedans : « dj ».', true, ['jim', 'dj']],
  ['ح', 'ḥ', 'حَاء', 'ḥāʾ', 'Sans point : un « h » soufflé du fond de la gorge, comme pour embuer une vitre.', true, ['h', 'ha', '7']],
  ['خ', 'kh', 'خَاء', 'khāʾ', 'Point dessus : comme la jota espagnole ou un « r » raclé.', true, ['kha', 'x']],
  ['د', 'd', 'دَال', 'dāl', 'Un petit angle : « d ». Ne se lie pas à gauche.', false, ['dal']],
  ['ذ', 'dh', 'ذَال', 'dhāl', 'Avec un point : « th » de l\u2019anglais <i>this</i>.', false, ['dhal']],
  ['ر', 'r', 'رَاء', 'rāʾ', 'Une virgule qui descend : « r » roulé. Ne se lie pas à gauche.', false, ['ra']],
  ['ز', 'z', 'زَاي', 'zāy', 'Même forme avec un point : « z ».', false, ['zay']],
  ['س', 's', 'سِين', 'sīn', 'Trois petites dents : « s ».', true, ['sin']],
  ['ش', 'sh', 'شِين', 'shīn', 'Trois dents et trois points : « ch » de « chat ».', true, ['shin', 'ch']],
  ['ص', 'ṣ', 'صَاد', 'ṣād', '« s » emphatique : langue plus basse, son plus grave.', true, ['s', 'sad']],
  ['ض', 'ḍ', 'ضَاد', 'ḍād', '« d » emphatique. L\u2019arabe est surnommé « la langue du ḍād ».', true, ['d', 'dad']],
  ['ط', 'ṭ', 'طَاء', 'ṭāʾ', '« t » emphatique, grave et appuyé.', true, ['t', 'ta']],
  ['ظ', 'ẓ', 'ظَاء', 'ẓāʾ', '« dh » emphatique (souvent prononcé comme un z appuyé).', true, ['z', 'dha', 'za']],
  ['ع', 'ʿ', 'عَيْن', 'ʿayn', 'Une contraction de la gorge, sans équivalent en français. Écoute et imite.', true, ['ayn', 'a', '3']],
  ['غ', 'gh', 'غَيْن', 'ghayn', 'Comme le « r » grasseyé français : « Paris ».', true, ['ghayn', 'r']],
  ['ف', 'f', 'فَاء', 'fāʾ', 'Une boucle avec un point dessus : « f ».', true, ['fa']],
  ['ق', 'q', 'قَاف', 'qāf', 'Deux points : un « k » prononcé très au fond de la gorge.', true, ['qaf', 'k']],
  ['ك', 'k', 'كَاف', 'kāf', '« k » comme en français.', true, ['kaf']],
  ['ل', 'l', 'لَام', 'lām', 'Une grande hampe qui plonge : « l ».', true, ['lam']],
  ['م', 'm', 'مِيم', 'mīm', 'Une petite boucle avec une queue : « m ».', true, ['mim']],
  ['ن', 'n', 'نُون', 'nūn', 'Un bol avec un point au-dessus : « n ».', true, ['nun']],
  ['ه', 'h', 'هَاء', 'hāʾ', '« h » aspiré léger, comme en anglais <i>hello</i>.', true, ['ha']],
  ['و', 'w', 'وَاو', 'wāw', '« w » ou voyelle longue « ū ». Ne se lie pas à gauche.', false, ['waw', 'u', 'ou']],
  ['ي', 'y', 'يَاء', 'yāʾ', '« y » ou voyelle longue « ī ». Deux points dessous.', true, ['ya', 'i']]
];
const TAT = 'ـ';
const vocab = {};
const LIDS = [];
for (const [ch, tr, name, latin, tip, joins, alt] of LETTERS) {
  const base = 'l_' + latin.normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase();
  const id = base + (LIDS.includes(base) ? '2' : '');
  LIDS.push(id);
  vocab[id] = {
    w: ch, r: tr, fr: `${tr} — ${latin}`, pos: 'lettre', say: name, alt, tip,
    positions: { isolée: ch, initiale: joins ? ch + TAT : ch, médiane: joins ? TAT + ch + TAT : TAT + ch, finale: TAT + ch }
  };
}
const L = s => s.split(' ').map(x => 'l_' + x);

// [id, mot avec voyelles, translittération, français, catégorie, exemple, traduction, extras]
const V = [
  ['marhaban', 'مَرْحَبًا', 'marḥaban', 'bonjour, salut', 'expression', 'مَرْحَبًا ، أَنَا سَارَة:sāra .', 'Bonjour, je suis Sara.'],
  ['ahlan', 'أَهْلًا', 'ahlan', 'bienvenue, salut', 'expression', 'أَهْلًا وَسَهْلًا:wa-sahlan !', 'Bienvenue !'],
  ['assalam', 'السَّلَامُ', 'as-salāmu', 'la paix', 'nom', 'السَّلَامُ عَلَيْكُمْ', 'Que la paix soit sur vous (salutation).', { forms: ['سلام'] }],
  ['alaykum', 'عَلَيْكُمْ', 'ʿalaykum', 'sur vous', 'préposition + pronom'],
  ['salamexp', 'السَّلَامُ عَلَيْكُمْ', 'as-salāmu ʿalaykum', 'que la paix soit sur vous (salutation)', 'expression'],
  ['waalaykum', 'وَعَلَيْكُمُ', 'wa-ʿalaykumu', 'et sur vous (réponse à la salutation)', 'expression', 'وَعَلَيْكُمُ السَّلَامُ', 'Et sur vous la paix.'],
  ['sabah', 'صَبَاحُ', 'ṣabāḥu', 'matin', 'nom', 'صَبَاحُ الخَيْرِ', 'Bonjour (le matin).'],
  ['khayr', 'الخَيْرِ', 'al-khayri', 'le bien', 'nom', { forms: ['خير'] }],
  ['masaa', 'مَسَاءُ', 'masāʾu', 'soir', 'nom', 'مَسَاءُ الخَيْرِ', 'Bonsoir.'],
  ['shukran', 'شُكْرًا', 'shukran', 'merci', 'expression', 'شُكْرًا جَزِيلًا !', 'Merci beaucoup !'],
  ['jazilan', 'جَزِيلًا', 'jazīlan', 'beaucoup (dans « merci beaucoup »)', 'adverbe'],
  ['afwan', 'عَفْوًا', 'ʿafwan', 'de rien / pardon', 'expression'],
  ['min', 'مِنْ', 'min', 'de, depuis', 'préposition', 'أَنَا مِنْ فَرَنْسَا .', 'Je viens de France.'],
  ['fadlik', 'فَضْلِكَ', 'faḍlika', 'ta faveur (dans « s\u2019il te plaît »)', 'nom', 'قَهْوَةٌ مِنْ فَضْلِكَ .', 'Un café, s\u2019il te plaît.', { forms: ['فضلك'] }],
  ['maa', 'مَعَ', 'maʿa', 'avec', 'préposition', 'مَعَ السَّلَامَةِ', 'Au revoir (« avec la paix »).'],
  ['salama', 'السَّلَامَةِ', 'as-salāmati', 'le salut, la sécurité', 'nom', { forms: ['سلامة'] }],
  ['naam', 'نَعَمْ', 'naʿam', 'oui', 'interjection'],
  ['la', 'لَا', 'lā', 'non', 'interjection'],
  ['kayfa', 'كَيْفَ', 'kayfa', 'comment', 'interrogatif', 'كَيْفَ حَالُكَ ؟', 'Comment vas-tu ?'],
  ['haluka', 'حَالُكَ', 'ḥāluka', 'ton état (à un homme)', 'nom', { forms: ['حالك'] }],
  ['halukifem', 'حَالُكِ', 'ḥāluki', 'ton état (à une femme)', 'nom'],
  ['bikhayr', 'بِخَيْرٍ', 'bi-khayrin', 'bien (en bonne forme)', 'expression', 'أَنَا بِخَيْرٍ ، شُكْرًا .', 'Je vais bien, merci.'],
  ['alhamdu', 'الحَمْدُ', 'al-ḥamdu', 'la louange', 'nom', 'الحَمْدُ لِلّٰهِ', 'Louange à Dieu (= Dieu merci, ça va).'],
  ['lillah', 'لِلّٰهِ', 'lillāh', 'à Dieu', 'préposition + nom'],
  ['inshallah', 'إِنْ شَاءَ اللّٰهُ', 'in shāʾa llāh', 'si Dieu le veut (« j\u2019espère »)', 'expression'],
  // pronoms
  ['ana', 'أَنَا', 'anā', 'je, moi', 'pronom', 'أَنَا طَالِبَةٌ .', 'Je suis étudiante.'],
  ['anta', 'أَنْتَ', 'anta', 'tu (masculin)', 'pronom', 'مِنْ أَيْنَ أَنْتَ ؟', 'D\u2019où viens-tu ?'],
  ['anti', 'أَنْتِ', 'anti', 'tu (féminin)', 'pronom'],
  ['huwa', 'هُوَ', 'huwa', 'il, lui', 'pronom', 'هُوَ مُدَرِّسٌ .', 'Il est professeur.'],
  ['hiya', 'هِيَ', 'hiya', 'elle', 'pronom', 'هِيَ جَمِيلَةٌ .', 'Elle est belle.'],
  ['nahnu', 'نَحْنُ', 'naḥnu', 'nous', 'pronom'],
  // personnes
  ['talib', 'طَالِبٌ', 'ṭālibun', 'étudiant', 'nom', 'أَنَا طَالِبٌ .', 'Je suis étudiant.'],
  ['taliba', 'طَالِبَةٌ', 'ṭālibatun', 'étudiante', 'nom', 'أَنَا طَالِبَةٌ .', 'Je suis étudiante.'],
  ['mudarris', 'مُدَرِّسٌ', 'mudarrisun', 'professeur', 'nom', 'هُوَ مُدَرِّسٌ .', 'Il est professeur.'],
  ['mudarrisa', 'مُدَرِّسَةٌ', 'mudarrisatun', 'professeure', 'nom'],
  ['sadiq', 'صَدِيقٌ', 'ṣadīqun', 'ami', 'nom'],
  ['sadiqa', 'صَدِيقَةٌ', 'ṣadīqatun', 'amie', 'nom', 'هِيَ صَدِيقَتِي:ṣadīqatī:sadiqa .', 'C\u2019est mon amie.'],
  ['ab', 'أَبٌ', 'abun', 'père', 'nom'],
  ['umm', 'أُمٌّ', 'ummun', 'mère', 'nom'],
  ['akh', 'أَخٌ', 'akhun', 'frère', 'nom'],
  ['ukht', 'أُخْتٌ', 'ukhtun', 'sœur', 'nom'],
  ['faransi', 'فَرَنْسِيٌّ', 'faransiyyun', 'Français', 'nom / adjectif'],
  ['faransiyya', 'فَرَنْسِيَّةٌ', 'faransiyyatun', 'Française', 'nom / adjectif', 'أَنَا فَرَنْسِيَّةٌ .', 'Je suis française.'],
  ['faransa', 'فَرَنْسَا', 'faransā', 'France', 'nom propre'],
  ['arabi', 'عَرَبِيٌّ', 'ʿarabiyyun', 'arabe (adjectif, masc.)', 'adjectif'],
  ['arabiyya', 'العَرَبِيَّةُ', 'al-ʿarabiyyatu', 'la langue arabe', 'nom', 'أُحِبُّ العَرَبِيَّةَ:al-ʿarabiyyata:arabiyya .', 'J\u2019aime l\u2019arabe.', { forms: ['عربية'] }],
  ['ism', 'اِسْمٌ', 'ismun', 'nom', 'nom'],
  ['ismi', 'اِسْمِي', 'ismī', 'mon nom', 'nom + suffixe', 'اِسْمِي لَيْلَى:laylā .', 'Je m\u2019appelle Layla.'],
  ['ismuka', 'اِسْمُكَ', 'ismuka', 'ton nom (à un homme)', 'nom + suffixe', 'مَا اسْمُكَ ؟', 'Comment t\u2019appelles-tu ?', { forms: ['اسمك'] }],
  // questions
  ['ma', 'مَا', 'mā', 'quoi, quel', 'interrogatif', 'مَا هٰذَا ؟', 'Qu\u2019est-ce que c\u2019est ?'],
  ['man', 'مَنْ', 'man', 'qui', 'interrogatif', 'مَنْ هُوَ ؟', 'Qui est-ce ?'],
  ['ayna', 'أَيْنَ', 'ayna', 'où', 'interrogatif', 'أَيْنَ الفُنْدُقُ ؟', 'Où est l\u2019hôtel ?'],
  ['kam', 'كَمْ', 'kam', 'combien', 'interrogatif'],
  ['bikam', 'بِكَمْ', 'bikam', 'à combien (prix)', 'interrogatif', 'بِكَمْ هٰذَا ؟', 'Combien coûte ceci ?'],
  ['hal', 'هَلْ', 'hal', 'est-ce que (question oui/non)', 'particule', 'هَلْ أَنْتَ طَالِبٌ ؟', 'Es-tu étudiant ?'],
  ['hadha', 'هٰذَا', 'hādhā', 'ceci, celui-ci (masc.)', 'démonstratif', 'هٰذَا كِتَابٌ .', 'Ceci est un livre.', { forms: ['هذا'] }],
  ['hadhihi', 'هٰذِهِ', 'hādhihi', 'ceci, celle-ci (fém.)', 'démonstratif', 'هٰذِهِ غُرْفَتِي:ghurfatī:ghurfa .', 'Voici ma chambre.', { forms: ['هذه'] }],
  // objets / lieux
  ['kitab', 'كِتَابٌ', 'kitābun', 'livre', 'nom', 'هٰذَا كِتَابٌ .', 'Ceci est un livre.', { deco: 'Racine K-T-B (écrire) : كَتَبَ (il a écrit), مَكْتَبَةٌ (bibliothèque), كَاتِبٌ (écrivain).' }],
  ['maktaba', 'مَكْتَبَةٌ', 'maktabatun', 'bibliothèque, librairie', 'nom', { deco: 'Racine K-T-B + préfixe ma- (le lieu) : « le lieu des livres ».', forms: ['المكتبة'] }],
  ['bayt', 'بَيْتٌ', 'baytun', 'maison', 'nom'],
  ['bab', 'بَابٌ', 'bābun', 'porte', 'nom'],
  ['qalam', 'قَلَمٌ', 'qalamun', 'stylo, calame', 'nom'],
  ['funduq', 'فُنْدُقٌ', 'funduqun', 'hôtel', 'nom', 'أَيْنَ الفُنْدُقُ ؟', 'Où est l\u2019hôtel ?', { forms: ['الفندق'] }],
  ['ghurfa', 'غُرْفَةٌ', 'ghurfatun', 'chambre', 'nom', { forms: ['غرفة'] }],
  ['matam', 'مَطْعَمٌ', 'maṭʿamun', 'restaurant', 'nom', { deco: 'Racine Ṭ-ʿ-M (nourriture) + ma- (lieu) : le lieu où l\u2019on mange.', forms: ['المطعم'] }],
  ['suq', 'سُوقٌ', 'sūqun', 'marché, souk', 'nom', { forms: ['السوق'] }],
  ['mahatta', 'مَحَطَّةٌ', 'maḥaṭṭatun', 'gare, station', 'nom', { forms: ['المحطة'] }],
  ['maqha', 'مَقْهًى', 'maqhan', 'café (lieu)', 'nom', { forms: ['المقهى'] }],
  ['maa_water', 'مَاءٌ', 'māʾun', 'eau', 'nom', 'أُرِيدُ مَاءً:māʾan .', 'Je voudrais de l\u2019eau.', { forms: ['ماء', 'ماءا'] }],
  ['qahwa', 'قَهْوَةٌ', 'qahwatun', 'café (boisson)', 'nom', 'قَهْوَةٌ مِنْ فَضْلِكَ .', 'Un café, s\u2019il te plaît.'],
  ['shay', 'شَايٌ', 'shāyun', 'thé', 'nom', { forms: ['شاي', 'شايا'] }],
  ['khubz', 'خُبْزٌ', 'khubzun', 'pain', 'nom'],
  ['dirham', 'دِرْهَمٌ', 'dirhamun', 'dirham (monnaie)', 'nom', { forms: ['دراهم'] }],
  ['shams', 'شَمْسٌ', 'shamsun', 'soleil', 'nom', { forms: ['الشمس'], deco: 'ش est une « lettre solaire » : avec l\u2019article, on dit ash-shams (le l s\u2019assimile).' }],
  ['qamar', 'قَمَرٌ', 'qamarun', 'lune', 'nom', { forms: ['القمر'], deco: 'ق est une « lettre lunaire » : avec l\u2019article, on dit al-qamar (le l se prononce).' }],
  ['bahr', 'بَحْرٌ', 'baḥrun', 'mer', 'nom', { forms: ['البحر'] }],
  ['samaa', 'سَمَاءٌ', 'samāʾun', 'ciel', 'nom', { forms: ['السماء'] }],
  ['najm', 'نَجْمٌ', 'najmun', 'étoile', 'nom'],
  ['qalb', 'قَلْبٌ', 'qalbun', 'cœur', 'nom', { forms: ['قلبي'] }],
  ['hubb', 'حُبٌّ', 'ḥubbun', 'amour', 'nom', { forms: ['الحب'] }],
  ['lugha', 'لُغَةٌ', 'lughatun', 'langue', 'nom'],
  ['madina', 'مَدِينَةٌ', 'madīnatun', 'ville', 'nom', { forms: ['المدينة'] }],
  ['sirr', 'سِرٌّ', 'sirrun', 'secret', 'nom'],
  ['nabiyy', 'نَبِيٌّ', 'nabiyyun', 'prophète', 'nom'],
  ['rasul', 'رَسُولٌ', 'rasūlun', 'messager, envoyé', 'nom'],
  ['quran', 'القُرْآنُ', 'al-qurʾānu', 'le Coran (« la récitation »)', 'nom', { forms: ['قرآن'] }],
  ['tarikh', 'تَارِيخٌ', 'tārīkhun', 'histoire (discipline), date', 'nom'],
  ['yamin', 'اليَمِينِ', 'al-yamīni', 'la droite', 'nom', { forms: ['يمين'] }],
  ['yasar', 'اليَسَارِ', 'al-yasāri', 'la gauche', 'nom', { forms: ['يسار'] }],
  ['ala', 'عَلَى', 'ʿalā', 'sur', 'préposition'],
  ['ila', 'إِلَى', 'ilā', 'vers, à', 'préposition'],
  ['fi', 'فِي', 'fī', 'dans, à', 'préposition', 'أَنَا فِي البَيْتِ:al-bayti:bayt .', 'Je suis à la maison.'],
  ['wa', 'وَ', 'wa', 'et', 'conjonction'],
  ['huna', 'هُنَا', 'hunā', 'ici', 'adverbe'],
  ['hunak', 'هُنَاكَ', 'hunāka', 'là-bas', 'adverbe'],
  ['jiddan', 'جِدًّا', 'jiddan', 'très', 'adverbe', 'جَمِيلٌ جِدًّا !', 'Très beau !'],
  ['laylatan', 'لَيْلَةً', 'laylatan', 'une nuit', 'nom', { forms: ['ليلة'] }],
  ['wahida', 'وَاحِدَةً', 'wāḥidatan', 'une (seule)', 'nombre'],
  // verbes (1re personne)
  ['urid', 'أُرِيدُ', 'urīdu', 'je veux, je voudrais', 'verbe', 'أُرِيدُ مَاءً:māʾan .', 'Je voudrais de l\u2019eau.'],
  ['uhibb', 'أُحِبُّ', 'uḥibbu', 'j\u2019aime', 'verbe', 'أُحِبُّ العَرَبِيَّةَ:al-ʿarabiyyata:arabiyya .', 'J\u2019aime l\u2019arabe.', { deco: 'Racine Ḥ-B-B (aimer) : حُبٌّ (amour), حَبِيبٌ (bien-aimé).' }],
  ['adhhab', 'أَذْهَبُ', 'adhhabu', 'je vais', 'verbe', 'أَذْهَبُ إِلَى السُّوقِ:as-sūqi:suq .', 'Je vais au marché.'],
  ['ashrab', 'أَشْرَبُ', 'ashrabu', 'je bois', 'verbe', 'أَشْرَبُ شَايًا:shāyan .', 'Je bois du thé.'],
  ['akul', 'آكُلُ', 'ākulu', 'je mange', 'verbe'],
  ['ataallam', 'أَتَعَلَّمُ', 'ataʿallamu', 'j\u2019apprends', 'verbe', 'أَتَعَلَّمُ العَرَبِيَّةَ:al-ʿarabiyyata:arabiyya .', 'J\u2019apprends l\u2019arabe.'],
  ['afham', 'أَفْهَمُ', 'afhamu', 'je comprends', 'verbe', { forms: ['لا أفهم'] }],
  ['araf', 'أَعْرِفُ', 'aʿrifu', 'je sais, je connais', 'verbe'],
  // adjectifs
  ['kabir', 'كَبِيرٌ', 'kabīrun', 'grand', 'adjectif'],
  ['saghir', 'صَغِيرٌ', 'ṣaghīrun', 'petit', 'adjectif'],
  ['jamil', 'جَمِيلٌ', 'jamīlun', 'beau', 'adjectif', 'جَمِيلٌ جِدًّا !', 'Très beau !'],
  ['jamila', 'جَمِيلَةٌ', 'jamīlatun', 'belle', 'adjectif', 'هِيَ جَمِيلَةٌ .', 'Elle est belle.'],
  ['ghali', 'غَالٍ', 'ghālin', 'cher', 'adjectif', 'هٰذَا غَالٍ جِدًّا !', 'C\u2019est très cher !'],
  ['rakhis', 'رَخِيصٌ', 'rakhīṣun', 'bon marché', 'adjectif'],
  ['said', 'سَعِيدٌ', 'saʿīdun', 'heureux', 'adjectif'],
  ['saida', 'سَعِيدَةٌ', 'saʿīdatun', 'heureuse', 'adjectif', 'أَنَا سَعِيدَةٌ .', 'Je suis heureuse.'],
  ['hazin', 'حَزِينٌ', 'ḥazīnun', 'triste', 'adjectif'],
  ['ladhidh', 'لَذِيذٌ', 'ladhīdhun', 'délicieux', 'adjectif', 'الطَّعَامُ:aṭ-ṭaʿāmu لَذِيذٌ !', 'La nourriture est délicieuse !'],
  // nombres
  ['wahid', 'وَاحِدٌ', 'wāḥidun', 'un (1)', 'nombre'], ['ithnan', 'اِثْنَانِ', 'ithnāni', 'deux (2)', 'nombre'], ['thalatha', 'ثَلَاثَةٌ', 'thalāthatun', 'trois (3)', 'nombre'],
  ['arbaa', 'أَرْبَعَةٌ', 'arbaʿatun', 'quatre (4)', 'nombre'], ['khamsa', 'خَمْسَةٌ', 'khamsatun', 'cinq (5)', 'nombre'], ['sitta', 'سِتَّةٌ', 'sittatun', 'six (6)', 'nombre'],
  ['saba', 'سَبْعَةٌ', 'sabʿatun', 'sept (7)', 'nombre'], ['thamaniya', 'ثَمَانِيَةٌ', 'thamāniyatun', 'huit (8)', 'nombre'], ['tisa', 'تِسْعَةٌ', 'tisʿatun', 'neuf (9)', 'nombre'],
  ['ashara', 'عَشَرَةٌ', 'ʿasharatun', 'dix (10)', 'nombre', { forms: ['عشرة'] }],
];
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
    id: 'ar-u1', title: 'L\u2019alphabet', level: 'Débutant absolu', desc: '28 lettres, écrites de droite à gauche, qui changent de forme selon leur position.',
    lessons: [
      { id: 'ar-l1', title: 'ا ب ت ث — la famille du bateau', skill: 'Écriture', vocab: L('alif ba ta tha'),
        cards: [
          { type: 'text', title: 'Avant de commencer', html: '<ul><li>L\u2019arabe s\u2019écrit et se lit <b>de droite à gauche</b>.</li><li>C\u2019est un <b>abjad</b> : on écrit surtout les consonnes et les voyelles longues. Les voyelles courtes sont des petits signes facultatifs (on les affichera toujours ici).</li><li>Les lettres d\u2019un mot <b>s\u2019attachent</b> entre elles, et changent légèrement de forme selon leur position.</li><li>Beaucoup de lettres partagent une forme de base et se distinguent par leurs <b>points</b>.</li></ul>' },
          { type: 'letters', ids: L('alif ba ta tha') }
        ] },
      { id: 'ar-l2', title: 'ج ح خ · د ذ · ر ز', skill: 'Écriture', vocab: L('jim ha kha dal dhal ra zay'),
        cards: [
          { type: 'letters', ids: L('jim ha kha dal dhal ra zay') },
          { type: 'text', title: 'Les six lettres qui ne s\u2019attachent pas à gauche', html: '<p><b>ا د ذ ر ز و</b> ne se lient jamais à la lettre qui les suit. Après elles, la lettre suivante reprend sa forme initiale. C\u2019est pourquoi on voit des « blancs » à l\u2019intérieur des mots : دَرْس (dars, leçon).</p>' }
        ] },
      { id: 'ar-l3', title: 'س ش ص ض ط ظ', skill: 'Écriture', vocab: L('sin shin sad dad ta2 za'),
        cards: [
          { type: 'letters', ids: L('sin shin sad dad ta2 za') },
          { type: 'text', title: 'Les lettres emphatiques', html: '<p>ص ض ط ظ sont des versions <b>emphatiques</b> de s, d, t, dh : la racine de la langue recule et se creuse, la voix devient plus grave, et les voyelles voisines s\u2019assombrissent (le « a » sonne presque « o »).</p>' }
        ] },
      { id: 'ar-l4', title: 'ع غ ف ق ك ل', skill: 'Écriture', vocab: L('ayn ghayn fa qaf kaf lam'),
        cards: [{ type: 'letters', ids: L('ayn ghayn fa qaf kaf lam') }, { type: 'text', title: 'Le ʿayn', html: '<p>Le ع est le son le plus déroutant pour un francophone : une contraction de la gorge, comme un léger étranglement voisé. Écoute souvent le modèle et imite sans crainte d\u2019exagérer.</p>' }] },
      { id: 'ar-l5', title: 'م ن ه و ي', skill: 'Écriture', vocab: L('mim nun ha2 waw ya'),
        cards: [{ type: 'letters', ids: L('mim nun ha2 waw ya') }, { type: 'text', title: 'Lettres et voyelles', html: '<p><b>و</b> et <b>ي</b> sont à la fois des consonnes (w, y) et les supports des voyelles longues <b>ū</b> et <b>ī</b>. Avec <b>ا</b> (ā), elles forment les trois voyelles longues.</p>' }] },
      { id: 'ar-l6', title: 'Voyelles courtes, sukūn et shadda', skill: 'Lecture', vocab: ['kitab', 'bab', 'qalam', 'shams', 'qamar', 'hubb', 'umm', 'jiddan'],
        cards: [
          { type: 'grammar', title: 'Les trois voyelles courtes', html: '<p>Trois petits signes :</p><ul><li><b>fatḥa</b> ـَ (trait au-dessus) = <b>a</b></li><li><b>kasra</b> ـِ (trait au-dessous) = <b>i</b></li><li><b>ḍamma</b> ـُ (petit و au-dessus) = <b>u</b> (ou)</li></ul>', examples: [{ t: 'قَلَمٌ', fr: 'stylo (qalam)' }] },
          { type: 'grammar', title: 'Sukūn et shadda', html: '<p>Le <b>sukūn</b> ـْ (petit rond) indique l\u2019<b>absence de voyelle</b> : بَحْرٌ (baḥ-r).</p><p>La <b>shadda</b> ـّ (petit w) <b>double</b> la consonne : حُبٌّ (ḥubb), جِدًّا (jiddan).</p>', examples: [{ t: 'حُبٌّ', fr: 'amour (ḥubb)' }] },
          { type: 'grammar', title: 'Le tanwīn', html: '<p>Une voyelle doublée en fin de mot ajoute un « n » : ـٌ <b>-un</b>, ـٍ <b>-in</b>, ـً <b>-an</b>. Il marque un nom indéfini : كِتَابٌ = <b>un</b> livre. شُكْرًا (shukran) en est un exemple figé.</p>', examples: [{ t: 'كِتَابٌ', fr: 'un livre (kitābun)' }] }
        ],
        sentences: [{ t: 'هٰذَا كِتَابٌ .', fr: 'Ceci est un livre.' }, { t: 'جَمِيلٌ جِدًّا !', fr: 'Très beau !' }] },
      { id: 'ar-l7', title: 'Voyelles longues, ة et l\u2019article ال', skill: 'Lecture', vocab: ['kitab', 'funduq', 'shams', 'qamar', 'taliba', 'madina', 'suq', 'bayt'],
        cards: [
          { type: 'grammar', title: 'Voyelles longues', html: '<p>fatḥa + ا = <b>ā</b> (كِتَاب, kitāb) · kasra + ي = <b>ī</b> (جَمِيل, jamīl) · ḍamma + و = <b>ū</b> (سُوق, sūq). La durée change le sens : il faut bien tenir la voyelle.</p>', examples: [{ t: 'جَمِيلٌ جِدًّا !', fr: 'Très beau !' }] },
          { type: 'grammar', title: 'La tāʾ marbūṭa ة', html: '<p>Le <b>ة</b> (un ه avec deux points) termine la plupart des mots féminins : طَالِب → طَالِبَة (étudiant → étudiante). Elle se prononce « a » en fin de phrase et « at » en liaison.</p>', examples: [{ t: 'أَنَا طَالِبَةٌ .', fr: 'Je suis étudiante.' }] },
          { type: 'grammar', title: 'L\u2019article ال et les lettres solaires', html: '<p>L\u2019article défini est <b>ال</b> (al-), attaché au mot. Devant les 14 <b>lettres solaires</b> (t, th, d, dh, r, z, s, sh, ṣ, ḍ, ṭ, ẓ, l, n), le « l » s\u2019assimile et la consonne double : الشَّمْس = <b>ash-shams</b>. Devant les <b>lettres lunaires</b>, il se prononce : القَمَر = <b>al-qamar</b>.</p>', examples: [{ t: 'أَيْنَ الفُنْدُقُ ؟', fr: 'Où est l\u2019hôtel ?' }] }
        ],
        sentences: [{ t: 'أَيْنَ الفُنْدُقُ ؟', fr: 'Où est l\u2019hôtel ?' }, { t: 'أَنَا طَالِبَةٌ .', fr: 'Je suis étudiante.' }, { t: 'أَذْهَبُ إِلَى السُّوقِ:as-sūqi:suq .', fr: 'Je vais au marché.' }] }
    ]
  },
  {
    id: 'ar-u2', title: 'Premiers pas', level: 'A1', desc: 'Saluer, se présenter, poser des questions.',
    lessons: [
      { id: 'ar-a1', title: 'Salutations', skill: 'Expression', vocab: ['salamexp', 'waalaykum', 'marhaban', 'ahlan', 'shukran', 'afwan', 'maa', 'naam', 'la', 'kayfa', 'bikhayr', 'alhamdu'],
        cards: [{ type: 'text', title: 'Saluer en arabe', html: '<p><b>السَّلَامُ عَلَيْكُمْ</b> (as-salāmu ʿalaykum, « la paix sur vous ») est compris dans tout le monde arabe ; on répond <b>وَعَلَيْكُمُ السَّلَامُ</b>.</p><p>À « comment vas-tu ? » (كَيْفَ حَالُكَ), on répond très souvent <b>الحَمْدُ لِلّٰهِ</b> (« louange à Dieu »), une formule courante, y compris dans un usage culturel plutôt que religieux.</p><p>Attention : l\u2019arabe distingue le <b>masculin et le féminin</b> même pour « tu » : حَالُكَ (à un homme), حَالُكِ (à une femme).</p>' }],
        sentences: [{ t: 'السَّلَامُ عَلَيْكُمْ', fr: 'Que la paix soit sur vous.' }, { t: 'وَعَلَيْكُمُ السَّلَامُ', fr: 'Et sur vous la paix.' }, { t: 'كَيْفَ حَالُكَ ؟', fr: 'Comment vas-tu ?' }, { t: 'أَنَا بِخَيْرٍ ، شُكْرًا .', fr: 'Je vais bien, merci.' }, { t: 'صَبَاحُ الخَيْرِ', fr: 'Bonjour (le matin).' }] },
      { id: 'ar-a2', title: 'Se présenter : la phrase nominale', skill: 'Grammaire', vocab: ['ana', 'anta', 'anti', 'huwa', 'hiya', 'nahnu', 'talib', 'taliba', 'mudarris', 'faransiyya', 'ismi', 'min', 'faransa'],
        cards: [
          { type: 'grammar', title: 'Pas de verbe « être » au présent', html: '<p>En arabe, on juxtapose simplement : <b>أَنَا طَالِبَةٌ</b> = « moi étudiante » = je suis étudiante. C\u2019est la <b>phrase nominale</b>.</p>', examples: [{ t: 'أَنَا طَالِبَةٌ .', fr: 'Je suis étudiante.' }, { t: 'هُوَ مُدَرِّسٌ .', fr: 'Il est professeur.' }] },
          { type: 'grammar', title: 'Masculin et féminin', html: '<p>Le féminin se forme le plus souvent avec <b>ة</b> : طَالِبٌ / طَالِبَةٌ, مُدَرِّسٌ / مُدَرِّسَةٌ, فَرَنْسِيٌّ / فَرَنْسِيَّةٌ. Les adjectifs s\u2019accordent avec le nom.</p>', examples: [{ t: 'أَنَا فَرَنْسِيَّةٌ .', fr: 'Je suis française.' }] },
          { type: 'grammar', title: 'Les suffixes possessifs', html: '<p>La possession s\u2019exprime avec un <b>suffixe</b> : اِسْم (nom) → اِسْم<b>ِي</b> (mon nom), اِسْم<b>ُكَ</b> (ton nom, m.), اِسْم<b>ُكِ</b> (ton nom, f.).</p>', examples: [{ t: 'اِسْمِي لَيْلَى:laylā .', fr: 'Je m\u2019appelle Layla.' }] }
        ],
        sentences: [{ t: 'أَنَا طَالِبَةٌ .', fr: 'Je suis étudiante.' }, { t: 'هُوَ مُدَرِّسٌ .', fr: 'Il est professeur.' }, { t: 'أَنَا فَرَنْسِيَّةٌ .', fr: 'Je suis française.' }, { t: 'أَنَا مِنْ فَرَنْسَا .', fr: 'Je viens de France.' }, { t: 'اِسْمِي لَيْلَى:laylā .', fr: 'Je m\u2019appelle Layla.' }] },
      { id: 'ar-a3', title: 'Questions et démonstratifs', skill: 'Grammaire', vocab: ['ma', 'man', 'ayna', 'hal', 'hadha', 'hadhihi', 'kitab', 'ismuka', 'bikam'],
        cards: [{ type: 'grammar', title: 'Questionner', html: '<p>مَا (quoi), مَنْ (qui), أَيْنَ (où), كَمْ (combien), et <b>هَلْ</b> au début d\u2019une question fermée (oui/non) : هَلْ أَنْتَ طَالِبٌ ؟</p><p><b>هٰذَا</b> (ceci, m.) / <b>هٰذِهِ</b> (ceci, f.) s\u2019accordent en genre.</p>', examples: [{ t: 'مَا هٰذَا ؟', fr: 'Qu\u2019est-ce que c\u2019est ?' }] }],
        sentences: [{ t: 'مَا هٰذَا ؟', fr: 'Qu\u2019est-ce que c\u2019est ?' }, { t: 'هٰذَا كِتَابٌ .', fr: 'Ceci est un livre.' }, { t: 'مَنْ:man:man هُوَ ؟', fr: 'Qui est-ce ?' }, { t: 'هَلْ أَنْتَ طَالِبٌ ؟', fr: 'Es-tu étudiant ?' }, { t: 'مَا اسْمُكَ ؟', fr: 'Comment t\u2019appelles-tu ?' }] },
      { id: 'ar-a4', title: 'Les nombres de 1 à 10', skill: 'Compréhension', vocab: ['wahid', 'ithnan', 'thalatha', 'arbaa', 'khamsa', 'sitta', 'saba', 'thamaniya', 'tisa', 'ashara', 'kam', 'dirham'],
        cards: [{ type: 'text', title: 'Chiffres arabes et « chiffres indiens »', html: '<p>Nos chiffres « arabes » viennent de l\u2019Inde, transmis par les savants arabes. Au Moyen-Orient, on utilise une autre forme : ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠. Au Maghreb, on utilise 1 2 3…</p><p>Les nombres s\u2019écrivent de gauche à droite même dans un texte arabe !</p>' }],
        sentences: [{ t: 'بِكَمْ هٰذَا ؟', fr: 'Combien coûte ceci ?' }] },
      { id: 'ar-a5', title: 'Verbes du quotidien', skill: 'Expression', vocab: ['urid', 'uhibb', 'adhhab', 'ashrab', 'ataallam', 'qahwa', 'shay', 'maa_water', 'suq', 'arabiyya'],
        cards: [{ type: 'grammar', title: 'Le préfixe de la 1re personne', html: '<p>Au présent, « je » se marque par le préfixe <b>أَ</b> (a- / u-) : أَذْهَبُ (je vais), أَشْرَبُ (je bois), أُرِيدُ (je veux). Pas besoin de أَنَا : le verbe suffit.</p><p>Les mots arabes se construisent sur des <b>racines de trois consonnes</b> : K-T-B (écrire) donne كِتَاب (livre), مَكْتَبَة (bibliothèque), كَاتِب (écrivain).</p>', examples: [{ t: 'أُرِيدُ مَاءً:māʾan .', fr: 'Je voudrais de l\u2019eau.' }] }],
        sentences: [{ t: 'أُرِيدُ مَاءً:māʾan .', fr: 'Je voudrais de l\u2019eau.' }, { t: 'أُحِبُّ العَرَبِيَّةَ:al-ʿarabiyyata:arabiyya .', fr: 'J\u2019aime l\u2019arabe.' }, { t: 'أَذْهَبُ إِلَى السُّوقِ:as-sūqi:suq .', fr: 'Je vais au marché.' }, { t: 'أَشْرَبُ شَايًا:shāyan:shay .', fr: 'Je bois du thé.' }, { t: 'قَهْوَةٌ مِنْ فَضْلِكَ .', fr: 'Un café, s\u2019il te plaît.' }] },
      { id: 'ar-a6', title: 'Famille, nature, émotions', skill: 'Compréhension', vocab: ['ab', 'umm', 'akh', 'ukht', 'shams', 'qamar', 'bahr', 'samaa', 'qalb', 'hubb', 'saida', 'hazin', 'jamila'],
        cards: [{ type: 'text', title: 'Les mots de la poésie', html: '<p>قَمَر (lune), قَلْب (cœur), حُبّ (amour) et بَحْر (mer) sont omniprésents dans la poésie et la chanson arabes. Dire de quelqu\u2019un qu\u2019il est « une lune » (قَمَر) est un compliment classique sur sa beauté.</p>' }],
        sentences: [{ t: 'هِيَ جَمِيلَةٌ .', fr: 'Elle est belle.' }, { t: 'أَنَا سَعِيدَةٌ .', fr: 'Je suis heureuse.' }, { t: 'أَنَا فِي البَيْتِ:al-bayti:bayt .', fr: 'Je suis à la maison.' }] }
    ]
  }
];

const scenes = [
  {
    id: 'ar-s1', title: 'فِي السُّوقِ', fr: 'Au souk', genre: ['Slice of life', 'Comédie'], level: 'A1',
    inspired: 'Scène de vie originale dans un souk du Maghreb.',
    cast: [{ id: 'sara', name: 'Sara', role: 'voyageuse' }, { id: 'baee', name: 'Le marchand', role: 'vendeur de thé' }],
    lines: [
      { who: 'baee', t: 'مَرْحَبًا ! أَهْلًا وَسَهْلًا:wa-sahlan !', fr: 'Bonjour ! Bienvenue !' },
      { who: 'sara', t: 'السَّلَامُ عَلَيْكُمْ .', fr: 'Que la paix soit sur vous.' },
      { who: 'baee', t: 'وَعَلَيْكُمُ السَّلَامُ . مِنْ أَيْنَ أَنْتِ:anti:anti ؟', fr: 'Et sur vous la paix. D\u2019où viens-tu ?' },
      { who: 'sara', t: 'أَنَا مِنْ فَرَنْسَا .', fr: 'Je viens de France.' },
      { who: 'baee', t: 'تَفَضَّلِي:tafaḍḍalī ، هٰذَا شَايٌ .', fr: 'Je t\u2019en prie, voici du thé.' },
      { who: 'sara', t: 'شُكْرًا جَزِيلًا ! بِكَمْ هٰذَا ؟', fr: 'Merci beaucoup ! Combien coûte ceci ?' },
      { who: 'baee', t: 'هٰذَا هَدِيَّةٌ:hadiyyatun .', fr: 'C\u2019est un cadeau.' }
    ],
    questions: [
      { q: 'D\u2019où vient Sara ?', opts: ['D\u2019Égypte', 'De France', 'Du Maroc'], a: 1 },
      { q: 'Que lui offre le marchand ?', opts: ['Du café', 'Du thé', 'Du pain'], a: 1 },
      { q: 'Combien Sara doit-elle payer ?', opts: ['Rien : c\u2019est un cadeau', '10 dirhams', '5 dirhams'], a: 0 }
    ]
  },
  {
    id: 'ar-s2', title: 'سِرُّ المَكْتَبَةِ', fr: 'Le secret de la bibliothèque', genre: ['Mystère', 'Thriller'], level: 'A1',
    inspired: 'Ambiance d\u2019enquête (Flower of Evil, Mouse, thrillers coréens) transposée dans une vieille bibliothèque du Caire. Scène originale.',
    cast: [{ id: 'omar', name: 'Omar', role: 'étudiant' }, { id: 'layla', name: 'Layla', role: 'bibliothécaire' }],
    lines: [
      { who: 'omar', t: 'مَا هٰذَا ؟', fr: 'Qu\u2019est-ce que c\u2019est ?' },
      { who: 'layla', t: 'هٰذَا كِتَابٌ قَدِيمٌ:qadīmun .', fr: 'C\u2019est un vieux livre.' },
      { who: 'omar', t: 'فِي الكِتَابِ:al-kitābi:kitab سِرٌّ !', fr: 'Il y a un secret dans le livre !' },
      { who: 'layla', t: 'أَيْنَ ؟', fr: 'Où ?' },
      { who: 'omar', t: 'هُنَا . هٰذَا اسْمٌ:ismun:ism .', fr: 'Ici. C\u2019est un nom.' },
      { who: 'layla', t: 'مَنْ:man:man هُوَ ؟', fr: 'Qui est-ce ?' },
      { who: 'omar', t: 'لَا أَعْرِفُ … هُوَ مُدَرِّسٌ ؟', fr: 'Je ne sais pas… c\u2019est un professeur ?' }
    ],
    questions: [
      { q: 'Qu\u2019est-ce qu\u2019Omar trouve ?', opts: ['Un vieux livre', 'Une clé', 'Une lettre'], a: 0 },
      { q: 'Qu\u2019y a-t-il dans le livre ?', opts: ['Une photo', 'Un secret, un nom', 'De l\u2019argent'], a: 1 },
      { q: 'Que signifie « لَا أَعْرِفُ » ?', opts: ['Je ne sais pas', 'Je comprends', 'J\u2019aime'], a: 0 }
    ]
  },
  {
    id: 'ar-s3', title: 'لِقَاءٌ فِي المَقْهَى', fr: 'Rencontre au café', genre: ['Romance', 'School life'], level: 'A1',
    inspired: 'Romance étudiante douce, dans l\u2019esprit des dramas romantiques. Scène originale à Beyrouth.',
    cast: [{ id: 'nour', name: 'Nour', role: 'étudiante' }, { id: 'karim', name: 'Karim', role: 'étudiant' }],
    lines: [
      { who: 'karim', t: 'مَرْحَبًا . مَا اسْمُكِ:ismuki:ismuka ؟', fr: 'Salut. Comment t\u2019appelles-tu ?' },
      { who: 'nour', t: 'اِسْمِي نُور:nūr . وَأَنْتَ:wa-anta:anta ؟', fr: 'Je m\u2019appelle Nour. Et toi ?' },
      { who: 'karim', t: 'أَنَا كَرِيم:karīm . هَلْ أَنْتِ:anti:anti طَالِبَةٌ ؟', fr: 'Moi, c\u2019est Karim. Tu es étudiante ?' },
      { who: 'nour', t: 'نَعَمْ . أَتَعَلَّمُ العَرَبِيَّةَ:al-ʿarabiyyata:arabiyya وَالأَدَبَ:wal-adaba .', fr: 'Oui. J\u2019étudie l\u2019arabe et la littérature.' },
      { who: 'karim', t: 'جَمِيلٌ جِدًّا ! قَهْوَةٌ ؟', fr: 'Très bien ! Un café ?' },
      { who: 'nour', t: 'لَا ، شَايٌ مِنْ فَضْلِكَ .', fr: 'Non, un thé s\u2019il te plaît.' }
    ],
    questions: [
      { q: 'Comment s\u2019appelle l\u2019étudiante ?', opts: ['Layla', 'Nour', 'Sara'], a: 1 },
      { q: 'Qu\u2019étudie-t-elle ?', opts: ['L\u2019arabe et la littérature', 'La médecine', 'L\u2019histoire'], a: 0 },
      { q: 'Que veut-elle boire ?', opts: ['Un café', 'De l\u2019eau', 'Un thé'], a: 2 }
    ]
  }
];

const travel = [
  {
    id: 'ar-t1', title: 'À l\u2019hôtel', icon: '🏨', place: 'Amman, réception',
    nodes: [
      { npc: { t: 'أَهْلًا وَسَهْلًا:wa-sahlan !', fr: 'Bienvenue !' }, opts: [
        { t: 'مَرْحَبًا . أُرِيدُ غُرْفَةً:ghurfatan:ghurfa .', fr: 'Bonjour. Je voudrais une chambre.', ok: true },
        { t: 'مَعَ السَّلَامَةِ .', fr: 'Au revoir.', ok: false, why: 'مع السلامة se dit en partant.' },
        { t: 'أَنَا غُرْفَةٌ .', fr: 'Je suis une chambre.', ok: false, why: 'Pour demander : أُرِيدُ + objet.' }] },
      { npc: { t: 'لِكَمْ:likam لَيْلَةً ؟', fr: 'Pour combien de nuits ?' }, opts: [
        { t: 'لَيْلَةً وَاحِدَةً .', fr: 'Une nuit.', ok: true },
        { t: 'أَنَا مِنْ فَرَنْسَا .', fr: 'Je viens de France.', ok: false, why: 'On te demande le nombre de nuits (لَيْلَة).' },
        { t: 'شُكْرًا .', fr: 'Merci.', ok: false, why: 'Il faut répondre à la question.' }] },
      { npc: { t: 'مَا اسْمُكِ:ismuki:ismuka ؟', fr: 'Quel est ton nom ?' }, opts: [
        { t: 'اِسْمِي مَارِي:mārī .', fr: 'Je m\u2019appelle Marie.', ok: true },
        { t: 'اِسْمُكَ مَارِي:mārī .', fr: 'Ton nom est Marie.', ok: false, why: 'اسمي = mon nom ; اسمك = ton nom.' },
        { t: 'نَعَمْ .', fr: 'Oui.', ok: false, why: 'Donne ton nom : اِسْمِي…' }] }
    ]
  },
  {
    id: 'ar-t2', title: 'Au café', icon: '☕', place: 'Le Caire, café traditionnel',
    nodes: [
      { npc: { t: 'مَسَاءُ الخَيْرِ . مَاذَا:mādhā تُرِيدِينَ:turīdīna ؟', fr: 'Bonsoir. Que désires-tu ?' }, opts: [
        { t: 'قَهْوَةٌ مِنْ فَضْلِكَ .', fr: 'Un café, s\u2019il te plaît.', ok: true },
        { t: 'صَبَاحُ الخَيْرِ .', fr: 'Bonjour (matin).', ok: false, why: 'Il fait soir ! Et il faut commander.' },
        { t: 'أَنَا قَهْوَةٌ .', fr: 'Je suis un café.', ok: false, why: 'Juste le nom de la boisson + مِنْ فَضْلِكَ.' }] },
      { npc: { t: 'وَمَاءٌ:wa-māʾun:maa_water ؟', fr: 'Et de l\u2019eau ?' }, opts: [
        { t: 'نَعَمْ ، شُكْرًا .', fr: 'Oui, merci.', ok: true },
        { t: 'لَا ، شُكْرًا .', fr: 'Non, merci.', ok: true },
        { t: 'أَيْنَ ؟', fr: 'Où ?', ok: false, why: 'On te propose de l\u2019eau : oui ou non.' }] },
      { npc: { t: 'تَفَضَّلِي:tafaḍḍalī .', fr: 'Voilà, je t\u2019en prie.' }, opts: [
        { t: 'شُكْرًا جَزِيلًا ! بِكَمْ هٰذَا ؟', fr: 'Merci beaucoup ! C\u2019est combien ?', ok: true },
        { t: 'عَفْوًا .', fr: 'De rien.', ok: false, why: 'عفوا répond à un merci. Ici, c\u2019est toi qui remercies.' },
        { t: 'أَنَا حَزِينٌ .', fr: 'Je suis triste.', ok: false, why: 'Hors sujet.' }] }
    ]
  },
  {
    id: 'ar-t3', title: 'Demander son chemin', icon: '🗺', place: 'Marrakech, médina',
    nodes: [
      { npc: { t: 'نَعَمْ ؟', fr: 'Oui ?' }, opts: [
        { t: 'مِنْ فَضْلِكَ ، أَيْنَ الفُنْدُقُ ؟', fr: 'S\u2019il te plaît, où est l\u2019hôtel ?', ok: true },
        { t: 'هٰذَا فُنْدُقٌ .', fr: 'Ceci est un hôtel.', ok: false, why: 'Tu cherches l\u2019hôtel : pose la question avec أَيْنَ.' },
        { t: 'شُكْرًا .', fr: 'Merci.', ok: false, why: 'Tu n\u2019as encore rien demandé.' }] },
      { npc: { t: 'اِذْهَبِي:idhhabī إِلَى اليَمِينِ ، ثُمَّ:thumma اليَسَارِ .', fr: 'Va à droite, puis à gauche.' }, opts: [
        { t: 'اليَمِينِ ثُمَّ:thumma اليَسَارِ ؟', fr: 'À droite puis à gauche ?', ok: true },
        { t: 'اليَسَارِ ثُمَّ:thumma اليَمِينِ ؟', fr: 'À gauche puis à droite ?', ok: false, why: 'يمين = droite d\u2019abord.' },
        { t: 'لَا .', fr: 'Non.', ok: false, why: 'Reformuler pour vérifier est plus utile.' }] },
      { npc: { t: 'نَعَمْ . الفُنْدُقُ هُنَاكَ .', fr: 'Oui. L\u2019hôtel est là-bas.' }, opts: [
        { t: 'شُكْرًا جَزِيلًا !', fr: 'Merci beaucoup !', ok: true },
        { t: 'عَفْوًا .', fr: 'De rien.', ok: false, why: 'C\u2019est à toi de remercier !' },
        { t: 'مَرْحَبًا .', fr: 'Bonjour.', ok: false, why: 'Plutôt un remerciement à la fin.' }] }
    ]
  },
  {
    id: 'ar-t4', title: 'Marchander au souk', icon: '🛍', place: 'Fès, souk',
    nodes: [
      { npc: { t: 'أَهْلًا ! هٰذَا جَمِيلٌ جِدًّا .', fr: 'Bienvenue ! Celui-ci est très beau.' }, opts: [
        { t: 'بِكَمْ هٰذَا ؟', fr: 'Combien coûte ceci ?', ok: true },
        { t: 'أَيْنَ الفُنْدُقُ ؟', fr: 'Où est l\u2019hôtel ?', ok: false, why: 'Tu es au souk : demande le prix.' },
        { t: 'أَنَا جَمِيلٌ .', fr: 'Je suis beau.', ok: false, why: 'Peut-être, mais demande plutôt le prix 😉' }] },
      { npc: { t: 'مِئَةُ:miʾatu دِرْهَمٍ:dirhamin:dirham .', fr: '100 dirhams.' }, opts: [
        { t: 'هٰذَا غَالٍ جِدًّا !', fr: 'C\u2019est très cher !', ok: true },
        { t: 'رَخِيصٌ جِدًّا !', fr: 'Très bon marché !', ok: false, why: 'Au souk, le premier prix se discute !' },
        { t: 'نَعَمْ ، شُكْرًا .', fr: 'Oui, merci.', ok: true, why: 'Accepté, mais tu aurais pu marchander !' }] },
      { npc: { t: 'خَمْسُونَ:khamsūna دِرْهَمًا:dirhaman:dirham ، لَكِ:laki .', fr: '50 dirhams, pour toi.' }, opts: [
        { t: 'شُكْرًا ! مَعَ السَّلَامَةِ .', fr: 'Merci ! Au revoir.', ok: true },
        { t: 'مَا هٰذَا ؟', fr: 'Qu\u2019est-ce que c\u2019est ?', ok: false, why: 'Un peu tard pour demander !' },
        { t: 'السَّلَامُ عَلَيْكُمْ .', fr: 'Que la paix soit sur vous.', ok: false, why: 'C\u2019est une salutation d\u2019arrivée ; en partant : مع السلامة.' }] }
    ]
  }
];

const culture = [
  {
    id: 'ar-c1', cat: 'Géographie', title: 'Le monde arabe', icon: '🗺',
    body: [
      'La <b>Ligue arabe</b> compte <b>22 membres</b>, de la Mauritanie à l\u2019ouest jusqu\u2019à Oman à l\u2019est, et des Comores au sud. L\u2019arabe y est langue officielle ou co-officielle.',
      'On distingue souvent le <b>Maghreb</b> (المَغْرِب, « le couchant » : Maroc, Algérie, Tunisie, Libye, Mauritanie), le <b>Machrek</b> (المَشْرِق, « le levant » : Égypte, Liban, Syrie, Jordanie, Palestine, Irak…) et la <b>péninsule Arabique</b> (Arabie saoudite, Yémen, pays du Golfe).',
      'Le paysage va des déserts (Sahara, Rub\u2019 al-Khali, l\u2019un des plus grands déserts de sable au monde) aux montagnes (Atlas, mont Liban) et aux grandes vallées fluviales : le <b>Nil</b>, le <b>Tigre</b> et l\u2019<b>Euphrate</b>, berceaux de civilisations très anciennes.'
    ],
    reading: [{ t: 'أَنَا مِنْ فَرَنْسَا .', fr: 'Je viens de France.' }, { t: 'أَذْهَبُ إِلَى السُّوقِ:as-sūqi:suq .', fr: 'Je vais au marché.' }],
    vocab: ['madina', 'bahr', 'shams'],
    quiz: [{ q: 'Combien de membres compte la Ligue arabe ?', opts: ['12', '22', '32'], a: 1 }, { q: 'Que signifie المغرب (Maghreb) ?', opts: ['Le levant', 'Le couchant', 'Le désert'], a: 1 }]
  },
  {
    id: 'ar-c2', cat: 'Histoire', title: 'Repères historiques', icon: '🕌',
    body: [
      'Avant l\u2019islam, la péninsule Arabique est peuplée de tribus nomades et sédentaires, de royaumes caravaniers (Nabatéens de Pétra, royaumes du Yémen) et d\u2019une riche <b>poésie orale</b>.',
      'Au VIIe siècle naît l\u2019islam. Après la mort de Muḥammad (632), les conquêtes s\u2019étendent rapidement. Les <b>Omeyyades</b> (661-750) gouvernent depuis Damas ; les <b>Abbassides</b> (750-1258) fondent Bagdad, où la « Maison de la sagesse » (بيت الحكمة) devient un centre de traduction et de science.',
      'En <b>al-Andalus</b> (Espagne musulmane, 711-1492), Cordoue et Grenade rayonnent. Aux XIIIe-XVIe siècles, Mamelouks puis <b>Ottomans</b> dominent une grande partie de la région.',
      'Les XIXe et XXe siècles sont marqués par la colonisation européenne, puis par les indépendances et la formation des États actuels.'
    ],
    reading: [{ t: 'هٰذَا كِتَابٌ .', fr: 'Ceci est un livre.' }],
    vocab: ['tarikh', 'kitab', 'maktaba'],
    quiz: [{ q: 'Quelle dynastie a fondé Bagdad ?', opts: ['Les Omeyyades', 'Les Abbassides', 'Les Ottomans'], a: 1 }, { q: 'Quelle était la capitale des Omeyyades ?', opts: ['Damas', 'Le Caire', 'Cordoue'], a: 0 }]
  },
  {
    id: 'ar-c3', cat: 'Traditions', title: 'Hospitalité et fêtes', icon: '🫖',
    body: [
      'L\u2019<b>hospitalité</b> est une valeur centrale : on offre du thé à la menthe au Maghreb, du café à la cardamome dans le Golfe, et refuser trop vite peut sembler impoli. أَهْلًا وَسَهْلًا (« sois parmi les tiens, en terrain facile ») souhaite la bienvenue.',
      'Le mois de <b>Ramadan</b> (رَمَضَان) est le mois du jeûne pour les musulmans, de l\u2019aube au coucher du soleil ; les soirées sont des moments de partage (iftar). Il se termine par l\u2019<b>Aïd al-Fitr</b>. L\u2019<b>Aïd al-Adha</b> commémore le sacrifice d\u2019Ibrahim selon la tradition islamique.',
      'Le monde arabe compte aussi des communautés chrétiennes anciennes (coptes, maronites, orthodoxes…) avec leurs propres fêtes.'
    ],
    reading: [{ t: 'أَشْرَبُ شَايًا:shāyan:shay .', fr: 'Je bois du thé.' }, { t: 'قَهْوَةٌ مِنْ فَضْلِكَ .', fr: 'Un café, s\u2019il te plaît.' }],
    vocab: ['shay', 'qahwa', 'ahlan'],
    quiz: [{ q: 'Quelle fête termine le Ramadan ?', opts: ['L\u2019Aïd al-Fitr', 'L\u2019Aïd al-Adha', 'Le Mawlid'], a: 0 }, { q: 'Que veut dire أهلا وسهلا ?', opts: ['Bienvenue', 'Au revoir', 'Merci'], a: 0 }]
  },
  {
    id: 'ar-c4', cat: 'Littérature', title: 'Poésie, contes et dialectes', icon: '📜',
    body: [
      'Les <b>Muʿallaqāt</b> (« les suspendues ») sont de célèbres poèmes préislamiques. La poésie reste l\u2019art majeur de la culture arabe.',
      '<b>Les Mille et Une Nuits</b> (أَلْف لَيْلَة وَلَيْلَة) sont un recueil de contes d\u2019origines persane, indienne et arabe, enrichi au fil des siècles. <b>Naguib Mahfouz</b>, écrivain égyptien, reçoit le prix Nobel de littérature en 1988.',
      '<b>Découverte des dialectes</b> : l\u2019arabe standard (fuṣḥā) est la langue de l\u2019écrit et des médias ; au quotidien on parle des dialectes. « Comment vas-tu ? » : standard كَيْفَ حَالُكَ (kayfa ḥāluka), Égypte « izzayyak », Levant « kīfak », Maroc « labās ? ». Un module dialectes sera ajouté après les bases de l\u2019arabe standard.'
    ],
    reading: [{ t: 'كَيْفَ حَالُكَ ؟', fr: 'Comment vas-tu ?' }],
    vocab: ['kayfa', 'qamar', 'qalb'],
    quiz: [{ q: 'Quel écrivain arabe a reçu le prix Nobel en 1988 ?', opts: ['Naguib Mahfouz', 'Khalil Gibran', 'Mahmoud Darwich'], a: 0 }, { q: 'La fuṣḥā est…', opts: ['Un dialecte égyptien', 'L\u2019arabe standard', 'Une forme de poésie'], a: 1 }]
  },
  {
    id: 'ar-c5', cat: 'Prophètes', title: 'Histoire des prophètes : méthode', icon: '📖',
    body: [
      '<b>Comment lire ce module.</b> Chaque fiche distingue clairement : <span class="tag rel">Selon le Coran et la tradition islamique</span> (ce que disent les textes religieux, respectés comme tels) et <span class="tag hist">Ce qu\u2019établissent les historiens</span> (ce qui est documenté par des sources indépendantes : archéologie, textes contemporains). L\u2019absence de preuve historique n\u2019est pas une réfutation de la foi ; ce sont deux registres différents.',
      'Le Coran nomme <b>25 prophètes</b>, dont beaucoup sont aussi des figures de la Bible : Ādam (Adam), Nūḥ (Noé), Ibrāhīm (Abraham), Mūsā (Moïse), Dāwūd (David), ʿĪsā (Jésus)… On distingue le <b>nabī</b> (نَبِيّ, prophète) du <b>rasūl</b> (رَسُول, messager porteur d\u2019un message ou d\u2019une loi).',
      '<b>Références</b> : le Coran (traductions de D. Masson ou M. Hamidullah) ; la <i>Sîra</i> d\u2019Ibn Hichâm (IXe s.) ; pour l\u2019approche historique, <i>Le Coran des historiens</i> (dir. M. A. Amir-Moezzi et G. Dye, 2019) et l\u2019<i>Encyclopaedia of Islam</i>.'
    ],
    reading: [{ t: 'هُوَ نَبِيٌّ:nabiyyun:nabiyy .', fr: 'C\u2019est un prophète.' }],
    vocab: ['nabiyy', 'rasul', 'quran', 'tarikh'],
    quiz: [{ q: 'Combien de prophètes le Coran nomme-t-il ?', opts: ['12', '25', '124 000'], a: 1 }, { q: 'Que signifie رسول ?', opts: ['Messager', 'Livre', 'Ange'], a: 0 }]
  },
  {
    id: 'ar-c6', cat: 'Prophètes', title: 'Ibrāhīm (Abraham)', icon: '⭐',
    body: [
      '<span class="tag rel">Selon le Coran et la tradition islamique</span> Ibrāhīm (إِبْرَاهِيم) rejette les idoles de son peuple et proclame le Dieu unique ; il est appelé « l\u2019ami de Dieu » (<i>khalīl Allāh</i>). Le Coran rapporte qu\u2019il éleva les fondations de la Kaaba avec son fils Ismāʿīl (sourate 2, verset 127). La sourate 14 porte son nom. Le récit du sacrifice est commémoré par l\u2019Aïd al-Adha.',
      '<span class="tag hist">Ce qu\u2019établissent les historiens</span> Aucune source extérieure aux textes religieux (inscription, document contemporain) n\u2019atteste l\u2019existence d\u2019Abraham, et il est impossible de le dater. Les historiens l\u2019étudient comme une figure fondatrice partagée par le judaïsme, le christianisme et l\u2019islam, dont les récits se sont transmis et transformés.'
    ],
    reading: [], vocab: ['nabiyy'], quiz: [{ q: 'Quelle sourate porte le nom d\u2019Ibrāhīm ?', opts: ['Sourate 12', 'Sourate 14', 'Sourate 19'], a: 1 }]
  },
  {
    id: 'ar-c7', cat: 'Prophètes', title: 'Yūsuf (Joseph) et Mūsā (Moïse)', icon: '⭐',
    body: [
      '<span class="tag rel">Selon le Coran</span> La sourate 12, entièrement consacrée à <b>Yūsuf</b>, se présente comme « le plus beau des récits » (12:3) : la jalousie de ses frères, le puits, l\u2019Égypte, les rêves interprétés, le pardon final. <b>Mūsā</b> est le prophète le plus souvent nommé dans le Coran ; son histoire (Pharaon, la sortie d\u2019Égypte, la révélation) y revient dans de nombreuses sourates.',
      '<span class="tag hist">Ce qu\u2019établissent les historiens</span> Aucun document égyptien connu ne mentionne Joseph ou Moïse, et l\u2019archéologie n\u2019a pas trouvé de trace d\u2019un exode massif d\u2019Égypte. La datation et l\u2019historicité de ces récits sont débattues ; beaucoup d\u2019historiens y voient des traditions élaborées sur une longue période.'
    ],
    reading: [], vocab: ['nabiyy', 'quran'], quiz: [{ q: 'Quelle sourate raconte l\u2019histoire de Yūsuf ?', opts: ['Sourate 12', 'Sourate 2', 'Sourate 36'], a: 0 }]
  },
  {
    id: 'ar-c8', cat: 'Prophètes', title: 'ʿĪsā (Jésus)', icon: '⭐',
    body: [
      '<span class="tag rel">Selon le Coran et la tradition islamique</span> ʿĪsā, fils de Maryam (Marie), est un prophète et messager, appelé <i>al-Masīḥ</i> (le Messie). La sourate 19 porte le nom de Maryam et raconte sa naissance miraculeuse. Le Coran affirme qu\u2019il n\u2019a pas été tué ni crucifié (4:157) et rejette l\u2019idée qu\u2019il soit fils de Dieu — une différence majeure avec le christianisme.',
      '<span class="tag hist">Ce qu\u2019établissent les historiens</span> La très grande majorité des historiens considère que Jésus de Nazareth a réellement existé (Ier siècle, Galilée) et qu\u2019il a été crucifié sous Ponce Pilate, en s\u2019appuyant notamment sur les évangiles et sur des auteurs non chrétiens comme Flavius Josèphe et Tacite. Ces conclusions historiques diffèrent du récit coranique sur la crucifixion.'
    ],
    reading: [], vocab: ['nabiyy', 'rasul'], quiz: [{ q: 'Quelle sourate porte le nom de Maryam ?', opts: ['Sourate 19', 'Sourate 4', 'Sourate 12'], a: 0 }]
  },
  {
    id: 'ar-c9', cat: 'Prophètes', title: 'Muḥammad', icon: '⭐',
    body: [
      '<span class="tag rel">Selon la tradition islamique</span> Muḥammad (مُحَمَّد) naît à La Mecque vers 570, reçoit la première révélation vers 610 dans la grotte de Ḥirāʾ, émigre à Médine en <b>622</b> (l\u2019Hégire, début du calendrier musulman) et meurt à Médine en <b>632</b>. Il est considéré comme le « sceau des prophètes », le dernier.',
      '<span class="tag hist">Ce qu\u2019établissent les historiens</span> L\u2019existence historique de Muḥammad est largement admise. Quelques sources non musulmanes du VIIe siècle mentionnent un prophète chez les Arabes. Mais les biographies détaillées (la <i>Sîra</i> d\u2019Ibn Isḥāq, connue par la version d\u2019Ibn Hichâm) ont été rédigées plus d\u2019un siècle après sa mort : les historiens discutent donc la fiabilité de nombreux détails, tout en retenant le cadre général (La Mecque, Médine, 622, 632).'
    ],
    reading: [], vocab: ['rasul', 'nabiyy', 'tarikh'], quiz: [{ q: 'En quelle année a lieu l\u2019Hégire ?', opts: ['570', '622', '632'], a: 1 }, { q: 'La Sîra d\u2019Ibn Isḥāq a été écrite…', opts: ['Du vivant du Prophète', 'Plus d\u2019un siècle après sa mort', 'Au XXe siècle'], a: 1 }]
  }
];

const placement = [
  { q: 'Quelle lettre est « b » ?', opts: ['ب', 'ت', 'ن', 'ي'], a: 0, lvl: 0, skill: 'reading', mark: ['l_ba'] },
  { q: 'Comment se lit ش ?', opts: ['s', 'sh', 'ṣ', 'th'], a: 1, lvl: 0, skill: 'reading', mark: ['l_shin'] },
  { q: 'Comment se lit ج ?', opts: ['ḥ', 'kh', 'j', 'gh'], a: 2, lvl: 0, skill: 'reading', mark: ['l_jim'] },
  { q: 'Dans quel sens s\u2019écrit l\u2019arabe ?', opts: ['De gauche à droite', 'De droite à gauche', 'De haut en bas'], a: 1, lvl: 0, skill: 'reading', mark: [] },
  { q: 'Comment se lit كِتَابٌ ?', opts: ['kitābun', 'kutubun', 'kātibun', 'maktabun'], a: 0, lvl: 0, skill: 'reading', mark: ['kitab'] },
  { q: 'Écoute : que dit-on ?', say: 'شُكْرًا', opts: ['Merci', 'Bonjour', 'Au revoir', 'Oui'], a: 0, lvl: 1, skill: 'listening', mark: ['shukran'] },
  { q: 'Que répond-on à « السلام عليكم » ?', opts: ['وعليكم السلام', 'مع السلامة', 'عفوا', 'صباح الخير'], a: 0, lvl: 1, skill: 'reading', mark: ['waalaykum'] },
  { q: 'Comment dit-on « je suis étudiante » ?', opts: ['أنا طالب', 'أنا طالبة', 'هو طالبة', 'أنت طالب'], a: 1, lvl: 1, skill: 'writing', mark: ['taliba'] },
  { q: 'Que signifie أَيْنَ ?', opts: ['qui', 'quoi', 'où', 'combien'], a: 2, lvl: 1, skill: 'reading', mark: ['ayna'] },
  { q: 'Que signifie اِسْمِي ?', opts: ['ton nom', 'mon nom', 'son nom', 'un nom'], a: 1, lvl: 1, skill: 'reading', mark: ['ismi'] },
  { q: 'Écoute : que veut dire cette phrase ?', say: 'كَيْفَ حَالُكَ', opts: ['Comment vas-tu ?', 'Où est l\u2019hôtel ?', 'Combien ça coûte ?', 'Qui est-ce ?'], a: 0, lvl: 1, skill: 'listening', mark: ['kayfa'] },
  { q: 'Que signifie « أَذْهَبُ إِلَى السُّوقِ » ?', opts: ['Je vais au marché', 'Je bois du thé', 'J\u2019aime l\u2019arabe', 'Je suis à la maison'], a: 0, lvl: 2, skill: 'reading', mark: ['adhhab', 'suq'] }
];

export default { code: 'ar', vocab, units, scenes, travel, culture, placement };
