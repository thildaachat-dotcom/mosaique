// Cours expliqués — arabe standard.
const S = (h, p) => ({ h, p });
export const course = {
  'ar-l1': {
    goal: 'comprendre comment fonctionne l’écriture arabe et lire tes 4 premières lettres (ا ب ت ث).',
    steps: [
      S('De droite à gauche', '<p>L’arabe s’écrit et se lit de <b>droite à gauche</b>. Un livre arabe s’ouvre donc « à l’envers » pour nous.</p>'),
      S('On écrit surtout les consonnes', '<p>L’arabe est un <b>abjad</b> : on écrit les consonnes et les voyelles longues. Les voyelles courtes sont de <b>petits signes</b> au-dessus ou au-dessous, ajoutés dans le Coran, les livres pour enfants et les manuels. Ailleurs, le lecteur les devine.</p>'),
      S('Les lettres s’attachent', '<p>Comme notre écriture cursive, les lettres sont <b>liées</b> entre elles. Chaque lettre a donc jusqu’à <b>4 formes</b> : isolée, début, milieu, fin. Rassure-toi : c’est presque toujours la même forme, juste raccourcie.</p>'),
      S('La famille du bateau', '<p>ب ت ث ont la <b>même forme</b> (un petit bateau) ; seuls les <b>points</b> changent :</p><p>• ب b : un point <b>dessous</b>.</p><p>• ت t : deux points dessus.</p><p>• ث th : trois points dessus (le « th » anglais de « think »).</p><p>Et ا alif : un trait vertical, support de « ā ».</p>')
    ],
    ex: [['بَاب', 'bāb', 'porte', 'ب + ا (ā) + ب.'], ['تَاب', 'tāba', 'il s’est repenti', 'ت avec deux points dessus.'], ['ثَابِت', 'thābit', 'stable, ferme', 'ث : trois points.']],
    traps: ['Les points sont essentiels : ب et ت ne diffèrent que par eux.', 'ا ne s’attache jamais à la lettre suivante (voir leçon 2).'],
    check: [['Dans quel sens lit-on l’arabe ?', ['de gauche à droite', 'de droite à gauche'], 1, 'Droite → gauche.'], ['Quelle lettre a un point dessous ?', ['ب', 'ت', 'ث'], 0, 'ب = b.'], ['Pourquoi une lettre a-t-elle plusieurs formes ?', ['parce qu’elle s’attache aux autres', 'selon le son'], 0, 'Isolée, début, milieu, fin.']]
  },
  'ar-l2': {
    goal: 'lire ج ح خ, د ذ, ر ز et repérer les lettres qui ne s’attachent pas à gauche.',
    steps: [
      S('La famille ج ح خ', '<p>Même forme, points différents :</p><p>• ج j : un point au milieu (comme « dj »).</p><p>• ح ḥ : sans point, un « h » <b>soufflé du fond de la gorge</b>, comme quand on souffle sur des lunettes pour les nettoyer.</p><p>• خ kh : un point dessus, la « jota » espagnole, un « r » raclé.</p>'),
      S('Les paires د ذ et ر ز', '<p>• د d · ذ dh (le « th » anglais de « this »).</p><p>• ر r (roulé, comme en espagnol) · ز z.</p>'),
      S('Les 6 lettres « égoïstes »', '<p>ا د ذ ر ز و ne s’attachent <b>jamais à la lettre qui suit</b> (à gauche). Après elles, la lettre suivante recommence comme au début d’un mot. C’est pour ça qu’on voit des « trous » dans les mots : دَار (maison) = د | ا | ر, trois morceaux.</p>')
    ],
    ex: [['حُبّ', 'ḥubb', 'amour', 'ح : souffle profond, sans raclement.'], ['خُبْز', 'khubz', 'pain', 'خ : raclé ; ز à la fin.'], ['دَار', 'dār', 'maison', 'Aucune lettre ne s’attache : trois morceaux.']],
    traps: ['ح (ḥ, soufflé) ≠ خ (kh, raclé) ≠ ه (h léger) : trois « h » différents.', 'ذ dh ≠ ز z : la langue entre les dents pour ذ.'],
    check: [['Quelle lettre est un « h » soufflé du fond de la gorge ?', ['ج', 'ح', 'خ'], 1, 'ح, sans point.'], ['Laquelle ne s’attache pas à la lettre suivante ?', ['ب', 'ر', 'ت'], 1, 'ر fait partie des 6.'], ['ذ se prononce comme…', ['le th de « this »', 'z', 'd'], 0, 'Langue entre les dents.']]
  },
  'ar-l3': {
    goal: 'lire س ش et les 4 lettres emphatiques ص ض ط ظ, qui assombrissent le son.',
    steps: [
      S('س et ش', '<p>س s · ش sh (« ch » français) : même forme avec trois « dents », ش a trois points dessus.</p>'),
      S('Les emphatiques : une voix « lourde »', '<p>ص ṣ, ض ḍ, ط ṭ, ظ ẓ sont les versions <b>emphatiques</b> de s, d, t, dh. Pour les dire : la racine de la langue <b>recule et se creuse</b>, la voix devient plus grave, et les voyelles autour s’<b>assombrissent</b> (le « a » tire vers « o »).</p><p>Comparer : سَيْف sayf (épée) / صَيْف ṣayf (été).</p>'),
      S('La lettre du ḍ', '<p>ض ḍ est si propre à l’arabe qu’on appelle l’arabe « <b>la langue du ḍād</b> » (لُغَةُ الضَّاد).</p>')
    ],
    ex: [['شَمْس', 'shams', 'soleil', 'ش = ch.'], ['صَبَاح', 'ṣabāḥ', 'matin', 'ص : voix grave, a assombri.'], ['طَالِب', 'ṭālib', 'étudiant', 'ط emphatique.']],
    traps: ['ت/ط et س/ص changent le sens : écoute la couleur des voyelles voisines.', 'Ne prononce pas les emphatiques plus fort : elles sont plus graves, pas plus fortes.'],
    check: [['Quelle lettre est emphatique ?', ['س', 'ص', 'ش'], 1, 'ص = s emphatique.'], ['Les emphatiques rendent la voix…', ['plus aiguë', 'plus grave'], 1, 'Langue reculée, voix grave.'], ['« La langue du ḍād » désigne…', ['l’arabe', 'le persan'], 0, 'ض est emblématique.']]
  },
  'ar-l4': {
    goal: 'lire ع غ ف ق ك ل et commencer à produire le ʿayn et le qāf.',
    steps: [
      S('ع et غ : la gorge', '<p>• <b>ع ʿayn</b> : le son le plus déroutant. Une <b>contraction de la gorge</b>, voisée, comme un léger étranglement. Imite le modèle sans chercher la perfection : c’est l’oreille qui s’habitue d’abord.</p><p>• غ gh : un point dessus, c’est notre <b>« r » parisien</b> (de gorge) !</p>'),
      S('ف et ق : f et q', '<p>• ف f : une boucle avec un point.</p><p>• ق q : deux points, un « k » prononcé <b>tout au fond</b> de la gorge (contre la luette). قَلْب qalb (cœur) ≠ كَلْب kalb (chien) !</p>'),
      S('ك et ل', '<p>ك k (comme en français) · ل l. Et ل + ا forment une ligature spéciale : <b>لا</b> (lā, « non »).</p>')
    ],
    ex: [['عَيْن', 'ʿayn', 'œil / source', 'Le ʿayn au début.'], ['قَلْب', 'qalb', 'cœur', 'q du fond de la gorge.'], ['لَا', 'lā', 'non', 'Ligature ل + ا.']],
    traps: ['قَلْب (cœur) vs كَلْب (chien) : attention au q !', 'غ = r de gorge français : c’est une lettre facile pour toi.'],
    check: [['Quelle lettre ressemble au « r » parisien ?', ['ع', 'غ', 'ر'], 1, 'غ gh.'], ['ق se prononce…', ['comme k', 'k du fond de la gorge'], 1, 'Contre la luette.'], ['لا signifie…', ['oui', 'non'], 1, 'lā = non.']]
  },
  'ar-l5': {
    goal: 'finir l’alphabet (م ن ه و ي) et comprendre le double rôle de و et ي.',
    steps: [
      S('م ن ه', '<p>م m (une petite boucle) · ن n (un bol avec un point) · ه h léger, comme en anglais. ه change beaucoup de forme selon la position : ه هـ ـهـ ـه.</p>'),
      S('و et ي : consonnes ET voyelles', '<p>و = <b>w</b> (consonne) ou <b>ū</b> (voyelle longue « ou »).</p><p>ي = <b>y</b> (consonne) ou <b>ī</b> (voyelle longue « i »).</p><p>Avec ا (ā), elles forment les <b>trois voyelles longues</b>. Tu as maintenant tout l’alphabet !</p>')
    ],
    ex: [['نُور', 'nūr', 'lumière', 'و = ū (voyelle longue).'], ['وَلَد', 'walad', 'garçon, enfant', 'و = w (consonne).'], ['يَوْم', 'yawm', 'jour', 'ي = y, و = w.']],
    traps: ['ي en fin de mot a une longue queue ; au début ou au milieu, ce n’est qu’un petit bateau avec deux points dessous.'],
    check: [['Dans نُور, le و se lit…', ['w', 'ū'], 1, 'Voyelle longue.'], ['Les 3 voyelles longues s’écrivent avec…', ['ا و ي', 'ب ت ث'], 0, 'ā, ū, ī.']]
  },
  'ar-l6': {
    goal: 'lire les voyelles courtes, le sukūn, la shadda et le tanwīn sur des mots entièrement vocalisés.',
    steps: [
      S('Trois voyelles courtes', '<p>• <b>fatḥa</b> ـَ (petit trait dessus) = <b>a</b>.</p><p>• <b>kasra</b> ـِ (petit trait dessous) = <b>i</b>.</p><p>• <b>ḍamma</b> ـُ (petit و dessus) = <b>u</b> (« ou »).</p><p>كَتَبَ = ka-ta-ba (il a écrit).</p>'),
      S('Le sukūn : pas de voyelle', '<p>Un petit rond ـْ = la consonne n’a <b>pas</b> de voyelle : بَحْر = <b>baḥ</b>-r (mer).</p>'),
      S('La shadda : consonne doublée', '<p>Un petit « w » ـّ = on <b>double</b> la consonne : حُبّ = ḥu<b>bb</b> (amour), جِدًّا = ji<b>dd</b>an (très). Tiens la consonne un peu plus longtemps.</p>'),
      S('Le tanwīn : un « n » à la fin', '<p>Voyelle <b>doublée</b> en fin de mot = on ajoute un « n » : ـٌ <b>-un</b>, ـٍ <b>-in</b>, ـً <b>-an</b>. Il marque un nom <b>indéfini</b> : كِتَابٌ = kitāb<b>un</b>, « un livre ». شُكْرًا (shukran, merci) en vient.</p>')
    ],
    ex: [['قَلَمٌ', 'qalamun', 'un stylo', 'fatḥa, fatḥa, puis tanwīn -un.'], ['أُمٌّ', 'ummun', 'une mère', 'ḍamma + shadda (mm) + tanwīn.'], ['شُكْرًا', 'shukran', 'merci', 'sukūn sur ك ; tanwīn -an.']],
    traps: ['À l’oral courant on n’entend souvent pas le tanwīn en fin de phrase : on dit « kitāb ».', 'ḍamma = « ou », pas le « u » français.'],
    check: [['Quel signe indique « i » ?', ['fatḥa (dessus)', 'kasra (dessous)', 'ḍamma'], 1, 'Trait dessous = i.'], ['La shadda sert à…', ['allonger la voyelle', 'doubler la consonne'], 1, 'حُبّ = ḥubb.'], ['كِتَابٌ se lit…', ['kitāb', 'kitābun'], 1, 'Tanwīn -un.']]
  },
  'ar-l7': {
    goal: 'lire les voyelles longues, la tāʾ marbūṭa (ة) et l’article ال avec les lettres solaires.',
    steps: [
      S('Voyelles longues', '<p>Voyelle courte + sa lettre = voyelle <b>longue</b> : ـَا = ā (كِتَاب kitāb) · ـِي = ī (جَمِيل jamīl) · ـُو = ū (سُوق sūq).</p><p>Tiens-les bien : la longueur change le sens.</p>'),
      S('La tāʾ marbūṭa ة : le féminin', '<p>ة (un ه avec deux points) termine la plupart des mots <b>féminins</b> : طَالِب → طَالِبَة (étudiant → étudiante).</p><p>Elle se prononce « <b>a</b> » en fin de phrase, et « <b>at</b> » quand un mot suit (مَدِينَةُ بَارِيس madīnat Bārīs).</p>'),
      S('L’article ال', '<p>« Le / la » = <b>ال</b> (al-), collé au mot : بَيْت (une maison) → <b>الـ</b>بَيْت (la maison). Il ne change ni au féminin ni au pluriel.</p>'),
      S('Lettres solaires et lunaires', '<p>Devant 14 lettres dites <b>solaires</b> (t th d dh r z s sh ṣ ḍ ṭ ẓ l n), le « l » <b>disparaît</b> et la consonne se double : الشَّمْس = <b>ash</b>-shams (le soleil), pas « al-shams ».</p><p>Devant les autres (<b>lunaires</b>), on garde « al » : القَمَر = al-qamar (la lune). Les noms viennent justement de ces deux mots !</p>')
    ],
    ex: [['الشَّمْسُ', 'ash-shamsu', 'le soleil', 'ش est solaire : le l disparaît.'], ['القَمَرُ', 'al-qamaru', 'la lune', 'ق est lunaire : on garde « al ».'], ['مَدِينَةٌ', 'madīnatun', 'une ville', 'ī long ; ة féminin.']],
    traps: ['On écrit toujours ال, même quand le l ne se prononce pas.', 'ة n’est pas ه : regarde les deux points.'],
    check: [['Comment se lit الشَّمْس ?', ['al-shams', 'ash-shams'], 1, 'Lettre solaire.'], ['ة indique souvent…', ['le pluriel', 'le féminin'], 1, 'tāʾ marbūṭa.'], ['جَمِيل contient…', ['un ī long', 'un ū long'], 0, 'kasra + ي = ī.']]
  },
  'ar-a1': {
    goal: 'saluer et répondre selon les usages, et connaître les formules de politesse de base.',
    steps: [
      S('La salutation universelle', '<p><b>السَّلَامُ عَلَيْكُمْ</b> (as-salāmu ʿalaykum, « la paix sur vous ») est comprise dans tout le monde arabe et au-delà. On répond <b>وَعَلَيْكُمُ السَّلَامُ</b> (wa ʿalaykumu s-salām, « et sur vous la paix »).</p><p>Plus courants et neutres : مَرْحَبًا (marḥaban, bonjour) · أَهْلًا (ahlan, salut / bienvenue).</p>'),
      S('Le moment de la journée', '<p>صَبَاحُ الخَيْر (ṣabāḥ al-khayr, bonjour le matin) → réponse : صَبَاحُ النُّور (ṣabāḥ an-nūr, « matin de lumière »).</p><p>مَسَاءُ الخَيْر (masāʾ al-khayr, bonsoir) → مَسَاءُ النُّور.</p><p>Comme en chinois, on répond souvent avec une formule « en miroir », un peu plus belle.</p>'),
      S('Comment ça va ?', '<p>كَيْفَ حَالُكَ ؟ (kayfa ḥāluka, à un homme) / كَيْفَ حَالُكِ ؟ (ḥāluki, à une femme). Réponse : بِخَيْر (bi-khayr, bien), souvent suivi de الحَمْدُ لِلّٰه (al-ḥamdu lillāh, louange à Dieu).</p>'),
      S('Merci, s’il te plaît', '<p>شُكْرًا (shukran, merci) → عَفْوًا (ʿafwan, de rien — aussi « pardon »). مِنْ فَضْلِكَ (min faḍlika, s’il te plaît). Au revoir : مَعَ السَّلَامَة (maʿa s-salāma, « avec la paix »).</p>')
    ],
    ex: [['السَّلَامُ عَلَيْكُمْ', 'as-salāmu ʿalaykum', 'Que la paix soit sur vous.', 'ل de ال disparaît devant س (solaire).'], ['صَبَاحُ الخَيْرِ', 'ṣabāḥ al-khayr', 'Bonjour (le matin).', 'Réponse : صَبَاحُ النُّور.'], ['مَعَ السَّلَامَةِ', 'maʿa s-salāma', 'Au revoir.', 'Littéralement « avec la paix ».']],
    traps: ['L’arabe distingue « tu » masculin et féminin : حَالُكَ (ka, à un homme) / حَالُكِ (ki, à une femme).', 'عَفْوًا = « de rien » ou « pardon / excusez-moi » selon la situation.'],
    check: [['On te dit السَّلَامُ عَلَيْكُمْ. Tu réponds…', ['مَرْحَبًا', 'وَعَلَيْكُمُ السَّلَامُ', 'شُكْرًا'], 1, 'La réponse consacrée.'], ['Réponse à صَبَاحُ الخَيْر :', ['صَبَاحُ النُّور', 'مَسَاءُ الخَيْر'], 0, '« Matin de lumière ».'], ['« Comment vas-tu ? » à une femme :', ['كَيْفَ حَالُكَ', 'كَيْفَ حَالُكِ'], 1, 'Suffixe -ki pour une femme.']]
  },
  'ar-a2': {
    goal: 'te présenter avec la phrase nominale (sans verbe « être ») et accorder au féminin.',
    steps: [
      S('Pas de verbe « être » au présent', '<p>En arabe, on juxtapose simplement : أَنَا طَالِبَةٌ = « moi étudiante » = <b>je suis</b> étudiante. C’est la <b>phrase nominale</b>.</p><p>هُوَ مُدَرِّسٌ = il est professeur.</p>'),
      S('Les pronoms : attention au genre', '<table class="tbl"><tr><td>أَنَا</td><td>anā</td><td>je</td></tr><tr><td>أَنْتَ / أَنْتِ</td><td>anta / anti</td><td>tu (m. / f.)</td></tr><tr><td>هُوَ / هِيَ</td><td>huwa / hiya</td><td>il / elle</td></tr><tr><td>نَحْنُ</td><td>naḥnu</td><td>nous</td></tr></table>'),
      S('Le féminin avec ة', '<p>On forme le plupart des féminins en ajoutant <b>ة</b> : طَالِبٌ → طَالِبَةٌ · فَرَنْسِيٌّ → فَرَنْسِيَّةٌ. L’adjectif s’accorde : أَنَا فَرَنْسِيَّةٌ (je suis Française).</p>'),
      S('« Mon nom » : un suffixe', '<p>La possession se colle à la fin du nom : اِسْم (nom) → اِسْمِ<b>ي</b> (mon nom), اِسْمُ<b>كَ</b> (ton nom, m.), اِسْمُ<b>كِ</b> (ton nom, f.).</p><p>اِسْمِي تِيلْدَا = Je m’appelle Thilda.</p>')
    ],
    ex: [['أَنَا فَرَنْسِيَّةٌ', 'anā faransiyya', 'Je suis Française.', 'Pas de verbe ; féminin en ة.'], ['اِسْمِي تِيلْدَا', 'ismī Tīldā', 'Je m’appelle Thilda.', 'اِسْم + ي = mon nom.'], ['هِيَ مُدَرِّسَةٌ', 'hiya mudarrisa', 'Elle est professeure.', 'مُدَرِّس + ة.']],
    traps: ['Ne cherche pas de traduction de « suis » : il n’y en a pas au présent.', 'أَنْتَ / أَنْتِ ne diffèrent que par la voyelle finale.'],
    check: [['« Je suis étudiante » :', ['أَنَا طَالِبٌ', 'أَنَا طَالِبَةٌ'], 1, 'Féminin avec ة.'], ['« Ton nom » (à une femme) :', ['اِسْمُكَ', 'اِسْمُكِ', 'اِسْمِي'], 1, 'Suffixe -ki.'], ['« Il » se dit…', ['هِيَ', 'هُوَ', 'نَحْنُ'], 1, 'huwa.']]
  },
  'ar-a3': {
    goal: 'poser des questions (quoi, qui, où, combien, est-ce que) et montrer avec « ceci ».',
    steps: [
      S('Les mots interrogatifs', '<p>مَا mā (quoi) · مَنْ man (qui) · أَيْنَ ayna (où) · كَمْ kam (combien) · بِكَمْ bikam (à combien, pour un prix).</p><p>Ils se placent <b>au début</b> : أَيْنَ الفُنْدُقُ ؟ (Où est l’hôtel ?)</p>'),
      S('هَلْ : la question oui/non', '<p>Pour une question fermée, on met <b>هَلْ</b> devant une phrase normale : هَلْ أَنْتَ طَالِبٌ ؟ (Es-tu étudiant ?) Réponses : نَعَمْ (oui) / لَا (non).</p>'),
      S('Ceci : masculin ou féminin', '<p><b>هٰذَا</b> hādhā (ceci, m.) · <b>هٰذِهِ</b> hādhihi (ceci, f.).</p><p>هٰذَا كِتَابٌ (c’est un livre) · هٰذِهِ مَدِينَةٌ (c’est une ville). Avec l’article : هٰذَا الكِتَابُ = <b>ce</b> livre.</p>')
    ],
    ex: [['مَا هٰذَا ؟', 'mā hādhā?', 'Qu’est-ce que c’est ?', 'مَا + هٰذَا.'], ['أَيْنَ الحَمَّامُ ؟', 'ayna l-ḥammām?', 'Où sont les toilettes ?', 'أَيْنَ au début.'], ['بِكَمْ هٰذَا ؟', 'bikam hādhā?', 'C’est combien ?', 'Indispensable au souk.']],
    traps: ['هٰذَا s’écrit avec un petit alif au-dessus (ٰ) : on prononce « hā ».', 'مَنْ (qui) ≠ مِنْ (de, depuis) : seule la voyelle change.'],
    check: [['« Où ? » :', ['مَا', 'أَيْنَ', 'مَنْ'], 1, 'ayna.'], ['« Est-ce que tu es Française ? » commence par…', ['هَلْ', 'كَمْ'], 0, 'هَلْ pour oui/non.'], ['« Ceci » devant مَدِينَة (féminin) :', ['هٰذَا', 'هٰذِهِ'], 1, 'Féminin → هٰذِهِ.']]
  },
  'ar-a4': {
    goal: 'compter de 1 à 10, reconnaître les chiffres arabes orientaux et lire un prix.',
    steps: [
      S('Deux façons d’écrire les chiffres', '<p>Nos chiffres « arabes » (0-9) viennent de l’Inde, transmis à l’Europe par les savants arabes. Au Moyen-Orient on utilise une autre forme : <b>٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩</b>. Au Maghreb, on utilise les mêmes que nous.</p><p>⚠️ Les nombres s’écrivent de <b>gauche à droite</b>, même dans un texte arabe : ٢٥ = 25.</p>'),
      S('De 1 à 10', '<p>وَاحِد (1) · اِثْنَان (2) · ثَلَاثَة (3) · أَرْبَعَة (4) · خَمْسَة (5) · سِتَّة (6) · سَبْعَة (7) · ثَمَانِيَة (8) · تِسْعَة (9) · عَشَرَة (10).</p>'),
      S('Repères visuels', '<p>٢ ressemble à un 2 couché, ٣ a trois pointes, ٥ est un rond (attention, ce n’est pas 0 !), ٠ est un petit point.</p><p>Au marché : بِكَمْ ؟ → خَمْسَة دَرَاهِم (5 dirhams).</p>')
    ],
    ex: [['وَاحِد، اِثْنَان، ثَلَاثَة', 'wāḥid, ithnān, thalātha', 'un, deux, trois', 'Les trois premiers.'], ['٢٥', 'khamsa wa-ʿishrūn', '25', 'Chiffres de gauche à droite ; on dit « 5 et 20 ».'], ['خَمْسَة دَرَاهِم', 'khamsat darāhim', 'cinq dirhams', 'Nombre + monnaie.']],
    traps: ['٥ (5) ressemble à notre 0, et ٠ (0) est un point.', 'L’accord des nombres 3-10 est complexe (ils prennent le genre inverse du nom) : on le verra plus tard, ne t’y bloque pas.'],
    check: [['Comment s’écrit 5 en chiffres orientaux ?', ['٥', '٠', '٣'], 0, '٥ = cinq (un petit rond).'], ['Les nombres s’écrivent…', ['de droite à gauche', 'de gauche à droite'], 1, 'Même dans un texte arabe.'], ['ثَلَاثَة =', ['2', '3', '8'], 1, 'thalātha.']]
  },
  'ar-a5': {
    goal: 'dire ce que tu veux, aimes et fais avec les verbes au présent à la 1re personne.',
    steps: [
      S('Le verbe se conjugue avec des préfixes', '<p>Au présent, la personne est indiquée par un <b>préfixe</b> au début du verbe. Pour « je », c’est <b>أَ</b> (a-, parfois u-).</p><p>أَذْهَبُ (adhhabu, je vais) · أَشْرَبُ (ashrabu, je bois) · أُرِيدُ (urīdu, je veux) · أُحِبُّ (uḥibbu, j’aime).</p>'),
      S('Pas besoin de أَنَا', '<p>Le préfixe suffit à dire « je » : أُرِيدُ قَهْوَةً = je veux un café. أَنَا s’ajoute seulement pour insister (« moi, je… »).</p>'),
      S('Phrases utiles', '<p>أُرِيدُ + nom = je voudrais : أُرِيدُ مَاءً (je voudrais de l’eau).</p><p>أُحِبُّ + nom = j’aime : أُحِبُّ الشَّايَ (j’aime le thé).</p><p>أَتَعَلَّمُ العَرَبِيَّةَ = j’apprends l’arabe.</p><p>Négation au présent : <b>لَا</b> devant le verbe : لَا أَشْرَبُ القَهْوَةَ (je ne bois pas de café).</p>')
    ],
    ex: [['أُرِيدُ قَهْوَةً', 'urīdu qahwatan', 'Je voudrais un café.', 'Préfixe أُ = je.'], ['أَتَعَلَّمُ العَرَبِيَّةَ', 'ataʿallamu l-ʿarabiyya', 'J’apprends l’arabe.', 'العَرَبِيَّة = la langue arabe.'], ['لَا أَشْرَبُ القَهْوَةَ', 'lā ashrabu l-qahwa', 'Je ne bois pas de café.', 'لَا + verbe = négation.']],
    traps: ['Avec « aimer » une chose en général, on met l’article : أُحِبُّ الشَّايَ (j’aime le thé).', 'Les voyelles finales (-u, -a) tombent souvent à l’oral.'],
    check: [['« Je veux » :', ['أُرِيدُ', 'أَنَا رِيد'], 0, 'Préfixe أُ.'], ['« Je ne vais pas » :', ['لَا أَذْهَبُ', 'أَذْهَبُ لَا'], 0, 'لَا devant le verbe.'], ['Faut-il toujours dire أَنَا devant le verbe ?', ['Oui', 'Non, le préfixe suffit'], 1, 'Le préfixe indique « je ».']]
  },
  'ar-a6': {
    goal: 'parler de ta famille, de la nature et de tes émotions, avec les mots chers à la poésie arabe.',
    steps: [
      S('La famille', '<p>أَب (père) · أُمّ (mère) · أَخ (frère) · أُخْت (sœur). Avec « mon » : أَبِي, أُمِّي, أَخِي, أُخْتِي.</p>'),
      S('Les mots de la poésie', '<p>قَمَر (lune) · شَمْس (soleil) · بَحْر (mer) · سَمَاء (ciel) · قَلْب (cœur) · حُبّ (amour). Ils reviennent sans cesse dans la poésie et la chanson.</p><p>Dire de quelqu’un qu’il est « une lune » (أَنْتِ قَمَر) est un compliment classique : la beauté lumineuse.</p>'),
      S('Les émotions, avec accord', '<p>L’adjectif s’accorde avec la personne : سَعِيدٌ / سَعِيدَةٌ (heureux / heureuse) · حَزِينٌ / حَزِينَةٌ (triste) · جَمِيلٌ / جَمِيلَةٌ (beau / belle).</p><p>أَنَا سَعِيدَةٌ جِدًّا = je suis très heureuse.</p>')
    ],
    ex: [['أُمِّي جَمِيلَةٌ', 'ummī jamīla', 'Ma mère est belle.', 'أُمّ + ي ; adjectif au féminin.'], ['أَنَا سَعِيدَةٌ جِدًّا', 'anā saʿīda jiddan', 'Je suis très heureuse.', 'جِدًّا = très, après l’adjectif.'], ['أَنْتِ قَمَرٌ', 'anti qamar', 'Tu es une lune (tu es magnifique).', 'Compliment poétique.']],
    traps: ['جِدًّا (très) se place <b>après</b> l’adjectif.', 'شَمْس (soleil) est féminin en arabe, قَمَر (lune) masculin : l’inverse du français.'],
    check: [['« Ma sœur » :', ['أُخْتِي', 'أَخِي'], 0, 'أُخْت + ي.'], ['« Elle est triste » :', ['هِيَ حَزِينٌ', 'هِيَ حَزِينَةٌ'], 1, 'Accord féminin.'], ['Où se place جِدًّا ?', ['avant l’adjectif', 'après l’adjectif'], 1, 'سَعِيدَةٌ جِدًّا.']]
  }
};
