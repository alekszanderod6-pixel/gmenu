# FoodHub Deployment Checklist

## 🎯 Pre-Deployment Checklist

### ✅ Completed Items
- [x] Project structure created
- [x] All pages built (User + Admin portals)
- [x] UI components implemented
- [x] Tailwind CSS configured
- [x] Database schema created locally
- [x] Environment variables configured
- [x] Code pushed to GitHub
- [x] Vercel deployment successful
- [x] Site live and accessible

---

## 🔴 CRITICAL: Database Setup (Must Do Now!)

### Step 1: Deploy Database Schema to Supabase

1. **Open Supabase Dashboard**
   - Go to: https://supabase.com/dashboard
   - Select your project (ID: chenhxxrhkpalqmqvjkx)

2. **Open SQL Editor**
   - Click "SQL Editor" in left sidebar
   - Click "New Query"

3. **Run Schema File**
   - Open `lib/supabase/schema.sql` from your project
   - Copy ALL the SQL code
   - Paste into Supabase SQL Editor
   - Click "Run" or press Ctrl+Enter

4. **Verify Tables Created**
   - Go to "Table Editor" in Supabase
   - You should see these tables:
     - ✅ users
     - ✅ menus
     - ✅ orders
     - ✅ billing

5. **Check Row Level Security**
   - Each table should have RLS policies enabled
   - Verify in "Authentication" > "Policies"

### Step 2: Create First Admin User

1. **Sign Up on Your Site**
   - Go to: https://gmenu-j75i-git-main-aleks4.vercel.app/auth/signup
   - Create an account with email/password
   - Remember the email you used

2. **Get User ID from Supabase**
   - In Supabase Dashboard, go to "Authentication" > "Users"
   - Find your newly created user
   - Copy the User ID (UUID format)

3. **Promote to Admin**
   - Go to Supabase SQL Editor
   - Run this query (replace YOUR_USER_ID):
   ```sql
   UPDATE users 
   SET role = 'admin' 
   WHERE id = 'YOUR_USER_ID';
   ```

4. **Verify Admin Access**
   - Logout from your site
   - Login again
   - Try accessing: https://gmenu-j75i-git-main-aleks4.vercel.app/admin
   - You should see the admin dashboard

### Step 3: Add Sample Menus (November 26-28, 2026)

**Login as admin and create these menus:**

#### November 26, 2026 - Wednesday (MARS 100)
- Jollof Rice with Chicken
- Fried Rice with Fish
- Banku with Tilapia
- Waakye with Beef
- Fufu with Light Soup

#### November 27, 2026 - Thursday (TITAN 130)
- Red Red with Fried Plantain
- Kenkey with Fish
- Ampesi with Kontomire Stew
- Rice Balls with Groundnut Soup
- Konkonte with Palm Nut Soup

#### November 28, 2026 - Friday (MARS 100)
- Jollof Spaghetti with Chicken
- Plain Rice with Stew
- Omo Tuo with Groundnut Soup
- Banku with Okro Stew
- Yam with Palava Sauce

**How to Add:**
1. Go to Admin > Menus
2. Click "Create Menu"
3. Select date
4. Choose menu type
5. Add menu items (use + button for more)
6. Enable "Send notification" if desired
7. Click "Create Menu"

---

## 🟡 Important Configuration

### Supabase Auth URLs

1. **Go to Supabase Dashboard**
   - Project Settings > Authentication > URL Configuration

2. **Add These URLs:**
   ```
   Site URL: https://gmenu-j75i-git-main-aleks4.vercel.app
   
   Redirect URLs:
   - https://gmenu-j75i-git-main-aleks4.vercel.app/auth/callback
   - https://gmenu-j75i-git-main-aleks4.vercel.app/dashboard
   - https://gmenu-j75i-git-main-aleks4.vercel.app/admin
   ```

3. **Email Templates** (Optional but Recommended)
   - Configure password reset email
   - Configure welcome email
   - Add company branding

### Vercel Environment Variables

**Verify these are set in Vercel:**
1. Go to: https://vercel.com/YOUR_USERNAME/gmenu
2. Settings > Environment Variables
3. Confirm these exist:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_SECRET_CODE`
   - `NEXT_PUBLIC_FOOD_PRICE`

---

## ✅ Testing Checklist

### User Portal Testing

#### 1. Authentication
- [ ] User can sign up with email/password
- [ ] User receives confirmation email (if enabled)
- [ ] User can login
- [ ] User can logout
- [ ] Password reset works
- [ ] Session persists on refresh

#### 2. Dashboard
- [ ] Dashboard shows correct statistics
- [ ] Stats update when orders are placed
- [ ] All navigation links work
- [ ] Mobile menu works

#### 3. Menu Page
- [ ] Menus for today are displayed
- [ ] Can filter by menu type
- [ ] Can place an order
- [ ] Order confirmation shows
- [ ] Can't order duplicate meals for same day

#### 4. Orders Page
- [ ] Order history displays
- [ ] Can see order status
- [ ] Order details are correct
- [ ] Empty state shows when no orders

#### 5. Billing Page
- [ ] Billing records display
- [ ] Total due is calculated correctly
- [ ] Can view invoice details
- [ ] Payment status is accurate

#### 6. Profile Page
- [ ] Can update personal information
- [ ] Can change password
- [ ] Can toggle notifications
- [ ] Email is read-only
- [ ] Changes save successfully

#### 7. Support Page
- [ ] Contact information displays
- [ ] Can submit support request
- [ ] FAQ section readable
- [ ] Form validation works

### Admin Portal Testing

#### 1. Admin Access
- [ ] Only admin users can access /admin
- [ ] Regular users redirected to dashboard
- [ ] Admin navigation visible
- [ ] All admin pages load

#### 2. Admin Dashboard
- [ ] Statistics display correctly
- [ ] Quick actions work
- [ ] Real-time data updates
- [ ] Cards are clickable

#### 3. Menu Management
- [ ] Can view all menus
- [ ] Can create new menu
- [ ] Can add multiple items
- [ ] Notification checkbox works
- [ ] Can delete menu (with confirmation)
- [ ] Past menus vs future menus separated

#### 4. Order Management
- [ ] All orders display
- [ ] Can search orders
- [ ] Can filter by status
- [ ] Can update order status
- [ ] CSV export works
- [ ] Table is sortable

#### 5. User Management
- [ ] All users listed
- [ ] Can search users
- [ ] User stats displayed (orders, points)
- [ ] Can block user (requires secret code)
- [ ] Can unblock user (requires secret code)
- [ ] Admin users can't be blocked

#### 6. Billing Management
- [ ] Billing records display
- [ ] Revenue stats correct
- [ ] Can generate monthly billing
- [ ] CSV export works
- [ ] Payment status accurate

#### 7. Settings Page
- [ ] Can update food price
- [ ] Can set order deadline
- [ ] Can toggle notifications
- [ ] Secret code display
- [ ] Danger zone protected

---

## 🚀 Post-Deployment Tasks

### Week 1
- [ ] Monitor error logs in Vercel
- [ ] Check Supabase usage
- [ ] Test with real users
- [ ] Gather initial feedback
- [ ] Fix any critical bugs

### Week 2
- [ ] Implement PWA features
- [ ] Add push notifications
- [ ] Email notification system
- [ ] Advanced reporting

### Ongoing
- [ ] Regular database backups
- [ ] Monitor performance
- [ ] Update dependencies
- [ ] Security patches
- [ ] Feature enhancements

---

## 🔧 Troubleshooting

### Common Issues

#### Issue: "Network request failed" errors
**Solution:**
- Check Supabase URL is correct
- Verify API keys in .env.local
- Check internet connection
- Verify Supabase project is active

#### Issue: Can't login/signup
**Solution:**
- Verify auth URLs in Supabase
- Check database tables exist
- Verify RLS policies
- Check email confirmation settings

#### Issue: Orders not appearing
**Solution:**
- Verify orders table exists
- Check user is logged in
- Verify order was actually created
- Check database permissions

#### Issue: Admin page shows 403/unauthorized
**Solution:**
- Verify user role is 'admin' in database
- Check session is valid
- Clear browser cache and re-login
- Verify admin check logic

#### Issue: Images not loading
**Solution:**
- Check public folder
- Verify image paths
- Check Vercel deployment included files
- Optimize image sizes

---

## 📊 Performance Optimization

### Before Launch
- [ ] Optimize images (compress, WebP format)
- [ ] Enable Vercel Analytics
- [ ] Set up error tracking (Sentry)
- [ ] Configure caching headers
- [ ] Minimize bundle size

### Database
- [ ] Add indexes on frequently queried columns
- [ ] Set up database backups
- [ ] Monitor query performance
- [ ] Optimize RLS policies

### Frontend
- [ ] Lazy load components
- [ ] Implement pagination for long lists
- [ ] Add loading skeletons
- [ ] Optimize font loading

---

## 🔐 Security Checklist

- [x] Environment variables secured in Vercel
- [x] Database RLS policies enabled
- [x] Admin secret code required for destructive actions
- [ ] Email verification enabled (optional)
- [ ] Rate limiting on API endpoints (optional)
- [ ] CORS properly configured
- [ ] SQL injection prevented (Supabase handles this)
- [ ] XSS protection (React handles this)
- [ ] HTTPS enforced (Vercel handles this)

---

## 📱 Mobile Testing

Test on these devices/browsers:
- [ ] iPhone Safari
- [ ] Android Chrome
- [ ] iPad Safari
- [ ] Android Tablet Chrome
- [ ] Desktop Chrome
- [ ] Desktop Firefox
- [ ] Desktop Safari
- [ ] Desktop Edge

---

## 🎓 User Training

### For Staff Users
- [ ] How to sign up
- [ ] How to browse menu
- [ ] How to place orders
- [ ] How to view billing
- [ ] How to update profile
- [ ] How to contact support

### For Administrators
- [ ] How to create menus
- [ ] How to manage orders
- [ ] How to manage users
- [ ] How to generate billing
- [ ] How to export reports
- [ ] How to use settings

---

## 📞 Support Information

### Technical Support
- **Developer**: Contact via GitHub
- **Repository**: https://github.com/alekszanderod6-pixel/gmenu
- **Issues**: Report on GitHub Issues

### Platform Links
- **Live Site**: https://gmenu-j75i-git-main-aleks4.vercel.app
- **Supabase**: https://supabase.com/dashboard/project/chenhxxrhkpalqmqvjkx
- **Vercel**: https://vercel.com

### Admin Credentials
- **Secret Code**: GMENU2026SecretCode!
- **Email**: (Set up your admin email)

---

## ✨ Launch Day Checklist

### Morning of Launch
- [ ] Verify site is live
- [ ] Test all critical flows
- [ ] Check database is responding
- [ ] Verify email notifications work
- [ ] Test on mobile devices
- [ ] Clear any test data

### During Launch
- [ ] Monitor error logs
- [ ] Watch server performance
- [ ] Be ready for user questions
- [ ] Have rollback plan ready

### After Launch
- [ ] Collect user feedback
- [ ] Monitor usage analytics
- [ ] Check for bugs
- [ ] Celebrate! 🎉

---

**Current Status**: 🟡 DATABASE DEPLOYMENT REQUIRED

**Next Critical Step**: Deploy schema to Supabase (see Step 1 above)

**Last Updated**: November 30, 2026
