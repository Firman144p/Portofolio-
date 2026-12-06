import React from 'react';

interface SectionSeparatorProps {
  variant?: 'accent' | 'neutral';
}

export function SectionSeparator({ variant = 'neutral' }: SectionSeparatorProps) {
  return (
    <div className="relative w-full overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="relative h-px w-full">
          {/* Base semi-transparent hairline gradient fading cleanly at both edges */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, var(--border-hairline) 20%, var(--border-hairline) 80%, transparent 100%)',
            }}
          />

          {/* Subtle centered accent shimmer for major section transitions */}
          {variant === 'accent' && (
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-2/3 sm:w-1/2 opacity-45"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, var(--accent-primary) 50%, transparent 100%)',
              }}
            />
          )}
        </div>
      </div>

      {/* Ultra-soft ambient gradient band for vertical rhythm */}
      <div
        className="h-6 w-full opacity-35"
        style={{
          background:
            variant === 'accent'
              ? 'radial-gradient(ellipse 60% 100% at 50% 0%, var(--accent-soft), transparent 75%)'
              : 'linear-gradient(180deg, var(--surface-subtle) 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
