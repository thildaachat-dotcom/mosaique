# Mosaïque — japonais · mandarin · arabe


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
| Synthèse vocale, reconnaissance vocale | Voix intégrées d'iOS (Web Speech API) | Gratuit. Installer les voix japonaise/chinoise/arabe dans Réglages iOS → Accessibilité → Contenu énoncé → Voix améliore beaucoup la qualité. La reconnaissance vocale dépend de la version d'iOS. |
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
