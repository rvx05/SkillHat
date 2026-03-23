'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/src/utils/api';

export default function VerifyWorkerPage() {
  const router = useRouter();

  const [certificationUrl, setCertificationUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!certificationUrl.trim()) {
      alert('Please provide a certification URL');
      return;
    }

    setIsSubmitting(true);

    try {
      await api.post('/users/verify', {
        certificationUrl: certificationUrl.trim(),
      });

      alert('Verification submitted successfully! Your account will be reviewed within 24-48 hours.');
      router.push('/dashboard');
    } catch (error) {
      console.error('Verification error:', error);
      alert('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkip = () => {
    if (confirm('You can verify your account later from your profile settings. Continue?')) {
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Verify Your Account</h1>
          <p className="text-gray-600">Submit your certification URL to get verified</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Certification URL */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Certification URL *</h2>
              <p className="text-sm text-gray-600 mb-4">
                Provide a direct URL to your certification or supporting verification document.
              </p>
              <input
                type="url"
                value={certificationUrl}
                onChange={(e) => setCertificationUrl(e.target.value)}
                placeholder="https://example.com/certificate.pdf"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={isSubmitting || !certificationUrl.trim()}
                className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? 'Submitting...' : 'Submit for Verification'}
              </button>
              <button
                type="button"
                onClick={handleSkip}
                className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Skip for Now
              </button>
            </div>
          </form>

          {/* Info Box */}
          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">📋 Verification Process</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Your documents will be reviewed within 24-48 hours</li>
              <li>• You'll receive an email once your account is verified</li>
              <li>• Verified workers get priority in job matches</li>
              <li>• All documents are stored securely and encrypted</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
