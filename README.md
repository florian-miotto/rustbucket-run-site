# Rustbucket Run — Site officiel & Support

Site statique bilingue (**Français / Anglais**) de présentation, guide des commandes et support joueur pour **Rustbucket Run**, conçu pour être renseigné dans Steamworks et hébergé gratuitement sur **GitHub Pages**.

- **Jeu** : <https://rustbucket-run.tesana.com/?src=share>
- **Site en ligne** : <https://florian-miotto.github.io/rustbucket-run-site/>
- **Langues** : FR / EN (sélecteur en en-tête, mémorisé dans `localStorage`)
- **Structure** :
  - `index.html` — Page principale (Présentation, Captures avec lightbox, Commandes, FAQ accordéon, Formulaire de support)
  - `styles.css` — Thème industriel sci-fi responsive (palette orange / cyan / vert slime)
  - `app.js` — Traductions FR/EN, lightbox `<dialog>`, envoi asynchrone du formulaire via Web3Forms
  - `assets/images/` — Captures d'écran du jeu

## Formulaire de support privé (Web3Forms)

Aucune adresse e-mail personnelle n'est affichée sur le site ni présente dans le code source. Les messages envoyés depuis la section **Contact** transitent par [Web3Forms](https://web3forms.com/) grâce à la clé publique `WEB3FORMS_ACCESS_KEY`.

Pour changer de destination ou de clé :

1. Mets à jour `WEB3FORMS_ACCESS_KEY` tout en haut de `app.js`.
2. Mets à jour le champ caché `<input type="hidden" name="access_key" ...>` dans `index.html` (utilisé en repli sans JavaScript).

## Déploiement sur GitHub Pages

Tous les chemins de ressources sont relatifs (`./styles.css`, `./app.js`, `./assets/images/...`), le site fonctionne donc directement depuis un sous-dossier GitHub Pages (`https://<utilisateur>.github.io/<depot>/`).
