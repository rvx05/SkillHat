'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import FileUpload from '../components/FileUpload';
import CredentialForm from '../components/CredentialForm';

interface Credential {
  title: string;
  issuer: string;
  documentUrl: string;
  issuedDate: string;
  expiryDate: string;
}

export default function VerifyWorkerPage() {
  const searchParams = useSearchParams();
  const userId = searchParams.get('userId');

  const [idDocument, setIdDocument] = useState<File | null>(null);
  const [idDocumentPreview, setIdDocumentPreview] = useState<string>('');
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCredentialForm, setShowCredentialForm] = useState(false);

  const handleIdDocumentChange = (file: File | null) => {
    setIdDocument(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setIdDocumentPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setIdDocumentPreview('');
    }
  };

  const handleAddCredential = (credential: Credential) => {
    setCredentials([...credentials, credential]);
    setShowCredentialForm(false);
  };

  const handleRemoveCredential = (index: number) => {
    setCredentials(credentials.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!idDocument) {
      alert('Please upload your ID document');
      return;
    }

    setIsSubmitting(true);

    try {
      // Convert ID document to base64
      const idDocumentBase64 = await convertToBase64(idDocument);

      // TODO: Replace with actual API endpoint
      const response = await fetch('http://localhost:5000/api/worker/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Add authorization header if needed
          // 'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          userId: userId || sessionStorage.getItem('userId'),
          idDocument: idDocumentBase64,
          idDocumentName: idDocument.name,
          credentials: credentials,
        }),
      });

      if (response.ok) {
        alert('Verification documents submitted successfully! Your account will be reviewed within 24-48 hours.');
        window.location.href = '/dashboard'; // Redirect to dashboard
      } else {
        const data = await response.json();
        alert(data.message || 'Submission failed. Please try again.');
      }
    } catch (error) {
      console.error('Verification error:', error);
      alert('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleSkip = () => {
    if (confirm('You can verify your account later from your profile settings. Continue?')) {
      window.location.href = '/dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Verify Your Account</h1>
          <p className="text-gray-600">Upload your ID and credentials to get verified</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* ID Document Upload */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Upload ID Document *</h2>
              <p className="text-sm text-gray-600 mb-4">
                Please upload a clear photo of your government-issued ID (Driver's License, Passport, or National ID)
              </p>
              <FileUpload
                onFileSelect={handleIdDocumentChange}
                accept="image/*,.pdf"
                maxSize={5 * 1024 * 1024} // 5MB
                label="Choose ID Document"
              />
              {idDocumentPreview && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
                  <img
                    src={idDocumentPreview}
                    alt="ID Preview"
                    className="max-w-md rounded-lg border border-gray-300"
                  />
                </div>
              )}
            </div>

            {/* Credentials Section */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Credentials & Certifications</h2>
                  <p className="text-sm text-gray-600">Optional: Add any relevant certifications or licenses</p>
                </div>
                {!showCredentialForm && (
                  <button
                    type="button"
                    onClick={() => setShowCredentialForm(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Add Credential
                  </button>
                )}
              </div>

              {/* Credential Form */}
              {showCredentialForm && (
                <div className="mb-6 p-6 bg-gray-50 rounded-lg">
                  <CredentialForm
                    onAdd={handleAddCredential}
                    onCancel={() => setShowCredentialForm(false)}
                  />
                </div>
              )}

              {/* Credentials List */}
              {credentials.length > 0 && (
                <div className="space-y-4">
                  {credentials.map((credential, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-start p-4 border border-gray-200 rounded-lg bg-white"
                    >
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{credential.title}</h3>
                        {credential.issuer && (
                          <p className="text-sm text-gray-600">Issued by: {credential.issuer}</p>
                        )}
                        {credential.issuedDate && (
                          <p className="text-sm text-gray-600">
                            Issued: {new Date(credential.issuedDate).toLocaleDateString()}
                          </p>
                        )}
                        {credential.expiryDate && (
                          <p className="text-sm text-gray-600">
                            Expires: {new Date(credential.expiryDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveCredential(index)}
                        className="text-red-600 hover:text-red-800 font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={isSubmitting || !idDocument}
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
