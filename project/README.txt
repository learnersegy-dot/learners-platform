=======================================
Learners Platform - Setup Instructions
=======================================

1. CREATE SUPABASE PROJECT
   - Go to https://supabase.com and create a new project
   - Copy the Project URL and Anon Key (Settings > API)
   - Copy the Service Role Key (Settings > API — keep it secret!)

2. RUN THE SQL MIGRATION
   - Open Supabase SQL Editor
   - Paste the contents of supabase/migrations/init.sql
   - Run the query

3. ENABLE GOOGLE OAUTH
   - In Supabase Dashboard, go to Authentication > Providers
   - Enable Google provider and add your Google Client ID/Secret
   - Set the redirect URL to: https://your-site.com/auth/callback

4. CONFIGURE ENVIRONMENT VARIABLES
   - Rename .env.local.example to .env.local
   - Fill in your Supabase credentials:
     NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
     SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

5. ENABLE STORAGE BUCKETS
   - In Supabase Storage, create buckets named:
     * receipts (public)
     * courses (public)
   - Set appropriate RLS policies for file uploads

6. INSTALL DEPENDENCIES & RUN
   npm install
   npm run dev

7. SET ADMIN PASSWORD (Optional first step)
   - Navigate to /admin-panel/login
   - Default password: Learners##@2026
   - (You can update this in src/lib/constants.ts)

8. NOTES
   - The platform is fully RTL (Arabic)
   - Dark mode is enabled by default
   - Uses Cairo font from Google Fonts
   - Admin panel is hidden with no links on the site
   - Payment flow uses Vodafone Cash / Instapay + WhatsApp

=======================================