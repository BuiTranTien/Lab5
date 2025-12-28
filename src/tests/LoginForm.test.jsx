import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm, { loginAPI } from '../components/LoginForm';

// Mock the loginAPI
vi.mock('../components/LoginForm', async () => {
  const actual = await vi.importActual('../components/LoginForm');
  return {
    ...actual,
    loginAPI: vi.fn()
  };
});

describe('LoginForm', () => {
  it('renders email and password inputs', () => {
    render(<LoginForm />);
    
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  it('allows user to type in email and password', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');

    expect(emailInput).toHaveValue('test@example.com');
    expect(passwordInput).toHaveValue('password123');
  });

  it('displays success message on successful login', async () => {
    const user = userEvent.setup();
    
    // Mock successful API response
    loginAPI.mockResolvedValueOnce({
      success: true,
      user: { name: 'Test User' }
    });

    render(<LoginForm />);

    // Fill in form
    await user.type(screen.getByLabelText(/email/i), 'test@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    
    // Submit form
    await user.click(screen.getByRole('button', { name: /login/i }));

    // Assert success message appears
    const successMessage = await screen.findByText(/welcome back/i);
    expect(successMessage).toBeInTheDocument();
  });

  it('displays error message on failed login', async () => {
    const user = userEvent.setup();
    
    // Mock failed API response
    loginAPI.mockResolvedValueOnce({
      success: false,
      error: 'Invalid credentials'
    });

    render(<LoginForm />);

    await user.type(screen.getByLabelText(/email/i), 'wrong@example.com');
    await user.type(screen.getByLabelText(/password/i), 'wrongpassword');
    await user.click(screen.getByRole('button', { name: /login/i }));

    const errorMessage = await screen.findByText(/invalid credentials/i);
    expect(errorMessage).toBeInTheDocument();
  });

  it('shows loading state during login', async () => {
    const user = userEvent.setup();
    
    // Mock slow API response
    loginAPI.mockImplementationOnce(() => 
      new Promise(resolve => setTimeout(() => resolve({ success: true }), 1000))
    );

    render(<LoginForm />);

    await user.type(screen.getByLabelText(/email/i), 'test@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    await user.click(screen.getByRole('button', { name: /login/i }));

    // Check loading state
    expect(screen.getByRole('button', { name: /logging in/i })).toBeDisabled();
  });

  it('calls onLoginSuccess callback when provided', async () => {
    const user = userEvent.setup();
    const mockCallback = vi.fn();
    
    loginAPI.mockResolvedValueOnce({
      success: true,
      user: { name: 'Test User' }
    });

    render(<LoginForm onLoginSuccess={mockCallback} />);

    await user.type(screen.getByLabelText(/email/i), 'test@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    await user.click(screen.getByRole('button', { name: /login/i }));

    await screen.findByText(/welcome back/i);
    
    expect(mockCallback).toHaveBeenCalledWith({ name: 'Test User' });
  });
});