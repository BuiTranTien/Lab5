import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from 'react-error-boundary';
import Bomb from '../components/Bomb';

// Silence console.error for cleaner test output
const originalError = console.error;
beforeAll(() => {
  console.error = vi.fn();
});

afterAll(() => {
  console.error = originalError;
});

describe('ErrorBoundary', () => {
  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary fallback={<div>Error occurred</div>}>
        <Bomb shouldExplode={false} />
      </ErrorBoundary>
    );

    expect(screen.getByText(/everything is fine/i)).toBeInTheDocument();
    expect(screen.queryByText(/error occurred/i)).not.toBeInTheDocument();
  });

  it('renders fallback UI when child component throws error', () => {
    render(
      <ErrorBoundary fallback={<div>Something went wrong</div>}>
        <Bomb shouldExplode={true} />
      </ErrorBoundary>
    );

    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    expect(screen.queryByText(/everything is fine/i)).not.toBeInTheDocument();
  });

  it('renders custom FallbackComponent with error details', () => {
    const FallbackComponent = ({ error }) => (
      <div>
        <h1>Error!</h1>
        <p>{error.message}</p>
      </div>
    );

    render(
      <ErrorBoundary FallbackComponent={FallbackComponent}>
        <Bomb shouldExplode={true} />
      </ErrorBoundary>
    );

    expect(screen.getByText(/error!/i)).toBeInTheDocument();
    expect(screen.getByText(/boom/i)).toBeInTheDocument();
  });

  it('does not crash the entire application', () => {
    const { container } = render(
      <div>
        <h1>App Title</h1>
        <ErrorBoundary fallback={<div>Component failed</div>}>
          <Bomb shouldExplode={true} />
        </ErrorBoundary>
        <p>Rest of the app</p>
      </div>
    );

    // App title and rest of app should still be visible
    expect(screen.getByText(/app title/i)).toBeInTheDocument();
    expect(screen.getByText(/rest of the app/i)).toBeInTheDocument();
    
    // Error fallback should be shown
    expect(screen.getByText(/component failed/i)).toBeInTheDocument();
  });

  it('calls onError callback when error is caught', () => {
    const onErrorMock = vi.fn();

    render(
      <ErrorBoundary 
        fallback={<div>Error</div>}
        onError={onErrorMock}
      >
        <Bomb shouldExplode={true} />
      </ErrorBoundary>
    );

    expect(onErrorMock).toHaveBeenCalled();
    const [error] = onErrorMock.mock.calls[0];
    expect(error.message).toMatch(/boom/i);
  });
});