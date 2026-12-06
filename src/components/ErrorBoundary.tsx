import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-6 bg-[var(--surface-canvas)] text-[var(--text-primary)]">
          <div className="max-w-md text-center space-y-4 p-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)]">
            <h1 className="font-display text-2xl font-bold">Terjadi kesalahan tampilan</h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Silakan muat ulang halaman untuk melanjutkan.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-contrast)] cursor-pointer"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
