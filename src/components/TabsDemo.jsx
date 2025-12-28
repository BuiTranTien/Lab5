import Tabs from './Tabs/Tabs';

function TabsDemo() {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Compound Components Pattern - Tabs</h2>
      
      <div style={{
        marginBottom: '30px',
        padding: '15px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px'
      }}>
        <p style={{ margin: 0, fontSize: '14px' }}>
          <strong>Pattern:</strong> Compound Components allow flexible composition 
          while sharing state through Context
        </p>
      </div>

      <Tabs defaultIndex={0}>
        <Tabs.List>
          <Tabs.Tab index={0}>React</Tabs.Tab>
          <Tabs.Tab index={1}>Redux</Tabs.Tab>
          <Tabs.Tab index={2}>Performance</Tabs.Tab>
        </Tabs.List>

        <div style={{ 
          height: '2px', 
          backgroundColor: '#e0e0e0',
          margin: '20px 0' 
        }}></div>

        <Tabs.Panel index={0}>
          <h3>React</h3>
          <p>
            React is a JavaScript library for building user interfaces. 
            It was created by Facebook and is maintained by Facebook and a 
            community of individual developers and companies.
          </p>
          <ul>
            <li>Component-based architecture</li>
            <li>Virtual DOM for efficient updates</li>
            <li>Declarative programming model</li>
            <li>Rich ecosystem and community</li>
          </ul>
        </Tabs.Panel>

        <Tabs.Panel index={1}>
          <h3>Redux</h3>
          <p>
            Redux is a predictable state container for JavaScript apps. 
            It helps you write applications that behave consistently and are 
            easy to test.
          </p>
          <ul>
            <li>Single source of truth</li>
            <li>State is read-only</li>
            <li>Changes made with pure functions</li>
            <li>Time-travel debugging</li>
          </ul>
        </Tabs.Panel>

        <Tabs.Panel index={2}>
          <h3>Performance Optimization</h3>
          <p>
            React provides several tools and patterns for optimizing performance:
          </p>
          <ul>
            <li><strong>React.memo:</strong> Prevents unnecessary re-renders</li>
            <li><strong>useMemo:</strong> Memoizes expensive calculations</li>
            <li><strong>useCallback:</strong> Stabilizes function references</li>
            <li><strong>Code Splitting:</strong> Lazy load components</li>
            <li><strong>Profiler:</strong> Measure component performance</li>
          </ul>
        </Tabs.Panel>
      </Tabs>

      <div style={{
        marginTop: '30px',
        padding: '15px',
        backgroundColor: '#fff3cd',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <strong>Try it:</strong> Notice how you can insert custom markup (like the divider) 
        between TabsList and TabPanels. This flexibility is the power of Compound Components!
      </div>
    </div>
  );
}

export default TabsDemo;