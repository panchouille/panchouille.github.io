SNIPERLAND TING — Application arbitre
=========================================

1. PUBLICATION (une seule fois)
   Déposez les 5 fichiers de ce dossier (index.html, sw.js, manifest.webmanifest,
   icon-192.png, icon-512.png) dans un même dossier d'un site en https://.
   Par exemple : sniperland.net/ting/arbitre/ (FTP OVH) ou un hébergement statique
   gratuit (Netlify, Cloudflare Pages, GitHub Pages).
   ⚠ Le https:// est obligatoire : sans lui, le téléphone refuse l'accès à la caméra.

2. AU PC (sniperland-ting.html, onglet « Arbitres »)
   Collez l'adresse de l'application dans « Adresse de l'application arbitre ».

3. LE JOUR J, POUR CHAQUE ARBITRE
   a. Scanner le « QR d'accès » avec l'appareil photo du téléphone (4G active).
   b. iPhone : Partager → « Sur l'écran d'accueil », puis ouvrir depuis l'icône.
      Android : ⋮ → « Ajouter à l'écran d'accueil ».
   c. Saisir son nom, puis « Scanner la configuration » face au « QR de configuration » du PC.
   d. Choisir son stage. La saisie fonctionne ensuite sans réseau.

4. SAISIE SUR LE STAGE
   Touchez un tireur → un cercle blanc par tir. Suivez la séquence : HIT ou MISS,
   « Annuler le dernier tir » en cas d'erreur, temps (stage chronométré), cartons.
   « Validation du score » fige le score (les tirs non effectués comptent 0).
   Un score validé ne peut être modifié qu'une fois : touchez le tireur → « Reshoot ».

5. ENVOI DES SCORES
   Au PC : onglet Arbitres → « Activer la caméra ».
   Sur le téléphone : « Envoyer au PC », écran face à la webcam (20-40 cm).
   Le PC affiche les scores pour vérification ; après « Appliquer », l'arbitre
   appuie sur « Le PC a bien reçu ».

Mise à jour de l'application : remplacez les fichiers et changez le numéro
« ting-arbitre-v2 » dans sw.js (v3, v4…) pour que les téléphones la rechargent.
