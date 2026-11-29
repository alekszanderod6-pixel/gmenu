# 🚀 FoodHub - Quick Start Guide

## ⚡ Fast Setup (5 Minutes)

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```
*Note: Use `--legacy-peer-deps` flag due to Next.js PWA package compatibility*

### 2. Setup Supabase Database
1. Create account at https://supabase.com
2. Create new project
3. Go to SQL Editor and run the entire `lib/supabase/schema.sql` file
4. Get your credentials from Settings → API

### 3. Configure Environment
Create `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
ADMIN_SECRET_CODE=YourSecretCode123
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_FOOD_PRICE=37.00
```

### 4. Run Development Server
```bash
npm run dev
```
Open http://localhost:3000

### 5. Create Admin User
1. Sign up through the website
2. In Supabase SQL Editor, run:
```sql
UPDATE public.profiles 
SET is_admin = TRUE 
WHERE email = 'your-email@company.com';
```

## 📦 What's Included

### User Features
- ✅ Secure authentication (signup/login/password reset)
- ✅ Browse daily menus (Mars 100 & Titan 130)
- ✅ Place orders within timeframes
- ✅ View order history & points
- ✅ Monthly billing view
- ✅ Profile management
- ✅ Support messaging
- ✅ Push notifications
- ✅ PWA installable on mobile/desktop

### Admin Features
- ✅ Upload daily menus with scheduling
- ✅ Track all orders by user/date/menu
- ✅ Generate & send monthly bills
- ✅ User management (block/unblock)
- ✅ CSV export for reports
- ✅ Payment details management
- ✅ Support inbox with responses
- ✅ Order deletion with secret code
- ✅ Dashboard analytics

## 🎨 Project Structure

```
menu/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Landing page
│   ├── layout.tsx         # Root layout with PWA config
│   ├── auth/              # Authentication pages
│   │   ├── login/
│   │   ├── signup/
│   │   ├── forgot-password/
│   │   └── reset-password/
│   ├── dashboard/         # User portal
│   │   ├── layout.tsx     # Dashboard navigation
│   │   ├── page.tsx       # Dashboard home
│   │   ├── menu/          # Menu browsing & ordering
│   │   ├── orders/        # Order history
│   │   ├── profile/       # User profile
│   │   └── support/       # Help & support
│   └── admin/             # Admin dashboard
│       ├── layout.tsx     # Admin navigation
│       ├── page.tsx       # Admin home
│       ├── menus/         # Menu management
│       ├── orders/        # Order tracking
│       ├── users/         # User management
│       ├── billing/       # Billing system
│       ├── support/       # Support inbox
│       └── settings/      # Settings & payment details
├── components/
│   └── ui/                # Reusable UI components
├── lib/
│   ├── supabase/
│   │   ├── client.ts      # Supabase client config
│   │   └── schema.sql     # Complete database schema
│   ├── types.ts           # TypeScript interfaces
│   └── utils.ts           # Helper functions
├── public/
│   └── manifest.json      # PWA manifest
├── .env.local.example     # Environment template
├── README.md              # Full documentation
├── SETUP_GUIDE.md         # Detailed setup instructions
└── QUICK_START.md         # This file
```

## 🌐 Deploy to Vercel

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/alekszanderod6-pixel/gmenu.git
git push -u origin main

# 2. Deploy on Vercel
# - Visit vercel.com
# - Import from GitHub
# - Add environment variables
# - Deploy!
```

## 🎯 Key Features Explained

### Menu System
- Two menu types: **Mars 100** & **Titan 130**
- Each menu can have multiple food items
- Admin sets ordering start/end times
- Optional push notifications when published

### Points System
- Users see orders as "points" (1 order = 1 point)
- Admin tracks actual money (GH₵37 per order)
- Monthly bills sent to individual users
- CSV export for accounting

### Security
- Row Level Security (RLS) in database
- Admin-only routes protected
- Blocked users cannot access system
- Order deletion requires secret code
- Session persistence across devices

### Billing Workflow
1. Users order food throughout the month
2. Orders tracked automatically
3. Admin reviews monthly totals
4. Admin sends bills to users
5. Users see bill in their portal
6. Admin exports CSV for records

## 🐛 Troubleshooting

**npm install fails:**
```bash
npm install --legacy-peer-deps
```

**Can't access admin dashboard:**
```sql
-- Run in Supabase SQL Editor
UPDATE public.profiles 
SET is_admin = TRUE 
WHERE email = 'your-email';
```

**Supabase connection error:**
- Verify .env.local credentials
- Check Supabase project is active
- Ensure schema.sql was executed

**Build fails:**
- Clear node_modules: `rm -rf node_modules package-lock.json`
- Reinstall: `npm install --legacy-peer-deps`
- Check for TypeScript errors

## 📞 Next Steps

1. ✅ Complete setup above
2. ✅ Create your admin account
3. ✅ Upload sample menus (provided in requirements)
4. ✅ Test order placement
5. ✅ Configure payment details in admin settings
6. ✅ Invite team members to sign up
7. ✅ Deploy to production
8. ✅ Install PWA on mobile devices

## 🎨 Customization

**Change Colors:** Edit `tailwind.config.ts`
**Change Food Price:** Update `.env.local` → `NEXT_PUBLIC_FOOD_PRICE`
**Change App Name:** Update manifest.json and all page titles
**Add Logo:** Add images to `public/` folder

## 📊 Sample Data

The project includes sample menu items from November 26-28, 2026 for both Mars 100 and Titan 130. These are referenced in your requirements and can be added through the admin dashboard once setup is complete.

## 🎉 You're Ready!

Your FoodHub platform includes everything needed for a complete workplace food ordering system. The codebase is production-ready with:
- Modern Next.js 14 architecture
- Secure Supabase backend
- Beautiful Tailwind UI
- PWA support
- Real-time notifications
- Complete admin tools

Happy ordering! 🍽️
