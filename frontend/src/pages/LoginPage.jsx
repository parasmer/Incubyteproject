// Import React hooks for managing component state
import { useState } from 'react';
// Import React Router hooks for navigation and Link component for routing
import { useNavigate, Link } from 'react-router-dom';
// Import authentication context to access login function
import { useAuth } from '../context/AuthContext.jsx';
// Import reusable UI components
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';

const LoginPage = () => {
  // State to store the email input value
  const [email, setEmail] = useState('');
  // State to store the password input value
  const [password, setPassword] = useState('');
  // State to store and display error messages
  const [error, setError] = useState('');
  // State to track loading state during authentication
  const [loading, setLoading] = useState(false);
  
  // Get the login function from the authentication context
  const { login } = useAuth();
  // Get the navigate function to programmatically navigate to different routes
  const navigate = useNavigate();

  // Handle form submission when user clicks login button
  const handleSubmit = async (e) => {
    // Prevent default form submission behavior (page refresh)
    e.preventDefault();
    // Clear any previous error messages
    setError('');
    // Set loading state to true to show loading indicator
    setLoading(true);

    // Call the login function with email and password, wait for result
    const result = await login(email, password);
    // Set loading state to false after authentication attempt completes
    setLoading(false);

    // Check if login was successful
    if (result.success) {
      // Navigate to home page on successful login
      navigate('/');
    } else {
      // Display error message if login failed
      setError(result.message);
    }
  };

  return (
    // Main container: Full screen height, centered content with gradient background
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      {/* Login card: White background with shadow and rounded corners, max width for responsive design */}
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        {/* Application title */}
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Sweet Shop</h1>
        {/* Page heading */}
        <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>
        
        {/* Conditionally render error message if error state is not empty */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Login form: Calls handleSubmit when submitted */}
        <form onSubmit={handleSubmit}>
          {/* Email input field: Controlled component that updates email state */}
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            error={error && !email ? 'Email is required' : ''}
          />

          {/* Password input field: Controlled component that updates password state */}
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            error={error && !password ? 'Password is required' : ''}
          />

          {/* Submit button: Disabled during loading, shows loading text when authenticating */}
          <Button type="submit" disabled={loading} className="w-full mb-4">
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </form>

        {/* Registration link: Navigates to register page for new users */}
        <p className="text-center text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;

