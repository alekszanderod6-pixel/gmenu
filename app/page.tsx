import Link from "next/link";
import { ChefHat } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <header className="border-b bg-white/80 backdrop-blur-sm">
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
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-lg"
            >
              Sign Up
            </Link>
          </nav>
        </div>
      </header>

      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 via-blue-500 to-secondary-600 bg-clip-text text-transparent">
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
            className="px-8 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all shadow-xl text-lg font-semibold"
          >
            Get Started
          </Link>
          <Link
            href="/auth/login"
            className="px-8 py-4 bg-white text-primary-600 rounded-lg hover:bg-gray-50 transition-all shadow-xl border border-primary-200 text-lg font-semibold"
          >
            Sign In
          </Link>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
          Coming Soon Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">🍱</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              Daily Menus
            </h3>
            <p className="text-gray-600">
              Mars 100 & Titan 130 menus updated daily with authentic Ghanaian dishes.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              Easy Ordering
            </h3>
            <p className="text-gray-600">
              Order in seconds. Track your orders and points effortlessly.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              Monthly Billing
            </h3>
            <p className="text-gray-600">
              GH₵37 per meal. Easy monthly billing and payment tracking.
            </p>
          </div>
        </div>
      </section>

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
