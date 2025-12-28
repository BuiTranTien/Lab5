import { useState, useMemo, memo } from 'react';

// Generate large dataset
const generateItems = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: `Item ${i}`,
    value: Math.floor(Math.random() * 1000)
  }));
};

// Memoized ListItem component
const ListItem = memo(({ item, onDelete }) => {
  console.log(`Rendering ListItem ${item.id}`);
  
  return (
    <div style={{
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: 'white'
    }}>
      <div>
        <strong>{item.name}</strong>
        <span style={{ marginLeft: '10px', color: '#666' }}>
          Value: {item.value}
        </span>
      </div>
      <button
        onClick={() => onDelete(item.id)}
        style={{
          padding: '4px 8px',
          backgroundColor: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '12px'
        }}
      >
        Delete
      </button>
    </div>
  );
});

ListItem.displayName = 'ListItem';

function Dashboard() {
  const [theme, setTheme] = useState('light');
  const [items, setItems] = useState(() => generateItems(10000));

  // useMemo: Only re-sort when items change, NOT when theme changes
  const sortedItems = useMemo(() => {
    console.log('Sorting items...');
    return [...items].sort((a, b) => b.value - a.value);
  }, [items]);

  const handleDelete = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const themeStyles = {
    light: {
      backgroundColor: '#ffffff',
      color: '#000000'
    },
    dark: {
      backgroundColor: '#1a1a1a',
      color: '#ffffff'
    }
  };

  return (
    <div style={{
      ...themeStyles[theme],
      minHeight: '100vh',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h2>Dashboard - Performance Optimization</h2>
          <button
            onClick={toggleTheme}
            style={{
              padding: '10px 20px',
              backgroundColor: theme === 'light' ? '#333' : '#fff',
              color: theme === 'light' ? '#fff' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Toggle Theme ({theme})
          </button>
        </div>

        <div style={{
          marginBottom: '20px',
          padding: '15px',
          backgroundColor: theme === 'light' ? '#e3f2fd' : '#1e3a5f',
          borderRadius: '8px',
          border: `1px solid ${theme === 'light' ? '#90caf9' : '#42a5f5'}`
        }}>
          <p style={{ margin: 0, fontSize: '14px' }}>
            <strong>Performance Test:</strong> Try toggling the theme. 
            With useMemo and React.memo, the list won't re-sort or re-render!
          </p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px', opacity: 0.8 }}>
            Total Items: {items.length} | Check console for render logs
          </p>
        </div>

        <div style={{
          maxHeight: '600px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          {sortedItems.slice(0, 100).map(item => (
            <ListItem 
              key={item.id} 
              item={item} 
              onDelete={handleDelete}
            />
          ))}
        </div>

        <div style={{
          marginTop: '20px',
          padding: '10px',
          textAlign: 'center',
          fontSize: '12px',
          opacity: 0.7
        }}>
          Showing top 100 items of {items.length} total (sorted by value)
        </div>
      </div>
    </div>
  );
}

export default Dashboard;