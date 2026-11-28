# 🛍️ Boutique de pagnes

Boutique en ligne pour un vendeur de pagnes au Bénin : les clients parcourent le catalogue, voient les prix et la disponibilité, puis commandent **en un clic sur WhatsApp**. Le vendeur gère ses produits depuis un espace admin, sans toucher au code.

**🌐 Démo : [boutique-pagnes.vercel.app](https://boutique-pagnes.vercel.app)**

![Next.js](https://img.shields.io/badge/Next.js_16-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232a?logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3fcf8e?logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06b6d4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000?logo=vercel&logoColor=white)

![Page d'accueil](docs/screenshots/accueil.jpg)

<table>
  <tr>
    <td width="68%"><img src="docs/screenshots/catalogue.jpg" alt="Catalogue avec filtres"/></td>
    <td width="32%"><img src="docs/screenshots/produit-mobile.jpg" alt="Fiche produit sur mobile"/></td>
  </tr>
  <tr>
    <td align="center"><sub>Catalogue avec recherche et filtres</sub></td>
    <td align="center"><sub>Fiche produit sur mobile</sub></td>
  </tr>
</table>

## Pourquoi ce projet

Au Bénin, beaucoup de boutiques vendent surtout via WhatsApp. Le problème : les clients demandent sans cesse « c'est encore disponible ? » et « c'est combien ? », et le vendeur renvoie les mêmes photos à chaque fois. Ce site sert de **vitrine toujours à jour** : le client choisit son pagne en ligne, et le message WhatsApp part avec la référence, le prix et le lien du produit déjà remplis.

## Fonctionnalités

**Côté client**
- Catalogue avec recherche (nom, marque, référence) et filtres par type, marque et disponibilité
- Fiche produit avec bouton « Commander sur WhatsApp » et message pré-rempli
- Aperçu riche (photo, nom, prix) quand on partage un lien sur WhatsApp ou Facebook
- Pensé pour le mobile : photos optimisées avec `next/image`, menu adapté, bouton WhatsApp flottant
- Référencement : sitemap dynamique, données structurées `Product` (prix et stock visibles sur Google)

**Côté admin** (`/admin`)
- Connexion sécurisée par e-mail et mot de passe (Supabase Auth)
- Ajout, modification et suppression de pagnes, avec envoi de photo (Supabase Storage)
- Bascule « disponible / épuisé » en un clic
- Partage direct d'un produit sur WhatsApp, copie du lien

![Espace admin](docs/screenshots/admin.jpg)

## Architecture

```
app/
├── page.tsx                  Accueil
├── catalogue/                Catalogue (filtres via ?type= et ?marque=)
├── produit/[slug]/           Fiche produit + métadonnées + JSON-LD
├── admin/                    Connexion, liste, ajout, modification
├── og/                       Image d'aperçu générée (next/og)
└── sitemap.ts, robots.ts     Référencement
components/                   Composants UI (ProductCard, CatalogueClient, admin/…)
lib/
├── products.ts               Lecture des produits (Supabase ou données de démo)
└── supabase/                 Clients serveur/navigateur, contrôle admin
proxy.ts                      Rafraîchissement de la session sur /admin
supabase/schema.sql           Tables, règles RLS, bucket de photos
```

### Sécurité

Les droits ne sont pas vérifiés seulement dans l'interface : ils le sont **dans la base de données**, grâce au Row Level Security de Supabase. Tout le monde peut lire le catalogue, mais seuls les e-mails listés dans la table `admins` peuvent créer, modifier ou supprimer des produits et des photos (fonction `is_admin()`). Même avec la clé publique, un visiteur ne peut rien modifier.

## Lancer le projet en local

```bash
git clone https://github.com/Sososmy/Boutique-Pagnes.git
cd Boutique-Pagnes
npm install
npm run dev
```

Ouvre http://localhost:3000. **Sans configuration, le site fonctionne avec 6 pagnes de démo** (`data/products.ts`).

### Connecter Supabase

1. Crée un projet sur [supabase.com](https://supabase.com).
2. Dans **SQL Editor**, exécute `supabase/schema.sql`.
3. Dans **Authentication → Users**, crée l'utilisateur admin (e-mail + mot de passe).
4. Autorise cet e-mail dans **SQL Editor** :
   ```sql
   insert into public.admins (email) values ('ton-email@exemple.com');
   ```
5. Dans **Authentication → Sign In / Providers**, désactive **Allow new users to sign up**.
6. Copie `.env.example` en `.env.local` et renseigne les clés (**Project Settings → API**).
7. Relance `npm run dev`, puis va sur `/admin/login`.

### Variables d'environnement

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clé publique Supabase |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (facultatif, pour le sitemap et les aperçus) |

Le numéro WhatsApp de la boutique se règle dans `data/products.ts` (`whatsappNumber`).

## Déploiement

Le site est déployé sur **Vercel** : chaque `git push` sur `main` déclenche un nouveau déploiement. Les variables d'environnement se configurent dans **Vercel → Settings → Environment Variables**.

## Pistes d'amélioration

- Galerie de plusieurs photos par pagne
- Panier multi-produits envoyé en un seul message WhatsApp
- Statistiques des produits les plus consultés

## Auteur

**Sosthène Savi** — étudiant en Intelligence Artificielle à l'IFRI (Université d'Abomey-Calavi), Bénin.
GitHub : [@Sososmy](https://github.com/Sososmy)
