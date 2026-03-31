'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/src/utils/api';

export default function SettingsPage() {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');
  const [password, setPassword] = useState('');

  const handleDeleteAccount = async () => {
    if (!password.trim()) {
      setError('Please enter your password to continue.');
      return;
    }

    const confirmDelete = window.confirm(
      'Are you sure you want to permanently delete your account? This action cannot be undone.'
    );

    if (!confirmDelete) {
      return;
    }

    setError('');
    setIsDeleting(true);

    try {
      await api.delete('/users/profile', { data: { password } });
      localStorage.removeItem('token');
      router.replace('/login');
    } catch (err: unknown) {
      const message =
        typeof err === 'object' &&
        err !== null &&
        'response' in err &&
        typeof (err as { response?: { data?: { message?: string } } }).response?.data?.message === 'string'
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message ||
            'Failed to delete account. Please try again.'
          : 'Failed to delete account. Please try again.';
      setError(message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <main className="max-w-3xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
              <p className="text-sm text-gray-600 mt-1">Manage your account preferences</p>
            </div>
            <button
              onClick={() => router.push('/dashboard')}
              className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              Back to Dashboard
            </button>
          </div>

          <section className="border border-red-200 bg-red-50 rounded-lg p-5">
            <h2 className="text-lg font-semibold text-red-900">Delete Account</h2>
            <p className="text-sm text-red-800 mt-2">
              Deleting your account will permanently remove your profile and related data.
            </p>
            <p className="text-sm text-red-800">This action cannot be undone.</p>

            <div className="mt-4">
              <label htmlFor="confirm-password" className="block text-sm font-medium text-red-900 mb-2">
                Confirm your password
              </label>
              <input
                id="confirm-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-lg border border-red-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-400"
                placeholder="Enter your current password"
                autoComplete="current-password"
              />
            </div>

            {error && <p className="mt-4 text-sm font-medium text-red-700">{error}</p>}

            <button
              onClick={handleDeleteAccount}
              disabled={isDeleting || !password.trim()}
              className="mt-5 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {isDeleting ? 'Deleting Account...' : 'Delete Account'}
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}
