// Cours expliqués — anglais (niveau B1 → B2, TOEIC, IELTS).
const S = (h, p) => ({ h, p });
export const course = {
  'en-b1': {
    goal: 'choisir sans hésiter entre le prétérit (I went) et le present perfect (I have gone), le point de grammaire n°1 des Français.',
    steps: [
      S('Le piège du français', '<p>En français, « je suis allée » sert pour tout. En anglais, il y a deux temps, et le choix ne dépend pas de « quand » mais du <b>lien avec maintenant</b>.</p>'),
      S('Le prétérit : un passé coupé du présent', '<p>On l’utilise quand l’action est <b>terminée et située</b> dans le temps (ou évidente) : <i>yesterday, last year, in 2020, two days ago, when I was a child</i>.</p><p>I <b>went</b> to Seoul <b>last year</b>. · She <b>called</b> me <b>an hour ago</b>.</p><p>Règle simple : s’il y a une date ou un moment passé précis → prétérit.</p>'),
      S('Le present perfect : have + participe passé', '<p>Il relie le passé au présent. Trois cas :</p><p>1. <b>Expérience</b> (sans date) : I <b>have been</b> to Seoul twice. Have you <b>ever</b> eaten kimchi?</p><p>2. <b>Résultat visible maintenant</b> : I’<b>ve lost</b> my keys (je ne les ai toujours pas).</p><p>3. <b>Durée qui continue</b> : I <b>have lived</b> here <b>for</b> five years (j’y habite toujours).</p>'),
      S('« Depuis » : for, since, et surtout PAS le présent', '<p>Le français dit « j’habite ici depuis 5 ans » (présent). L’anglais exige le present perfect : I <b>have lived</b> here… ✓ (I live here since… ✗).</p><p>• <b>for</b> + une durée : for ten years, for two weeks.</p><p>• <b>since</b> + un point de départ : since 2020, since Monday, since I was a child.</p><p>Et <b>ago</b> (« il y a ») va toujours avec le prétérit : I met him two years <b>ago</b>.</p>')
    ],
    ex: [['I have known her for ten years.', '', 'Je la connais depuis dix ans.', 'Durée qui continue → present perfect + for.'], ['I met her ten years ago.', '', 'Je l’ai rencontrée il y a dix ans.', 'Moment passé précis (ago) → prétérit.'], ['Have you finished yet?', '', 'Tu as déjà fini ?', '<b>yet</b> dans les questions et négations ; <b>already</b> dans l’affirmatif.']],
    traps: ['« I live here since 2020 » ✗ → « I have lived here since 2020 » ✓.', 'Jamais de present perfect avec une date : « I have seen him yesterday » ✗.', '<b>been</b> (aller et revenu) ≠ <b>gone</b> (parti, pas encore revenu) : She has gone to Paris = elle y est en ce moment.'],
    check: [['« Je suis allée au Japon l’année dernière » :', ['I have been to Japan last year.', 'I went to Japan last year.'], 1, 'Date précise (last year) → prétérit.'], ['Complète : « We have been friends ___ 2015. »', ['for', 'since', 'ago'], 1, 'Point de départ → since.'], ['« J’apprends l’anglais depuis 3 ans » :', ['I learn English since 3 years.', 'I have been learning English for 3 years.'], 1, 'Durée qui continue → present perfect + for.']]
  },
  'en-b2': {
    goal: 'choisir le bon futur selon que tu décides maintenant, que c’est déjà prévu ou que c’est un rendez-vous.',
    steps: [
      S('Pas un seul futur, mais trois', '<p>L’anglais n’a pas de « futur » unique : on choisit selon <b>quand la décision a été prise</b>.</p>'),
      S('will : décision sur le moment, prédiction', '<p>• Décision spontanée : <i>The phone is ringing. — I’<b>ll</b> get it!</i></p><p>• Promesse, offre : <i>I’<b>ll</b> help you.</i></p><p>• Prédiction basée sur une opinion : <i>I think it <b>will</b> rain.</i></p>'),
      S('be going to : c’est décidé, ou c’est évident', '<p>• Intention déjà prise : <i>I’m <b>going to</b> study in Korea next year</i> (j’ai déjà décidé).</p><p>• Évidence visible : <i>Look at those clouds! It’s <b>going to</b> rain.</i></p>'),
      S('Le présent continu : c’est dans l’agenda', '<p>Pour un rendez-vous fixé avec d’autres personnes : <i>I’<b>m meeting</b> Jin tonight. We’<b>re flying</b> to Tokyo on Friday.</i></p><p>Astuce : si tu pourrais l’écrire dans ton agenda → présent continu.</p>')
    ],
    ex: [['I’ll call you back.', '', 'Je te rappelle.', 'Décision/promesse sur le moment → will.'], ['I’m going to learn Japanese.', '', 'Je vais apprendre le japonais.', 'Projet déjà décidé → going to.'], ['I’m having dinner with my parents on Sunday.', '', 'Je dîne avec mes parents dimanche.', 'Rendez-vous fixé → présent continu.']],
    traps: ['Après <b>when, if, as soon as</b>, pas de will : « When I arrive, I’ll call you » (et non « when I will arrive »).', '« I go to the cinema tonight » ✗ → « I’m going to the cinema tonight » ✓.'],
    check: [['Ton ami a soif. Tu proposes spontanément :', ['I’m going to get you some water.', 'I’ll get you some water.'], 1, 'Décision sur le moment → will.'], ['C’est réservé depuis un mois :', ['I’ll fly to Seoul on Monday.', 'I’m flying to Seoul on Monday.'], 1, 'Rendez-vous fixé → présent continu.'], ['Complète : « When she ___, we’ll start. »', ['will arrive', 'arrives'], 1, 'Pas de will après when.']]
  },
  'en-b3': {
    goal: 'faire des hypothèses avec « if » : vérités générales, possibilités réelles et situations imaginaires.',
    steps: [
      S('Le principe : deux parties', '<p>Une phrase conditionnelle a une partie <b>if</b> (la condition) et une partie <b>résultat</b>. On choisit les temps selon que la situation est vraie, possible ou imaginaire.</p>'),
      S('Conditionnel 0 : toujours vrai', '<p>If + présent, présent : <i>If you heat ice, it <b>melts</b>.</i> On pourrait remplacer « if » par « when ».</p>'),
      S('Conditionnel 1 : possible, réel', '<p>If + <b>présent</b>, <b>will</b> + verbe : <i>If it <b>rains</b>, we <b>will stay</b> at home.</i></p><p>⚠️ Jamais de will après if : If it will rain ✗.</p>'),
      S('Conditionnel 2 : imaginaire', '<p>If + <b>prétérit</b>, <b>would</b> + verbe : <i>If I <b>were</b> rich, I <b>would live</b> abroad.</i> (Je ne suis pas riche.)</p><p>Avec « be », on utilise <b>were</b> pour toutes les personnes dans un registre soigné : If I were you… (à ta place…).</p><p><b>unless</b> = if… not : <i>I won’t go <b>unless</b> you come.</i></p>')
    ],
    ex: [['If I were you, I would accept.', '', 'À ta place, j’accepterais.', 'Conditionnel 2 pour donner un conseil.'], ['If you study, you will pass.', '', 'Si tu étudies, tu réussiras.', 'Possible → présent + will.'], ['Unless you hurry, you’ll miss the bus.', '', 'Si tu ne te dépêches pas, tu vas rater le bus.', 'unless = if not.']],
    traps: ['« If I would have money » ✗ : jamais de would dans la partie if.', 'Les Français traduisent « si j’avais » par « if I would have » : c’est « if I had ».'],
    check: [['Complète : « If I ___ time, I would help you. »', ['have', 'had', 'would have'], 1, 'Imaginaire → prétérit.'], ['Complète : « If she calls, I ___ tell her. »', ['will', 'would', 'am'], 0, 'Possible → will.'], ['« Unless you come » =', ['If you come', 'If you don’t come'], 1, 'unless = if not.']]
  },
  'en-b4': {
    goal: 'donner un conseil, exprimer une obligation ou une possibilité avec les modaux (should, must, have to, might).',
    steps: [
      S('La règle d’or des modaux', '<p>Modal + <b>base verbale</b>. Pas de « to », pas de « -s » à la 3e personne, pas de do pour les questions : <i>She <b>should go</b>. <b>Should</b> I <b>go</b>?</i></p>'),
      S('Conseil : should', '<p><i>You <b>should</b> get some rest</i> (tu devrais te reposer). Négatif : <i>shouldn’t</i>.</p>'),
      S('Obligation : must ou have to ?', '<p>• <b>must</b> : obligation que <b>je ressens</b>, ou règlement écrit : <i>I must call my mum.</i></p><p>• <b>have to</b> : obligation <b>extérieure</b> (travail, loi) : <i>I have to work on Saturday.</i></p><p>Au négatif, attention, le sens change complètement :</p><p>• <b>mustn’t</b> = interdiction (tu ne dois pas !)</p><p>• <b>don’t have to</b> = pas obligé (ce n’est pas nécessaire).</p>'),
      S('Possibilité : might, may, could', '<p><i>It <b>might</b> rain</i> (il pourrait pleuvoir, ~50 %). <i>May</i> est un peu plus formel. <b>be allowed to</b> = avoir le droit de.</p>')
    ],
    ex: [['You don’t have to come.', '', 'Tu n’es pas obligée de venir.', 'Absence d’obligation.'], ['You mustn’t tell anyone.', '', 'Tu ne dois le dire à personne.', 'Interdiction.'], ['She might be late.', '', 'Elle sera peut-être en retard.', 'Possibilité.']],
    traps: ['« She musts » ✗ / « You should to go » ✗.', '<b>advice</b> est indénombrable : « a piece of advice », jamais « an advice ».'],
    check: [['« Tu n’es pas obligée de payer » :', ['You mustn’t pay.', 'You don’t have to pay.'], 1, 'don’t have to = pas nécessaire.'], ['Complète : « You ___ see a doctor. » (conseil)', ['should', 'should to', 'shoulds'], 0, 'Modal + base verbale.'], ['« It might snow » signifie…', ['Il va neiger, c’est sûr', 'Il pourrait neiger'], 1, 'might = possibilité.']]
  },
  'en-b5': {
    goal: 'comprendre et utiliser les phrasal verbs les plus fréquents, partout dans les séries et au TOEIC.',
    steps: [
      S('Verbe + petite particule = nouveau sens', '<p>Un phrasal verb associe un verbe simple et une particule (up, out, on, off, down, after…). Le sens est souvent <b>imprévisible</b> : on les apprend comme des mots à part.</p><p>look (regarder) · look <b>for</b> (chercher) · look <b>after</b> (s’occuper de) · look <b>up</b> (chercher dans un dictionnaire).</p>'),
      S('Quand la particule a un sens', '<p>Parfois elle aide : <b>up</b> = vers le haut ou complètement (get up, eat up), <b>out</b> = vers l’extérieur ou jusqu’au bout (find out, run out), <b>on</b> = continuer (carry on, go on).</p>'),
      S('Séparables ou pas ?', '<p>Certains se séparent : <i>turn down the offer</i> = <i>turn the offer down</i>. Avec un <b>pronom</b>, on le place obligatoirement au milieu : <i>turn <b>it</b> down</i> ✓ (turn down it ✗).</p>')
    ],
    ex: [['I gave up smoking.', '', 'J’ai arrêté de fumer.', 'give up + -ing.'], ['We’ve run out of milk.', '', 'On n’a plus de lait.', 'run out of + nom.'], ['She turned it down.', '', 'Elle l’a refusé.', 'Pronom au milieu.']],
    traps: ['« Find out » = découvrir une information, pas « trouver dehors ».', 'Ne traduis pas mot à mot : apprends chaque phrasal verb dans une phrase.'],
    check: [['« Je cherche mes clés » :', ['I’m looking after my keys.', 'I’m looking for my keys.'], 1, 'look for = chercher.'], ['« Continue ! » :', ['Carry on!', 'Give up!'], 0, 'carry on = continuer.'], ['Avec un pronom :', ['turn down it', 'turn it down'], 1, 'Pronom entre le verbe et la particule.']]
  },
  'en-b6': {
    goal: 'relier tes idées avec les bons connecteurs, indispensable pour les rédactions du TOEIC et de l’IELTS.',
    steps: [
      S('Pourquoi c’est noté', '<p>À l’IELTS, la « coherence and cohesion » compte pour <b>un quart</b> de la note d’écrit. Savoir relier ses idées change tout.</p>'),
      S('Opposer : la place compte', '<p>• <b>However</b> : en début de phrase, suivi d’une virgule. <i>It’s expensive. <b>However</b>, it’s worth it.</i></p><p>• <b>Although</b> + sujet + verbe : <i><b>Although</b> it was late, we kept working.</i></p><p>• <b>Despite</b> + nom ou -ing (jamais une phrase complète) : <i><b>Despite</b> the rain</i> / <i>despite being tired</i>.</p><p>• <b>Whereas</b> : comparer deux choses : <i>I love tea, <b>whereas</b> she prefers coffee.</i></p>'),
      S('Ajouter et conclure', '<p>Ajout : <b>moreover</b>, furthermore, in addition. Conséquence : <b>therefore</b>, as a result. Temps : <b>meanwhile</b> (pendant ce temps).</p>')
    ],
    ex: [['Despite the rain, the concert was great.', '', 'Malgré la pluie, le concert était génial.', 'despite + nom.'], ['Although it was raining, we went out.', '', 'Bien qu’il pleuve, nous sommes sortis.', 'although + phrase complète.'], ['She was ill; therefore, she stayed home.', '', 'Elle était malade ; elle est donc restée chez elle.', 'therefore = conséquence.']],
    traps: ['« Despite it was raining » ✗ → « Although it was raining » ou « Despite the rain » ✓.', 'N’empile pas les connecteurs : un bon par phrase suffit.'],
    check: [['Complète : « ___ the traffic, we arrived on time. »', ['Although', 'Despite'], 1, 'Suivi d’un nom → despite.'], ['Complète : « ___ she was tired, she finished. »', ['Although', 'Despite'], 0, 'Suivi d’une phrase → although.'], ['Pour dire « par conséquent » :', ['however', 'therefore', 'whereas'], 1, 'therefore.']]
  },
  'en-c1': {
    goal: 'exprimer un regret et imaginer un passé différent (3e conditionnel, I wish, if only).',
    steps: [
      S('Le 3e conditionnel : refaire le passé', '<p>If + <b>past perfect</b> (had + participe), <b>would have</b> + participe.</p><p><i>If I <b>had known</b>, I <b>would have come</b>.</i> = Si j’avais su, je serais venue. (Je ne savais pas, je ne suis pas venue.)</p><p>À l’oral : <i>I would’ve</i>, souvent prononcé « wood-uv ».</p>'),
      S('I wish + prétérit : regret sur le présent', '<p><i>I wish I <b>had</b> more time</i> = j’aimerais avoir plus de temps (je n’en ai pas). <i>I wish I <b>could</b> speak Korean.</i></p>'),
      S('I wish + past perfect : regret sur le passé', '<p><i>I wish I <b>had studied</b> more</i> = je regrette de ne pas avoir plus étudié. <b>If only</b> est encore plus fort : <i>If only I hadn’t missed the train!</i></p>')
    ],
    ex: [['If I had left earlier, I wouldn’t have missed the train.', '', 'Si j’étais partie plus tôt, je n’aurais pas raté le train.', '3e conditionnel.'], ['I wish I were taller.', '', 'J’aimerais être plus grande.', 'Regret présent → prétérit.'], ['If only you had told me!', '', 'Si seulement tu me l’avais dit !', 'Regret passé, très fort.']],
    traps: ['« If I would have known » ✗ → « If I had known » ✓.', '<b>chance</b> = occasion ou probabilité ; la « chance » française = <b>luck</b> (good luck!).'],
    check: [['« Si j’avais su » :', ['If I would know', 'If I had known'], 1, 'Past perfect après if.'], ['« J’aimerais avoir une voiture » (je n’en ai pas) :', ['I wish I have a car.', 'I wish I had a car.'], 1, 'Regret présent → prétérit.'], ['« Bonne chance ! » :', ['Good chance!', 'Good luck!'], 1, 'luck = la chance.']]
  },
  'en-c2': {
    goal: 'utiliser la voix passive, omniprésente dans les textes du TOEIC, la presse et les écrits académiques.',
    steps: [
      S('Mettre l’objet en avant', '<p>Actif : <i>Sejong <b>invented</b> hangul.</i> Passif : <i>Hangul <b>was invented</b> by Sejong.</i> On utilise le passif quand ce qui compte est l’<b>action ou l’objet</b>, pas l’auteur.</p>'),
      S('La formule : be + participe passé', '<p>On conjugue <b>be</b> au temps voulu, et on garde le participe :</p><table class="tbl"><tr><td>présent</td><td>is made</td></tr><tr><td>prétérit</td><td>was made</td></tr><tr><td>present perfect</td><td>has been made</td></tr><tr><td>en cours</td><td>is being made</td></tr><tr><td>modal</td><td>can be made</td></tr></table>'),
      S('Avec ou sans « by »', '<p>On cite l’auteur avec <b>by</b> seulement s’il apporte une information : <i>The album was released in 2023</i> (inutile de dire « by the label »).</p><p>Tournure très anglaise : <i>She <b>was given</b> a prize</i> (= on lui a donné un prix). Le français utilise « on ».</p>')
    ],
    ex: [['The meeting has been cancelled.', '', 'La réunion a été annulée.', 'Present perfect passif, typique des e-mails.'], ['English is spoken all over the world.', '', 'L’anglais est parlé partout dans le monde.', '« On parle anglais partout ».'], ['The bridge is being repaired.', '', 'Le pont est en réparation.', 'Passif en cours.']],
    traps: ['« On m’a dit » → <i>I was told</i> (et pas « It was told to me »).', 'Les participes irréguliers sont indispensables : built, made, given, written, known…'],
    check: [['Passif de « They make cars here » :', ['Cars are made here.', 'Cars make here.', 'Cars were make here.'], 0, 'be + participe.'], ['« On lui a offert un cadeau » :', ['She was given a present.', 'It was given her a present.'], 0, 'Tournure passive avec la personne en sujet.'], ['« The film ___ in 2020. » (sortir)', ['released', 'was released'], 1, 'Le film ne sort pas lui-même : passif.']]
  },
  'en-c3': {
    goal: 'rapporter ce que quelqu’un a dit ou demandé, en changeant correctement les temps.',
    steps: [
      S('Le principe : reculer d’un temps', '<p>Quand le verbe d’introduction est au passé (said, told…), on <b>recule</b> les temps :</p><table class="tbl"><tr><td>am / is</td><td>→ was</td></tr><tr><td>present simple</td><td>→ past simple</td></tr><tr><td>past / present perfect</td><td>→ past perfect</td></tr><tr><td>will</td><td>→ would</td></tr><tr><td>can</td><td>→ could</td></tr></table><p>« I <b>am</b> tired » → She said she <b>was</b> tired.</p>'),
      S('say ou tell ?', '<p><b>tell</b> + personne : <i>She <b>told me</b> she was tired.</i> <b>say</b> sans personne (ou « say to ») : <i>She <b>said</b> she was tired.</i></p>'),
      S('Les questions rapportées', '<p>Pas d’inversion, pas de do : « Where do you live? » → They asked me <b>where I lived</b>. Question oui/non → <b>if</b> : He asked <b>if</b> I was ready.</p>'),
      S('Les verbes qui résument', '<p>Plus élégant qu’un simple « said » : <b>promise</b> (to do), <b>warn</b>, <b>suggest</b> (+ -ing), <b>deny</b> (+ -ing), <b>admit</b> (+ -ing), <b>claim</b>.</p><p>He <b>denied taking</b> the money.</p>')
    ],
    ex: [['He told me he would call.', '', 'Il m’a dit qu’il appellerait.', 'will → would ; tell + personne.'], ['She asked if I was free.', '', 'Elle m’a demandé si j’étais libre.', 'Question oui/non → if.'], ['He suggested going to the beach.', '', 'Il a proposé d’aller à la plage.', 'suggest + -ing.']],
    traps: ['« She said me » ✗ → « She told me » ✓.', '« He asked where did I live » ✗ → « where I lived » ✓.'],
    check: [['« I can swim » → He said he ___ swim.', ['can', 'could', 'will'], 1, 'can → could.'], ['Complète : « She ___ me the truth. »', ['said', 'told'], 1, 'tell + personne.'], ['« Are you ready? » → He asked ___', ['if I was ready.', 'was I ready.'], 0, 'if + ordre normal.']]
  },
  'en-c4': {
    goal: 'construire des phrases riches avec who, which, that, whose et where.',
    steps: [
      S('Choisir le bon pronom', '<p>• <b>who</b> : personnes. • <b>which</b> : choses, animaux. • <b>that</b> : personnes ou choses (relatives essentielles, très courant à l’oral). • <b>whose</b> : possession (« dont le/la »). • <b>where</b> : lieu.</p>'),
      S('Relative essentielle ou non ?', '<p>• <b>Essentielle</b> (sans virgules) : elle identifie de qui on parle. <i>The woman <b>who/that</b> lives next door is a doctor.</i></p><p>• <b>Non essentielle</b> (entre virgules) : une info en plus. <i>My sister, <b>who</b> lives in Lyon, is a doctor.</i> Ici, <b>that est interdit</b>.</p>'),
      S('Le pronom qu’on peut supprimer', '<p>Quand le pronom est <b>complément</b>, on l’enlève souvent : <i>The book (that) you lent me is great.</i> C’est très naturel à l’oral.</p>')
    ],
    ex: [['I have a friend whose brother is an actor.', '', 'J’ai un ami dont le frère est acteur.', 'whose = possession.'], ['This is the café where we met.', '', 'C’est le café où nous nous sommes rencontrés.', 'where = lieu.'], ['The film we saw was amazing.', '', 'Le film que nous avons vu était génial.', 'Pronom complément supprimé.']],
    traps: ['« The man which » ✗ → « The man who » ✓.', 'Pas de that après une virgule : « Paris, that is… » ✗ → « Paris, which is… » ✓.'],
    check: [['« La fille dont le père est médecin » :', ['the girl whose father is a doctor', 'the girl who father is a doctor'], 0, 'Possession → whose.'], ['Complète : « My phone, ___ is new, is broken. »', ['that', 'which'], 1, 'Après une virgule → which.'], ['Complète : « The town ___ I grew up » :', ['where', 'which'], 0, 'Lieu → where.']]
  },
  'en-c5': {
    goal: 'exprimer une déduction, au présent comme au passé (must be, can’t be, must have been…).',
    steps: [
      S('Les modaux de certitude', '<p>Les mêmes modaux servent à dire à quel point on est <b>sûre</b> :</p><p>• <b>must</b> : j’en suis presque certaine (oui). • <b>might / may / could</b> : c’est possible. • <b>can’t</b> : c’est impossible (non).</p><p><i>The lights are on. She <b>must be</b> at home.</i></p>'),
      S('Au passé : modal + have + participe', '<p><i>He’s not here. He <b>must have left</b>.</i> (Il a dû partir.)</p><p><i>She <b>can’t have forgotten</b>!</i> (Impossible qu’elle ait oublié.)</p><p><i>They <b>might have missed</b> the bus.</i> (Ils ont peut-être raté le bus.)</p>'),
      S('Le piège de « mustn’t »', '<p>Pour une déduction négative, on n’utilise pas <b>mustn’t</b> (qui veut dire « interdit ») mais <b>can’t</b> : <i>He can’t be serious!</i> (Il ne peut pas être sérieux !)</p>')
    ],
    ex: [['You must be exhausted.', '', 'Tu dois être épuisée.', 'Déduction présente.'], ['She must have been really happy.', '', 'Elle a dû être vraiment contente.', 'Déduction passée.'], ['That can’t be true!', '', 'Ça ne peut pas être vrai !', 'Impossibilité → can’t.']],
    traps: ['« He mustn’t be at home » ne veut pas dire « il ne doit pas être chez lui » (déduction) → « He can’t be at home ».', 'Après le modal, toujours <b>have</b>, jamais « has » : She must have.'],
    check: [['Ses clés ne sont plus là. Il est sûrement parti :', ['He must have left.', 'He must leave.'], 0, 'Déduction passée.'], ['« Impossible qu’elle ait dit ça » :', ['She mustn’t have said that.', 'She can’t have said that.'], 1, 'Impossibilité → can’t have.'], ['« Ils ont peut-être oublié » :', ['They might have forgotten.', 'They might forgot.'], 0, 'might + have + participe.']]
  },
  'en-c6': {
    goal: 'éviter les faux amis qui piègent les francophones au TOEIC et à l’IELTS.',
    steps: [
      S('Des mots trompeurs', '<p>Près d’un tiers du vocabulaire anglais vient du français. C’est un avantage… sauf pour les <b>faux amis</b> : des mots qui se ressemblent mais n’ont pas le même sens. Les examens les utilisent exprès.</p>'),
      S('Les plus dangereux', '<table class="tbl"><tr><th>Anglais</th><th>veut dire</th><th>et pas</th></tr><tr><td>actually</td><td>en fait</td><td>actuellement (= currently)</td></tr><tr><td>eventually</td><td>finalement</td><td>éventuellement (= possibly)</td></tr><tr><td>library</td><td>bibliothèque</td><td>librairie (= bookshop)</td></tr><tr><td>sensible</td><td>raisonnable</td><td>sensible (= sensitive)</td></tr><tr><td>sympathetic</td><td>compatissant</td><td>sympathique (= nice, friendly)</td></tr><tr><td>agenda</td><td>ordre du jour</td><td>agenda (= diary, planner)</td></tr></table>'),
      S('La stratégie', '<p>Quand un mot ressemble trop au français, <b>vérifie</b>. Note tes faux amis dans tes favoris : l’app te les fera réviser.</p>')
    ],
    ex: [['Actually, I don’t agree.', '', 'En fait, je ne suis pas d’accord.', 'actually = en fait.'], ['He is currently in Tokyo.', '', 'Il est actuellement à Tokyo.', 'currently = actuellement.'], ['That’s a sensible decision.', '', 'C’est une décision raisonnable.', 'sensible = raisonnable.']],
    traps: ['« I’m very sensible » = « je suis très raisonnable », pas « très sensible ».', '« Eventually » n’exprime jamais un doute.'],
    check: [['« Je vais à la librairie » :', ['I’m going to the library.', 'I’m going to the bookshop.'], 1, 'librairie = bookshop.'], ['« Actuellement, je vis à Lyon » :', ['Actually, I live in Lyon.', 'Currently, I live in Lyon.'], 1, 'actuellement = currently.'], ['« She’s very sympathetic » signifie…', ['Elle est très sympa', 'Elle est très compatissante'], 1, 'sympathetic = compatissant.']]
  },
  'en-t1': {
    goal: 'comprendre et écrire un e-mail professionnel, et suivre une réunion : le cœur du TOEIC.',
    steps: [
      S('Le TOEIC en deux mots', '<p>Le TOEIC Listening & Reading teste l’anglais <b>du monde du travail</b> : 200 questions à choix multiples en 2 h, score de 10 à 990. Les e-mails et réunions y sont partout (parties 3, 6 et 7).</p>'),
      S('La structure d’un e-mail', '<p>1. <b>Salutation</b> : Dear Mr Kim, / Dear Ms Lee, (Hi Jin, entre collègues).</p><p>2. <b>But</b> : I am writing to confirm… / regarding…</p><p>3. <b>Contenu</b> : Please find attached… / Could you…?</p><p>4. <b>Clôture</b> : I look forward to hearing from you. / Best regards,</p>'),
      S('Le vocabulaire des réunions', '<p><b>schedule</b> (planifier) · <b>postpone</b> (reporter) · <b>cancel</b> (annuler) · <b>agenda</b> (ordre du jour) · <b>deadline</b> (date limite) · <b>forward</b> (transférer).</p><p>Le passif est très fréquent : <i>The meeting <b>has been postponed</b>.</i></p>')
    ],
    ex: [['I look forward to hearing from you.', '', 'Dans l’attente de votre réponse.', 'look forward to + -ing !'], ['Please find attached the report.', '', 'Veuillez trouver ci-joint le rapport.', 'Formule figée.'], ['The meeting has been moved to 3 p.m.', '', 'La réunion a été déplacée à 15 h.', 'Passif + present perfect.']],
    traps: ['« I look forward to hear » ✗ → « to hearing » ✓ (ici « to » est une préposition).', '« Ms » s’utilise pour toutes les femmes, mariées ou non.'],
    check: [['Clôture correcte :', ['I look forward to hear from you.', 'I look forward to hearing from you.'], 1, 'to + -ing.'], ['« Reporter une réunion » :', ['postpone a meeting', 'report a meeting'], 0, 'report = rapporter, faire un rapport.'], ['« Agenda » en anglais pro signifie…', ['l’ordre du jour', 'le carnet de rendez-vous'], 0, 'Faux ami.']]
  },
  'en-t2': {
    goal: 'gérer un voyage d’affaires : vols, réservations, retards, notes de frais.',
    steps: [
      S('Les annonces : écouter l’essentiel', '<p>Au TOEIC (parties 3 et 4), on entend souvent des annonces d’aéroport ou d’hôtel. Lis les questions <b>avant</b> l’écoute pour savoir quoi chercher : une heure, une porte, une raison.</p>'),
      S('Le vocabulaire clé', '<p><b>booking / reservation</b> · <b>flight</b> · <b>delay</b> (retard) · <b>cancel</b> · <b>boarding pass</b> · <b>gate</b> (porte) · <b>luggage</b> (indénombrable) · <b>receipt</b> (reçu) · <b>reimburse</b> (rembourser) · <b>expenses</b> (frais).</p>'),
      S('Les tournures qui reviennent', '<p><i>My flight <b>has been delayed by</b> two hours.</i> · <i>I’d like to <b>confirm</b> my booking.</i> · <i>Keep your receipts <b>so that</b> we can reimburse you.</i></p>')
    ],
    ex: [['Flight BA 304 has been cancelled.', '', 'Le vol BA 304 a été annulé.', 'Passif typique des annonces.'], ['Could I change my booking?', '', 'Pourrais-je modifier ma réservation ?', 'Demande polie.'], ['Please submit your expenses by Friday.', '', 'Merci de déposer vos notes de frais avant vendredi.', 'by = au plus tard.']],
    traps: ['« luggages » ✗ : luggage, comme baggage et information, n’a pas de pluriel.', '<b>by</b> Friday = au plus tard vendredi ; <b>until</b> Friday = jusqu’à vendredi.'],
    check: [['« Mon vol a été retardé » :', ['My flight has been delayed.', 'My flight has delayed.'], 0, 'Passif.'], ['Complète : « Send it ___ Monday. » (au plus tard)', ['until', 'by'], 1, 'by = date limite.'], ['Pluriel de « luggage » :', ['luggages', 'pieces of luggage'], 1, 'Indénombrable.']]
  },
  'en-t3': {
    goal: 'parler recrutement, carrière et formation, un thème très présent au TOEIC.',
    steps: [
      S('Le parcours d’une candidature', '<p>A company <b>advertises a position</b> → an <b>applicant applies for</b> the job and sends a <b>résumé</b> (US) / <b>CV</b> (UK) → <b>interview</b> → the company <b>hires</b> them.</p>'),
      S('La carrière', '<p><b>be promoted</b> (être promu) · <b>a raise</b> (US) / <b>a pay rise</b> (UK) = une augmentation · <b>training</b> (formation, indénombrable) · <b>resign</b> (démissionner) · <b>retire</b> (prendre sa retraite) · <b>fire</b> (licencier).</p>'),
      S('Attention aux prépositions', '<p>apply <b>for</b> a job · apply <b>to</b> a company · be responsible <b>for</b> · in charge <b>of</b> · experience <b>in</b>.</p><p>Au TOEIC partie 5, beaucoup de questions portent justement sur ces prépositions.</p>')
    ],
    ex: [['She applied for the position last week.', '', 'Elle a postulé au poste la semaine dernière.', 'apply for.'], ['He was promoted to sales manager.', '', 'Il a été promu responsable des ventes.', 'be promoted to.'], ['All new staff receive training.', '', 'Tout le nouveau personnel reçoit une formation.', 'training sans « a ».']],
    traps: ['« a training » ✗ → « a training course » ou « training ».', '<b>resign</b> = démissionner ; <b>retire</b> = partir à la retraite.'],
    check: [['Complète : « She is in charge ___ the team. »', ['of', 'for', 'in'], 0, 'in charge of.'], ['« Démissionner » :', ['retire', 'resign'], 1, 'resign.'], ['Complète : « I’m applying ___ this job. »', ['to', 'for'], 1, 'apply for a job.']]
  },
  'en-t4': {
    goal: 'parler de chiffres, de ventes et de finances sans erreur sur les prépositions.',
    steps: [
      S('Les mots de l’argent', '<p><b>revenue</b> (chiffre d’affaires) · <b>profit</b> (bénéfice) · <b>loss</b> (perte) · <b>invoice</b> (facture) · <b>budget</b> · <b>discount</b> (remise) · <b>customer</b> (client) · <b>supplier</b> (fournisseur).</p>'),
      S('Augmenter et baisser', '<p>Verbes : <b>increase, rise, grow</b> ↗ / <b>decrease, fall, drop</b> ↘. Noms : <i>an increase, a fall</i>.</p><p>La préposition fait toute la différence :</p><p>• increase <b>by</b> 10 % = augmenter <b>de</b> 10 %.</p><p>• increase <b>to</b> 10 % = augmenter <b>jusqu’à</b> 10 %.</p><p>• an increase <b>in</b> sales = une hausse <b>des</b> ventes.</p>'),
      S('Lire les nombres', '<p>1,500 = <b>one thousand five hundred</b> (la virgule anglaise = notre espace). 3.5 = <b>three point five</b>. 25% = <b>twenty-five percent</b>.</p>')
    ],
    ex: [['Sales rose by 15% last quarter.', '', 'Les ventes ont augmenté de 15 % au dernier trimestre.', 'by = de (écart).'], ['There was a sharp increase in profits.', '', 'Il y a eu une forte hausse des bénéfices.', 'increase in + nom.'], ['The invoice is due within 30 days.', '', 'La facture est à payer sous 30 jours.', 'within = dans un délai de.']],
    traps: ['En anglais, la virgule sépare les milliers et le point les décimales : 2,000.50.', '« benefit » = avantage ; « bénéfice » financier = <b>profit</b>.'],
    check: [['« Les prix ont augmenté de 5 % » :', ['Prices increased by 5%.', 'Prices increased of 5%.'], 0, 'by = de.'], ['« Bénéfice » (comptable) :', ['benefit', 'profit'], 1, 'Faux ami.'], ['Comment lit-on 2.5 ?', ['two comma five', 'two point five'], 1, 'Point décimal.']]
  },
  'en-i1': {
    goal: 'décrire un graphique ou un tableau en 150 mots, comme dans l’IELTS Academic Writing Task 1.',
    steps: [
      S('L’IELTS en deux mots', '<p>L’IELTS évalue 4 compétences (Listening, Reading, Writing, Speaking), notées en <b>bands de 0 à 9</b>. Il existe en version <b>Academic</b> (études) et <b>General Training</b> (immigration, travail). La Task 1 Academic demande de décrire un graphique en <b>20 minutes</b>, au moins 150 mots.</p>'),
      S('La structure en 4 paragraphes', '<p>1. <b>Introduction</b> : reformule le sujet (ne le recopie pas). <i>The graph shows…</i></p><p>2. <b>Overview</b> : les 2 tendances principales, sans chiffres. <i>Overall, …</i> C’est le paragraphe le plus important !</p><p>3-4. <b>Détails</b> : les chiffres clés, avec comparaisons.</p>'),
      S('Le vocabulaire des tendances', '<p>↗ rise, increase, grow · ↘ fall, decrease, drop · ⤴ peak (at) · ↔ remain stable · 〰 fluctuate.</p><p>Avec des adverbes : <i>rose <b>sharply</b></i> (fortement), <i><b>steadily</b></i> (régulièrement), <i><b>slightly</b></i> (légèrement), <i><b>dramatically</b></i>.</p>'),
      S('Pas d’opinion !', '<p>La Task 1 est <b>descriptive</b> : pas d’avis personnel, pas d’explication des causes. Décris seulement ce que tu vois.</p>')
    ],
    ex: [['Overall, car use increased while bus use declined.', '', 'Dans l’ensemble, l’usage de la voiture a augmenté tandis que celui du bus a baissé.', 'Un bon overview : deux tendances, pas de chiffres.'], ['The figure peaked at 45% in 2010.', '', 'Le chiffre a atteint un pic de 45 % en 2010.', 'peak at.'], ['Sales rose steadily from 2015 to 2020.', '', 'Les ventes ont augmenté régulièrement de 2015 à 2020.', 'from… to…']],
    traps: ['Oublier l’overview fait plafonner la note.', 'Ne recopie pas l’énoncé : reformule (shows → illustrates, the number of → how many).'],
    check: [['Le paragraphe le plus important de la Task 1 :', ['L’overview (tendances générales)', 'La conclusion avec ton avis'], 0, 'L’overview.'], ['« Augmenter fortement » :', ['rise sharply', 'rise slightly'], 0, 'sharply = fortement.'], ['Peut-on donner son opinion dans la Task 1 ?', ['Oui', 'Non'], 1, 'C’est descriptif.']]
  },
  'en-i2': {
    goal: 'écrire un essai argumenté de 250 mots (IELTS Writing Task 2) avec une position claire.',
    steps: [
      S('Ce que veut l’examinateur', '<p>40 minutes, au moins 250 mots. Quatre critères, à parts égales : répondre à la question (<b>Task Response</b>), la structure (<b>Coherence</b>), le vocabulaire (<b>Lexical Resource</b>), la grammaire (<b>Grammatical Range and Accuracy</b>).</p>'),
      S('Une structure qui marche', '<p>1. <b>Introduction</b> : reformule le sujet + ta position. <i>I firmly believe that…</i></p><p>2. <b>Paragraphe 1</b> : idée principale + explication + exemple.</p><p>3. <b>Paragraphe 2</b> : deuxième idée (ou l’autre point de vue, réfuté).</p><p>4. <b>Conclusion</b> : redis ta position, sans idée nouvelle. <i>In conclusion, …</i></p>'),
      S('Les phrases utiles', '<p>Présenter un avis : <i>Some people argue that… · It is often claimed that…</i></p><p>Donner le tien : <i>I firmly believe that… · In my view, …</i></p><p>Peser : <i>The benefits outweigh the drawbacks. · On the other hand, …</i></p>')
    ],
    ex: [['Some people argue that technology isolates us.', '', 'Certains soutiennent que la technologie nous isole.', 'Présenter un point de vue.'], ['In my view, the advantages outweigh the disadvantages.', '', 'À mon avis, les avantages l’emportent sur les inconvénients.', 'Position claire.'], ['For example, many students now learn online.', '', 'Par exemple, beaucoup d’étudiants apprennent désormais en ligne.', 'Toujours un exemple concret.']],
    traps: ['Ne pas répondre exactement à la question posée est la faute la plus coûteuse.', 'Évite les contractions (don’t, can’t) dans l’essai : écris do not, cannot.'],
    check: [['Combien de mots minimum pour la Task 2 ?', ['150', '250', '400'], 1, '250 mots.'], ['Dans la conclusion, on…', ['ajoute une nouvelle idée', 'redit sa position'], 1, 'Pas d’idée nouvelle.'], ['Registre adapté :', ['It’s a big problem, you know.', 'This is a significant issue.'], 1, 'Registre académique.']]
  },
  'en-i3': {
    goal: 'parler de toi avec aisance pendant la partie 1 de l’oral de l’IELTS.',
    steps: [
      S('Le déroulé de l’oral', '<p>11 à 14 minutes en face à face avec un examinateur :</p><p>• <b>Part 1</b> (4-5 min) : questions sur toi (études, ville, loisirs).</p><p>• <b>Part 2</b> (3-4 min) : tu parles <b>1 à 2 minutes</b> seule sur un sujet donné, après 1 minute de préparation.</p><p>• <b>Part 3</b> (4-5 min) : discussion plus abstraite liée à la Part 2.</p>'),
      S('La méthode « réponse + raison + exemple »', '<p>Ne réponds jamais par un simple « Yes ». Développe en 2-3 phrases :</p><p><i>Do you like reading? — Yes, I’m really keen on it, <b>because</b> it helps me relax. <b>For instance</b>, I read a chapter every night before bed.</i></p>'),
      S('Gagner du temps naturellement', '<p><i>That’s an interesting question… · Well, I’d say… · To be honest, … · It depends, really.</i> Ces formules sont naturelles et te laissent réfléchir.</p>')
    ],
    ex: [['I’m really keen on Korean dramas.', '', 'Je suis vraiment fan des dramas coréens.', 'keen on + nom / -ing.'], ['In my spare time, I tend to read.', '', 'Pendant mon temps libre, j’ai tendance à lire.', 'tend to = habitude.'], ['To be honest, it depends on my mood.', '', 'Pour être honnête, ça dépend de mon humeur.', 'Formule pour nuancer.']],
    traps: ['Ne récite pas de réponses apprises par cœur : l’examinateur le remarque et la note baisse.', 'Dans le doute, il vaut mieux continuer à parler simplement que de s’arrêter.'],
    check: [['À « Do you like music? », la meilleure réponse :', ['Yes.', 'Yes, a lot — especially K-pop, because it gives me energy.'], 1, 'Réponse + raison + exemple.'], ['Combien de temps parle-t-on seule en Part 2 ?', ['10 secondes', '1 à 2 minutes', '10 minutes'], 1, '1 à 2 minutes.'], ['« J’ai tendance à… » :', ['I tend to…', 'I attend to…'], 0, 'tend to.']]
  },
  'en-i4': {
    goal: 'monter en registre avec le vocabulaire académique qui fait gagner des points à l’écrit.',
    steps: [
      S('Le « Lexical Resource »', '<p>Un quart de la note d’écrit et d’oral de l’IELTS porte sur le vocabulaire : sa <b>précision</b> et sa <b>variété</b>, pas sa complication.</p>'),
      S('Remplacer les mots trop simples', '<table class="tbl"><tr><td>big</td><td>→ significant, considerable</td></tr><tr><td>a lot of</td><td>→ a large number of (dénombrable) / a great deal of (indénombrable)</td></tr><tr><td>bad effect</td><td>→ negative impact</td></tr><tr><td>common</td><td>→ widespread</td></tr><tr><td>show</td><td>→ demonstrate, indicate</td></tr></table>'),
      S('Les indénombrables académiques', '<p><b>research, evidence, information, advice, knowledge</b> ne prennent jamais de « s » ni de « a ». On dit <i>a piece of evidence</i>, <i>a study</i> (pour « une recherche »).</p>')
    ],
    ex: [['There is strong evidence that exercise improves mood.', '', 'Il existe de solides preuves que le sport améliore l’humeur.', 'evidence, indénombrable.'], ['This has a significant impact on the environment.', '', 'Cela a un impact important sur l’environnement.', 'impact on.'], ['Plastic pollution is widespread.', '', 'La pollution plastique est répandue.', 'widespread = répandu.']],
    traps: ['« researches », « evidences » ✗.', 'Ne force pas des mots rares que tu maîtrises mal : un mot simple et juste vaut mieux.'],
    check: [['Version académique de « a big problem » :', ['a significant issue', 'a very big problem'], 0, 'significant issue.'], ['Laquelle est correcte ?', ['Many researches show…', 'Much research shows…'], 1, 'research est indénombrable.'], ['« avoir un impact sur » :', ['have an impact on', 'have an impact of'], 0, 'impact on.']]
  }
};
