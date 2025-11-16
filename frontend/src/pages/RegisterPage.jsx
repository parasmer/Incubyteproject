// Import React hooks for managing component state
import { useState } from 'react';
// Import React Router hooks for navigation and Link component for routing
import { useNavigate, Link } from 'react-router-dom';
// Import authentication context to access register function
import { useAuth } from '../context/AuthContext.jsx';
// Import reusable UI components
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';

const RegisterPage = () => {
  // State to store the username input value
  const [username, setUsername] = useState('');
  // State to store the email input value
  const [email, setEmail] = useState('');
  // State to store the password input value
  const [password, setPassword] = useState('');
  // State to store the confirm password input value
  const [confirmPassword, setConfirmPassword] = useState('');
  // State to store and display error messages
  const [error, setError] = useState('');
  // State to track loading state during registration
  const [loading, setLoading] = useState(false);
  // Get the register function from the authentication context
  const { register } = useAuth();
  // Get the navigate function to programmatically navigate to different routes
  const navigate = useNavigate();

  // Handle form submission when user clicks register button
  const handleSubmit = async (e) => {
    // Prevent default form submission behavior (page refresh)
    e.preventDefault();
    // Clear any previous error messages
    setError('');

    // Validate that password and confirm password match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Validate password length (minimum 6 characters)
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Set loading state to true to show loading indicator
    setLoading(true);
    // Call the register function with user credentials, wait for result
    const result = await register(username, email, password);
    // Set loading state to false after registration attempt completes
    setLoading(false);

    // Check if registration was successful
    if (result.success) {
      // Navigate to home page on successful registration
      navigate('/');
    } else {
      // Display error message if registration failed
      setError(result.message);
    }
  };

  return (
    // Main container: Full screen height, centered content with gradient background
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      {/* Registration card: White background with shadow and rounded corners, max width for responsive design */}
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        {/* Application title */}
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Sweet Shop</h1>
        {/* Page heading */}
        <h2 className="text-2xl font-semibold text-center mb-6">Register</h2>
        
        {/* Conditionally render error message if error state is not empty */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Registration form: Calls handleSubmit when submitted */}
        <form onSubmit={handleSubmit}>
          {/* Username input field: Controlled component that updates username state */}
          <Input
            label="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Choose a username"
            required
          />

          {/* Email input field: Controlled component that updates email state */}
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          {/* Password input field: Controlled component that updates password state */}
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password (min 6 characters)"
            required
          />

          {/* Confirm password input field: Controlled component that updates confirmPassword state */}
          <Input
            label="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm your password"
            required
          />

          {/* Submit button: Disabled during loading, shows loading text when registering */}
          <Button type="submit" disabled={loading} className="w-full mb-4">
            {loading ? 'Registering...' : 'Register'}
          </Button>
        </form>

        {/* Login link: Navigates to login page for existing users */}
        <p className="text-center text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;

