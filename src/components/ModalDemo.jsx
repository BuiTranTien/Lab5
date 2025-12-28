import { useState } from 'react';
import Modal from './Modal';

function ModalDemo() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleParentClick = () => {
    setClickCount(prev => prev + 1);
    console.log('Parent div clicked! Count:', clickCount + 1);
  };

  return (
    // Parent div with overflow hidden to demonstrate Portal escaping
    <div 
      onClick={handleParentClick}
      style={{
        padding: '20px',
        maxWidth: '800px',
        margin: '0 auto'
      }}
    >
      <h2>Portal Pattern - Modal Demo</h2>

      <div style={{
        marginBottom: '20px',
        padding: '15px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px'
      }}>
        <p style={{ margin: 0, fontSize: '14px' }}>
          <strong>Pattern:</strong> Portals render children outside the parent DOM hierarchy, 
          but events still bubble through React's tree!
        </p>
        <p style={{ margin: '10px 0 0 0', fontSize: '14px' }}>
          <strong>Test:</strong> Click the button in the modal. Check console - 
          the parent div's onClick still fires! 🎯
        </p>
      </div>

      {/* Card with overflow hidden */}
      <div style={{
        padding: '30px',
        backgroundColor: 'white',
        borderRadius: '8px',
        border: '2px solid #007bff',
        overflow: 'hidden', // This would clip a non-portal modal
        position: 'relative'
      }}>
        <h3>Card with overflow: hidden</h3>
        <p>
          This card has <code>overflow: hidden</code> CSS. 
          Without portals, a modal would be clipped by this container!
        </p>
        
        <button
          onClick={(e) => {
            e.stopPropagation(); // Prevent parent click
            setIsModalOpen(true);
          }}
          style={{
            padding: '12px 24px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
        >
          Open Modal
        </button>

        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px'
        }}>
          <strong>Parent Click Count:</strong> {clickCount}
          <p style={{ margin: '10px 0 0 0', fontSize: '12px', color: '#666' }}>
            Click anywhere in this section (except buttons) to increment
          </p>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Portal Modal"
      >
        <p>
          This modal is rendered using <code>createPortal</code> directly into 
          <code>document.body</code>, escaping the parent's overflow constraints!
        </p>
        
        <div style={{
          padding: '15px',
          backgroundColor: '#fff3cd',
          borderRadius: '4px',
          marginBottom: '20px'
        }}>
          <strong>Event Bubbling Test:</strong>
          <p style={{ margin: '10px 0', fontSize: '14px' }}>
            Click the button below and check the console. 
            Even though the modal is outside the parent DOM, 
            React's synthetic events still bubble up!
          </p>
        </div>

        <button
          onClick={() => {
            console.log('Modal button clicked - this will bubble to parent!');
            alert('Button clicked! Check console for parent click event.');
          }}
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          Test Event Bubbling
        </button>

        <button
          onClick={() => setIsModalOpen(false)}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Close Modal
        </button>
      </Modal>

      <div style={{
        marginTop: '30px',
        padding: '15px',
        backgroundColor: '#d4edda',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <strong>✅ Benefits of Portals:</strong>
        <ul style={{ margin: '10px 0 0 0', paddingLeft: '20px' }}>
          <li>Escape parent's CSS (z-index, overflow, etc.)</li>
          <li>Render modals, tooltips, dropdowns at document root</li>
          <li>Events still bubble through React tree</li>
          <li>Maintain component hierarchy for context, state</li>
        </ul>
      </div>
    </div>
  );
}

export default ModalDemo;