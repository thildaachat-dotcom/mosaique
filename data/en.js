// Parcours ANGLAIS — commence au niveau B1 (remise à niveau), monte vers le B2, avec préparation TOEIC et IELTS.
// Phrases : mots séparés par des espaces, ponctuation détachée (« I have finished . »). Contenus originaux.

const V = [
  // B1 — present perfect / past simple
  ['already', 'already', 'déjà', 'adverbe', 'I have already seen this film .', 'J’ai déjà vu ce film.'],
  ['yet', 'yet', 'encore (négatif) / déjà (question)', 'adverbe', 'Have you finished yet ?', 'Tu as déjà fini ?'],
  ['just', 'just', 'juste, venir de', 'adverbe', 'She has just arrived .', 'Elle vient d’arriver.'],
  ['ever', 'ever', 'déjà (une fois dans sa vie)', 'adverbe', 'Have you ever been to Seoul ?', 'Es-tu déjà allée à Séoul ?'],
  ['never', 'never', 'jamais', 'adverbe'],
  ['since', 'since', 'depuis (un point de départ)', 'préposition', 'I have lived here since 2020 .', 'J’habite ici depuis 2020.'],
  ['for', 'for', 'pendant / depuis (une durée)', 'préposition', 'I have known her for ten years .', 'Je la connais depuis dix ans.'],
  ['ago', 'ago', 'il y a (dans le passé)', 'adverbe', 'I met him two years ago .', 'Je l’ai rencontré il y a deux ans.'],
  // B1 — futur
  ['plan', 'plan', 'projet ; prévoir', 'nom, verbe'],
  ['intend', 'intend', 'avoir l’intention de', 'verbe'],
  ['probably', 'probably', 'probablement', 'adverbe'],
  ['tomorrow', 'tomorrow', 'demain', 'adverbe'],
  ['soon', 'soon', 'bientôt', 'adverbe'],
  ['appointment', 'appointment', 'rendez-vous (pro, médical)', 'nom'],
  // B1 — conditionnels
  ['unless', 'unless', 'à moins que, sauf si', 'conjonction', 'I won’t go unless you come .', 'Je n’irai pas à moins que tu viennes.'],
  ['ifc', 'if', 'si', 'conjonction'],
  ['would', 'would', 'auxiliaire du conditionnel', 'auxiliaire'],
  ['afford', 'afford', 'avoir les moyens de', 'verbe', 'I can’t afford a new phone .', 'Je n’ai pas les moyens d’acheter un nouveau téléphone.'],
  ['rich', 'rich', 'riche', 'adjectif'],
  ['abroad', 'abroad', 'à l’étranger', 'adverbe'],
  // B1 — modaux
  ['should', 'should', 'devrais (conseil)', 'modal'],
  ['must', 'must', 'devoir (obligation forte, ressentie)', 'modal'],
  ['haveto', 'have to', 'devoir (obligation extérieure)', 'modal'],
  ['might', 'might', 'pourrait (possibilité)', 'modal'],
  ['allowed', 'allowed', 'autorisé', 'adjectif', 'You aren’t allowed to smoke here .', 'Tu n’as pas le droit de fumer ici.'],
  ['advice', 'advice', 'conseil(s) (indénombrable)', 'nom'],
  // B1 — phrasal verbs
  ['giveup', 'give up', 'abandonner, arrêter', 'verbe', 'Don’t give up !', 'N’abandonne pas !'],
  ['lookfor', 'look for', 'chercher', 'verbe'],
  ['findout', 'find out', 'découvrir, apprendre (une info)', 'verbe'],
  ['getup', 'get up', 'se lever', 'verbe'],
  ['turndown', 'turn down', 'refuser (une offre) ; baisser (le son)', 'verbe'],
  ['carryon', 'carry on', 'continuer', 'verbe'],
  ['lookafter', 'look after', 's’occuper de', 'verbe'],
  ['runout', 'run out of', 'ne plus avoir de, être à court de', 'verbe', 'We have run out of milk .', 'On n’a plus de lait.'],
  // B1 — connecteurs
  ['however', 'however', 'cependant', 'adverbe'],
  ['although', 'although', 'bien que', 'conjonction'],
  ['therefore', 'therefore', 'par conséquent', 'adverbe'],
  ['despite', 'despite', 'malgré', 'préposition'],
  ['whereas', 'whereas', 'alors que (opposition)', 'conjonction'],
  ['moreover', 'moreover', 'de plus', 'adverbe'],
  ['meanwhile', 'meanwhile', 'pendant ce temps', 'adverbe'],
  // B2 — 3e conditionnel, regrets
  ['wish', 'wish', 'souhaiter, regretter (I wish…)', 'verbe', 'I wish I had studied more .', 'Si seulement j’avais plus étudié.'],
  ['regret', 'regret', 'regretter ; regret', 'verbe, nom'],
  ['ifonly', 'if only', 'si seulement', 'expression'],
  ['chance', 'chance', 'occasion ; probabilité (pas « chance » !)', 'nom'],
  ['luck', 'luck', 'chance (fortune)', 'nom'],
  ['miss', 'miss', 'rater ; manquer à', 'verbe'],
  // B2 — passif
  ['build', 'build', 'construire (built, built)', 'verbe'],
  ['invent', 'invent', 'inventer', 'verbe'],
  ['found', 'found', 'fonder (founded)', 'verbe'],
  ['release', 'release', 'sortir (un film, un album) ; libérer', 'verbe, nom', 'The album was released in 2023 .', 'L’album est sorti en 2023.'],
  ['award', 'award', 'prix, récompense ; décerner', 'nom, verbe'],
  ['according', 'according to', 'selon', 'préposition'],
  // B2 — discours rapporté
  ['claim', 'claim', 'affirmer, prétendre', 'verbe'],
  ['deny', 'deny', 'nier', 'verbe'],
  ['admit', 'admit', 'admettre, avouer', 'verbe'],
  ['suggest', 'suggest', 'suggérer', 'verbe'],
  ['warn', 'warn', 'avertir, prévenir', 'verbe'],
  ['promise', 'promise', 'promettre ; promesse', 'verbe, nom'],
  // B2 — relatives
  ['whose', 'whose', 'dont (possession)', 'pronom'],
  ['whom', 'whom', 'que / qui (complément, soutenu)', 'pronom'],
  ['which', 'which', 'qui / que (choses)', 'pronom'],
  ['where', 'where', 'où', 'adverbe'],
  ['neighbour', 'neighbour', 'voisin(e)', 'nom'],
  ['owner', 'owner', 'propriétaire', 'nom'],
  // B2 — déduction
  ['mustve', 'must have', 'a dû (déduction sur le passé)', 'modal'],
  ['cantve', 'can’t have', 'ne peut pas avoir (impossible)', 'modal'],
  ['mightve', 'might have', 'a peut-être', 'modal'],
  ['obviously', 'obviously', 'évidemment', 'adverbe'],
  ['clue', 'clue', 'indice', 'nom'],
  ['guess', 'guess', 'deviner ; supposer', 'verbe'],
  // B2 — faux amis
  ['actually', 'actually', 'en fait (≠ actuellement)', 'adverbe'],
  ['eventually', 'eventually', 'finalement (≠ éventuellement)', 'adverbe'],
  ['library', 'library', 'bibliothèque (≠ librairie)', 'nom'],
  ['sensible', 'sensible', 'raisonnable (≠ sensible)', 'adjectif'],
  ['sympathetic', 'sympathetic', 'compatissant (≠ sympathique)', 'adjectif'],
  ['currently', 'currently', 'actuellement', 'adverbe'],
  ['bookshop', 'bookshop', 'librairie', 'nom'],
  ['sensitive', 'sensitive', 'sensible', 'adjectif'],
  // TOEIC — emails & réunions
  ['meeting', 'meeting', 'réunion', 'nom'],
  ['schedule', 'schedule', 'planning ; programmer', 'nom, verbe'],
  ['postpone', 'postpone', 'reporter (à plus tard)', 'verbe', 'The meeting has been postponed until Friday .', 'La réunion a été reportée à vendredi.'],
  ['attach', 'attach', 'joindre (un fichier)', 'verbe', 'Please find attached the report .', 'Veuillez trouver ci-joint le rapport.'],
  ['deadline', 'deadline', 'date limite', 'nom'],
  ['agenda', 'agenda', 'ordre du jour (≠ agenda)', 'nom'],
  ['colleague', 'colleague', 'collègue', 'nom'],
  ['forward', 'forward', 'transférer (un e-mail)', 'verbe'],
  // TOEIC — voyage d'affaires
  ['booking', 'booking', 'réservation', 'nom'],
  ['flight', 'flight', 'vol', 'nom'],
  ['delay', 'delay', 'retard ; retarder', 'nom, verbe'],
  ['boardingpass', 'boarding pass', 'carte d’embarquement', 'nom'],
  ['luggage', 'luggage', 'bagages (indénombrable)', 'nom'],
  ['conference', 'conference', 'conférence, congrès', 'nom'],
  ['reimburse', 'reimburse', 'rembourser', 'verbe'],
  ['receipt', 'receipt', 'reçu, ticket de caisse', 'nom'],
  // TOEIC — RH
  ['hire', 'hire', 'embaucher', 'verbe'],
  ['applicant', 'applicant', 'candidat(e)', 'nom'],
  ['resume', 'résumé / CV', 'CV', 'nom'],
  ['salary', 'salary', 'salaire', 'nom'],
  ['promote', 'promote', 'promouvoir', 'verbe'],
  ['position', 'position', 'poste', 'nom'],
  ['training', 'training', 'formation', 'nom'],
  ['resign', 'resign', 'démissionner', 'verbe'],
  // TOEIC — finance & ventes
  ['revenue', 'revenue', 'chiffre d’affaires, recettes', 'nom'],
  ['profit', 'profit', 'bénéfice', 'nom'],
  ['invoice', 'invoice', 'facture', 'nom'],
  ['budget', 'budget', 'budget', 'nom'],
  ['customer', 'customer', 'client(e)', 'nom'],
  ['discount', 'discount', 'remise, réduction', 'nom'],
  ['increase', 'increase', 'augmenter ; augmentation', 'verbe, nom'],
  ['decrease', 'decrease', 'diminuer ; baisse', 'verbe, nom'],
  // IELTS — graphiques
  ['rise', 'rise', 'augmenter ; hausse', 'verbe, nom'],
  ['fall', 'fall', 'baisser ; baisse', 'verbe, nom'],
  ['steadily', 'steadily', 'régulièrement', 'adverbe'],
  ['sharply', 'sharply', 'fortement, brusquement', 'adverbe'],
  ['peak', 'peak', 'pic ; atteindre un pic', 'nom, verbe'],
  ['fluctuate', 'fluctuate', 'fluctuer', 'verbe'],
  ['proportion', 'proportion', 'proportion, part', 'nom'],
  ['overall', 'overall', 'dans l’ensemble', 'adverbe'],
  // IELTS — opinion
  ['argue', 'argue', 'soutenir (un argument) ; se disputer', 'verbe'],
  ['outweigh', 'outweigh', 'l’emporter sur', 'verbe', 'The benefits outweigh the drawbacks .', 'Les avantages l’emportent sur les inconvénients.'],
  ['drawback', 'drawback', 'inconvénient', 'nom'],
  ['benefit', 'benefit', 'avantage, bénéfice', 'nom'],
  ['inconclusion', 'in conclusion', 'en conclusion', 'expression'],
  ['firmly', 'firmly', 'fermement', 'adverbe'],
  ['issue', 'issue', 'problème, question (débat)', 'nom'],
  ['tackle', 'tackle', 's’attaquer à (un problème)', 'verbe'],
  // IELTS — speaking
  ['hometown', 'hometown', 'ville natale', 'nom'],
  ['hobby', 'hobby', 'loisir', 'nom'],
  ['keen', 'keen on', 'passionné(e) par', 'adjectif', 'I’m really keen on Korean dramas .', 'Je suis vraiment fan des dramas coréens.'],
  ['spare', 'spare time', 'temps libre', 'nom'],
  ['tendto', 'tend to', 'avoir tendance à', 'verbe'],
  ['nowadays', 'nowadays', 'de nos jours', 'adverbe'],
  // IELTS — vocabulaire académique
  ['significant', 'significant', 'important, significatif', 'adjectif'],
  ['evidence', 'evidence', 'preuves (indénombrable)', 'nom'],
  ['research', 'research', 'recherche(s) (indénombrable)', 'nom'],
  ['approach', 'approach', 'approche ; aborder', 'nom, verbe'],
  ['factor', 'factor', 'facteur', 'nom'],
  ['impact', 'impact', 'impact ; avoir un impact sur', 'nom, verbe'],
  ['sustainable', 'sustainable', 'durable (écologie)', 'adjectif'],
  ['widespread', 'widespread', 'répandu', 'adjectif']
];

const vocab = {};
for (const [id, w, fr, pos, ex, exfr] of V) { vocab[id] = { w, fr, pos }; if (ex) { vocab[id].ex = ex; vocab[id].exfr = exfr; } }

const G = (title, html, examples) => ({ type: 'grammar', title, html, examples });
const units = [
  {
    id: 'en-u1', title: 'Remise à niveau B1', level: 'B1', desc: 'Les bases solides du B1 : temps, futur, conditionnels, modaux, phrasal verbs, connecteurs. Si tu les maîtrises, passe vite.',
    lessons: [
      { id: 'en-b1', title: 'Present perfect ou prétérit ?', skill: 'Grammaire', vocab: ['already', 'yet', 'just', 'ever', 'never', 'since', 'for', 'ago'],
        cards: [G('En résumé', '<p><b>Prétérit</b> (I went) : moment passé <b>daté</b>, terminé. <b>Present perfect</b> (I have gone) : lien avec <b>maintenant</b> (expérience, résultat, durée qui continue).</p>', [{ t: 'I went to London last year .', fr: 'Je suis allée à Londres l’année dernière.' }, { t: 'I have been to London twice .', fr: 'Je suis allée deux fois à Londres.' }])],
        sentences: [{ t: 'I have lived in Paris for five years .', fr: 'J’habite à Paris depuis cinq ans.' }, { t: 'She left two hours ago .', fr: 'Elle est partie il y a deux heures.' }, { t: 'Have you ever eaten kimchi ?', fr: 'As-tu déjà mangé du kimchi ?' }, { t: 'I haven’t finished yet .', fr: 'Je n’ai pas encore fini.' }, { t: 'We have just arrived .', fr: 'Nous venons d’arriver.' }] },
      { id: 'en-b2', title: 'Parler du futur', skill: 'Grammaire', vocab: ['plan', 'intend', 'probably', 'tomorrow', 'soon', 'appointment'],
        cards: [G('Trois futurs', '<p><b>will</b> : décision sur le moment, prédiction. <b>going to</b> : intention déjà décidée, évidence. <b>présent continu</b> : rendez-vous fixé.</p>')],
        sentences: [{ t: 'I’m going to study in Korea next year .', fr: 'Je vais étudier en Corée l’année prochaine.' }, { t: 'It will probably rain tomorrow .', fr: 'Il va probablement pleuvoir demain.' }, { t: 'I’m meeting my friends tonight .', fr: 'Je vois mes amis ce soir.' }, { t: 'I’ll call you back .', fr: 'Je te rappelle.' }] },
      { id: 'en-b3', title: 'Les conditionnels 0, 1 et 2', skill: 'Grammaire', vocab: ['ifc', 'unless', 'would', 'afford', 'rich', 'abroad'],
        cards: [G('If…', '<p>0 : If + présent, présent (vérité). 1 : If + présent, will (possible). 2 : If + prétérit, would (imaginaire).</p>')],
        sentences: [{ t: 'If you heat ice , it melts .', fr: 'Si on chauffe de la glace, elle fond.' }, { t: 'If it rains , we will stay at home .', fr: 'S’il pleut, on restera à la maison.' }, { t: 'If I were rich , I would live abroad .', fr: 'Si j’étais riche, je vivrais à l’étranger.' }, { t: 'I won’t go unless you come .', fr: 'Je n’irai pas sauf si tu viens.' }] },
      { id: 'en-b4', title: 'Conseils et obligations : les modaux', skill: 'Grammaire', vocab: ['should', 'must', 'haveto', 'might', 'allowed', 'advice'],
        cards: [G('Les modaux', '<p>Modal + base verbale, sans « to » et sans « -s » : she <b>should go</b>.</p>')],
        sentences: [{ t: 'You should get some rest .', fr: 'Tu devrais te reposer.' }, { t: 'I have to work on Saturday .', fr: 'Je dois travailler samedi.' }, { t: 'You mustn’t tell anyone .', fr: 'Tu ne dois le dire à personne.' }, { t: 'It might be too late .', fr: 'Il est peut-être trop tard.' }] },
      { id: 'en-b5', title: 'Les phrasal verbs indispensables', skill: 'Vocabulaire', vocab: ['giveup', 'lookfor', 'findout', 'getup', 'turndown', 'carryon', 'lookafter', 'runout'],
        cards: [G('Verbe + particule', '<p>La particule change le sens : <b>look</b> (regarder) → <b>look for</b> (chercher) → <b>look after</b> (s’occuper de).</p>')],
        sentences: [{ t: 'I’m looking for my keys .', fr: 'Je cherche mes clés.' }, { t: 'She turned down the offer .', fr: 'Elle a refusé l’offre.' }, { t: 'I get up at seven .', fr: 'Je me lève à sept heures.' }, { t: 'Who looks after your cat ?', fr: 'Qui s’occupe de ton chat ?' }] },
      { id: 'en-b6', title: 'Relier ses idées : les connecteurs', skill: 'Expression', vocab: ['however', 'although', 'therefore', 'despite', 'whereas', 'moreover', 'meanwhile'],
        cards: [G('Pour structurer', '<p>Opposition : however, although, despite, whereas. Ajout : moreover. Conséquence : therefore.</p>')],
        sentences: [{ t: 'Although it was late , we kept working .', fr: 'Bien qu’il fût tard, nous avons continué à travailler.' }, { t: 'Despite the rain , the concert was great .', fr: 'Malgré la pluie, le concert était génial.' }, { t: 'I love tea , whereas my sister prefers coffee .', fr: 'J’adore le thé, alors que ma sœur préfère le café.' }, { t: 'It is expensive . However , it is worth it .', fr: 'C’est cher. Cependant, ça en vaut la peine.' }] }
    ]
  },
  {
    id: 'en-u2', title: 'Vers le B2', level: 'B2', desc: 'Nuancer, rapporter, déduire, imaginer le passé : ce qui fait passer du « je me débrouille » au « je m’exprime vraiment ».',
    lessons: [
      { id: 'en-c1', title: 'Regrets : 3e conditionnel et « I wish »', skill: 'Grammaire', vocab: ['wish', 'regret', 'ifonly', 'chance', 'luck', 'miss'],
        cards: [G('Le passé imaginaire', '<p>If + <b>past perfect</b>, would <b>have</b> + participe : If I had known, I would have come.</p>')],
        sentences: [{ t: 'If I had known , I would have come .', fr: 'Si j’avais su, je serais venue.' }, { t: 'I wish I had more time .', fr: 'J’aimerais avoir plus de temps.' }, { t: 'If only I hadn’t missed the train !', fr: 'Si seulement je n’avais pas raté le train !' }, { t: 'She wishes she could speak Korean .', fr: 'Elle aimerait savoir parler coréen.' }] },
      { id: 'en-c2', title: 'La voix passive', skill: 'Grammaire', vocab: ['build', 'invent', 'found', 'release', 'award', 'according'],
        cards: [G('be + participe passé', '<p>The film <b>was released</b> in 2023. L’auteur de l’action, si on le cite, vient avec <b>by</b>.</p>')],
        sentences: [{ t: 'Hangul was invented in the fifteenth century .', fr: 'Le hangeul a été inventé au XVe siècle.' }, { t: 'The album was released last month .', fr: 'L’album est sorti le mois dernier.' }, { t: 'The bridge is being built .', fr: 'Le pont est en cours de construction.' }, { t: 'She was awarded a prize .', fr: 'On lui a décerné un prix.' }] },
      { id: 'en-c3', title: 'Le discours rapporté', skill: 'Grammaire', vocab: ['claim', 'deny', 'admit', 'suggest', 'warn', 'promise'],
        cards: [G('Il a dit que…', '<p>On recule d’un temps : « I am tired » → She said she <b>was</b> tired.</p>')],
        sentences: [{ t: 'She said she was tired .', fr: 'Elle a dit qu’elle était fatiguée.' }, { t: 'He promised he would call .', fr: 'Il a promis qu’il appellerait.' }, { t: 'They asked me where I lived .', fr: 'Ils m’ont demandé où j’habitais.' }, { t: 'He denied taking the money .', fr: 'Il a nié avoir pris l’argent.' }] },
      { id: 'en-c4', title: 'Les propositions relatives', skill: 'Grammaire', vocab: ['which', 'whose', 'whom', 'where', 'neighbour', 'owner'],
        cards: [G('who, which, that, whose, where', '<p>who (personnes), which (choses), that (les deux, relative essentielle), whose (dont, possession), where (lieu).</p>')],
        sentences: [{ t: 'The woman who lives next door is a doctor .', fr: 'La femme qui habite à côté est médecin.' }, { t: 'This is the café where we met .', fr: 'C’est le café où nous nous sommes rencontrés.' }, { t: 'I have a friend whose brother is an actor .', fr: 'J’ai un ami dont le frère est acteur.' }, { t: 'The book that you lent me is great .', fr: 'Le livre que tu m’as prêté est génial.' }] },
      { id: 'en-c5', title: 'Déduire : must have, can’t have', skill: 'Grammaire', vocab: ['mustve', 'cantve', 'mightve', 'obviously', 'clue', 'guess'],
        cards: [G('Degrés de certitude', '<p>must (sûr) · might / could (possible) · can’t (impossible). Au passé : + have + participe.</p>')],
        sentences: [{ t: 'She must be at home , the lights are on .', fr: 'Elle doit être chez elle, les lumières sont allumées.' }, { t: 'He can’t have forgotten !', fr: 'Il ne peut pas avoir oublié !' }, { t: 'They might have missed the bus .', fr: 'Ils ont peut-être raté le bus.' }, { t: 'You must have been exhausted .', fr: 'Tu as dû être épuisée.' }] },
      { id: 'en-c6', title: 'Les faux amis', skill: 'Vocabulaire', vocab: ['actually', 'eventually', 'library', 'sensible', 'sympathetic', 'currently', 'bookshop', 'sensitive'],
        cards: [G('Méfiance !', '<p>Des mots qui ressemblent au français mais qui veulent dire autre chose. Ce sont des pièges classiques du TOEIC et de l’IELTS.</p>')],
        sentences: [{ t: 'Actually , I don’t agree .', fr: 'En fait, je ne suis pas d’accord.' }, { t: 'Eventually , she accepted the job .', fr: 'Finalement, elle a accepté le poste.' }, { t: 'I study at the library .', fr: 'J’étudie à la bibliothèque.' }, { t: 'He is currently working in Tokyo .', fr: 'Il travaille actuellement à Tokyo.' }] }
    ]
  },
  {
    id: 'en-u3', title: 'TOEIC : l’anglais du travail', level: 'B1', desc: 'Le vocabulaire et les situations qui reviennent au TOEIC : e-mails, réunions, voyages, recrutement, finances.',
    lessons: [
      { id: 'en-t1', title: 'E-mails et réunions', skill: 'TOEIC', vocab: ['meeting', 'schedule', 'postpone', 'attach', 'deadline', 'agenda', 'colleague', 'forward'],
        cards: [G('Formules d’e-mail', '<p>Dear Ms Lee, · I am writing to… · Please find attached… · I look forward to hearing from you. · Best regards,</p>')],
        sentences: [{ t: 'The meeting has been postponed until Friday .', fr: 'La réunion a été reportée à vendredi.' }, { t: 'Please find attached the agenda .', fr: 'Veuillez trouver ci-joint l’ordre du jour.' }, { t: 'Could you forward this email to your colleague ?', fr: 'Pourriez-vous transférer cet e-mail à votre collègue ?' }, { t: 'The deadline is next Monday .', fr: 'La date limite est lundi prochain.' }] },
      { id: 'en-t2', title: 'Voyage d’affaires', skill: 'TOEIC', vocab: ['booking', 'flight', 'delay', 'boardingpass', 'luggage', 'conference', 'reimburse', 'receipt'],
        cards: [G('À l’aéroport et à l’hôtel', '<p>Les annonces d’aéroport et les réservations sont un grand classique des parties 3 et 4 (écoute).</p>')],
        sentences: [{ t: 'My flight has been delayed by two hours .', fr: 'Mon vol a deux heures de retard.' }, { t: 'Keep your receipts so we can reimburse you .', fr: 'Gardez vos reçus pour que nous puissions vous rembourser.' }, { t: 'I’d like to confirm my booking .', fr: 'Je voudrais confirmer ma réservation.' }, { t: 'The conference starts at nine .', fr: 'La conférence commence à neuf heures.' }] },
      { id: 'en-t3', title: 'Recrutement et carrière', skill: 'TOEIC', vocab: ['hire', 'applicant', 'resume', 'salary', 'promote', 'position', 'training', 'resign'],
        cards: [G('Vocabulaire RH', '<p>apply for a position (postuler) · an applicant (candidat) · be promoted (être promu) · resign (démissionner).</p>')],
        sentences: [{ t: 'We are hiring a new sales manager .', fr: 'Nous recrutons un(e) nouveau/nouvelle responsable des ventes.' }, { t: 'She was promoted last month .', fr: 'Elle a été promue le mois dernier.' }, { t: 'All applicants must send a resume .', fr: 'Tous les candidats doivent envoyer un CV.' }, { t: 'He resigned to start his own company .', fr: 'Il a démissionné pour créer sa propre entreprise.' }] },
      { id: 'en-t4', title: 'Chiffres, ventes et finances', skill: 'TOEIC', vocab: ['revenue', 'profit', 'invoice', 'budget', 'customer', 'discount', 'increase', 'decrease'],
        cards: [G('Parler chiffres', '<p>increase by 10% (augmenter de 10 %) · increase to 10% (atteindre 10 %) · a 10% increase.</p>')],
        sentences: [{ t: 'Sales increased by ten percent .', fr: 'Les ventes ont augmenté de dix pour cent.' }, { t: 'We offer a discount to regular customers .', fr: 'Nous offrons une remise aux clients fidèles.' }, { t: 'The invoice must be paid within thirty days .', fr: 'La facture doit être payée sous trente jours.' }, { t: 'Our profits decreased last year .', fr: 'Nos bénéfices ont baissé l’année dernière.' }] }
    ]
  },
  {
    id: 'en-u4', title: 'IELTS : l’anglais académique', level: 'B2', desc: 'Décrire un graphique, défendre une opinion, parler de soi avec aisance : les compétences notées à l’IELTS.',
    lessons: [
      { id: 'en-i1', title: 'Décrire un graphique (Writing Task 1)', skill: 'IELTS', vocab: ['rise', 'fall', 'steadily', 'sharply', 'peak', 'fluctuate', 'proportion', 'overall'],
        cards: [G('Le vocabulaire des tendances', '<p>rise / increase ↗ · fall / decrease ↘ · peak (pic) · fluctuate (varier) · remain stable (rester stable).</p>')],
        sentences: [{ t: 'The number of visitors rose steadily .', fr: 'Le nombre de visiteurs a augmenté régulièrement.' }, { t: 'Sales fell sharply in 2020 .', fr: 'Les ventes ont fortement chuté en 2020.' }, { t: 'Prices peaked in June .', fr: 'Les prix ont atteint un pic en juin.' }, { t: 'Overall , the proportion of students increased .', fr: 'Dans l’ensemble, la part d’étudiants a augmenté.' }] },
      { id: 'en-i2', title: 'Défendre une opinion (Writing Task 2)', skill: 'IELTS', vocab: ['argue', 'outweigh', 'drawback', 'benefit', 'inconclusion', 'firmly', 'issue', 'tackle'],
        cards: [G('Structure d’essai', '<p>Introduction (reformuler + ta position) · 2 paragraphes (idée + exemple) · conclusion.</p>')],
        sentences: [{ t: 'Some people argue that social media is harmful .', fr: 'Certains soutiennent que les réseaux sociaux sont nocifs.' }, { t: 'I firmly believe that the benefits outweigh the drawbacks .', fr: 'Je crois fermement que les avantages l’emportent sur les inconvénients.' }, { t: 'Governments should tackle this issue .', fr: 'Les gouvernements devraient s’attaquer à ce problème.' }, { t: 'In conclusion , both sides have valid points .', fr: 'En conclusion, les deux points de vue sont valables.' }] },
      { id: 'en-i3', title: 'Parler de soi (Speaking Part 1)', skill: 'IELTS', vocab: ['hometown', 'hobby', 'keen', 'spare', 'tendto', 'nowadays'],
        cards: [G('Développer ses réponses', '<p>Réponse + raison + exemple. Jamais un simple « Yes. »</p>')],
        sentences: [{ t: 'I’m really keen on Korean dramas .', fr: 'Je suis vraiment fan des dramas coréens.' }, { t: 'In my spare time , I tend to read .', fr: 'Pendant mon temps libre, j’ai tendance à lire.' }, { t: 'My hometown is quite small but lively .', fr: 'Ma ville natale est assez petite mais animée.' }, { t: 'Nowadays , I spend more time online .', fr: 'De nos jours, je passe plus de temps en ligne.' }] },
      { id: 'en-i4', title: 'Le vocabulaire académique', skill: 'IELTS', vocab: ['significant', 'evidence', 'research', 'approach', 'factor', 'impact', 'sustainable', 'widespread'],
        cards: [G('Monter en registre', '<p>big → significant · a lot of → a considerable amount of · bad effect → negative impact.</p>')],
        sentences: [{ t: 'There is strong evidence that sleep affects memory .', fr: 'Il existe de solides preuves que le sommeil influence la mémoire.' }, { t: 'Recent research has had a significant impact .', fr: 'Les recherches récentes ont eu un impact important.' }, { t: 'We need a more sustainable approach .', fr: 'Nous avons besoin d’une approche plus durable.' }, { t: 'This problem is widespread .', fr: 'Ce problème est répandu.' }] }
    ]
  }
];

const scenes = [
  {
    id: 'en-s1', title: 'The Interview', fr: 'L’entretien', genre: ['Bureau', 'Comédie'], level: 'B1',
    inspired: 'Ressorts des séries de bureau britanniques (malaise, humour pince-sans-rire). Personnages et dialogue originaux.',
    cast: [{ id: 'nora', name: 'Nora', role: 'candidate' }, { id: 'mr_grant', name: 'Mr Grant', role: 'recruteur' }],
    lines: [
      { who: 'mr_grant', t: 'So , why do you want to work for us ?', fr: 'Alors, pourquoi voulez-vous travailler chez nous ?' },
      { who: 'nora', t: 'I have always admired your company .', fr: 'J’ai toujours admiré votre entreprise.' },
      { who: 'mr_grant', t: 'Really ? What do we actually do ?', fr: 'Vraiment ? Que faisons-nous, en fait ?' },
      { who: 'nora', t: 'You … make people happy ?', fr: 'Vous… rendez les gens heureux ?' },
      { who: 'mr_grant', t: 'We sell insurance .', fr: 'Nous vendons des assurances.' },
      { who: 'nora', t: 'Exactly . Insurance makes people feel safe .', fr: 'Exactement. L’assurance donne aux gens un sentiment de sécurité.' },
      { who: 'mr_grant', t: 'Good answer . When can you start ?', fr: 'Bonne réponse. Quand pouvez-vous commencer ?' }
    ],
    questions: [
      { q: 'Que fait vraiment l’entreprise ?', opts: ['Elle vend des assurances', 'Elle organise des voyages', 'Elle fabrique des jouets'], a: 0 },
      { q: 'Que signifie « actually » dans la réplique de Mr Grant ?', opts: ['en fait', 'actuellement', 'probablement'], a: 0 },
      { q: 'Comment se termine l’entretien ?', opts: ['Nora est refusée', 'On lui demande quand elle peut commencer', 'Nora part en colère'], a: 1 }
    ]
  },
  {
    id: 'en-s2', title: 'Flatmates', fr: 'Colocataires', genre: ['Comédie', 'Amitié'], level: 'B1',
    inspired: 'Ressorts des sitcoms de colocation à Londres. Personnages et dialogue originaux.',
    cast: [{ id: 'maya', name: 'Maya', role: 'étudiante' }, { id: 'tom', name: 'Tom', role: 'son colocataire' }],
    lines: [
      { who: 'maya', t: 'Tom , have you seen my cheesecake ?', fr: 'Tom, as-tu vu mon cheesecake ?' },
      { who: 'tom', t: 'Which cheesecake ?', fr: 'Quel cheesecake ?' },
      { who: 'maya', t: 'The one that was in the fridge this morning .', fr: 'Celui qui était dans le frigo ce matin.' },
      { who: 'tom', t: 'Someone must have eaten it .', fr: 'Quelqu’un a dû le manger.' },
      { who: 'maya', t: 'There are only two of us in this flat .', fr: 'Nous ne sommes que deux dans cet appartement.' },
      { who: 'tom', t: 'Then it can’t have been me . I was asleep .', fr: 'Alors ça ne peut pas être moi. Je dormais.' },
      { who: 'maya', t: 'You have chocolate on your face .', fr: 'Tu as du chocolat sur le visage.' },
      { who: 'tom', t: 'I’ll buy you another one . I promise .', fr: 'Je t’en rachète un. Promis.' }
    ],
    questions: [
      { q: 'Qu’est-ce qui a disparu ?', opts: ['Un cheesecake', 'Des clés', 'Un téléphone'], a: 0 },
      { q: '« It can’t have been me » signifie…', opts: ['Ça ne peut pas être moi', 'Je n’ai pas pu venir', 'Je ne peux pas le manger'], a: 0 },
      { q: 'Quel indice trahit Tom ?', opts: ['Du chocolat sur son visage', 'Une assiette sale', 'Un ticket de caisse'], a: 0 }
    ]
  },
  {
    id: 'en-s3', title: 'Rooftop', fr: 'Sur le toit', genre: ['Romance'], level: 'B2',
    inspired: 'Ressorts des comédies romantiques new-yorkaises. Personnages et dialogue originaux.',
    cast: [{ id: 'lena', name: 'Lena', role: 'photographe' }, { id: 'sam', name: 'Sam', role: 'son ami d’enfance' }],
    lines: [
      { who: 'sam', t: 'I wish I had told you this years ago .', fr: 'J’aurais aimé te dire ça il y a des années.' },
      { who: 'lena', t: 'Told me what ?', fr: 'Me dire quoi ?' },
      { who: 'sam', t: 'If you hadn’t moved to London , I would have asked you out .', fr: 'Si tu n’étais pas partie à Londres, je t’aurais proposé de sortir avec moi.' },
      { who: 'lena', t: 'Sam … why are you telling me now ?', fr: 'Sam… pourquoi tu me dis ça maintenant ?' },
      { who: 'sam', t: 'Because I don’t want to miss my chance again .', fr: 'Parce que je ne veux plus rater ma chance.' },
      { who: 'lena', t: 'Actually , I came back for you .', fr: 'En fait, je suis revenue pour toi.' }
    ],
    questions: [
      { q: 'Pourquoi Sam n’a-t-il rien dit avant ?', opts: ['Lena est partie à Londres', 'Il était marié', 'Il avait peur de son frère'], a: 0 },
      { q: '« I wish I had told you » exprime…', opts: ['un regret', 'un projet', 'un ordre'], a: 0 },
      { q: 'Pourquoi Lena est-elle revenue ?', opts: ['Pour son travail', 'Pour Sam', 'Pour sa famille'], a: 1 }
    ]
  },
  {
    id: 'en-s4', title: 'The Debate', fr: 'Le débat', genre: ['Université', 'Drame'], level: 'B2',
    inspired: 'Ressorts des séries de campus (concours d’éloquence). Personnages et dialogue originaux.',
    cast: [{ id: 'aisha', name: 'Aisha', role: 'étudiante, équipe A' }, { id: 'ben', name: 'Ben', role: 'étudiant, équipe B' }],
    lines: [
      { who: 'ben', t: 'Some people argue that homework is a waste of time .', fr: 'Certains soutiennent que les devoirs sont une perte de temps.' },
      { who: 'aisha', t: 'However , research shows that practice improves memory .', fr: 'Cependant, la recherche montre que l’entraînement améliore la mémoire.' },
      { who: 'ben', t: 'According to whom ?', fr: 'Selon qui ?' },
      { who: 'aisha', t: 'According to a study which was published last year .', fr: 'Selon une étude qui a été publiée l’année dernière.' },
      { who: 'ben', t: 'Students who are exhausted can’t learn anything .', fr: 'Des élèves épuisés ne peuvent rien apprendre.' },
      { who: 'aisha', t: 'Therefore , the solution is less homework , not no homework .', fr: 'Par conséquent, la solution, c’est moins de devoirs, pas zéro devoir.' }
    ],
    questions: [
      { q: 'Quel est le sujet du débat ?', opts: ['Les devoirs', 'Les réseaux sociaux', 'Le sport'], a: 0 },
      { q: 'Quel argument utilise Aisha ?', opts: ['Une étude publiée l’an dernier', 'Son expérience personnelle', 'Un proverbe'], a: 0 },
      { q: 'Quelle est sa conclusion ?', opts: ['Supprimer les devoirs', 'Moins de devoirs, mais pas zéro', 'Plus de devoirs'], a: 1 }
    ]
  }
];

const travel = [
  {
    id: 'en-t1', title: 'Enregistrement à l’aéroport', icon: '✈️', place: 'Londres, Heathrow',
    nodes: [
      { npc: { t: 'Good morning . Can I see your passport , please ?', fr: 'Bonjour. Puis-je voir votre passeport, s’il vous plaît ?' }, opts: [
        { t: 'Sure , here you are .', fr: 'Bien sûr, le voici.', ok: true },
        { t: 'I’m fine , thank you .', fr: 'Je vais bien, merci.', ok: false, why: 'On ne te demande pas comment tu vas, mais ton passeport.' },
        { t: 'You’re welcome .', fr: 'De rien.', ok: false, why: '« You’re welcome » répond à un merci.' }] },
      { npc: { t: 'Are you checking in any luggage ?', fr: 'Enregistrez-vous des bagages ?' }, opts: [
        { t: 'Yes , just one suitcase .', fr: 'Oui, juste une valise.', ok: true },
        { t: 'Yes , two luggages .', fr: '(faute)', ok: false, why: '« Luggage » est indénombrable : on dit « two bags » ou « two pieces of luggage ».' },
        { t: 'I’m checking in the hotel .', fr: 'Je m’enregistre à l’hôtel.', ok: false, why: 'On parle des bagages, pas de l’hôtel.' }] },
      { npc: { t: 'Would you like a window or an aisle seat ?', fr: 'Préférez-vous un siège côté hublot ou côté couloir ?' }, opts: [
        { t: 'A window seat , please .', fr: 'Côté hublot, s’il vous plaît.', ok: true },
        { t: 'Yes , I would .', fr: 'Oui, je voudrais.', ok: false, why: 'C’est une question à choix : il faut choisir l’un des deux.' },
        { t: 'I don’t like windows .', fr: 'Je n’aime pas les fenêtres.', ok: false, why: 'Hors sujet : réponds par « window » ou « aisle ».' }] },
      { npc: { t: 'Here is your boarding pass . Boarding starts at 10:15 at gate 22 .', fr: 'Voici votre carte d’embarquement. L’embarquement commence à 10 h 15 porte 22.' }, opts: [
        { t: 'Thank you very much .', fr: 'Merci beaucoup.', ok: true },
        { t: 'At what time ?', fr: 'À quelle heure ?', ok: false, why: 'On vient de te le dire : 10:15.' }] }
    ]
  },
  {
    id: 'en-t2', title: 'Commander un café', icon: '☕', place: 'New York, coffee shop',
    nodes: [
      { npc: { t: 'Hi there ! What can I get you ?', fr: 'Bonjour ! Qu’est-ce que je vous sers ?' }, opts: [
        { t: 'Can I have a large latte , please ?', fr: 'Je peux avoir un grand latte, s’il vous plaît ?', ok: true },
        { t: 'Give me coffee .', fr: 'Donnez-moi du café.', ok: false, why: 'Trop direct : « Can I have… please ? » est la formule naturelle.' },
        { t: 'I am a coffee .', fr: 'Je suis un café.', ok: false, why: 'Attention : « I am » = je suis.' }] },
      { npc: { t: 'Sure . For here or to go ?', fr: 'Bien sûr. Sur place ou à emporter ?' }, opts: [
        { t: 'To go , please .', fr: 'À emporter, s’il vous plaît.', ok: true },
        { t: 'I go , please .', fr: '(incompréhensible)', ok: false, why: 'L’expression consacrée est « to go » (à emporter) ou « for here » (sur place).' }] },
      { npc: { t: 'Can I get a name for the order ?', fr: 'À quel nom, pour la commande ?' }, opts: [
        { t: 'It’s Thilda . T-H-I-L-D-A .', fr: 'C’est Thilda. T-H-I-L-D-A.', ok: true },
        { t: 'My name is coffee .', fr: 'Je m’appelle café.', ok: false, why: 'On te demande ton prénom pour t’appeler quand c’est prêt.' }] },
      { npc: { t: 'That’ll be five fifty .', fr: 'Ça fera 5,50 $.' }, opts: [
        { t: 'Here you go . Keep the change .', fr: 'Voilà. Gardez la monnaie.', ok: true },
        { t: 'Fifty-five dollars ?!', fr: '55 dollars ?!', ok: false, why: '« Five fifty » = 5,50 $, pas 55.' }] }
    ]
  },
  {
    id: 'en-t3', title: 'Un problème à l’hôtel', icon: '🛎', place: 'Édimbourg, hôtel',
    nodes: [
      { npc: { t: 'Good evening . How can I help you ?', fr: 'Bonsoir. Que puis-je faire pour vous ?' }, opts: [
        { t: 'I’m afraid there’s a problem with my room .', fr: 'Je crains qu’il y ait un problème avec ma chambre.', ok: true },
        { t: 'Your hotel is terrible .', fr: 'Votre hôtel est horrible.', ok: false, why: 'Trop brutal : les Britanniques adoucissent avec « I’m afraid… ».' }] },
      { npc: { t: 'I’m sorry to hear that . What seems to be the problem ?', fr: 'Je suis désolé de l’apprendre. Quel est le problème ?' }, opts: [
        { t: 'The heating doesn’t work .', fr: 'Le chauffage ne fonctionne pas.', ok: true },
        { t: 'The heating doesn’t works .', fr: '(faute)', ok: false, why: 'Après « doesn’t », le verbe reste à la base : « doesn’t work ».' }] },
      { npc: { t: 'I can move you to another room . Would that be all right ?', fr: 'Je peux vous changer de chambre. Cela vous conviendrait-il ?' }, opts: [
        { t: 'That would be great , thank you .', fr: 'Ce serait parfait, merci.', ok: true },
        { t: 'No problem , I’ll freeze .', fr: 'Pas de problème, je vais geler.', ok: false, why: 'Tu refuserais une solution à ton propre problème !' }] }
    ]
  }
];

const C = (id, cat, title, icon, body, reading, quiz) => ({ id, cat, title, icon, body, reading, vocab: [], quiz });
const culture = [
  C('en-c1', 'Langue', 'Anglais britannique ou américain ?', '🇬🇧', [
    'Les deux sont corrects et compris partout. Les différences portent surtout sur le <b>vocabulaire</b> (UK <i>flat</i> / US <i>apartment</i>, <i>lift</i> / <i>elevator</i>, <i>autumn</i> / <i>fall</i>), l’<b>orthographe</b> (<i>colour</i> / <i>color</i>, <i>centre</i> / <i>center</i>) et l’<b>accent</b>.',
    'Le <b>TOEIC</b> est américain mais fait entendre plusieurs accents (américain, britannique, australien, canadien). L’<b>IELTS</b> est britannique et australien d’origine, mais accepte l’orthographe américaine : l’essentiel est d’être <b>cohérente</b> dans un même texte.'
  ], [{ t: 'I live in a flat in London .', fr: 'J’habite dans un appartement à Londres.' }], [Q('Quel est le mot américain pour « lift » ?', ['elevator', 'escalator', 'flat'], 0), Q('À l’IELTS, peut-on écrire « color » ?', ['Oui, si on reste cohérente', 'Non, c’est éliminatoire'], 0)]),
  C('en-c2', 'Société', 'La politesse britannique', '☕', [
    'Les Britanniques adoucissent presque tout. Ils disent <b>sorry</b> sans arrêt (même quand on leur marche sur le pied !) et utilisent l’<b>understatement</b> : « <i>not bad</i> » peut vouloir dire « excellent », et « <i>quite good</i> » peut vouloir dire « moyen ».',
    'Pour demander quelque chose, on évite l’impératif : <i>Could you possibly…?</i>, <i>Would you mind…?</i>, <i>I was wondering if…</i>. Plus la demande est longue, plus elle est polie.'
  ], [{ t: 'Would you mind opening the window ?', fr: 'Cela vous dérangerait d’ouvrir la fenêtre ?' }], [Q('« Not bad » chez un Britannique peut signifier…', ['plutôt très bien', 'vraiment nul'], 0), Q('La formule la plus polie :', ['Open the window.', 'Could you possibly open the window?'], 1)]),
  C('en-c3', 'Société', 'Small talk et pourboire aux États-Unis', '🗽', [
    'Aux États-Unis, on parle volontiers à des inconnus : la météo, le week-end, un compliment sur un vêtement. « <i>How are you?</i> » est une salutation, pas une vraie question : on répond « <i>Good, thanks! You?</i> ».',
    'Le <b>pourboire</b> (tip) n’est pas facultatif au restaurant : on laisse en général <b>15 à 20 %</b>, car il fait partie du salaire des serveurs. Les prix affichés sont aussi souvent <b>hors taxes</b>.'
  ], [{ t: 'Good , thanks ! You ?', fr: 'Bien, merci ! Et toi ?' }], [Q('Combien laisse-t-on de pourboire au restaurant aux USA ?', ['0 %', '5 %', '15 à 20 %'], 2), Q('À « How are you? », on répond…', ['Good, thanks! You?', 'Un récit détaillé de sa journée'], 0)]),
  C('en-c4', 'Langue', 'Une langue mondiale', '🌍', [
    'L’anglais est la langue maternelle d’environ 380 millions de personnes, mais plus d’un milliard la parlent en langue seconde ou étrangère : il y a aujourd’hui plus de locuteurs non natifs que natifs.',
    'Près d’un tiers du vocabulaire anglais vient du <b>français</b>, héritage de la conquête normande de 1066 : <i>beef</i> (bœuf), <i>government</i>, <i>justice</i>… C’est un avantage énorme pour toi, à condition de te méfier des faux amis.'
  ], [{ t: 'English borrowed many words from French .', fr: 'L’anglais a emprunté beaucoup de mots au français.' }], [Q('Quel événement a fait entrer beaucoup de mots français en anglais ?', ['La conquête normande de 1066', 'La Révolution française', 'La Seconde Guerre mondiale'], 0)]),
  C('en-c5', 'Langue', 'L’accent tonique et le « schwa »', '🗣', [
    'En anglais, chaque mot a une syllabe <b>accentuée</b>, plus forte et plus longue : <b>PHO</b>tograph, pho<b>TO</b>grapher, photo<b>GRA</b>phic. Se tromper d’accent gêne plus la compréhension qu’un mauvais son.',
    'Les syllabes non accentuées se réduisent souvent à un son neutre, le <b>schwa</b> /ə/, comme le « e » de « le » : <i>banana</i> = bə-NA-nə. C’est le son le plus fréquent de l’anglais.'
  ], [{ t: 'I’m a photographer .', fr: 'Je suis photographe.' }], [Q('Où est l’accent dans « photographer » ?', ['PHO-tographer', 'pho-TO-grapher', 'photo-gra-PHER'], 1)]),
  C('en-c6', 'Littérature', 'Les expressions de Shakespeare', '🎭', [
    'Shakespeare (1564-1616) a inventé ou popularisé des centaines de mots et d’expressions encore utilisés : <i>break the ice</i> (briser la glace), <i>wild-goose chase</i> (une quête vaine), <i>heart of gold</i> (cœur d’or), <i>green-eyed monster</i> (la jalousie).',
    'À l’oral de l’IELTS, utiliser une expression idiomatique <b>bien placée</b> est valorisé ; en placer dix d’un coup sonne artificiel.'
  ], [{ t: 'She has a heart of gold .', fr: 'Elle a un cœur d’or.' }], [Q('« The green-eyed monster » désigne…', ['la jalousie', 'la colère', 'l’argent'], 0)])
];
function Q(q, opts, a) { return { q, opts, a }; }

const placement = [
  { q: 'Choisis la bonne forme : « She ___ to work every day. »', opts: ['goes', 'go', 'going', 'is go'], a: 0, lvl: 0, skill: 'writing', mark: [] },
  { q: 'Que veut dire « I’m looking for my phone » ?', opts: ['Je cherche mon téléphone', 'Je regarde mon téléphone', 'Je m’occupe de mon téléphone'], a: 0, lvl: 0, skill: 'reading', mark: ['lookfor'] },
  { q: 'Écoute : que dit-on ?', say: 'Can I have the bill, please?', opts: ['Je peux avoir l’addition, s’il vous plaît ?', 'Je peux avoir un billet ?', 'Je peux payer par carte ?'], a: 0, lvl: 0, skill: 'listening', mark: [] },
  { q: 'Complète : « I ___ to London last summer. »', opts: ['went', 'have gone', 'go', 'was go'], a: 0, lvl: 0, skill: 'writing', mark: [] },
  { q: 'Complète : « I have lived here ___ 2019. »', opts: ['since', 'for', 'ago', 'during'], a: 0, lvl: 1, skill: 'writing', mark: ['since'] },
  { q: 'Complète : « If it rains, we ___ at home. »', opts: ['will stay', 'would stay', 'stayed', 'stay will'], a: 0, lvl: 1, skill: 'writing', mark: ['ifc'] },
  { q: '« You should see a doctor » exprime…', opts: ['un conseil', 'une obligation légale', 'une interdiction'], a: 0, lvl: 1, skill: 'reading', mark: ['should'] },
  { q: 'Écoute : que dit-on ?', say: 'My flight has been delayed.', opts: ['Mon vol a du retard', 'Mon vol a été annulé', 'J’ai raté mon vol'], a: 0, lvl: 1, skill: 'listening', mark: ['delay'] },
  { q: 'Complète : « If I ___ rich, I would travel the world. »', opts: ['were', 'am', 'will be', 'have been'], a: 0, lvl: 2, skill: 'writing', mark: ['would'] },
  { q: 'Que signifie « eventually » ?', opts: ['finalement', 'éventuellement', 'évidemment'], a: 0, lvl: 2, skill: 'reading', mark: ['eventually'] },
  { q: 'Mets au passif : « They built this bridge in 1890. »', opts: ['This bridge was built in 1890.', 'This bridge has built in 1890.', 'This bridge built in 1890.'], a: 0, lvl: 2, skill: 'writing', mark: ['build'] },
  { q: 'Rapporte : She said, « I am tired. » → She said she ___ tired.', opts: ['was', 'is', 'has been', 'will be'], a: 0, lvl: 2, skill: 'writing', mark: [] },
  { q: 'Complète : « If I had known, I ___ come. »', opts: ['would have', 'would', 'will have', 'had'], a: 0, lvl: 3, skill: 'writing', mark: ['wish'] },
  { q: '« He can’t have forgotten » signifie…', opts: ['Il est impossible qu’il ait oublié', 'Il ne peut pas oublier', 'Il n’a pas le droit d’oublier'], a: 0, lvl: 3, skill: 'reading', mark: ['cantve'] },
  { q: 'Complète : « I have a friend ___ sister is a singer. »', opts: ['whose', 'who', 'which', 'whom'], a: 0, lvl: 3, skill: 'writing', mark: ['whose'] },
  { q: 'Écoute : que dit-on ?', say: 'The benefits clearly outweigh the drawbacks.', opts: ['Les avantages l’emportent nettement sur les inconvénients', 'Les avantages sont moins nombreux que les inconvénients', 'Il n’y a aucun inconvénient'], a: 0, lvl: 3, skill: 'listening', mark: ['outweigh'] }
];
export const placementLevels = ['A2', 'B1', 'B2', 'C1'];

export default { code: 'en', vocab, units, scenes, travel, culture, placement, placementLevels };
