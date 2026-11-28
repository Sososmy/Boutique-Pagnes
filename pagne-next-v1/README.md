# Boutique de pagnes — Next.js + Supabase

## Lancer le site
```bash
npm install
npm run dev
```
Puis ouvrir http://localhost:3000

## Connecter Supabase
1. Créer un projet Supabase.
2. Dans **SQL Editor**, exécuter `supabase/schema.sql`.
3. Dans **Authentication > Users**, créer l'utilisateur admin (e-mail + mot de passe).
4. Dans **SQL Editor**, autoriser cet e-mail :
   ```sql
   insert into public.admins (email) values ('ton-email@exemple.com');
   ```
5. ⚠️ Dans **Authentication > Sign In / Providers**, désactiver **Allow new users to sign up**.
6. Copier `.env.example` en `.env.local` et renseigner :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
7. Redémarrer `npm run dev`.
8. Aller sur `/admin/login`.

Sans `.env.local`, le site continue de fonctionner avec les produits fictifs de `data/products.ts`.

## WhatsApp
Le numéro provisoire est configuré dans `data/products.ts` : `2290197081750`.
