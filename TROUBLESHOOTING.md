# 🔧 Deployment Troubleshooting Guide

## Common Deployment Errors & Solutions

### Error 1: Build Fails on Vercel

**Symptom**: Deployment fails during build process

**Solutions**:

1. **Check Vercel Build Logs**
   - Go to Vercel Dashboard
   - Click on your project
   - Click on "Deployments"
   - Click on the failed deployment
   - View the build log to see the exact error

2. **TypeScript/ESLint Errors**
   - Already handled with `ignoreBuildErrors: true` in next.config.js
   - If still failing, check the specific error in logs

3. **Missing Dependencies**
   ```bash
   # Delete node_modules and package-lock.json
   rm -rf node_modules package-lock.json
   
   # Reinstall
   npm install
   
   # Commit and push
   git add package-lock.json
   git commit -m "Update dependencies"
   git push origin main
   ```

4. **Environment Variables Missing**
   - Go to Vercel Dashboard > Settings > Environment Variables
   - Ensure ALL these are set:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`
     - `ADMIN_SECRET_CODE`
     - `NEXT_PUBLIC_FOOD_PRICE`

---

### Error 2: 404 or Redirect Loop

**Symptom**: Site redirects endlessly or shows 404

**Solutions**:

1. **Redeploy the Project**
   ```bash
   git commit --allow-empty -m "Trigger redeploy"
   git push origin main
   ```

2. **Check Vercel Project Settings**
   - Root Directory: Should be empty (or `.`)
   - Framework Preset: Should be "Next.js"
   - Build Command: `npm run build` or leave as default
   - Output Directory: Leave as default

3. **Clear Vercel Cache**
   - Go to Vercel project settings
   - Scroll to "Dangerous" section
   - Click "Delete Cache"
   - Redeploy

---

### Error 3: "Module not found" Errors

**Symptom**: Build fails with "Cannot find module '@supabase/...'" or similar

**Solution**:

Update `package.json` to use newer Supabase package:

```json
{
  "dependencies": {
    "next": "14.2.5",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "@supabase/supabase-js": "2.43.4",
    "@supabase/ssr": "0.5.1",
    "lucide-react": "0.436.0",
    "clsx": "2.1.1",
    "date-fns": "3.6.0",
    "react-hot-toast": "2.4.1"
  }
}
```

Then update imports in files from:
```typescript
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
```

To:
```typescript
import { createBrowserClient } from '@supabase/ssr';
```

---

### Error 4: Site Shows Blank Page

**Symptom**: Site loads but nothing appears

**Solutions**:

1. **Check Browser Console**
   - Open DevTools (F12)
   - Look for JavaScript errors
   - Look for CORS errors

2. **Verify Supabase URLs**
   - Check environment variables are correct
   - Verify Supabase project is active
   - Check Supabase URL is accessible

3. **Check for Client/Server Component Errors**
   - All pages with `useState`, `useEffect` need `'use client'` at top
   - Already done in our code, but verify if modified

---

### Error 5: Authentication Not Working

**Symptom**: Can't signup or login

**Solutions**:

1. **Database Not Deployed**
   - Most common issue!
   - Run the SQL schema in Supabase (see QUICK_START_DATABASE.md)
   - Without database, authentication will fail

2. **Supabase Auth URLs Not Configured**
   - Go to Supabase Dashboard
   - Authentication > URL Configuration
   - Add your Vercel URL:
     ```
     Site URL: https://your-site.vercel.app
     Redirect URLs: https://your-site.vercel.app/auth/callback
     ```

3. **Wrong Environment Variables**
   - Double-check all Supabase keys in Vercel
   - Ensure no extra spaces or quotes

---

### Error 6: 500 Internal Server Error

**Symptom**: Server error when accessing pages

**Solutions**:

1. **Check Function Logs in Vercel**
   - Go to Vercel Dashboard > Logs
   - Look for server-side errors

2. **Database Connection Issue**
   - Verify Supabase credentials
   - Check database is deployed
   - Verify RLS policies aren't blocking requests

3. **API Route Errors**
   - If using API routes, check for unhandled errors
   - Add try-catch blocks

---

## Quick Fix Steps (Try These First)

### 1. Force Redeploy
```bash
cd c:\Users\aleks\Desktop\WebDev_1\menu
git commit --allow-empty -m "Force redeploy"
git push origin main
```

### 2. Clear and Reinstall
```bash
# Delete dependencies
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Fresh install
npm install

# Commit changes
git add package-lock.json
git commit -m "Fresh install"
git push origin main
```

### 3. Verify Environment Variables
```bash
# Check Vercel env vars
vercel env ls

# Or manually check in Vercel Dashboard > Settings > Environment Variables
```

### 4. Check Build Locally
```bash
npm run build
```
If this succeeds locally, the issue is with Vercel configuration.

---

## Debugging Checklist

- [ ] Check Vercel build logs for exact error
- [ ] Verify all environment variables are set in Vercel
- [ ] Confirm database schema is deployed to Supabase
- [ ] Check Supabase auth URLs are configured
- [ ] Try accessing site in incognito/private browsing
- [ ] Clear browser cache
- [ ] Check Vercel project settings (framework, build command)
- [ ] Verify package.json has all dependencies
- [ ] Check for any TypeScript errors in code
- [ ] Ensure all files are committed and pushed to GitHub

---

## Still Having Issues?

### Get Detailed Error Information

1. **From Vercel Dashboard**:
   - Project > Deployments > [Failed Deployment]
   - Click "Building" or "Build Logs"
   - Copy the error message

2. **From Browser DevTools**:
   - Visit the site
   - Press F12 to open DevTools
   - Go to Console tab
   - Copy any red errors

3. **From Vercel CLI**:
   ```bash
   vercel logs
   ```

### Common Error Messages and Fixes

| Error Message | Fix |
|---------------|-----|
| "Module not found: '@supabase/auth-helpers-nextjs'" | Update to @supabase/ssr package |
| "TypeError: Cannot read property 'supabase' of undefined" | Environment variables not set |
| "Network request failed" | Supabase URL incorrect or database not deployed |
| "Invalid API key" | Check NEXT_PUBLIC_SUPABASE_ANON_KEY |
| "Build timed out" | Simplify build, remove heavy dependencies |
| "Cannot find module 'lucide-react'" | Run npm install and commit package-lock.json |

---

## Alternative: Deploy to Different Platform

If Vercel continues to fail, try:

### Option 1: Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

### Option 2: Railway
```bash
# Install Railway CLI
npm install -g railway

# Login
railway login

# Deploy
railway up
```

### Option 3: Manual Vercel Setup
1. Delete current Vercel project
2. Create new Vercel project
3. Import from GitHub fresh
4. Set environment variables
5. Deploy

---

## Need More Help?

Provide these details:
1. ✅ Exact error message from Vercel logs
2. ✅ Screenshot of the error
3. ✅ Which step in deployment fails (Build, Deploy, Runtime)
4. ✅ Browser console errors (if any)
5. ✅ Have you deployed the database to Supabase?

This will help diagnose the exact issue quickly!
