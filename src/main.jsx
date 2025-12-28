import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Link } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import LoadingSpinner from './components/LoadingSpinner';
import './index.css';

// Regular imports
import UserProfile from './components/UserProfile';
import ShoppingCart from './components/ShoppingCart';
import Dashboard from './components/Dashboard';
import DashboardOptimized from './components/DashboardOptimized';
import TabsDemo from './components/TabsDemo';
import ModalDemo from './components/ModalDemo';
import LoginForm from './components/LoginForm';
import ErrorBoundaryDemo from './components/ErrorBoundaryDemo';

// Lazy loaded component (Code Splitting)
const AdminPanel = lazy(() => import('./components/AdminPanel'));

// Home component with navigation
function Home() {
  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Lab 5: React Advanced</h1>
      <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px' }}>
        Select an exercise to explore advanced React patterns
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        <NavCard
          to="/user-profile"
          title="1.1 useReducer FSM"
          description="Fetch machine with Finite State Machine pattern"
          color="#e3f2fd"
        />
        <NavCard
          to="/shopping-cart"
          title="1.2 Redux Toolkit"
          description="Global shopping cart with memoized selectors"
          color="#f3e5f5"
        />
        <NavCard
          to="/dashboard"
          title="2.1 useMemo & React.memo"
          description="Performance optimization for large lists"
          color="#fff3e0"
        />
        <NavCard
          to="/dashboard-optimized"
          title="2.2 useCallback"
          description="Fully optimized dashboard with stable refs"
          color="#e8f5e9"
        />
        <NavCard
          to="/admin"
          title="2.3 Code Splitting"
          description="Lazy loaded admin panel (check Network tab)"
          color="#fce4ec"
        />
        <NavCard
          to="/tabs"
          title="3.1 Compound Components"
          description="Flexible tabs with shared state via Context"
          color="#e0f2f1"
        />
        <NavCard
          to="/modal"
          title="3.2 Portals"
          description="Modal with event bubbling demo"
          color="#f1f8e9"
        />
        <NavCard
          to="/login"
          title="4.1 Integration Testing"
          description="Login form with RTL tests"
          color="#e8eaf6"
        />
        <NavCard
          to="/error-boundary"
          title="4.2 Error Boundaries"
          description="Error handling pattern demo"
          color="#fff9c4"
        />
      </div>
    </div>
  );
}

function NavCard({ to, title, description, color }) {
  return (
    <Link
      to={to}
      style={{
        textDecoration: 'none',
        color: 'inherit',
        padding: '20px',
        backgroundColor: color,
        borderRadius: '8px',
        border: '2px solid transparent',
        transition: 'all 0.2s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{title}</h3>
      <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
        {description}
      </p>
    </Link>
  );
}

// Router configuration
const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/user-profile',
    element: <UserProfile />
  },
  {
    path: '/shopping-cart',
    element: <ShoppingCart />
  },
  {
    path: '/dashboard',
    element: <Dashboard />
  },
  {
    path: '/dashboard-optimized',
    element: <DashboardOptimized />
  },
  {
    path: '/admin',
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <AdminPanel />
      </Suspense>
    )
  },
  {
    path: '/tabs',
    element: <TabsDemo />
  },
  {
    path: '/modal',
    element: <ModalDemo />
  },
  {
    path: '/login',
    element: <LoginForm />
  },
  {
    path: '/error-boundary',
    element: <ErrorBoundaryDemo />
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);