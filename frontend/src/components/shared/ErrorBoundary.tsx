import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // eslint-disable-next-line no-console
    console.error('Uncaught application error:', error, info.componentStack);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    const { hasError, error } = this.state;
    const { children, fallback } = this.props;

    if (!hasError) return children;
    if (fallback) return fallback;

    return (
      <div className="auth-page">
        <div className="auth-card">
          <h1 style={{ fontSize: 20, marginBottom: 8 }}>Something went wrong</h1>
          <p style={{ color: 'var(--color-muted)', marginBottom: 16 }}>
            An unexpected error occurred while rendering this page.
          </p>
          {error && (
            <pre
              style={{
                background: 'var(--color-surface-alt)',
                padding: 12,
                borderRadius: 8,
                fontSize: 12,
                overflowX: 'auto',
                marginBottom: 16,
              }}
            >
              {error.message}
            </pre>
          )}
          <button type="button" className="btn btn-primary" onClick={this.handleReload}>
            Reload page
          </button>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
