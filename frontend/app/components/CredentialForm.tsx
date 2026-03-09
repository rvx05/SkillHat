'use client';

import { useState } from 'react';
import FileUpload from './FileUpload';

interface Credential {
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  document: File | null;
}

interface CredentialFormProps {
  onCredentialChange: (credential: Credential) => void;
  onRemove: () => void;
}

export default function CredentialForm({
  onCredentialChange,
  onRemove,
}: CredentialFormProps) {
  const [credential, setCredential] = useState<Credential>({
    title: '',
    issuer: '',
    issueDate: '',
    expiryDate: '',
    document: null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const updated = { ...credential, [name]: value };
    setCredential(updated);
    onCredentialChange(updated);
  };

  const handleFileSelect = (file: File | null) => {
    const updated = { ...credential, document: file };
    setCredential(updated);
    onCredentialChange(updated);
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 space-y-4 bg-gray-50">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">
          Credential/Certification
        </h3>
        <button
          type="button"
          onClick={onRemove}
          className="text-red-600 hover:text-red-800 text-sm"
        >
          Remove
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Credential Title *
          </label>
          <input
            type="text"
            name="title"
            value={credential.title}
            onChange={handleChange}
            placeholder="e.g., Licensed Electrician"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Issuing Organization *
          </label>
          <input
            type="text"
            name="issuer"
            value={credential.issuer}
            onChange={handleChange}
            placeholder="e.g., Electrical Safety Authority"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Issue Date *
            </label>
            <input
              type="date"
              name="issueDate"
              value={credential.issueDate}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expiry Date (if applicable)
            </label>
            <input
              type="date"
              name="expiryDate"
              value={credential.expiryDate}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <FileUpload
          label="Upload Credential Document"
          onFileSelect={handleFileSelect}
          accept=".pdf,.jpg,.jpeg,.png"
          required={false}
        />
      </div>
    </div>
  );
}
