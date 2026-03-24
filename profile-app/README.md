# User Profile App — Next.js + Supabase

A full-stack user auth and profile management app built with **Next.js 14**, **Supabase**, and **Tailwind CSS**, ready to deploy on **Vercel**.

## Features
- Email/password sign up & sign in
- Email confirmation flow
- Protected routes via Next.js middleware
- Profile landing page after login
- First-time users redirected to profile setup form
- Edit profile with name, username, bio, phone, address
- Avatar/profile photo upload to Supabase Storage
- Fully responsive UI

---

## Setup

### 1. Create a Supabase project
Go to [supabase.com](https://supabase.com), create a new project, and note your **Project URL** and **anon public key** from `Settings > API`.

### 2. Run the database schema
In the Supabase **SQL Editor**, paste and run the contents of `supabase-schema.sql`.
This creates:
- The `profiles` table with Row Level Security
- A trigger to auto-create a profile row on signup
- The `avatars` storage bucket with appropriate policies

### 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Install dependencies & run locally

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project in [vercel.com](https://vercel.com)
3. Set the **Root Directory** to `profile-app`
4. Add environment variables in Vercel project settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy

### Configure Supabase Auth redirect URLs
In Supabase Dashboard → **Authentication → URL Configuration**:
- **Site URL**: `https://your-app.vercel.app`
- **Redirect URLs**: `https://your-app.vercel.app/auth/callback`

---

## Project Structure

```
src/
├── app/
│   ├── auth/
│   │   ├── callback/route.ts    # OAuth/email callback handler
│   │   ├── login/page.tsx       # Login page
│   │   ├── signup/page.tsx      # Signup page
│   │   └── signout/route.ts     # Sign out handler
│   ├── profile/
│   │   ├── page.tsx             # Profile landing page
│   │   ├── setup/page.tsx       # First-time setup form
│   │   └── edit/page.tsx        # Edit profile form
│   ├── layout.tsx
│   └── page.tsx                 # Root redirect
├── components/
│   ├── AvatarUpload.tsx         # Image upload to Supabase Storage
│   ├── Navbar.tsx               # Top navigation
│   └── ProfileForm.tsx          # Shared profile form (setup + edit)
├── lib/
│   ├── supabase/
│   │   ├── client.ts            # Browser Supabase client
│   │   ├── server.ts            # Server Supabase client
│   │   └── middleware.ts        # Session refresh middleware
│   └── types.ts                 # TypeScript types
└── middleware.ts                 # Route protection
```
