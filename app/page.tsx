import Link from "next/link";
import { ChefHat, Shield, Clock, TrendingUp } from "lucide-react";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ChefHat className="h-8 w-8 text-primary-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              FoodHub
            </span>
          </div>
          <nav className="flex items-center space-x-4">
            <Link
              href="/auth/login"
              className="px-4 py-2 text-gray-700 hover:text-primary-600 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/auth/signup"
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200"
            >
              Sign Up
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 via-accent-500 to-secondary-600 bg-clip-text text-transparent">
          Delicious Meals,
          <br />
          Right at Your Workplace
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Order authentic Ghanaian cuisine daily. Fresh, tasty, and delivered to your desk.
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            href="/auth/signup"
            className="px-8 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all shadow-xl shadow-primary-200 text-lg font-semibold"
          >
            Get Started
          </Link>
          <Link
            href="/menu"
            className="px-8 py-4 bg-white text-primary-600 rounded-lg hover:bg-gray-50 transition-all shadow-xl border border-primary-200 text-lg font-semibold"
          >
            View Menu
          </Link>
        </div>
      </section>

      {/* Food Images */}
      <section className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl group">
            <Image
              src="https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600"
              alt="Jollof Rice"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <span className="text-white text-xl font-bold">Jollof Rice</span>
            </div>
          </div>
          <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl group">
            <Image
              src="https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=600"
              alt="Grilled Chicken"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <span className="text-white text-xl font-bold">Grilled Chicken</span>
            </div>
          </div>
          <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl group">
            <Image
              src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600"
              alt="Banku & Tilapia"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <span className="text-white text-xl font-bold">Banku & Tilapia</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
          Why Choose FoodHub?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
              <ChefHat className="h-7 w-7 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              Authentic Cuisine
            </h3>
            <p className="text-gray-600">
              Enjoy traditional Ghanaian meals prepared by expert chefs daily.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-secondary-100 rounded-xl flex items-center justify-center mb-4">
              <Clock className="h-7 w-7 text-secondary-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              Easy Ordering
            </h3>
            <p className="text-gray-600">
              Order in seconds. Menu updates daily with fresh options.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-accent-100 rounded-xl flex items-center justify-center mb-4">
              <Shield className="h-7 w-7 text-accent-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              Secure Platform
            </h3>
            <p className="text-gray-600">
              Your data is protected with enterprise-grade security.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="h-7 w-7 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              Track Orders
            </h3>
            <p className="text-gray-600">
              Monitor your order history and monthly billing effortlessly.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <ChefHat className="h-6 w-6" />
            <span className="text-xl font-bold">FoodHub</span>
          </div>
          <p className="text-gray-400">
            © 2026 FoodHub. Bringing delicious meals to your workplace.
          </p>
        </div>
      </footer>
    </div>
  );
}
