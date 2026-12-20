# Nathy Beauty Hair — application mobile (PWA installable)

Application complète : accueil, vitrines Homme / Femme (le thème de toute l'appli change),
boutique avec panier, commande par WhatsApp / Messenger / SMS, conseil et rendez-vous par message,
écran d'infos. Fonctionne hors-ligne une fois installée.

## 1. Modifier le contenu  →  `js/data.js`
- Numéro, WhatsApp, liens Facebook / Instagram, adresse, horaires.
- Liste des coiffures (Homme / Femme) et des produits de la boutique (nom, prix, tailles, description).
- Photos : copiez-les dans `img/` puis renseignez `img: "img/ma-photo.jpg"` (sans photo, un visuel élégant est généré).
- Quand toutes les vraies photos sont en place : `demoNotice: false` pour retirer la mention « Aperçu ».

## 2. Mettre l'appli en ligne (gratuit, 2 minutes)
1. Allez sur https://app.netlify.com/drop (ou Cloudflare Pages / GitHub Pages).
2. Glissez le dossier de l'appli (celui qui contient `index.html`). Vous obtenez un lien https.
3. Ouvrez le lien sur le téléphone (Chrome) → menu ⋮ → « Installer l'application ».

## 3. Obtenir le fichier APK
1. Allez sur https://www.pwabuilder.com et collez le lien https obtenu à l'étape 2.
2. Cliquez « Package for stores » → Android → générez (APK pour installer directement, AAB pour le Play Store).
3. Téléchargez le .zip : il contient l'APK signé et la clé de signature (à conserver précieusement).

## 4. Logo / icône
Les icônes (`icons/`) sont un monogramme or & noir dessiné pour l'appli. Pour utiliser le logo officiel
en haute résolution, remplacez `icons/icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
(maskable : logo au centre, marge de 20 % autour).
