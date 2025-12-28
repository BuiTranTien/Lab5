import { useState, useMemo, memo, useCallback } from 'react';

const generateItems = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: `Item ${i}`,
    value: Math.floor(Math.random() * 1000)
  }));
};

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

function DashboardOptimized() {
  const [theme, setTheme] = useState('light');
  const [items, setItems] = useState(() => generateItems(10000));

  // useMemo for sorting
  const sortedItems = useMemo(() => {
    console.log('Sorting items...');
    return [...items].sort((a, b) => b.value - a.value);
  }, [items]);

  // useCallback to stabilize function reference
  const handleDelete = useCallback((id) => {
    console.log('handleDelete called for id:', id);
    setItems(prev => prev.filter(item => item.id !== id));
  }, []); // No dependencies - function never changes

  const toggleTheme = () => {
    console.log('Theme toggled');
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
          <h2>Dashboard - Fully Optimized</h2>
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
          backgroundColor: theme === 'light' ? '#d4edda' : '#1e4620',
          borderRadius: '8px',
          border: `1px solid ${theme === 'light' ? '#c3e6cb' : '#28a745'}`
        }}>
          <p style={{ margin: 0, fontSize: '14px' }}>
            <strong>✅ Full Optimization:</strong> useMemo + React.memo + useCallback
          </p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px', opacity: 0.8 }}>
            Toggle theme and check console - ListItem components won't re-render!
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
          Showing top 100 items of {items.length} total
        </div>
      </div>
    </div>
  );
}

export default DashboardOptimized;