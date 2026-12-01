# DealerScope private auction portal

## 1. Create the database tables
In Supabase, open **SQL Editor → New query**, paste all of `supabase/schema.sql`, and click **Run**.

## 2. Create staff login accounts
In Supabase, open **Authentication → Users → Add user**. Create an account for each authorized employee. Do not enable public sign-ups for this private portal.

## 3. Deploy with Vercel
Import this private GitHub repository into Vercel. Add these Environment Variables in Vercel:
- `NEXT_PUBLIC_SUPABASE_URL` = your Supabase Project/API URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase publishable key

Then deploy.

## 4. Local environment
Copy `.env.example` to `.env.local` and fill in the same two values. Run `npm install` then `npm run dev`.

## Security
The publishable/anon key is designed for browser use; database access is restricted by RLS to authenticated users. Never put a Supabase `service_role` or secret key in the browser or GitHub. This starter grants all authenticated project users access to all vehicle and recon rows; only create accounts for authorized staff.

## Current starter scope
Login, shared vehicle list, vehicle creation, recon work creation, recon totals, and inventory counts. Auction sale fields exist in the schema but editing/reporting, photos, detailed audit history, and advanced profit reporting are follow-on features.
