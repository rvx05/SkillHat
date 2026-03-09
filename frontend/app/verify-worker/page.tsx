'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import FileUpload from '../components/FileUpload';
import CredentialForm from '../components/CredentialForm';

interface Credential {
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  document: File | null;
}

export default function VerifyWorkerPage() {
  const router = useRouter();
  const [idDocument, setIdDocument] = useState<File | null>(null);
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addCredential = () => {
    setCredentials([
      ...credentials,
      {
        title: '',
        issuer: '',
        issueDate: '',
        expiryDate: '',
        document: null,
      },
    ]);
  };

  const removeCredential = (index: number) => {
    setCredentials(credentials.filter((_, i) => i !== index));
  };

  const updateCredential = (index: number, credential: Credential) => {
    const updated = [...credentials];
    updated[index] = credential;
    setCredentials(updated);
  };

  const handleSkip = () => {
    router.push('/dashboard');
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!idDocument) {
      alert('Please upload an ID document');
      return;
    }

    setIsSubmitting(true);

    try {
      // Convert ID document to base64
      const idDocumentBase64 = await fileToBase64(idDocument);

      // Convert credential documents to base64
      const credentialsData = await Promise.all(
        credentials.map(async (cred) => ({
          title: cred.title,
          issuer: cred.issuer,
          issueDate: cred.issueDate,
          expiryDate: cred.expiryDate,
          document: cred.document ? await fileToBase64(cred.document) : null,
        }))
      );

      const verificationData = {
        idDocument: idDocumentBase64,
        credentials: credentialsData,
      };

      // TODO: Send to backend API
      const response = await fetch('/api/workers/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(verificationData),
      });

      if (response.ok) {
        alert(
          'Verification documents submitted successfully! You will be notified once your account is verified.'
        );
        router.push('/dashboard');
      } else {
        alert('Failed to submit verification documents. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting verification:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <Image
            src="/skillhat_logo_v2.png"
            alt="SkillHat Logo"
            width={48}
            height={48}
            className="mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Worker Verification
          </h1>
          <p className="text-gray-600">
            Upload your identification and credentials to get verified
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* ID Upload Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Government-Issued ID
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Upload a clear photo of your driver's license, passport, or
              government ID
            </p>
            <FileUpload
              label="ID Document"
              onFileSelect={setIdDocument}
              accept="image/*,.pdf"
              required={true}
            />
          </div>

          {/* Credentials Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Professional Credentials
                </h2>
                <p className="text-sm text-gray-600">
                  Add your licenses, certifications, or qualifications (optional)
                </p>
              </div>
              <button
                type="button"
                onClick={addCredential}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Add Credential
              </button>
            </div>

            {credentials.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No credentials added yet. Click "Add Credential" to get started.
              </p>
            ) : (
              <div className="space-y-4">
                {credentials.map((credential, index) => (
                  <CredentialForm
                    key={index}
                    onCredentialChange={(cred) => updateCredential(index, cred)}
                    onRemove={() => removeCredential(index)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-end">
            <button
              type="button"
              onClick={handleSkip}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Skip for Now
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !idDocument}
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Submitting...' : 'Submit for Verification'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
