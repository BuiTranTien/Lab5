import { useReducer, useEffect } from 'react';

// Initial state with status-based FSM pattern
const initialState = {
  status: 'idle', // 'idle' | 'loading' | 'resolved' | 'rejected'
  data: null,
  error: null
};

// Reducer with Finite State Machine pattern
function userReducer(state, action) {
  switch (action.type) {
    case 'FETCH_INIT':
      // Only allow fetching from idle or resolved/rejected states
      if (state.status === 'loading') {
        console.warn('Already loading, ignoring duplicate fetch');
        return state;
      }
      return {
        status: 'loading',
        data: null,
        error: null
      };

    case 'FETCH_SUCCESS':
      // Only allow success from loading state
      if (state.status !== 'loading') {
        console.warn('Invalid transition to SUCCESS from', state.status);
        return state;
      }
      return {
        status: 'resolved',
        data: action.payload,
        error: null
      };

    case 'FETCH_FAILURE':
      // Only allow failure from loading state
      if (state.status !== 'loading') {
        console.warn('Invalid transition to FAILURE from', state.status);
        return state;
      }
      return {
        status: 'rejected',
        data: null,
        error: action.payload
      };

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

function UserProfile({ userId = 1 }) {
  const [state, dispatch] = useReducer(userReducer, initialState);

  useEffect(() => {
    const fetchUser = async () => {
      dispatch({ type: 'FETCH_INIT' });

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      } catch (error) {
        dispatch({ type: 'FETCH_FAILURE', payload: error.message });
      }
    };

    fetchUser();
  }, [userId]);

  return (
    <div style={{ padding: '20px', maxWidth: '600px' }}>
      <h2>User Profile (useReducer FSM)</h2>
      
      <div style={{ marginBottom: '10px' }}>
        <strong>Current Status:</strong> 
        <span style={{ 
          marginLeft: '10px',
          padding: '4px 8px',
          borderRadius: '4px',
          backgroundColor: 
            state.status === 'loading' ? '#ffc107' :
            state.status === 'resolved' ? '#28a745' :
            state.status === 'rejected' ? '#dc3545' :
            '#6c757d',
          color: 'white',
          fontSize: '12px'
        }}>
          {state.status.toUpperCase()}
        </span>
      </div>

      {state.status === 'loading' && (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <p>Loading user data...</p>
        </div>
      )}

      {state.status === 'rejected' && (
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#f8d7da',
          border: '1px solid #f5c6cb',
          borderRadius: '4px',
          color: '#721c24'
        }}>
          <h3>Error</h3>
          <p>{state.error}</p>
        </div>
      )}

      {state.status === 'resolved' && state.data && (
        <div style={{
          padding: '20px',
          backgroundColor: '#d4edda',
          border: '1px solid #c3e6cb',
          borderRadius: '4px'
        }}>
          <h3>{state.data.name}</h3>
          <p><strong>Email:</strong> {state.data.email}</p>
          <p><strong>Phone:</strong> {state.data.phone}</p>
          <p><strong>Website:</strong> {state.data.website}</p>
          <p><strong>Company:</strong> {state.data.company?.name}</p>
        </div>
      )}
    </div>
  );
}

export default UserProfile;