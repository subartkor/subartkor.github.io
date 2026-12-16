# Mettre le site en ligne et le confier à ton ami

Tout est gratuit : GitHub (stockage et hébergement du site) + Pages CMS (l'espace admin).
Ton ami n'a besoin que de son e-mail : pas de compte GitHub, pas de code.

## Étape 1 — Toi, une seule fois (environ 15 minutes, sur ordinateur)

1. Crée un compte gratuit sur github.com.
2. Clique « New repository ». Nom : `galerie` (ou le nom de la galerie). Choisis **Public**. Crée-le.
3. Clique « uploading an existing file » et glisse **tout le contenu** du dossier `site-pro`
   (y compris le fichier caché `.pages.yml` : sur Mac, Cmd + Maj + . pour l'afficher). Valide (« Commit changes »).
4. Dans le dépôt : Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)` → Save.
   Après une ou deux minutes, le site est en ligne à `https://TON-PSEUDO.github.io/galerie/`.
5. Va sur **app.pagescms.org**, connecte-toi avec GitHub, autorise l'accès au dépôt `galerie`.
6. Dans Pages CMS, ouvre le dépôt → **Collaborators** → invite l'e-mail de ton ami.

## Étape 2 — Ton ami, depuis son téléphone

1. Il ouvre l'e-mail d'invitation, puis **app.pagescms.org** (il peut l'ajouter à son écran d'accueil).
2. **Tableaux** : « Ajouter » → titre, photo (appareil photo ou galerie), prix, format, statut → **Enregistrer**.
   Pour modifier un prix ou marquer un tableau « Vendu » : il l'ouvre, change, enregistre.
3. **Réglages du site** : nom de la galerie, son nom d'artiste, e-mail, WhatsApp, Instagram, date limite de Noël.
   Quand les vraies photos sont en place : supprimer les tableaux d'exemple et décocher « mention œuvres d'exemple ».
4. Chaque enregistrement **publie automatiquement** : le site est à jour une à deux minutes plus tard.

## Étape 3 — Paiement par carte (ton ami, quand il est prêt)

1. Il crée son propre compte sur stripe.com (ses infos et son IBAN : l'argent va directement chez lui).
2. Pour chaque tableau : Liens de paiement → Créer → le tableau à son prix.
   - « Limiter le nombre de paiements » = 1 (pièce unique).
   - Collecter l'adresse de livraison.
   - Après paiement : rediriger vers `https://ADRESSE-DU-SITE/merci.html`.
3. Il colle le lien dans le champ « Lien de paiement Stripe » du tableau. Le bouton « Acheter » apparaît.
4. Après une vente : statut → « Vendu ».

Stripe n'a pas d'abonnement mais prend une commission sur chaque vente.

## Option simple — PayPal (sans rien créer par tableau)

1. Ton ami crée (ou utilise) son compte PayPal et active son lien sur paypal.me (ex. `paypal.me/MonAtelier`).
2. Dans **Réglages du site** → « Nom PayPal.me » : il écrit `MonAtelier`.
3. Toutes les fiches affichent alors « Payer avec PayPal », avec le bon prix déjà rempli.

Différences avec Stripe :
- PayPal ne bloque pas le tableau après paiement : il faut le passer en « Vendu » rapidement.
- L'adresse de livraison n'est pas demandée automatiquement : l'acheteur l'écrit dans la note, ou on la lui demande.
- PayPal prend aussi une commission sur les ventes.

Les deux peuvent coexister : « Acheter par carte » (Stripe) et « Payer avec PayPal » s'affichent l'un sous l'autre.

## Bon à savoir
- Plus tard, tu peux transférer le dépôt GitHub à ton ami (Settings → Transfer) pour qu'il en soit propriétaire.
- Un nom de domaine à lui (ex. `piece-unique.fr`) est optionnel, environ 10 € par an.
- Avant d'ouvrir les ventes : compléter `legal.html` (mentions légales et CGV obligatoires en France).
- Photos : de face, lumière du jour, le tableau seul et bien droit. Les formats JPG ou PNG passent partout.
