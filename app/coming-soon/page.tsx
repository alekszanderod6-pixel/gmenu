import Link from "next/link";

export default function ComingSoonPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center p-4">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-4">🚧</h1>
        <h2 className="text-4xl font-bold mb-4">Coming Soon!</h2>
        <p className="text-xl mb-8 opacity-90">
          We're setting up the full platform.
          <br />
          Authentication, ordering, and admin features will be added soon!
        </p>
        <Link
          href="/"
          className="px-8 py-4 bg-white text-primary-600 rounded-lg hover:bg-gray-100 transition-all shadow-xl text-lg font-semibold inline-block"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
