import { useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import Bomb from './Bomb';

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div style={{
      padding: '30px',
      backgroundColor: '#f8d7da',
      border: '2px solid #f5c6cb',
      borderRadius: '8px',
      maxWidth: '600px',
      margin: '20px auto'
    }}>
      <h2 style={{ color: '#721c24', marginTop: 0 }}>
        ⚠️ Something went wrong
      </h2>
      <pre style={{
        backgroundColor: '#fff',
        padding: '15px',
        borderRadius: '4px',
        overflow: 'auto',
        color: '#dc3545'
      }}>
        {error.message}
      </pre>
      <button
        onClick={resetErrorBoundary}
        style={{
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginTop: '15px'
        }}
      >
        Try Again
      </button>
    </div>
  );
}

function ErrorBoundaryDemo() {
  const [shouldExplode, setShouldExplode] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const handleReset = () => {
    setShouldExplode(false);
    setResetKey(prev => prev + 1);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Error Boundary Demo</h2>

      <div style={{
        marginBottom: '20px',
        padding: '15px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px'
      }}>
        <p style={{ margin: 0, fontSize: '14px' }}>
          <strong>Pattern:</strong> Error Boundaries catch JavaScript errors in child components, 
          preventing the entire app from crashing.
        </p>
      </div>

      <div style={{
        marginBottom: '20px',
        display: 'flex',
        gap: '10px'
      }}>
        <button
          onClick={() => setShouldExplode(true)}
          style={{
            padding: '10px 20px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          💣 Trigger Error
        </button>
        <button
          onClick={handleReset}
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          🔄 Reset
        </button>
      </div>

      <ErrorBoundary
        key={resetKey}
        FallbackComponent={ErrorFallback}
        onReset={handleReset}
        onError={(error, errorInfo) => {
          console.error('Error caught by boundary:', error);
          console.error('Error info:', errorInfo);
        }}
      >
        <div style={{
          padding: '20px',
          border: '2px dashed #007bff',
          borderRadius: '8px',
          backgroundColor: '#f8f9fa'
        }}>
          <h3>Protected Component Area</h3>
          <Bomb shouldExplode={shouldExplode} />
        </div>
      </ErrorBoundary>

      <div style={{
        marginTop: '30px',
        padding: '15px',
        backgroundColor: '#d4edda',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <strong>✅ Benefits:</strong>
        <ul style={{ margin: '10px 0 0 0', paddingLeft: '20px' }}>
          <li>Prevents entire app crash from single component error</li>
          <li>Shows user-friendly error UI instead of blank page</li>
          <li>Can log errors for monitoring (Sentry, etc.)</li>
          <li>Provides recovery mechanism (reset button)</li>
        </ul>
      </div>
    </div>
  );
}

export default ErrorBoundaryDemo;