# Configuration du formulaire de contact

Cette documentation explique comment rendre le formulaire `/contact` fonctionnel en production avec :

- l'envoi des emails via Resend ;
- la protection anti-spam via Cloudflare Turnstile ;
- les variables d'environnement nécessaires.

## Fonctionnement actuel

Le formulaire envoie les demandes vers la route Next.js :

```txt
POST /api/contact
```

La route valide les champs, vérifie le CAPTCHA Turnstile, applique une limite de fréquence par IP, nettoie les contenus envoyés, puis transmet l'email via l'API Resend.

Le destinataire configuré est :

```txt
contact@enervia.org
```

## Variables d'environnement

Ajouter ces variables en production :

```env
CONTACT_TO_EMAIL=contact@enervia.org
CONTACT_FROM_EMAIL="Enervia <contact@enervia.org>"
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAxxxxxxxxxxxxxxxx
TURNSTILE_SECRET_KEY=0x4AAAAAxxxxxxxxxxxxxxxx
```

### Détail

`CONTACT_TO_EMAIL`
: Adresse qui reçoit les demandes du formulaire.

`CONTACT_FROM_EMAIL`
: Adresse utilisée comme expéditeur. Elle doit correspondre à un domaine validé dans Resend.

`RESEND_API_KEY`
: Clé API privée Resend. Ne jamais l'exposer côté navigateur.

`NEXT_PUBLIC_TURNSTILE_SITE_KEY`
: Clé publique Cloudflare Turnstile utilisée côté front.

`TURNSTILE_SECRET_KEY`
: Clé privée Cloudflare Turnstile utilisée côté serveur pour valider les tokens.

## Configuration Resend

1. Créer un compte sur [Resend](https://resend.com).
2. Dans Resend, ajouter le domaine d'envoi, idéalement un sous-domaine dédié comme :

```txt
mail.enervia.org
```

Resend recommande d'utiliser un sous-domaine pour isoler la réputation d'envoi.

3. Ajouter les enregistrements DNS indiqués par Resend chez le gestionnaire DNS du domaine :

- DKIM ;
- SPF ;
- éventuellement DMARC selon les recommandations affichées.

4. Dans Resend, cliquer sur la vérification des DNS.
5. Attendre que le domaine passe en statut `verified`.
6. Créer une API key dans Resend.
7. Ajouter cette clé dans l'environnement de production :

```env
RESEND_API_KEY=...
```

8. Configurer l'expéditeur :

```env
CONTACT_FROM_EMAIL=Enervia <contact@mail.enervia.org>
```

Si le domaine validé est directement `enervia.org`, il est possible d'utiliser :

```env
CONTACT_FROM_EMAIL="Enervia <contact@enervia.org>"
```

Les guillemets autour de `CONTACT_FROM_EMAIL` sont recommandés, car la valeur contient
des espaces et des chevrons.

## Configuration Cloudflare Turnstile

1. Créer ou utiliser un compte [Cloudflare](https://dash.cloudflare.com).
2. Aller dans Turnstile.
3. Créer un nouveau widget.
4. Nom conseillé :

```txt
Enervia - Formulaire de contact
```

5. Ajouter les hostnames autorisés :

```txt
enervia.org
www.enervia.org
```

Ajouter aussi le domaine de préproduction si nécessaire.

6. Récupérer :

- la `site key` ;
- la `secret key`.

7. Ajouter les clés dans l'environnement de production :

```env
NEXT_PUBLIC_TURNSTILE_SITE_KEY=...
TURNSTILE_SECRET_KEY=...
```

La `site key` est publique. La `secret key` doit rester privée.

## Configuration en local

En développement, le CAPTCHA n'est pas obligatoire si `TURNSTILE_SECRET_KEY` est vide.

Pour tester le formulaire localement sans vrai envoi :

```env
RESEND_API_KEY=
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
```

Dans ce cas, l'API retournera une erreur indiquant que le service d'envoi n'est pas configuré, ce qui est normal.

Pour tester l'envoi complet en local, renseigner :

```env
RESEND_API_KEY=...
NEXT_PUBLIC_TURNSTILE_SITE_KEY=...
TURNSTILE_SECRET_KEY=...
```

Puis relancer le serveur :

```bash
npm run dev
```

## Checklist de mise en production

- Le domaine ou sous-domaine d'envoi est vérifié dans Resend.
- `RESEND_API_KEY` est configurée côté hébergeur.
- `CONTACT_TO_EMAIL=contact@enervia.org`.
- `CONTACT_FROM_EMAIL` utilise une adresse autorisée par Resend.
- Le widget Turnstile contient les bons hostnames.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` est configurée.
- `TURNSTILE_SECRET_KEY` est configurée.
- Le site a été redéployé après ajout des variables.
- Un test réel du formulaire a été effectué depuis `/contact`.
- L'email arrive bien sur `contact@enervia.org`.
- Le bouton de réponse de l'email utilise bien l'adresse du visiteur.

## Sécurité en place

La route `/api/contact` applique :

- validation des champs requis ;
- validation email ;
- validation téléphone ;
- liste blanche des types de projet ;
- limite de taille de requête ;
- limite de fréquence par IP ;
- honeypot anti-bot ;
- vérification serveur du CAPTCHA Turnstile ;
- nettoyage des chaînes reçues ;
- échappement HTML dans l'email ;
- version texte de l'email.

## Fichiers concernés

```txt
src/components/pages/ContactPage.tsx
src/app/api/contact/route.ts
src/types/gtag.d.ts
.env.example
```

## Erreurs fréquentes

### "Le service d'envoi n'est pas encore configuré."

`RESEND_API_KEY` est absente ou vide.

### "La vérification anti-spam a échoué."

Vérifier :

- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` ;
- `TURNSTILE_SECRET_KEY` ;
- les hostnames autorisés dans Cloudflare Turnstile ;
- le redéploiement après modification des variables.

### L'email n'arrive pas

Vérifier :

- les logs Resend ;
- le statut du domaine dans Resend ;
- le dossier spam ;
- la valeur de `CONTACT_TO_EMAIL` ;
- la valeur de `CONTACT_FROM_EMAIL`.

### Erreur 502 sur `/api/contact`

La validation du formulaire et le CAPTCHA sont passés, mais Resend a refusé l'envoi.
Regarder les logs serveur Next.js : la route affiche `Resend email send failed` avec le
statut HTTP, l'expéditeur, le destinataire et le message retourné par Resend.

Causes fréquentes :

- le domaine de `CONTACT_FROM_EMAIL` n'est pas vérifié dans Resend ;
- l'adresse `from` ne correspond pas à un domaine autorisé ;
- la clé `RESEND_API_KEY` n'a pas les bons droits ;
- le compte Resend est encore limité au mode test ;
- l'adresse destinataire n'est pas autorisée si le compte est en environnement de test ;
- `CONTACT_FROM_EMAIL` n'est pas entouré de guillemets dans l'environnement.

## Références officielles

- [Resend - Managing Domains](https://resend.com/docs/dashboard/domains/introduction)
- [Cloudflare Turnstile - Get started](https://developers.cloudflare.com/turnstile/get-started/)
- [Cloudflare Turnstile - Server-side validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
