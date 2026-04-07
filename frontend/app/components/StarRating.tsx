'use client';

import { useState } from 'react';

interface StarRatingProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  label?: string;
}

export default function StarRating({ value, onChange, disabled = false, label }: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState(0);

  const activeValue = hoverValue || value;

  return (
    <div>
      {label && <p className="mb-2 text-sm font-medium text-slate-700">{label}</p>}
      <div className="flex items-center gap-1" role="radiogroup" aria-label={label || 'Star rating'}>
        {Array.from({ length: 5 }, (_, index) => {
          const starValue = index + 1;
          const filled = starValue <= activeValue;

          return (
            <button
              key={starValue}
              type="button"
              disabled={disabled}
              onClick={() => onChange(starValue)}
              onMouseEnter={() => setHoverValue(starValue)}
              onMouseLeave={() => setHoverValue(0)}
              onFocus={() => setHoverValue(starValue)}
              onBlur={() => setHoverValue(0)}
              className={`rounded-md p-1 transition ${
                disabled ? 'cursor-default' : 'hover:scale-110 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2'
              }`}
              aria-label={`${starValue} star${starValue > 1 ? 's' : ''}`}
              aria-checked={value === starValue}
            >
              <svg
                className={`h-7 w-7 ${filled ? 'text-amber-400' : 'text-slate-300'}`}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            </button>
          );
        })}
      </div>
    </div>
  );
}