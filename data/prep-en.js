// Préparation TOEIC et IELTS : formats, stratégies et entraînements originaux (pas des sujets officiels).
// Exercice : { q, opts, a, why, say? } ; passage : texte affiché au-dessus des questions.

export const disclaimer = 'Entraînement uniquement : ces exercices sont originaux et imitent le format des épreuves, mais ne donnent pas un score officiel. Le TOEIC et l’IELTS se passent dans des centres agréés et sont payants (inscription sur les sites officiels d’ETS pour le TOEIC, du British Council ou d’IDP pour l’IELTS ; tarifs à vérifier sur place).';

export const exams = [
  {
    id: 'toeic', name: 'TOEIC', icon: '💼', sub: 'L’anglais du monde du travail',
    format: [
      '<b>TOEIC Listening & Reading</b> : 200 questions à choix multiples, environ <b>2 heures</b>, score de <b>10 à 990</b> (495 par partie).',
      '<b>Listening (45 min, 100 questions)</b> — Partie 1 : photos (6) · Partie 2 : question-réponse (25) · Partie 3 : conversations (39) · Partie 4 : monologues, annonces (30). Chaque enregistrement n’est diffusé <b>qu’une fois</b>.',
      '<b>Reading (75 min, 100 questions)</b> — Partie 5 : phrases à compléter (30) · Partie 6 : textes à compléter (16) · Partie 7 : compréhension de documents (54 : e-mails, articles, publicités…).',
      'Repères officiels d’ETS : <b>B1 ≈ 550</b> (Listening 275 + Reading 275), <b>B2 ≈ 785</b>, <b>C1 ≈ 945</b>. Beaucoup d’écoles et d’entreprises demandent 750 à 800.',
      'Il n’y a <b>pas de pénalité</b> pour une mauvaise réponse : ne laisse jamais une case vide.'
    ],
    tips: [
      'Partie 2 : élimine les réponses qui <b>répètent un mot</b> de la question ou un mot qui sonne pareil : c’est presque toujours un piège.',
      'Partie 2 : une question en <b>Where</b> attend un lieu, en <b>When</b> un moment, en <b>Who</b> une personne. Les réponses indirectes (« I’ll check with Tom ») sont souvent les bonnes.',
      'Parties 3 et 4 : lis les questions <b>avant</b> l’enregistrement pour savoir quoi écouter.',
      'Partie 5 : regarde d’abord les choix. S’ils ont la même racine (decide, decision, decisive), c’est une question de <b>nature de mot</b> : regarde autour du trou.',
      'Partie 7 : environ 55 minutes pour 54 questions. Ne lis pas tout en détail : repère dans le texte les mots-clés de la question.',
      'Gestion du temps : vise 10 à 12 minutes pour la partie 5, puis 8 minutes pour la partie 6.'
    ],
    sets: [
      {
        id: 'toeic-p2', title: 'Partie 2 : question-réponse', skill: 'listening', icon: '🎧',
        intro: 'Écoute la question, puis choisis la réponse la plus naturelle. Au vrai TOEIC, les réponses sont aussi à l’oral et rien n’est écrit.',
        items: [
          { say: 'Where should I put these boxes?', q: 'Quelle est la meilleure réponse ?', opts: ['In the storage room, please.', 'Yes, I put them on.', 'At three o’clock.'], a: 0, why: 'Where → un lieu. « put them on » reprend le mot « put » : piège.' },
          { say: 'When does the training session start?', q: 'Quelle est la meilleure réponse ?', opts: ['In conference room B.', 'Right after lunch.', 'Mr Kim is the trainer.'], a: 1, why: 'When → un moment : « right after lunch ».' },
          { say: 'Who is in charge of the new project?', q: 'Quelle est la meilleure réponse ?', opts: ['It’s a big project.', 'I think Sarah is.', 'Charge it to my account.'], a: 1, why: 'Who → une personne. « Charge » est un piège sonore.' },
          { say: 'Would you like me to send you the report?', q: 'Quelle est la meilleure réponse ?', opts: ['That would be great, thanks.', 'I reported it yesterday.', 'He sent it by post.'], a: 0, why: 'Une offre (Would you like me to…?) → accepter ou refuser poliment.' },
          { say: 'Why was the meeting cancelled?', q: 'Quelle est la meilleure réponse ?', opts: ['Next Tuesday.', 'Because the manager is sick.', 'In the meeting room.'], a: 1, why: 'Why → une raison (because…).' },
          { say: 'Haven’t you finished the presentation yet?', q: 'Quelle est la meilleure réponse ?', opts: ['I’m almost done.', 'Yes, it’s a present.', 'At the end of the year.'], a: 0, why: 'Question négative : on répond sur le fond. « present » est un piège sonore.' },
          { say: 'Should we take a taxi or walk to the hotel?', q: 'Quelle est la meilleure réponse ?', opts: ['Yes, we should.', 'It’s only five minutes away.', 'The taxi driver.'], a: 1, why: 'Question à choix : « Yes » est impossible. La réponse indirecte (c’est à 5 minutes → marchons) est typique.' },
          { say: 'How much does the new software cost?', q: 'Quelle est la meilleure réponse ?', opts: ['About two hundred dollars.', 'Very much, thank you.', 'It was installed yesterday.'], a: 0, why: 'How much → un prix.' }
        ]
      },
      {
        id: 'toeic-p5', title: 'Partie 5 : phrases à compléter', skill: 'reading', icon: '✏️',
        intro: 'Choisis le mot qui complète la phrase. Regarde d’abord les choix : nature de mot, temps, préposition ou vocabulaire ?',
        items: [
          { q: 'The report must be submitted ___ Friday.', opts: ['by', 'until', 'since', 'during'], a: 0, why: '<b>by</b> = au plus tard (date limite). until = jusqu’à (durée).' },
          { q: 'Ms Lopez has worked here ___ ten years.', opts: ['for', 'since', 'ago', 'during'], a: 0, why: 'Durée avec present perfect → <b>for</b>.' },
          { q: 'The manager made a ___ to hire two new assistants.', opts: ['decision', 'decide', 'decisive', 'decisively'], a: 0, why: 'Après « a », il faut un <b>nom</b> : decision.' },
          { q: 'Please read the instructions ___ before using the machine.', opts: ['careful', 'carefully', 'care', 'carefulness'], a: 1, why: 'On modifie le verbe « read » → <b>adverbe</b> : carefully.' },
          { q: 'All employees ___ to attend the safety training.', opts: ['require', 'are required', 'requiring', 'have required'], a: 1, why: 'Les employés <i>sont obligés</i> → passif : <b>are required</b>.' },
          { q: 'If the shipment arrives late, we ___ the client immediately.', opts: ['will contact', 'would contact', 'contacted', 'have contacted'], a: 0, why: 'Conditionnel 1 : if + présent, <b>will</b> + verbe.' },
          { q: 'The conference room is available ___ 2 p.m. and 4 p.m.', opts: ['between', 'among', 'from', 'within'], a: 0, why: '<b>between</b> … and … (entre deux heures).' },
          { q: 'Mr Chen, ___ team won the award, will give a speech.', opts: ['who', 'whose', 'which', 'whom'], a: 1, why: 'L’équipe <i>de</i> M. Chen → possession : <b>whose</b>.' },
          { q: 'We look forward to ___ with you.', opts: ['work', 'working', 'worked', 'works'], a: 1, why: 'look forward <b>to + -ing</b> (to est une préposition).' },
          { q: 'Sales have increased ___ 15% this quarter.', opts: ['by', 'of', 'at', 'with'], a: 0, why: 'Augmenter <i>de</i> 15 % → increase <b>by</b>.' },
          { q: '___ the heavy rain, the event was a great success.', opts: ['Although', 'Despite', 'However', 'Because'], a: 1, why: 'Suivi d’un nom (the heavy rain) → <b>Despite</b>.' },
          { q: 'The new policy will take ___ next month.', opts: ['effect', 'affect', 'effective', 'effort'], a: 0, why: 'Expression figée : <b>take effect</b> (entrer en vigueur).' }
        ]
      },
      {
        id: 'toeic-p7', title: 'Partie 7 : lire un document', skill: 'reading', icon: '📄',
        intro: 'Lis le document, puis réponds. Astuce : lis la question d’abord, puis cherche l’information dans le texte.',
        items: [
          { passage: 'To: All staff\nFrom: Laura Bennett, Office Manager\nSubject: Parking lot closure\n\nPlease note that the north parking lot will be closed from Monday, May 12, to Wednesday, May 14, for repainting. During this period, employees may park in the visitor lot on Green Street. Free shuttle buses will run every fifteen minutes between Green Street and the main entrance from 7:30 a.m. to 9:30 a.m. We apologize for any inconvenience.', q: 'Pourquoi le parking nord sera-t-il fermé ?', opts: ['Pour des travaux de peinture', 'Pour un événement', 'Pour des visiteurs'], a: 0, why: '« closed … for repainting ».' },
          { passage: '(même e-mail)', q: 'Où les employés peuvent-ils se garer ?', opts: ['Dans la rue principale', 'Sur le parking visiteurs de Green Street', 'Au sous-sol'], a: 1, why: '« employees may park in the visitor lot on Green Street ».' },
          { passage: '(même e-mail)', q: 'Que dit l’e-mail des navettes ?', opts: ['Elles sont payantes', 'Elles circulent toute la journée', 'Elles passent toutes les 15 minutes le matin'], a: 2, why: '« every fifteen minutes … from 7:30 a.m. to 9:30 a.m. ». « Free » = gratuites.' },
          { passage: 'BRIGHTDESK — Spring Sale!\nAll office chairs 20% off until April 30.\nFree delivery on orders over $150.\nMembers of our Loyalty Club receive an extra 5% discount.\nVisit our store at 45 Lake Avenue or order online at brightdesk.example.', q: 'Jusqu’à quand dure la promotion ?', opts: ['Le 30 avril', 'Le 15 avril', 'Toute l’année'], a: 0, why: '« until April 30 ».' },
          { passage: '(même publicité)', q: 'Comment obtenir la livraison gratuite ?', opts: ['En étant membre du club', 'En commandant pour plus de 150 $', 'En venant au magasin'], a: 1, why: '« Free delivery on orders over $150 ».' },
          { passage: '(même publicité)', q: 'Quelle réduction maximale peut obtenir un membre du club sur une chaise ?', opts: ['5 %', '20 %', '25 %'], a: 2, why: '20 % pour tous + 5 % supplémentaires pour les membres. Les questions de calcul ou de déduction sont fréquentes.' }
        ]
      }
    ]
  },
  {
    id: 'ielts', name: 'IELTS', icon: '🎓', sub: 'Études et expatriation',
    format: [
      '<b>IELTS</b> évalue <b>4 compétences</b>, chacune notée de <b>0 à 9</b> (par demi-points) ; la note globale est la moyenne. Deux versions : <b>Academic</b> (études supérieures) et <b>General Training</b> (travail, immigration).',
      '<b>Listening (30 min, 40 questions)</b> : 4 enregistrements de plus en plus difficiles, diffusés une seule fois. Attention à l’<b>orthographe</b> : une faute = réponse fausse.',
      '<b>Reading (60 min, 40 questions)</b> : 3 textes longs. Types de questions : True / False / Not Given, choix multiples, compléter des phrases, associer des titres aux paragraphes.',
      '<b>Writing (60 min)</b> : Task 1 (≈ 20 min, 150 mots minimum, décrire un graphique en Academic, une lettre en General) et Task 2 (≈ 40 min, 250 mots minimum, essai argumenté). La Task 2 compte double.',
      '<b>Speaking (11 à 14 min)</b> en face à face : Part 1 questions sur toi, Part 2 un sujet pendant 1–2 min (1 min de préparation), Part 3 discussion plus abstraite.',
      'Repères : <b>B2 ≈ 5,5 à 6,5</b>, <b>C1 ≈ 7 à 8</b>. Beaucoup d’universités britanniques demandent 6,5 avec au moins 6 partout.'
    ],
    tips: [
      'True / False / Not Given : <b>Not Given</b> = le texte n’en parle pas. Ne réponds jamais avec tes propres connaissances, seulement avec le texte.',
      'Reading : les réponses suivent généralement l’<b>ordre du texte</b>. Cherche des synonymes, pas les mêmes mots.',
      'Listening : respecte la consigne « NO MORE THAN TWO WORDS » ; une réponse de trois mots est fausse.',
      'Writing : planifie 3 à 5 minutes avant d’écrire. Un paragraphe = une idée + explication + exemple.',
      'Writing Task 1 : n’oublie jamais l’<b>overview</b> (les grandes tendances).',
      'Speaking : développe chaque réponse (réponse + raison + exemple). Tu peux demander de répéter : « Could you repeat the question, please? ».'
    ],
    sets: [
      {
        id: 'ielts-r1', title: 'Reading : True / False / Not Given', skill: 'reading', icon: '📖',
        intro: 'Lis le texte. Pour chaque affirmation : True (le texte dit la même chose), False (le texte dit le contraire) ou Not Given (le texte n’en parle pas).',
        items: [
          { passage: 'Urban rooftop gardens\n\nIn many large cities, rooftops are being transformed into gardens. Supporters argue that these green spaces reduce the temperature of buildings in summer, which can lower the cost of air conditioning. A study conducted in Toronto found that rooftop gardens reduced energy use for cooling by up to 30%. However, installing a rooftop garden is expensive, and not all buildings are strong enough to support the extra weight of soil and water. Some cities now offer financial help to building owners who want to create one.', q: 'Rooftop gardens can help keep buildings cooler in summer.', opts: ['True', 'False', 'Not Given'], a: 0, why: '« reduce the temperature of buildings in summer » → True.' },
          { passage: '(même texte)', q: 'The Toronto study found that rooftop gardens doubled energy use.', opts: ['True', 'False', 'Not Given'], a: 1, why: 'Le texte dit qu’ils réduisent l’énergie (jusqu’à 30 %) : le contraire → False.' },
          { passage: '(même texte)', q: 'Rooftop gardens are cheap to install.', opts: ['True', 'False', 'Not Given'], a: 1, why: '« installing a rooftop garden is expensive » → False.' },
          { passage: '(même texte)', q: 'Every building can support a rooftop garden.', opts: ['True', 'False', 'Not Given'], a: 1, why: '« not all buildings are strong enough » → False.' },
          { passage: '(même texte)', q: 'Toronto offers financial help to building owners.', opts: ['True', 'False', 'Not Given'], a: 2, why: 'Le texte dit que « some cities » aident, sans préciser lesquelles → Not Given. Piège classique !' },
          { passage: '(même texte)', q: 'Rooftop gardens attract more birds to cities.', opts: ['True', 'False', 'Not Given'], a: 2, why: 'Les oiseaux ne sont jamais mentionnés → Not Given.' }
        ]
      },
      {
        id: 'ielts-l1', title: 'Listening : compléter une fiche', skill: 'listening', icon: '🎧',
        intro: 'Écoute chaque phrase (comme un extrait de conversation) et choisis l’information exacte, comme si tu remplissais un formulaire.',
        items: [
          { say: 'My surname is Harrington. That’s H, A, double R, I, N, G, T, O, N.', q: 'Nom de famille :', opts: ['Harrington', 'Harington', 'Herrington'], a: 0, why: '« double R » : il faut deux R. L’orthographe compte à l’IELTS.' },
          { say: 'I’d like to book a room for the fifteenth of March, for three nights.', q: 'Date d’arrivée et durée :', opts: ['15 mars, 3 nuits', '50 mars, 3 nuits', '15 mai, 2 nuits'], a: 0, why: 'fifteenth (15e, accent sur la fin) ≠ fiftieth. March = mars.' },
          { say: 'You can reach me on oh seven nine double four, five six one, two three eight.', q: 'Numéro de téléphone :', opts: ['07944 561 238', '07994 561 238', '07944 516 238'], a: 0, why: '« oh » = 0, « double four » = 44.' },
          { say: 'The course costs two hundred and fifty pounds, but students get a ten percent discount.', q: 'Prix pour un étudiant :', opts: ['£250', '£225', '£240'], a: 1, why: '250 – 10 % = 225 £. On te demande souvent une petite déduction.' },
          { say: 'The museum is closed on Mondays, and it opens at half past nine the rest of the week.', q: 'Horaires :', opts: ['Fermé le lundi, ouvre à 9 h 30', 'Fermé le dimanche, ouvre à 9 h', 'Ouvert tous les jours à 8 h 30'], a: 0, why: '« half past nine » = 9 h 30.' },
          { say: 'Actually, the meeting point has changed. It’s not at the station any more, it’s outside the library.', q: 'Point de rendez-vous :', opts: ['À la gare', 'Devant la bibliothèque', 'À la librairie'], a: 1, why: 'Les corrections (« actually… it’s not… ») sont un piège typique : la bonne réponse est la seconde. library = bibliothèque.' }
        ]
      },
      {
        id: 'ielts-v1', title: 'Vocabulaire et grammaire de l’écrit', skill: 'writing', icon: '🧩',
        intro: 'Choisis la formulation la plus adaptée à un essai IELTS (registre académique, grammaire exacte).',
        items: [
          { q: 'Version la plus académique :', opts: ['A lot of people think that…', 'It is widely believed that…', 'Loads of people reckon that…'], a: 1, why: '« It is widely believed that… » est neutre et académique.' },
          { q: 'Complète : « The number of students ___ sharply between 2010 and 2020. »', opts: ['rose', 'raised', 'arose'], a: 0, why: '<b>rise / rose / risen</b> (sans complément). raise = lever quelque chose.' },
          { q: 'Complète : « There is little ___ that this policy works. »', opts: ['evidence', 'evidences', 'an evidence'], a: 0, why: 'evidence est indénombrable.' },
          { q: 'Pour introduire l’autre point de vue :', opts: ['On the other hand,', 'In the other hand,', 'At the other hand,'], a: 0, why: 'Expression figée : <b>on the other hand</b>.' },
          { q: 'Complète : « This trend has had a negative impact ___ young people. »', opts: ['on', 'of', 'to'], a: 0, why: 'impact <b>on</b>.' },
          { q: 'La meilleure phrase d’overview :', opts: ['In 2010, 20% of people used buses.', 'Overall, car use increased while bus use declined over the period.', 'I think buses are better.'], a: 1, why: 'L’overview résume les tendances générales, sans chiffres précis ni opinion.' }
        ]
      }
    ],
    writing: [
      { id: 'w1', title: 'Writing Task 1 (Academic)', min: 150, time: 20, prompt: 'The chart below shows the percentage of people using three types of transport (car, bus, bicycle) to travel to work in a city between 2000 and 2020. Car use rose from 40% to 55%, bus use fell from 35% to 20%, and cycling grew slowly from 5% to 12%.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        plan: ['Introduction : reformule le sujet (The chart illustrates…)', 'Overview : 2 tendances principales, sans chiffres (Overall, …)', 'Paragraphe 1 : la voiture et le bus (chiffres, comparaison)', 'Paragraphe 2 : le vélo'],
        phrases: ['The chart illustrates the proportion of…', 'Overall, it is clear that…', '… rose steadily from X% to Y%', '… fell significantly to …', 'In contrast, …', 'By 2020, …'],
        check: ['Au moins 150 mots', 'Une introduction qui reformule le sujet', 'Un paragraphe d’overview', 'Des chiffres précis dans les détails', 'Des comparaisons (whereas, while, in contrast)', 'Aucune opinion personnelle'] },
      { id: 'w2', title: 'Writing Task 2', min: 250, time: 40, prompt: 'Some people believe that students should be required to learn a foreign language at school, while others think it should be optional.\n\nDiscuss both views and give your own opinion.',
        plan: ['Introduction : reformule + annonce ta position', 'Paragraphe 1 : le premier point de vue + exemple', 'Paragraphe 2 : le second point de vue + exemple', 'Conclusion : ta position, sans idée nouvelle'],
        phrases: ['It is often argued that…', 'Supporters of this view claim that…', 'On the other hand, …', 'For instance, …', 'In my view, …', 'In conclusion, while …, I firmly believe that…'],
        check: ['Au moins 250 mots', 'Les deux points de vue sont discutés', 'Ton opinion est claire dès l’introduction', 'Chaque paragraphe a une idée + un exemple', 'Des connecteurs variés', 'Pas de contractions (don’t → do not)'] }
    ],
    speaking: [
      { id: 's1', title: 'Describe a book or a series you enjoyed', points: ['what it is', 'when you discovered it', 'what it is about', 'and explain why you enjoyed it'] },
      { id: 's2', title: 'Describe a place you would like to visit', points: ['where it is', 'how you learned about it', 'what you would do there', 'and explain why you want to go there'] },
      { id: 's3', title: 'Describe a skill you learned recently', points: ['what the skill is', 'how you learned it', 'how long it took', 'and explain how you feel about it'] },
      { id: 's4', title: 'Describe a person who has influenced you', points: ['who this person is', 'how you know them', 'what they are like', 'and explain how they have influenced you'] }
    ],
    speakingPhrases: ['Well, I’d like to talk about…', 'I first came across it when…', 'What I really like about it is…', 'The main reason is that…', 'To be honest, …', 'All in all, …']
  }
];
