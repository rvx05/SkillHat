export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="flex min-h-screen flex-col items-center justify-center p-8">
        <div className="text-center max-w-4xl">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">SkillHat</h1>
          <p className="text-2xl text-gray-700 mb-8">
            Hyper-local, Real-time Gig Marketplace
          </p>
          <p className="text-lg text-gray-600 mb-12">
            Connecting homeowners with skilled tradespeople in your area
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="/register"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Get Started
            </a>
            <a
              href="/register"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl border-2 border-blue-600"
            >
              Join as Worker
            </a>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20 max-w-4xl">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🏠</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">For Customers</h3>
            <p className="text-gray-600">
              Find reliable help for urgent domestic issues with real-time tracking and secure payments
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🔧</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">For Workers</h3>
            <p className="text-gray-600">
              Get job alerts based on your location and maximize your earning potential
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}