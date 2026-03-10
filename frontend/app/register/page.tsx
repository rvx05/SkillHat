'use client';

import { useState } from 'react';
import WorkerRegistration from '../components/WorkerRegistration';
import CustomerRegistration from '../components/CustomerRegistration';

export default function RegisterPage() {
  const [activeTab, setActiveTab] = useState<'customer' | 'worker'>('customer');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Join SkillHat</h1>
          <p className="text-gray-600">Create your account to get started</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md p-2 mb-6">
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab('customer')}
              className={`flex-1 py-3 px-4 rounded-md font-medium transition-colors ${
                activeTab === 'customer'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Customer
            </button>
            <button
              onClick={() => setActiveTab('worker')}
              className={`flex-1 py-3 px-4 rounded-md font-medium transition-colors ${
                activeTab === 'worker'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Worker
            </button>
          </div>
        </div>

        {/* Registration Forms */}
        <div className="bg-white rounded-lg shadow-md p-8">
          {activeTab === 'customer' ? (
            <CustomerRegistration />
          ) : (
            <WorkerRegistration />
          )}
        </div>

        {/* Login Link */}
        <p className="text-center mt-6 text-gray-600">
          Already have an account?{' '}
          <a href="/" className="text-blue-600 hover:text-blue-800 font-medium">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}
