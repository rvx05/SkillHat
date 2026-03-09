'use client';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to SkillHat</h1>
          <p className="text-xl text-gray-600 mb-8">
            Your account has been created successfully!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Verification Status Card */}
            <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center mb-4">
                <svg
                  className="w-6 h-6 text-yellow-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <h2 className="text-xl font-bold text-yellow-900">Verification Pending</h2>
              </div>
              <p className="text-gray-700 mb-4">
                Your ID verification is currently being reviewed. This usually takes 24-48 hours.
              </p>
              <p className="text-sm text-gray-600">
                You'll receive an email notification once your account is verified.
              </p>
            </div>

            {/* Quick Actions Card */}
            <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full text-left px-4 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <p className="font-medium text-gray-900">Complete Your Profile</p>
                  <p className="text-sm text-gray-600">Add more details to your profile</p>
                </button>
                <button className="w-full text-left px-4 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <p className="font-medium text-gray-900">Browse Available Jobs</p>
                  <p className="text-sm text-gray-600">View jobs in your area</p>
                </button>
                <button className="w-full text-left px-4 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <p className="font-medium text-gray-900">Upload More Credentials</p>
                  <p className="text-sm text-gray-600">Add additional certifications</p>
                </button>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="mt-8 p-6 bg-gray-50 border border-gray-200 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">What Happens Next?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-3">
                  1
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Document Review</h4>
                  <p className="text-sm text-gray-600">
                    Our team verifies your ID and credentials
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-3">
                  2
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Approval</h4>
                  <p className="text-sm text-gray-600">
                    You'll receive an email once approved
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-3">
                  3
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Start Working</h4>
                  <p className="text-sm text-gray-600">
                    Begin accepting jobs and earning money
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Support Section */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-2">Need help?</p>
            <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
