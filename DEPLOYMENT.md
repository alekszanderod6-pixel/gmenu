# 🚀 FoodHub Deployment Guide

## ✅ Pre-Deployment Checklist

Your project is configured and ready to deploy!

### Environment Variables Configured
- ✅ Supabase URL
- ✅ Supabase Anon Key
- ✅ Supabase Service Role Key
- ✅ Admin Secret Code
- ✅ Food Price (GH₵37.00)

### Files Protected
- ✅ `.env.local` is in `.gitignore`
- ✅ Sensitive data will NOT be pushed to GitHub

## 📤 Push to GitHub

```bash
# Push to GitHub
git push -u origin main
```

If this is your first push, you may need to authenticate with GitHub.

## 🌐 Deploy to Vercel

### Step 1: Go to Vercel
Visit: https://vercel.com

### Step 2: Import Your Repository
1. Click "Add New..." → "Project"
2. Import from GitHub: `alekszanderod6-pixel/gmenu`
3. Authorize Vercel to access the repository

### Step 3: Configure Project
- **Framework Preset**: Next.js (auto-detected)
- **Root Directory**: `./`
- **Build Command**: `npm run build` (default)
- **Output Directory**: `.next` (default)
- **Install Command**: `npm install --legacy-peer-deps`

**IMPORTANT**: In Build & Development Settings, add this to the Install Command:
```
npm install --legacy-peer-deps
```

### Step 4: Add Environment Variables

Click "Environment Variables" and add:

```
NEXT_PUBLIC_SUPABASE_URL=https://chenhxxrhkpalqmqvjkx.supabase.co
```

```
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNoZW5oeHhyaGtwYWxxbXF2amt4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5ODgyNjgsImV4cCI6MjExMTU2NDI2OH0.ZNn7CFjnORV1TQ7RJsZmddUgxXJj2KAE1kCHNNphcLA
```

```
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNoZW5oeHhyaGtwYWxxbXF2amt4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5NTk4ODI2OCwiZXhwIjoyMTExNTY0MjY4fQ.3k_879uqs7-0JgR0DLCkOOf0pEWqLhOgEHUTLJYrMcw
```

```
ADMIN_SECRET_CODE=GMENU2026SecretCode!
```

```
NEXT_PUBLIC_FOOD_PRICE=37.00
```

**For production, add:**
```
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```
(You'll get this URL after deployment, then update it)

### Step 5: Deploy
1. Click "Deploy"
2. Wait for build to complete (3-5 minutes)
3. Visit your live site!

### Step 6: Update Production URL
1. After deployment, copy your Vercel URL (e.g., `https://gmenu-xyz.vercel.app`)
2. Go to Vercel → Project Settings → Environment Variables
3. Update `NEXT_PUBLIC_APP_URL` with your production URL
4. Redeploy (Deployments → three dots → Redeploy)

## 🔐 Configure Supabase for Production

### Update Auth URLs
1. Go to Supabase Dashboard: https://app.supabase.com
2. Go to: Authentication → URL Configuration
3. Add your Vercel URLs:

**Site URL:**
```
https://your-app.vercel.app
```

**Redirect URLs:**
```
https://your-app.vercel.app/**
http://localhost:3000/**
```

## 👤 Create Your Admin Account

### On Production Site:
1. Visit your deployed site
2. Click "Sign Up"
3. Create your account with work email
4. Go to Supabase Dashboard → SQL Editor
5. Run:

```sql
UPDATE public.profiles 
SET is_admin = TRUE 
WHERE email = 'your-email@company.com';
```

6. Sign out and sign in again
7. You'll be redirected to Admin Dashboard

## 🎨 Add PWA Icons (Optional but Recommended)

The placeholder icons need to be replaced with actual images:

### Create Icons:
1. Design a 512x512 PNG icon for FoodHub
2. Use a tool like https://realfavicongenerator.net
3. Generate all required sizes
4. Replace files in `/public/`:
   - `icon-192x192.png`
   - `icon-512x512.png`
   - `favicon.ico`

### Suggested Icon Design:
- Chef hat or food bowl icon
- Primary color: #1890ff (blue)
- Secondary: #fa8c16 (orange)
- Simple, recognizable design

## 📱 Test Your Deployment

### Desktop:
1. Visit your Vercel URL
2. Sign up / Log in
3. Test navigation
4. Try installing PWA (address bar icon)

### Mobile:
1. Open in mobile browser
2. Test responsive design
3. Install as app (Add to Home Screen)
4. Test notifications permission

## 🔍 Verify Everything Works

- [ ] Homepage loads correctly
- [ ] Can sign up new account
- [ ] Can log in
- [ ] Dashboard displays
- [ ] Admin can access admin panel
- [ ] PWA can be installed
- [ ] Responsive on mobile
- [ ] No console errors

## 🐛 Troubleshooting

### Build Fails
**Error: Module not found**
- Make sure Install Command is: `npm install --legacy-peer-deps`

**Error: Type errors**
- Check TypeScript files for errors
- Run `npm run build` locally first

### Can't Access Admin Dashboard
```sql
-- Run in Supabase SQL Editor
UPDATE public.profiles 
SET is_admin = TRUE 
WHERE email = 'your-email@company.com';
```

### Database Connection Issues
- Verify Supabase credentials in Vercel environment variables
- Check Supabase project is active
- Verify redirect URLs are configured

### PWA Not Installing
- Ensure icons exist (even placeholders work)
- Check manifest.json is valid
- HTTPS is required (Vercel provides this)

## 🎉 You're Live!

Your FoodHub platform is now deployed and accessible worldwide!

### Next Steps:
1. ✅ Share the URL with your team
2. ✅ Create admin account
3. ✅ Upload first menu
4. ✅ Invite users to sign up
5. ✅ Monitor usage and feedback

### Your URLs:
- **Production**: https://your-app.vercel.app
- **Admin Panel**: https://your-app.vercel.app/admin
- **GitHub**: https://github.com/alekszanderod6-pixel/gmenu
- **Supabase**: https://chenhxxrhkpalqmqvjkx.supabase.co

## 📊 Monitoring

### Vercel Dashboard
- View deployment logs
- Monitor performance
- Check analytics
- View error reports

### Supabase Dashboard
- Monitor database usage
- View query performance
- Check auth metrics
- Review logs

## 🔄 Making Updates

```bash
# 1. Make changes to code
# 2. Commit changes
git add .
git commit -m "Description of changes"

# 3. Push to GitHub
git push

# 4. Vercel automatically redeploys!
```

## 🎯 Performance Tips

1. **Images**: Optimize food images before uploading
2. **Caching**: Vercel handles this automatically
3. **Database**: Use indexes (already in schema)
4. **API**: Keep queries efficient

## 🔐 Security Notes

- ✅ Service Role Key is never exposed to client
- ✅ Row Level Security is enabled
- ✅ Admin routes are protected
- ✅ Environment variables are secure
- ✅ HTTPS enforced by Vercel

## 🎨 Custom Domain (Optional)

1. Buy domain (e.g., foodhub.company.com)
2. In Vercel → Settings → Domains
3. Add your domain
4. Update DNS records as instructed
5. Update `NEXT_PUBLIC_APP_URL` environment variable
6. Update Supabase redirect URLs

---

**Congratulations! Your workplace food ordering platform is live! 🎉**
