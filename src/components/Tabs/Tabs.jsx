import { useState, useContext } from 'react';
import TabsContext from './TabsContext';

// Main Tabs component
function Tabs({ children, defaultIndex = 0 }) {
  const [activeTabIndex, setActiveTabIndex] = useState(defaultIndex);

  return (
    <TabsContext.Provider value={{ activeTabIndex, setActiveTabIndex }}>
      <div style={{ width: '100%' }}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

// TabsList component
function TabsList({ children }) {
  return (
    <div style={{
      display: 'flex',
      borderBottom: '2px solid #e0e0e0',
      marginBottom: '20px'
    }}>
      {children}
    </div>
  );
}

// Tab component
function Tab({ children, index }) {
  const { activeTabIndex, setActiveTabIndex } = useContext(TabsContext);
  const isActive = activeTabIndex === index;

  return (
    <button
      onClick={() => setActiveTabIndex(index)}
      style={{
        padding: '12px 24px',
        border: 'none',
        backgroundColor: 'transparent',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: isActive ? 'bold' : 'normal',
        color: isActive ? '#007bff' : '#666',
        borderBottom: isActive ? '3px solid #007bff' : '3px solid transparent',
        transition: 'all 0.2s',
        outline: 'none'
      }}
      onMouseEnter={(e) => {
        if (!isActive) e.currentTarget.style.color = '#333';
      }}
      onMouseLeave={(e) => {
        if (!isActive) e.currentTarget.style.color = '#666';
      }}
    >
      {children}
    </button>
  );
}

// TabPanel component
function TabPanel({ children, index }) {
  const { activeTabIndex } = useContext(TabsContext);

  if (activeTabIndex !== index) return null;

  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      animation: 'fadeIn 0.3s ease-in'
    }}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      {children}
    </div>
  );
}

// Attach sub-components to Tabs
Tabs.List = TabsList;
Tabs.Tab = Tab;
Tabs.Panel = TabPanel;

export default Tabs;