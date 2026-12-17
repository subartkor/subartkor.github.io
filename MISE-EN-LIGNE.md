# Galerie de Julien : guide

- **Site** : https://subartkor.github.io/
- **Admin** : https://app.pagescms.org (projet « subartkor.github.io »)
- **Code** : dépôt GitHub `subartkor/subartkor.github.io` (organisation GitHub de la galerie ; Sanae s'occupe de la partie technique)

## Déjà fait

- Le site est en ligne, hébergé gratuitement par GitHub Pages sur le compte de Sanae.
- L'admin Pages CMS est installé sur le dépôt `subartkor.github.io`.
- Julien est invité comme collaborateur.
- Chaque enregistrement dans l'admin republie le site automatiquement en 1 à 2 minutes. Les photos sont réduites et compressées au passage. Une version légère est aussi créée pour les murs et les vignettes : le site reste rapide sur téléphone.

## Julien : première connexion (téléphone)

1. Ouvrir l'e-mail d'invitation de Pages CMS (regarder dans les spams s'il n'arrive pas) et cliquer sur le lien.
2. Se connecter avec son adresse e-mail : un lien de connexion arrive par e-mail, pas de mot de passe ni de compte GitHub.
3. Ajouter app.pagescms.org à l'écran d'accueil :
   - iPhone : bouton Partager → « Sur l'écran d'accueil » ;
   - Android : menu ⋮ → « Ajouter à l'écran d'accueil ».

## Julien : remplir le site

Dans le projet **galerie**, menu de gauche :

### Tableaux
- « Ajouter » pour chaque tableau : titre, photo (de face, à la lumière du jour, sans reflet), prix, format, statut. Puis **Enregistrer**.
- **Technique** : à choisir dans la liste. Pour une nouvelle technique, l'ajouter d'abord dans la rubrique « Techniques » du menu, écrite comme elle doit s'afficher, puis la choisir sur le tableau.
- **Fond** : noir, blanc ou coloré (facultatif). Il s'affiche sur la fiche, après la technique.
- **Description** : 1 ou 2 phrases pour l'acheteur. D'abord ce qu'on voit (couleurs, forme), puis le geste. Celles en place sont écrites d'après les photos : corriger une couleur si elle est fausse.
- **Format** : à choisir dans la liste. Pour une nouvelle taille, l'ajouter d'abord dans la rubrique « Formats » du menu (largeur et hauteur en cm, mesurées au centimètre près), puis la choisir sur le tableau. Les filtres de taille, la partie « tailles » de l'accueil et le pied de page ne montrent que les formats qui ont au moins une toile.
- « Sur le mur de l'accueil » : cocher les 8 toiles à mettre en avant sur l'accueil (les toiles vendues n'y apparaissent pas). Les autres restent sur la page Œuvres.
- « Position dans la galerie » : 1 = affiché en premier. Sa photo sert aussi d'aperçu quand on partage le lien sur WhatsApp : mettre 1 sur une toile claire et lumineuse.
- Le mur de l'accueil se compose tout seul avec les tableaux : une toile ajoutée y apparaît, une toile vendue y reste avec une pastille rouge.
- **Diptyque, triptyque, polyptyque** (2 à 4 toiles vendues ensemble) : un seul tableau dans l'admin, avec le format d'UNE toile, puis « Nombre de toiles », « Accrochage » (côte à côte, l'une au-dessus de l'autre, en carré) et « Espace entre les toiles ». Photo principale = toutes les toiles ensemble. Les photos de chaque toile sont facultatives.
- **Série** (ex. Wave, Nuit) : même nom exact sur chaque toile de la série. La page Œuvres propose alors un filtre « Série Wave » avec toute la série sur un mur.
- **Va avec** : pour des toiles qui se répondent mais se vendent séparément. Choisir les autres tableaux dans la liste : le lien apparaît sur les deux fiches, avec un montage des toiles ensemble sur un mur, à l'échelle. Sur la fiche, l'acheteur peut cocher les toiles qui vont avec pour les prendre en même temps : le prix total et le message se calculent tout seuls.
- **Ensemble vendu aussi à la pièce** : remplir « prix d'une toile seule ». Quand une toile part seule, la cocher dans « toiles déjà vendues à la pièce » : l'ensemble complet n'est plus proposé.
- Après une vente : ouvrir le tableau, statut → **Vendu**, enregistrer. À faire tout de suite, surtout avec PayPal.

### Réglages du site
- Nom de la galerie, nom d'artiste, ville, e-mail, **WhatsApp** (à remplir : c'est le moyen le plus simple pour la famille de réserver), Instagram.
- « Phrase de présentation » : le texte affiché sous le lien partagé et dans Google.
- Nom PayPal.me : fait apparaître « Payer avec PayPal » sur tous les tableaux.
- Livraison, délai d'envoi, nombre de jours pour changer d'avis (14 minimum).
- **Frais de livraison par commande** (5,99 € aujourd'hui, tarif point relais) : ajoutés une seule fois au total, même pour plusieurs toiles. 0 = livraison offerte.

### Couleurs et polices
- **Thème de couleurs** : change toutes les couleurs d'un coup (rouge musée, vert galerie, bleu nuit, prune, ocre, noir, blanc galerie).
- Pour ajuster une seule couleur (murs, fond, texte, bandeaux) : écrire un code comme `#5c1a1f` (codes sur htmlcolorcodes.com). Vide = couleur du thème.
- Le texte sur les murs et les bandeaux passe tout seul en clair ou en foncé pour rester lisible.
- **Police des titres** et **police du texte** : au choix dans la liste.

### Textes du site
- Tous les textes de l'accueil (titre, phrase sous le mur, partie « tailles », bandeau cadeau, atelier), de la page Œuvres, des fiches (bloc « La technique », message du bouton Partager, bloc « Va avec »), du pied de page, de la page Informations, des questions fréquentes et de la page après paiement.
- Une ligne vide = nouveau paragraphe.
- Mots remplacés automatiquement : `{jours}`, `{livraison}`, `{port}`, `{delai}`, `{artiste}`, `{nom}`, `{ville}` (et `{titre}` dans le message de partage).

### Mentions légales
- Nom, statut, SIRET, adresse, e-mail, TVA, zone de livraison, frais de retour, médiateur.
- Tant qu'un champ manque, le site affiche « à compléter » surligné : à remplir avant de vendre.
- Pour vendre ses propres tableaux, il faut déclarer l'activité (souvent le régime des artistes-auteurs auprès de l'URSSAF). À vérifier selon sa situation : ce guide n'est pas un conseil juridique.

## Paiement

Tant qu'aucun nom PayPal.me ni lien Stripe n'est réglé, le site propose de **réserver par message** et ne promet pas de paiement en ligne (textes « Paiement, tant qu'aucun lien… » dans Textes du site). Dès qu'un lien est réglé, les textes « carte ou PayPal » reviennent tout seuls.

### PayPal (le plus simple)
1. Activer son lien sur paypal.me (ex. `paypal.me/MonAtelier`).
2. Réglages du site → « Nom PayPal.me » : écrire `MonAtelier`.
3. PayPal ne bloque pas le tableau et ne demande pas l'adresse : passer le tableau en « Vendu » et demander l'adresse si elle manque dans la note.

### Stripe (carte bancaire, facultatif)
1. Créer son compte sur stripe.com (ses infos et son IBAN).
2. Pour chaque tableau : Liens de paiement → Créer.
   - Limiter le nombre de paiements à 1.
   - Collecter l'adresse de livraison.
   - Ajouter les frais de livraison (option « frais de port » du lien), du même montant que sur le site.
   - Après paiement, rediriger vers `https://subartkor.github.io/merci.html`.
3. Coller le lien dans le champ « Lien de paiement Stripe » du tableau.

PayPal et Stripe prennent une commission sur chaque vente, sans abonnement.

Faire un achat test de quelques euros, puis se rembourser, avant d'annoncer le site.

## Avant d'annoncer le site
- Vérifier chaque promesse affichée : frais et délai d'envoi, jours pour changer d'avis, emballage cadeau. Modifier ce qui ne peut pas être tenu.
- Envoyer en point relais (le tarif des frais de livraison) : à domicile, l'envoi coûte plus cher que ce que paie l'acheteur.
- Pour une 30 × 30, prendre un carton de 35 × 35 ou 40 × 40 cm (un 30 × 30 est trop juste), avec coins de protection. Peser un colis de 2 ou 3 toiles : au-delà de 1 kg, le point relais coûte plus que les 5,99 € payés.
- Envoyer le lien aux proches par WhatsApp avec 2 ou 3 photos, et le mettre dans la bio Instagram.
- Chaque fiche a un bouton « Partager cette œuvre » : il envoie la toile avec un message déjà écrit. Le proposer aux proches pour faire circuler une toile.

## Pour Sanae (technique)
- Si une modification n'apparaît pas après 5 minutes : dépôt GitHub → onglet **Actions** → relancer la dernière publication.
- Domaine personnalisé (ex. `piece-unique.fr`, environ 10 € par an) : à acheter puis à déclarer dans Settings → Pages du dépôt.
- Pour donner le site à Julien plus tard : il crée un compte GitHub, puis Settings → Transfer.
