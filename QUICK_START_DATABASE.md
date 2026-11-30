# 🚀 Quick Start: Database Setup (5 Minutes)

## ⚠️ CRITICAL: Do This FIRST!

Your site is live but the database isn't connected yet. Follow these steps to make everything work.

---

## Step 1: Deploy Database Schema (2 minutes)

### 1.1 Open Supabase
1. Go to: https://supabase.com/dashboard
2. Login if needed
3. Select your project: `chenhxxrhkpalqmqvjkx`

### 1.2 Run Schema
1. Click **"SQL Editor"** in the left sidebar
2. Click **"New Query"**
3. Open the file: `lib/supabase/schema.sql` on your computer
4. Copy ALL the content (Ctrl+A, Ctrl+C)
5. Paste into Supabase SQL Editor (Ctrl+V)
6. Click **"Run"** (or press Ctrl+Enter)
7. Wait for success message: "Success. No rows returned"

### 1.3 Verify Tables
1. Click **"Table Editor"** in left sidebar
2. You should see 4 tables:
   - ✅ users
   - ✅ menus
   - ✅ orders
   - ✅ billing

✅ **Database is now ready!**

---

## Step 2: Create Admin Account (2 minutes)

### 2.1 Sign Up
1. Go to: https://gmenu-j75i-git-main-aleks4.vercel.app/auth/signup
2. Enter your email (use your work email)
3. Create a strong password
4. Click **"Sign Up"**
5. You'll be redirected to dashboard

### 2.2 Get Your User ID
1. Go back to Supabase Dashboard
2. Click **"Authentication"** in left sidebar
3. Click **"Users"**
4. Find your email in the list
5. Click on your user to open details
6. Copy the **User ID** (looks like: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)

### 2.3 Make Yourself Admin
1. In Supabase, click **"SQL Editor"**
2. Click **"New Query"**
3. Paste this code (replace YOUR_USER_ID with the ID you copied):

```sql
UPDATE users 
SET role = 'admin' 
WHERE id = 'YOUR_USER_ID';
```

4. Click **"Run"**
5. You should see: "Success. 1 row affected"

### 2.4 Test Admin Access
1. Go to: https://gmenu-j75i-git-main-aleks4.vercel.app
2. Logout if you're logged in
3. Login again with your email/password
4. Go to: https://gmenu-j75i-git-main-aleks4.vercel.app/admin
5. ✅ You should see the Admin Dashboard!

---

## Step 3: Add Your First Menu (1 minute)

### 3.1 Navigate to Menu Creation
1. In Admin Dashboard, click **"Menus"** in navigation
2. Click **"Create Menu"** button

### 3.2 Fill in Menu Details
1. **Date**: Select November 26, 2026 (or any future date)
2. **Menu Type**: Select "MARS 100"
3. **Menu Items**: Add these (click + to add more):
   - Jollof Rice with Chicken
   - Fried Rice with Fish
   - Banku with Tilapia
   - Waakye with Beef
   - Fufu with Light Soup
4. ✅ Check **"Send notification to all users"** if you want
5. Click **"Create Menu"**

### 3.3 Verify Menu
1. Logout from admin
2. Login as a regular user (or create new account)
3. Go to **Dashboard > Menu**
4. ✅ Your menu should appear!

---

## 🎉 You're Done!

Your FoodHub platform is now fully functional!

### What You Can Do Now:

#### As Regular User:
- ✅ Browse daily menus
- ✅ Place orders
- ✅ Track order history
- ✅ View billing
- ✅ Manage profile

#### As Admin:
- ✅ Create menus
- ✅ Manage orders
- ✅ Manage users
- ✅ Generate billing
- ✅ Export reports
- ✅ Configure settings

---

## 📋 Sample Menus to Add

**Copy these to quickly populate your platform:**

### November 26, 2026 (MARS 100)
- Jollof Rice with Chicken
- Fried Rice with Fish
- Banku with Tilapia
- Waakye with Beef
- Fufu with Light Soup

### November 27, 2026 (TITAN 130)
- Red Red with Fried Plantain
- Kenkey with Fish
- Ampesi with Kontomire Stew
- Rice Balls with Groundnut Soup
- Konkonte with Palm Nut Soup

### November 28, 2026 (MARS 100)
- Jollof Spaghetti with Chicken
- Plain Rice with Stew
- Omo Tuo with Groundnut Soup
- Banku with Okro Stew
- Yam with Palava Sauce

---

## 🆘 Having Issues?

### Database Schema Failed?
- Make sure you copied ALL the SQL code
- Check there are no syntax errors
- Try running it again

### Can't Access Admin?
- Verify you updated the correct User ID
- Check the query executed successfully
- Logout and login again
- Clear browser cache

### Menu Not Showing?
- Check the date is today or future
- Verify menu was created successfully
- Check you're logged in
- Refresh the page

---

## 🔗 Important Links

- **Live Site**: https://gmenu-j75i-git-main-aleks4.vercel.app
- **Supabase Dashboard**: https://supabase.com/dashboard/project/chenhxxrhkpalqmqvjkx
- **GitHub Repository**: https://github.com/alekszanderod6-pixel/gmenu

---

## 🔐 Admin Secret Code

For blocking users and other critical operations:
```
GMENU2026SecretCode!
```

**Keep this secure!**

---

## ✨ Next Steps

1. ✅ Invite your team members to sign up
2. ✅ Create menus for the next week
3. ✅ Test order placement
4. ✅ Explore all features
5. ✅ Customize settings
6. ✅ Set up notifications (optional)

---

**Estimated Setup Time**: 5 minutes  
**Difficulty**: Easy  
**Status**: Ready to Launch! 🚀

**Last Updated**: November 30, 2026
