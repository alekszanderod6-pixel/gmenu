# FoodHub - Workplace Food Ordering Platform

A comprehensive food ordering system designed for workplace staff, featuring user and admin portals with real-time menu management, order tracking, billing, and notifications.

## 🎯 Features

### User Portal
- **Authentication**: Secure signup/login with email and password
- **Menu Browsing**: View daily menus for Mars 100 and Titan 130
- **Order Placement**: Order food within designated timeframes
- **Order History**: Track all orders with dates and details
- **Points System**: Track orders as points (1 order = 1 point)
- **Monthly Billing**: View monthly bills sent by admin
- **Profile Management**: Update personal information
- **Support System**: Chat with admin for feedback/complaints
- **Push Notifications**: Receive alerts for new menus and bills
- **PWA Support**: Install as an app on any device

### Admin Dashboard
- **Menu Management**: Upload daily menus for Mars 100 and Titan 130
- **Order Tracking**: View all orders by user, date, and menu type
- **Billing System**: Generate and send monthly bills to users
- **User Management**: Block/unblock users, view user details
- **Analytics**: Track orders, revenue, and user activity
- **CSV Export**: Download order reports and billing data
- **Payment Details**: Manage payment information displayed to users
- **Support Inbox**: Respond to user messages
- **Order Deletion**: Delete orders within 24 hours (requires secret code)

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Hosting**: Vercel
- **PWA**: @next/pwa

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- Supabase account
- Git

### Setup Steps

1. **Clone the repository**
```bash
git clone https://github.com/alekszanderod6-pixel/gmenu.git
cd gmenu
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Supabase**

Create a new project on [Supabase](https://supabase.com)

Run the SQL schema:
- Go to Supabase Dashboard → SQL Editor
- Copy and paste the contents of `lib/supabase/schema.sql`
- Execute the script

4. **Environment Variables**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
ADMIN_SECRET_CODE=your_admin_secret_code_for_critical_operations
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_FOOD_PRICE=37.00
```

Get your Supabase credentials:
- Project URL: Settings → API → Project URL
- Anon Key: Settings → API → Project API keys → anon public
- Service Role Key: Settings → API → Project API keys → service_role (keep this secret!)

5. **Create First Admin User**

After creating an account through the signup page, run this in Supabase SQL Editor:

```sql
UPDATE public.profiles 
SET is_admin = TRUE 
WHERE email = 'your-admin-email@company.com';
```

6. **Run Development Server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variables from `.env.local`
5. Deploy!

Update `NEXT_PUBLIC_APP_URL` in Vercel environment variables to your production URL.

### Configure GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/alekszanderod6-pixel/gmenu.git
git push -u origin main
```

## 📱 PWA Installation

Users can install the app on their devices:

**On Mobile (Android/iOS):**
- Open the website in browser
- Tap the "Add to Home Screen" prompt
- Or use browser menu → "Install App"

**On Desktop:**
- Look for the install icon in the address bar
- Or use browser menu → "Install FoodHub"

## 🔐 Security Features

- Row Level Security (RLS) in Supabase
- Secure authentication with Supabase Auth
- Admin-only routes protected
- Order deletion requires secret code verification
- Blocked users cannot access the system
- Input validation and sanitization
- HTTPS encryption (in production)

## 💳 Billing System

- Food price: GH₵37.00 per order
- Users see orders as points (1 point = 1 order)
- Admins can:
  - Track all orders per user
  - Generate monthly bills
  - Send bills to individual or all users
  - Export billing data as CSV

## 📊 Database Schema

Main tables:
- `profiles`: User information and admin status
- `menus`: Daily menus for Mars 100 and Titan 130
- `orders`: All food orders
- `bills`: Monthly billing records
- `payment_details`: Payment information
- `support_messages`: User-admin communication
- `notifications`: Push notifications

## 🎨 Color Scheme

- Primary: Blue tones (#1890ff)
- Secondary: Orange accents (#fa8c16)
- Accent: Teal highlights (#13c2c2)

## 📝 Usage

### For Users
1. Sign up with email and password
2. Browse daily menus
3. Place orders during ordering hours
4. Track orders and points in dashboard
5. View monthly bills
6. Contact admin for support

### For Admins
1. Login with admin credentials
2. Upload daily menus (Mars 100 / Titan 130)
3. Set ordering timeframes
4. Enable notifications for new menus
5. Track orders and generate reports
6. Send monthly bills
7. Manage users and payment details

## 🛠️ Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📄 License

This project is proprietary software for workplace use.

## 👥 Support

For technical support or feature requests, contact the development team.

## 🙏 Acknowledgments

Built with modern web technologies to deliver a seamless food ordering experience for workplace staff.
