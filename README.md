# Rustbucket Run — Site officiel & Support

Site statique bilingue (**Français / Anglais**) de présentation, guide des commandes et support joueur pour **Rustbucket Run**, conçu pour être renseigné dans Steamworks et hébergé gratuitement sur **GitHub Pages**.

- **Jeu** : <https://rustbucket-run.tesana.com/?src=share>
- **Langues** : FR / EN (sélecteur en en-tête, mémorisé dans `localStorage`)
- **Structure** :
  - `index.html` — Page principale (Présentation, Captures avec lightbox, Commandes, FAQ accordéon, Contact support)
  - `styles.css` — Thème industriel sci-fi responsive (palette orange / cyan / vert slime)
  - `app.js` — Traductions FR/EN, lightbox `<dialog>`, formulaire `mailto:` + copie presse-papiers
  - `assets/images/` — Captures d'écran du jeu

## Modifier l'e-mail de support

Ouvre `app.js` et modifie la ligne tout en haut du fichier :

```js
const SUPPORT_EMAIL = 'support@tesana.com';
```

(Tu peux aussi mettre à jour le texte affiché par défaut dans `index.html` sur l'élément `#direct-email-link` pour les navigateurs sans JavaScript.)

## Déploiement sur GitHub Pages

Tous les chemins de ressources sont relatifs (`./styles.css`, `./app.js`, `./assets/images/...`), le site fonctionne donc directement depuis un sous-dossier GitHub Pages (`https://<utilisateur>.github.io/<depot>/`).
