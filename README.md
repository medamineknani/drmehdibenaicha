# Site de la clinique — Dr Mehdi Ben Aicha

Site vitrine trilingue (français, arabe, anglais) de la clinique, avec un
formulaire de contact et une **base de données propre au site** : les
demandes de contact reçues par le formulaire sont enregistrées dans une base
SQLite qui appartient au déploiement, et sont lues depuis un espace
praticien protégé par mot de passe.

Le site ne dépend d’aucun service tiers pour conserver les messages : la base
est un fichier sur le disque du serveur, et ce fichier est la seule chose à
sauvegarder.

---

## 1. Contenu du dépôt

| Chemin | Rôle |
| --- | --- |
| `src/app/[locale]/` | Pages publiques, une par langue (`fr`, `ar`, `en`) |
| `src/app/(admin)/admin/` | Espace praticien : connexion, tableau de bord, statuts, suppression |
| `src/app/api/contact/` | Formulaire de contact : validation, anti-spam, enregistrement |
| `src/app/api/admin/` | Connexion, déconnexion, changement de statut, suppression |
| `src/lib/db/` | Connexion SQLite, schéma et requêtes des demandes de contact |
| `src/lib/admin-session.ts` | Session signée du praticien (HMAC) |
| `src/lib/request.ts` | Limitation du nombre de requêtes par adresse |
| `src/proxy.ts` | Redirections de langue, 404 localisées, garde de l’espace praticien |
| `src/content/`, `src/i18n/` | Contenu éditorial et dictionnaires des trois langues |
| `tests/` | Tests automatisés (Vitest) |
| `scripts/check-content.mjs` | Contrôle de la qualité des textes |

---

## 2. Démarrage en local

```bash
npm install
cp .env.example .env        # renseignez ADMIN_PASSWORD pour ouvrir l’espace praticien
npm run dev                 # http://localhost:3000
```

Les commandes disponibles :

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` / `npm start` | Build de production puis serveur |
| `npm run test` | Tests automatisés (Vitest) |
| `npm run typecheck` | Vérification des types |
| `npm run lint` | Analyse statique (ESLint) |
| `npm run content:check` | Contrôle des textes des trois langues |
| `npm run backup` | Sauvegarde cohérente de la base (voir §7) |
| `npm run qa` | Les cinq vérifications ci-dessus, dans l’ordre |

---

## 3. Variables d’environnement

Toutes les variables sont documentées dans `.env.example`. Les deux seules
obligatoires pour l’espace praticien sont `ADMIN_PASSWORD` et
`ADMIN_SESSION_SECRET`.

| Variable | Rôle | Défaut |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Mot de passe de l’espace praticien. **Vide = espace fermé.** | — |
| `ADMIN_SESSION_SECRET` | Secret de signature de la session. | `ADMIN_PASSWORD` |
| `DATABASE_PATH` | Chemin du fichier SQLite. | `./data/clinic.sqlite` |
| `CONTACT_RATE_LIMIT` | Nombre de demandes acceptées par adresse. `0` désactive la limite. | `5` |
| `CONTACT_RATE_LIMIT_WINDOW_MINUTES` | Fenêtre de comptage, en minutes. | `60` |
| `CONTACT_RATE_LIMIT_SALT` | Sel du hachage des adresses. | dérivé du secret |
| `CONTACT_EMAIL_TO` | Destinataire de la notification. | adresse du site |
| `CONTACT_EMAIL_FROM` | Expéditeur de la notification. Sans elle, aucune notification. | — |
| `RESEND_API_KEY` | Clé du fournisseur d’envoi. | — |
| `NEXT_PUBLIC_SITE_URL` | Adresse publique du site (sitemap, métadonnées). | — |

> L’espace praticien reste **fermé** tant que `ADMIN_PASSWORD` n’est pas
> défini : une erreur de configuration ne peut pas exposer les demandes de
> contact.

---

## 4. La base de données

### 4.1 Choix technique

La base est un fichier **SQLite** (`better-sqlite3`), en mode WAL :

- aucune base distante, aucun abonnement, aucun service à exploiter ;
- une seule écriture concurrente : pas de conflit entre deux visiteurs ;
- le fichier est lisible avec n’importe quel outil SQLite ;
- la sauvegarde est une copie de fichier.

### 4.2 Emplacement

`DATABASE_PATH` désigne le fichier. Les chemins relatifs sont résolus depuis
le dossier de l’application. Le dossier parent est créé au démarrage.

### 4.3 Schéma

Version du schéma : **1** (stockée dans l’en-tête SQLite, `user_version`).

Table `contact_submissions` :

| Colonne | Type | Contenu |
| --- | --- | --- |
| `id` | INTEGER | Clé primaire auto-incrémentée |
| `created_at` | TEXT | Date de réception (ISO 8601, UTC) |
| `name` | TEXT | Nom du visiteur |
| `email` | TEXT | Adresse électronique |
| `phone` | TEXT | Téléphone (facultatif) |
| `subject` | TEXT | Objet (facultatif) |
| `message` | TEXT | Message |
| `locale` | TEXT | Langue du formulaire (`fr`, `ar`, `en`) |
| `status` | TEXT | `new`, `read` ou `archived` |
| `notified` | INTEGER | `1` si la notification e-mail a partir |
| `ip_hash` | TEXT | Hachage salé de l’adresse (anti-spam, jamais en clair) |

Deux index : `created_at` (ordre du tableau de bord) et `status` (filtres).

### 4.4 Migrations

Les migrations sont versionnées et appliquées automatiquement, dans l’ordre,
au premier accès à la base (`src/lib/db/client.ts`) :

1. ouvrir le fichier (création du dossier et du fichier si besoin) ;
2. activer le mode WAL, les clés étrangères et `busy_timeout` ;
3. lire `user_version` ;
4. appliquer chaque migration manquante, puis écrire le nouveau `user_version`.

**Ajouter une migration** : ajouter une entrée dans l’objet `MIGRATIONS` de
`src/lib/db/client.ts` avec le numéro suivant, en partant d’un `CREATE TABLE`
ou d’un `ALTER TABLE` idempotent (`IF NOT EXISTS`). Incrémentez
`SCHEMA_VERSION`. Le changement est appliqué au prochain démarrage du
serveur — le site ne demande aucune commande manuelle.

Les migrations sont testées dans `tests/database.test.ts` (création, upgrade,
persistance).

---

## 5. Espace praticien

- Adresse : `https://<domaine>/admin` (hors indexation, voir `src/app/robots.ts`).
- La session est un cookie **signé** (HMAC-SHA256), `HttpOnly`, `SameSite=Lax`,
  valable **8 heures**. Le mot de passe n’est jamais stocké en clair et ne
  quitte jamais le serveur.
- Sans session valide, `/admin` répond **307** vers `/admin/login`.
- Les écritures (statut, suppression) sont refusées sans session valide, et
  refusées si la requête vient d’un autre site (`Origin`).
- La suppression est définitive ; le tableau de bord demande une confirmation.

---

## 6. Déploiement

### 6.1 Docker (recommandé)

```bash
cp .env.example .env        # renseignez ADMIN_PASSWORD, ADMIN_SESSION_SECRET, …
docker compose up -d --build
```

Le service écoute sur `http://localhost:3000`. La base vit dans le volume
Docker `clinic-data`, monté sur `/app/data` : elle survit à la reconstruction
de l’image et au redémarrage du conteneur.

L’image est multi-étapes : dépendances, build, puis exécution sans
développement, avec un utilisateur non privilégié (`nextjs`) et un contrôle
de santé.

### 6.2 Sans Docker

```bash
npm ci
npm run build
npm start
```

Prévoyez un dossier **persistant** pour `DATABASE_PATH` (par exemple
`/var/lib/drbenaicha/clinic.sqlite`) et des droits d’écriture pour
l’utilisateur du service.

### 6.3 Reverse proxy

Le site doit être servi en HTTPS : le cookie de session est marqué `Secure`
en production. Le proxy doit transmettre les en-têtes `Host` et
`X-Forwarded-For` : l’adresse du visiteur sert à la limitation du spam.

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

> `X-Forwarded-Host` est important : le site s’en sert pour construire les
> redirections. Sans lui, une redirection enverrait le visiteur vers
> `http://127.0.0.1:3000/…` au lieu de l’adresse publique du site.
>
> `X-Forwarded-Proto` est recommandé, mais le site n’en dépend pas : une
> adresse publique est toujours considérée comme servie en HTTPS, puisque le
> cookie de session est `Secure` en production.

---

## 7. Sauvegarde et restauration

Le mode WAL crée trois fichiers (`clinic.sqlite`, `clinic.sqlite-wal`,
`clinic.sqlite-shm`). Copier ces trois fichiers pendant que le site écrit
n’est pas sûr : la sauvegarde est donc faite par SQLite lui-même, qui produit
un fichier unique et cohérent.

**Sauvegarde** — le script crée un fichier qui ne peut pas écraser une
sauvegarde existante :

```bash
# dans le conteneur
docker compose exec site node scripts/backup.mjs /app/data/backup.sqlite
# ou en dehors, si le dossier de données est monté
DATABASE_PATH=/var/lib/drbenaicha/clinic.sqlite node scripts/backup.mjs
```

Le script utilise `VACUUM INTO` : la sauvegarde est cohérente même si le site
reçoit une demande au même moment.

**Restauration** :

```bash
docker compose stop site
docker compose cp ./backup-2026-12-07.sqlite site:/app/data/clinic.sqlite
docker compose rm -f site
docker compose start site
```

> La restauration remplace le fichier. Conservez toujours une copie de
> l’existant avant de restaurer.

---

## 8. Tâches courantes

| Besoin | Commande |
| --- | --- |
| Voir les demandes | `/admin` (filtres par statut) |
| Marquer comme traitée | bouton « Marquer comme traitée » |
| Archiver | bouton « Archiver » |
| Supprimer définitivement | bouton « Supprimer » (confirmation) |
| Sauvegarder | voir §7 |
| Changer le mot de passe | modifier `ADMIN_PASSWORD`, puis redémarrer |
| Changer le secret de session | modifier `ADMIN_SESSION_SECRET`, puis redémarrer (les sessions ouvertes sont invalidées) |

Redémarrer le service après une modification de `.env` :

```bash
docker compose up -d --force-recreate site
```

---

## 9. Sécurité

- Mots de passe comparés en temps constant (`timingSafeEqual`).
- Adresse du visiteur jamais stockée en clair : seul un hachage salé l’est.
- Limitation du nombre de demandes par adresse, avec fenêtre configurable.
- Champ « honeypot » anti-robot dans le formulaire.
- Erreurs internes jamais renvoyées au visiteur : l’API répond avec un moyen de
  contact de repli.
- En-têtes `noindex` sur l’espace praticien et exclusion de `/admin` dans
  `robots.txt` et `sitemap.xml`.

---

## 10. Les images du site

Chaque intervention et chaque spécialité possède **sa propre image**, nommée
d’après elle : `/images/<intervention>.webp` et
`/images/specialite-<spécialité>.webp`. Un test (`tests/content-integrity.test.ts`)
vérifie le nom, l’existence du fichier et l’unicité des illustrations : la
photo d’une chirurgie du sein ne peut pas ouvrir une page de liposuccion.

| Script | Effet |
| --- | --- |
| `npm run images:logo` | Régénère le logo transparent, la marque, l’icône et le favicon à partir de `logo.webp` |
| `node scripts/optimize-images.mjs` | Produit, pour chaque image, la variante complète et la variante `-sm` en WebP |
| `node scripts/set-image.mjs <intervention> <fichier>` | Remplace l’illustration d’une intervention, en français et en arabe d’un coup |
| `node scripts/make-trauma-illustration.mjs` | Redessine l’illustration de la chirurgie traumatologique (mandibule fracturée, plaque et vis) |
| `node scripts/french-typography.mjs` | Replace les espaces insécables devant `: ; ? !` et dans les guillemets |

> **Après avoir ajouté une image dans `public/images/`, redémarrez le serveur
> de production** : Next.js recense les fichiers statiques au démarrage, et
> une image ajoutée ensuite n’est pas servie avant le redémarrage.

---

## 11. Vérifications avant livraison

```bash
npm run qa
```

Cette commande enchaîne le contrôle des contenus, la vérification des types,
l’analyse statique, les tests et le build de production. Le site est
attendu **entièrement vert**.
