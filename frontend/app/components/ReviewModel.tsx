'use client';

import { useEffect, useState } from 'react';
import { api } from '@/src/utils/api';
import StarRating from './StarRating';

interface SubmittedReview {
  id: number;
  rating: number;
  comment: string | null;
  createdAt: string;
}

interface ReviewModelProps {
  isOpen: boolean;
  jobId: number;
  jobTitle: string;
  workerName: string;
  onClose: () => void;
  onSubmitted: (review: SubmittedReview) => void;
}

export default function ReviewModel({
  isOpen,
  jobId,
  jobTitle,
  workerName,
  onClose,
  onSubmitted,
}: ReviewModelProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setRating(0);
    setComment('');
    setError(null);
    setIsSubmitting(false);
  }, [isOpen, jobId]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (rating < 1) {
      setError('Please choose a star rating before submitting.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await api.post('/reviews', {
        jobId,
        rating,
        comment: comment.trim() || undefined,
      });

      onSubmitted(response.data.review);
      onClose();
    } catch (submissionError: any) {
      const message =
        submissionError?.response?.data?.error ||
        submissionError?.response?.data?.message ||
        'Unable to submit review right now.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={() => !isSubmitting && onClose()} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-950/20">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-600">Worker Review</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Rate your completed job</h2>
            <p className="mt-1 text-sm text-slate-600">
              Review {workerName} for <span className="font-medium text-slate-800">{jobTitle}</span>.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Close review dialog"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <StarRating value={rating} onChange={setRating} label="Star rating" />

          <div>
            <label htmlFor="review-comment" className="mb-2 block text-sm font-medium text-slate-700">
              Comment <span className="text-slate-400">(optional)</span>
            </label>
            <textarea
              id="review-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              rows={4}
              maxLength={500}
              placeholder="Share what went well and any details that would help the worker improve."
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
            />
            <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
              <span>Keep feedback specific and respectful.</span>
              <span>{comment.length}/500</span>
            </div>
          </div>

          {error && <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isSubmitting ? 'Submitting review...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}