# FoodHub - Complete Setup Guide

## 🎯 Project Overview

FoodHub is a workplace food ordering platform with:
- User portal for ordering meals
- Admin dashboard for menu and order management
- Real-time notifications
- Monthly billing system
- PWA support for mobile installation

## 📋 Prerequisites

Before starting, ensure you have:
- [ ] Node.js 18+ installed ([Download](https://nodejs.org/))
- [ ] Git installed
- [ ] A Supabase account ([Sign up](https://supabase.com))
- [ ] A Vercel account for deployment ([Sign up](https://vercel.com))
- [ ] GitHub account

## 🚀 Step-by-Step Setup

### Step 1: Install Dependencies

```bash
cd c:\Users\aleks\Desktop\WebDev_1\menu
npm install
```

This will install all required packages including Next.js, Supabase, Tailwind CSS, and more.

### Step 2: Set Up Supabase

#### 2.1 Create a New Project
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Click "New Project"
3. Fill in:
   - **Name**: FoodHub (or your preferred name)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your location
4. Click "Create new project" and wait for setup

#### 2.2 Run Database Schema
1. In Supabase Dashboard, go to **SQL Editor**
2. Click "New Query"
3. Open `lib/supabase/schema.sql` from your project
4. Copy ALL the SQL code
5. Paste into Supabase SQL Editor
6. Click "Run" or press Ctrl+Enter
7. You should see "Success. No rows returned"

#### 2.3 Get API Credentials
1. Go to **Settings** → **API**
2. Find and copy:
   - **Project URL** (looks like: https://xxxxx.supabase.co)
   - **anon public** key (under Project API keys)
   - **service_role** key (under Project API keys) ⚠️ Keep this secret!

### Step 3: Configure Environment Variables

1. In your project root, create `.env.local` file:

```bash
# Copy the example file
copy .env.local.example .env.local
```

2. Open `.env.local` and fill in your values:

```env
# From Supabase Dashboard → Settings → API
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# Create a strong secret code for admin operations
ADMIN_SECRET_CODE=YourStrongSecretCode123!

# Local development
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Food price in GH₵
NEXT_PUBLIC_FOOD_PRICE=37.00
```

### Step 4: Test Local Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser. You should see the FoodHub homepage!

### Step 5: Create Your First Admin Account

#### 5.1 Sign Up as a Regular User
1. Go to http://localhost:3000
2. Click "Sign Up"
3. Fill in your details with your work email
4. Complete signup

#### 5.2 Promote to Admin
1. Go to Supabase Dashboard → **SQL Editor**
2. Run this query (replace with your email):

```sql
UPDATE public.profiles 
SET is_admin = TRUE 
WHERE email = 'your-email@company.com';
```

3. Sign out and sign in again
4. You should now be redirected to `/admin` dashboard

### Step 6: Add Sample Menu Data

To populate the platform with the sample menus you provided:

1. Login as admin
2. Go to **Menus** → **Create Menu**
3. Add the menus for each day:

**November 26, 2026 - Mars 100:**
- Menu Type: MARS_100
- Date: 2026-11-26
- Items:
  * Fish, Egg & waakye spaghetti/gari shito
  * Mixed protein groundnut soup boiled okro kokonte
  * Egg and sardine sandwich with drink
- Ordering times: Set appropriate times

**November 26, 2026 - Titan 130:**
- Menu Type: TITAN_130
- Date: 2026-11-26
- Items:
  * Fried rice with chicken shito
  * Fomfom with fish and kako stew
  * Fried yam and sweet potato with gizzard green chilli
  * Rockies with can malt

Repeat for November 27 and 28 menus.

### Step 7: GitHub Setup

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - FoodHub workplace food ordering platform"

# Add remote
git remote add origin https://github.com/alekszanderod6-pixel/gmenu.git

# Push to main branch
git branch -M main
git push -u origin main
```

### Step 8: Deploy to Vercel

#### 8.1 Connect to Vercel
1. Go to [Vercel Dashboard](https://vercel.com/new)
2. Click "Import Project"
3. Import from GitHub: `alekszanderod6-pixel/gmenu`
4. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: npm run build
   - **Output Directory**: .next

#### 8.2 Add Environment Variables
In Vercel project settings, add all variables from `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
ADMIN_SECRET_CODE
NEXT_PUBLIC_FOOD_PRICE
```

For `NEXT_PUBLIC_APP_URL`, use your Vercel domain (e.g., `https://gmenu.vercel.app`)

#### 8.3 Deploy
1. Click "Deploy"
2. Wait for deployment to complete
3. Visit your live site!

### Step 9: Configure Supabase Auth for Production

1. In Supabase Dashboard → **Authentication** → **URL Configuration**
2. Add your Vercel URL to:
   - **Site URL**: `https://your-app.vercel.app`
   - **Redirect URLs**: 
     * `https://your-app.vercel.app/**`
     * `http://localhost:3000/**` (for local development)

## 🔧 Additional Configuration

### Enable Push Notifications

For web push notifications to work:
1. Users need to allow notifications in their browser
2. The app will request permission automatically
3. PWA must be installed for best experience

### Payment Details Setup

1. As admin, go to **Settings** → **Payment Details**
2. Add your company's payment information:
   - Payment method (Mobile Money, Bank Transfer, etc.)
   - Account number
   - Account name
   - Network (MTN, Vodafone, etc.)
   - Additional instructions

### Create Additional Admin Users

```sql
UPDATE public.profiles 
SET is_admin = TRUE 
WHERE email IN ('admin2@company.com', 'admin3@company.com');
```

## 📱 Installing as PWA

### On Android/iOS:
1. Open site in Chrome/Safari
2. Tap menu → "Add to Home Screen"
3. App icon appears on device

### On Desktop:
1. Open site in Chrome/Edge
2. Click install icon in address bar
3. Or Settings → "Install FoodHub"

## 🎨 Customization

### Change Colors
Edit `tailwind.config.ts` to modify the color palette

### Change Food Price
Update `NEXT_PUBLIC_FOOD_PRICE` in environment variables

### Change App Name
Update in:
- `public/manifest.json`
- `app/layout.tsx` metadata
- All page titles

## 🐛 Troubleshooting

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Database connection issues
- Verify Supabase credentials in `.env.local`
- Check if Supabase project is active
- Ensure RLS policies are correctly set

### Build fails on Vercel
- Check all environment variables are set
- Verify no syntax errors in code
- Check Vercel build logs for specific errors

### Users can't sign up
- Check Supabase Auth is enabled
- Verify email confirmation settings in Supabase
- Check redirect URLs are configured

## 📊 Testing the System

### As a User:
1. ✅ Sign up with email/password
2. ✅ View today's menus
3. ✅ Place an order (if ordering is open)
4. ✅ View order history
5. ✅ Check points/orders count
6. ✅ Update profile
7. ✅ Send support message

### As an Admin:
1. ✅ Upload a new menu
2. ✅ View all orders
3. ✅ Track user orders
4. ✅ Generate monthly bill
5. ✅ Send bill to user
6. ✅ Export CSV report
7. ✅ Respond to support messages
8. ✅ Block/unblock users

## 🎯 Next Steps

1. **Test thoroughly** with sample users
2. **Add more menu items** for variety
3. **Customize branding** (logos, colors)
4. **Train staff** on how to use the platform
5. **Monitor** orders and user feedback
6. **Scale** as needed

## 📞 Support

For issues or questions:
- Check documentation in `README.md`
- Review Supabase logs
- Check Vercel deployment logs
- Review browser console for errors

## ✅ Launch Checklist

Before going live:
- [ ] Database schema installed
- [ ] Environment variables set
- [ ] Admin accounts created
- [ ] Sample menus uploaded
- [ ] Payment details configured
- [ ] Tested signup/login flow
- [ ] Tested order placement
- [ ] Tested admin functions
- [ ] Deployed to Vercel
- [ ] Custom domain configured (optional)
- [ ] SSL certificate active
- [ ] PWA installable
- [ ] Notifications working
- [ ] Mobile responsive tested
- [ ] Staff trained

## 🎉 Congratulations!

Your FoodHub platform is now ready for use! Enjoy managing workplace food orders efficiently.
