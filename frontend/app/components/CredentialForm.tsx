'use client';

import { useState } from 'react';
import FileUpload from './FileUpload';

interface Credential {
  title: string;
  issuer: string;
  documentUrl: string;
  issuedDate: string;
  expiryDate: string;
}

interface CredentialFormProps {
  onAdd: (credential: Credential) => void;
  onCancel: () => void;
}

export default function CredentialForm({ onAdd, onCancel }: CredentialFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    issuer: '',
    issuedDate: '',
    expiryDate: '',
  });
  const [document, setDocument] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Credential>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof Credential]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileSelect = (file: File | null) => {
    setDocument(file);
    if (errors.documentUrl) {
      setErrors((prev) => ({ ...prev, documentUrl: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Credential> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!document) {
      newErrors.documentUrl = 'Document is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      // Convert document to base64
      const documentUrl = document ? await convertToBase64(document) : '';

      onAdd({
        ...formData,
        documentUrl,
      });

      // Reset form
      setFormData({
        title: '',
        issuer: '',
        issuedDate: '',
        expiryDate: '',
      });
      setDocument(null);
    } catch (error) {
      console.error('Error processing credential:', error);
      alert('Error processing document. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Credential</h3>

      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Credential Title *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="e.g., Plumbing License, Electrical Certification"
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
      </div>

      {/* Issuer */}
      <div>
        <label htmlFor="issuer" className="block text-sm font-medium text-gray-700 mb-1">
          Issuing Organization
        </label>
        <input
          type="text"
          id="issuer"
          name="issuer"
          value={formData.issuer}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="e.g., Ontario College of Trades"
        />
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="issuedDate" className="block text-sm font-medium text-gray-700 mb-1">
            Issue Date
          </label>
          <input
            type="date"
            id="issuedDate"
            name="issuedDate"
            value={formData.issuedDate}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
            Expiry Date
          </label>
          <input
            type="date"
            id="expiryDate"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Document Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Document/Certificate *
        </label>
        <FileUpload
          onFileSelect={handleFileSelect}
          accept="image/*,.pdf"
          maxSize={5 * 1024 * 1024}
          label="Choose Document"
        />
        {errors.documentUrl && <p className="mt-1 text-sm text-red-600">{errors.documentUrl}</p>}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Add Credential
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
