// Import React hooks for managing component state and side effects
import { useState, useEffect } from 'react';
// Import authentication context to access current user information
import { useAuth } from '../context/AuthContext.jsx';
// Import API functions for fetching, searching, and purchasing sweets
import { getAllSweets, searchSweets, purchaseSweet } from '../api/sweets.api.jsx';
// Import UI components for displaying sweets and search functionality
import SweetCard from '../components/sweets/SweetCard.jsx';
import SearchBar from '../components/sweets/SearchBar.jsx';
import Button from '../components/common/Button.jsx';

const HomePage = () => {
  // State to store the list of sweets to display
  const [sweets, setSweets] = useState([]);
  // State to track loading status while fetching data
  const [loading, setLoading] = useState(true);
  // State to store and display error messages
  const [error, setError] = useState('');
  // State to store current search parameters for maintaining search state
  const [searchParams, setSearchParams] = useState({});
  // Get current user information from authentication context
  const { user } = useAuth();

  // Effect hook: Load sweets when component mounts (runs once on mount)
  useEffect(() => {
    loadSweets();
  }, []);

  // Function to fetch all sweets from the API
  const loadSweets = async () => {
    try {
      // Set loading state to show loading indicator
      setLoading(true);
      // Fetch all sweets from the backend API
      const data = await getAllSweets();
      // Update sweets state with fetched data
      setSweets(data.sweets);
      // Clear any previous error messages
      setError('');
    } catch (err) {
      // Display error message if API call fails
      setError('Failed to load sweets. Please try again.');
      console.error(err);
    } finally {
      // Always set loading to false after API call completes
      setLoading(false);
    }
  };

  // Function to handle search functionality
  const handleSearch = async (params) => {
    try {
      // Set loading state to show loading indicator
      setLoading(true);
      // Store search parameters to maintain search state
      setSearchParams(params);
      // Call search API with provided search parameters
      const data = await searchSweets(params);
      // Update sweets state with search results
      setSweets(data.sweets);
      // Clear any previous error messages
      setError('');
    } catch (err) {
      // Display error message if search fails
      setError('Search failed. Please try again.');
      console.error(err);
    } finally {
      // Always set loading to false after API call completes
      setLoading(false);
    }
  };

  // Function to handle sweet purchase
  const handlePurchase = async (sweetId, quantity = 1) => {
    try {
      // Call purchase API to process the purchase
      await purchaseSweet(sweetId, quantity);
      // Reload sweets to get updated quantities after purchase
      // If there's an active search, maintain search results
      if (Object.keys(searchParams).length > 0) {
        await handleSearch(searchParams);
      } else {
        // Otherwise, reload all sweets
        await loadSweets();
      }
      // Show success message to user
      alert('Purchase successful!');
    } catch (err) {
      // Display error message if purchase fails
      alert(err.response?.data?.message || 'Purchase failed. Please try again.');
    }
  };

  return (
    // Main container: Full screen height with gradient background
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Content container: Centered with padding */}
      <div className="container mx-auto px-4 py-8">
        {/* Header section: Welcome message and user greeting */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
            Welcome to Sweet Shop! 🍭
          </h1>
          {/* Conditionally display user greeting if user is logged in */}
          {user && (
            <p className="text-center text-gray-600">
              Hello, {user.username}! {user.role === 'admin' && '(Admin)'}
            </p>
          )}
        </div>

        {/* Search bar component: Allows users to search for sweets */}
        <SearchBar onSearch={handleSearch} />

        {/* Error message display: Shows error if API calls fail */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Conditional rendering based on loading and data state */}
        {loading ? (
          // Loading state: Show spinner while fetching data
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading sweets...</p>
          </div>
        ) : sweets.length === 0 ? (
          // Empty state: Show message when no sweets are found
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No sweets found. Try adjusting your search.</p>
            {/* Button to reload all sweets */}
            <Button onClick={loadSweets} variant="secondary" className="mt-4">
              Show All Sweets
            </Button>
          </div>
        ) : (
          // Sweets grid: Responsive grid layout displaying sweet cards
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Map through sweets array and render each sweet as a card */}
            {sweets.map((sweet) => (
              <SweetCard
                key={sweet._id}
                sweet={sweet}
                onPurchase={handlePurchase}
                isAdmin={user?.role === 'admin'}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;

