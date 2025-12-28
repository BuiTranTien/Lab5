import { useState } from 'react';

// Simulating a heavy component with charts
function AdminPanel() {
  const [data] = useState({
    users: 1523,
    revenue: 45678,
    orders: 892,
    growth: 12.5
  });

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2>Admin Panel</h2>
      <p style={{ color: '#666', marginBottom: '30px' }}>
        This is a heavy component that's lazy-loaded
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          padding: '20px',
          backgroundColor: '#e3f2fd',
          borderRadius: '8px',
          border: '2px solid #2196f3'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>Total Users</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>
            {data.users.toLocaleString()}
          </p>
        </div>

        <div style={{
          padding: '20px',
          backgroundColor: '#e8f5e9',
          borderRadius: '8px',
          border: '2px solid #4caf50'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#388e3c' }}>Revenue</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>
            ${data.revenue.toLocaleString()}
          </p>
        </div>

        <div style={{
          padding: '20px',
          backgroundColor: '#fff3e0',
          borderRadius: '8px',
          border: '2px solid #ff9800'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#f57c00' }}>Orders</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>
            {data.orders.toLocaleString()}
          </p>
        </div>

        <div style={{
          padding: '20px',
          backgroundColor: '#f3e5f5',
          borderRadius: '8px',
          border: '2px solid #9c27b0'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#7b1fa2' }}>Growth</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>
            +{data.growth}%
          </p>
        </div>
      </div>

      <div style={{
        padding: '30px',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <h3>Analytics Chart Placeholder</h3>
        <div style={{
          height: '300px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'white',
          borderRadius: '4px',
          border: '1px dashed #ccc'
        }}>
          <p style={{ color: '#666' }}>
            📊 Heavy charting library would be loaded here
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;