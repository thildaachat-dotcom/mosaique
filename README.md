# Mosaïque — japonais · mandarin · arabe · coréen


**Lien : https://thildaachat-dotcom.github.io/mosaique/**
Application personnelle d'apprentissage des langues (PWA) pensée pour l'iPhone.
Aucune dépendance à un serveur ou à Claude pour l'usage quotidien : tout le contenu
et toute la progression vivent sur le téléphone.

## Installer sur iPhone

1. Ouvrir le lien de l'application dans **Safari** (pas Chrome).
2. Bouton **Partager** → **Sur l'écran d'accueil** → **Ajouter**.
3. Toujours ouvrir l'application depuis cette icône : sur iOS, la progression de
   l'app installée est séparée de celle de l'onglet Safari.
4. Une fois ouverte au moins une fois, elle fonctionne hors ligne.

## Où est stockée la progression ?

- IndexedDB + copie de secours dans localStorage, enregistrées à chaque réponse et
  à la fermeture de l'app. La séance en cours est reprise exactement où elle s'est arrêtée.
- **Réglages → Exporter une sauvegarde** : fichier JSON (à garder dans Fichiers/iCloud).
  **Restaurer…** le recharge. La clé API n'est jamais incluse dans la sauvegarde.
- iOS peut effacer les données d'un site non utilisé pendant plusieurs semaines :
  exporter une sauvegarde de temps en temps reste la vraie garantie.

## Services externes

| Fonction | Service | Coût |
|---|---|---|
| Synthèse vocale, reconnaissance vocale | Voix intégrées d'iOS (Web Speech API) | Gratuit. Installer les voix japonaise/chinoise/arabe/coréenne dans Réglages iOS → Accessibilité → Contenu énoncé → Voix améliore beaucoup la qualité. La reconnaissance vocale dépend de la version d'iOS. |
| Partenaire de conversation, analyse automatique d'« obsessions » et de paroles | API Anthropic (Claude) — **facultatif** | Payant à l'usage. Une réplique coûte de l'ordre de 0,1 à 1 centime avec Haiku 5.5, quelques centimes avec Opus 5.5. La clé est saisie dans Réglages et reste sur le téléphone. |
| Hébergement | GitHub Pages | Gratuit |

Sans clé : tout le reste fonctionne (cours, révisions, scènes, simulateur de voyage avec
correction par comparaison aux réponses prévues, bibliothèque, dictionnaire).

## Ajouter du contenu

Tout le contenu est dans `data/ja.js`, `data/zh.js`, `data/ar.js`, `data/music.js`,
`data/levels.js` :

- vocabulaire : lignes compactes `[id, mot, lecture, français, nature, exemple, traduction, {extras}]` ;
- phrases : mots séparés par des espaces ; `mot:lecture:idVocab` pour forcer une lecture ;
- leçons dans `units[].lessons[]`, scènes dans `scenes`, voyage dans `travel`, culture dans `culture`.

Ensuite :

```bash
node tools/validate.mjs   # vérifie que chaque mot des phrases a une lecture
node tools/build-sw.mjs   # met à jour la liste hors ligne (obligatoire après chaque modification)
```

Puis publier (git push). L'application se met à jour au lancement suivant.

## Développement local

```bash
python3 -m http.server 8000   # puis http://localhost:8000
```

`vendor/anthropic.mjs` est le SDK officiel `@anthropic-ai/sdk` empaqueté avec esbuild.

## Music Lab : paroles décortiquées

Aucune parole protégée n'est intégrée. Sur la page d'une chanson, tu colles les paroles une fois (elles restent sur l'appareil) et l'app les analyse **hors ligne** :

- japonais : kanji avec furigana, ligne en rōmaji, mots regroupés avec leur forme de dictionnaire ;
- mandarin : découpage en mots, pinyin au-dessus et en ligne ;
- coréen : mots et particules, romanisation avec les règles de prononciation.

La traduction et les explications de grammaire sont automatiques seulement avec la clé API facultative. Sans clé, tu écris ta propre traduction.

Bibliothèques embarquées (dans `vendor/`) :

| Bibliothèque | Rôle | Licence |
|---|---|---|
| kuromoji + dictionnaire IPADIC | analyse du japonais ; ~18 Mo téléchargés à la première analyse, puis gardés en cache | Apache 2.0 |
| pinyin-pro | pinyin | MIT |
| Liste de mots CC-CEDICT | découpage du chinois | CC BY-SA 4.0 |

## Grand dictionnaire hors ligne

`vendor/dict/{ja,zh,ko,ar}.json` est généré par `node tools/build-dicts.mjs <dossier>`. Le dossier doit contenir les paquets npm `@langle/*` décompressés : ja, zh, ko, ar, ja-en, zh-en, zh-fr, ko-en, ar-en, fr-ja, fr-ko, fr-ar.

- Licence des données : CC BY-SA 4.0.
- Sources : JMdict (EDRDG), CC-CEDICT, Wiktionary et Wiktionnaire.
- Pour le japonais, le coréen et l'arabe, une partie des traductions françaises vient d'un croisement automatique avec le Wiktionnaire. L'anglais sert de complément.

Chaque dictionnaire est téléchargé à la demande, puis gardé dans un cache durable hors ligne.
- Les traductions françaises croisées ne sont gardées en priorité que si le sens anglais les confirme. Les paires anglais/français viennent des entrées chinoises, qui ont les deux langues.

## Parcours examens : JLPT, HSK, TOPIK

`vendor/levels/{ja,zh,ko}.json` est généré par `node tools/build-levels.mjs <dossier>`, après les dictionnaires. Chaque mot est relié au grand dictionnaire pour sa lecture et son sens.

| Examen | Liste | Licence |
|---|---|---|
| JLPT N5 → N1 | Listes de Jonathan Waller (tanos.co.uk), via open-anki-jlpt-decks. Le JLPT ne publie plus de liste officielle depuis 2010. | CC BY (Waller), MIT (paquet) |
| HSK 1 → 7–9 | Syllabus officiel HSK 3.0 (2025), via le paquet npm `hsk30` | MIT (paquet) |
| TOPIK 1 → 6 | Liste publique TOPIK (2015) et liste du NIKL (2003), via combined_korean_word_list. La liste TOPIK ne sépare que TOPIK I et TOPIK II : le découpage plus fin suit les niveaux A, B et C du NIKL. | MIT (paquet) |

- Les leçons font 12 mots, du plus fréquent au plus rare.
- Les mots d'une leçon commencée sont copiés dans la progression : les révisions marchent hors ligne.
- Le test blanc tire 20 mots au hasard dans un niveau. Il ne modifie pas les révisions.
- L'arabe n'a pas d'examen international avec une liste officielle de vocabulaire. Il a à la place un parcours « vocabulaire essentiel » de 4 500 mots, rangés par fréquence.

## Labo de prononciation

- `data/pron.js` : les sons difficiles de chaque langue (coupe de la bouche, explication, exemples, paires minimales).
- `js/mouth.js` : dessin SVG des coupes. Ce sont des schémas simplifiés.
- `js/pitch.js` : enregistrement au micro (Web Audio) et détection de la hauteur de la voix (méthode NSDF), entièrement sur l'appareil. Pour le mandarin, la courbe est comparée aux tons attendus, après application des règles de sandhi.
- La voix de synthèse du modèle ne peut pas être analysée, seule celle de l'utilisateur l'est.
- Une note son par son demanderait un service payant (Azure Speech, Speechace…) et un serveur pour protéger la clé. Ce n'est pas intégré.

## Mini-claviers

`js/keyboard.js` ajoute un clavier intégré aux champs marqués `data-kb="<langue>"` :

- coréen : hangeul en disposition standard (2-beolsik), les syllabes s'assemblent automatiquement ;
- japonais : tableau des kana, avec touches dakuten, petits kana et passage en katakana ;
- arabe : lettres et voyelles brèves (harakât) ;
- mandarin : pinyin, touches de ton et suggestions de caractères (cours et grand dictionnaire).

Le bouton ⌨︎ sous le champ passe du clavier intégré à celui du téléphone. Le choix est mémorisé.

## Jeux et récompenses

- `js/rewards.js` gère l'XP, les niveaux, la série quotidienne (objectif d'XP au choix), les jokers, les quêtes du jour, les badges et les couleurs à débloquer. Tout est stocké dans la progression et inclus dans les sauvegardes.
- Les jokers protègent la série : on en gagne un tous les 7 jours, 2 au maximum. Ils sont utilisés automatiquement.
- `js/games.js` contient 5 jeux (contre-la-montre, pluie de mots, memory, bingo d'écoute, boss) et la page Récompenses. Les jeux utilisent les mots déjà vus, sinon ceux des premières leçons.

## Chez toi : prénom, anniversaire, calendrier et roulette

- **Prénom et date de naissance** (facultative), demandés une fois sur l'accueil et modifiables dans Réglages. Salutation selon l'heure dans la langue choisie. Le jour de l'anniversaire, un message dans chaque langue cochée (avec lecture audio), +100 XP et un badge.
- **Calendrier** (`#/calendar`) : mois avec les jours étudiés, les mini-examens, l'anniversaire et tes propres dates (examen officiel, objectif, autre) avec compte à rebours sur l'accueil.
- **Roulette** (`#/roulette`) : disponible dès la première leçon terminée. Elle tire le jour (demain à dans 5 jours) d'un mini-examen de 5 minutes sur une unité déjà étudiée, toujours le soir (heure réglable de 19 h à 21 h 30). L'examen s'ouvre à l'heure prévue jusqu'à minuit ; manqué, il peut être rattrapé. Note sur 20, réussi à 12.
- **Rappels** : pas de notification quand l'app est fermée (il faudrait un serveur d'envoi). Le bouton « Ajouter au calendrier de l'iPhone » produit un fichier .ics avec une alerte 15 minutes avant.
