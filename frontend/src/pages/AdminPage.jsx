// Import React hooks for managing component state and side effects
import { useState, useEffect } from 'react';
// Import authentication context to access current user information
import { useAuth } from '../context/AuthContext.jsx';
// Import API functions for CRUD operations on sweets
import { getAllSweets, createSweet, updateSweet, deleteSweet, restockSweet } from '../api/sweets.api.jsx';
// Import admin form component for creating/editing sweets
import AdminSweetForm from '../components/sweets/AdminSweetForm.jsx';
// Import modal component for displaying forms
import Modal from '../components/common/Modal.jsx';
// Import button component for actions
import Button from '../components/common/Button.jsx';

const AdminPage = () => {
  // State to store the list of sweets to display
  const [sweets, setSweets] = useState([]);
  // State to track loading status while fetching data
  const [loading, setLoading] = useState(true);
  // State to store and display error messages
  const [error, setError] = useState('');
  // State to control modal visibility (open/closed)
  const [isModalOpen, setIsModalOpen] = useState(false);
  // State to store the sweet being edited (null when creating new sweet)
  const [editingSweet, setEditingSweet] = useState(null);
  // Get current user information from authentication context
  const { user } = useAuth();

  // Effect hook: Load sweets when component mounts and user is admin
  useEffect(() => {
    // Only load sweets if user has admin role
    if (user?.role === 'admin') {
      loadSweets();
    }
  }, [user]);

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

  // Function to handle creating a new sweet
  const handleCreate = () => {
    // Clear any editing state (set to null for new sweet)
    setEditingSweet(null);
    // Open the modal to show the form
    setIsModalOpen(true);
  };

  // Function to handle editing an existing sweet
  const handleEdit = (sweet) => {
    // Set the sweet to be edited
    setEditingSweet(sweet);
    // Open the modal to show the form with existing data
    setIsModalOpen(true);
  };

  // Function to handle deleting a sweet
  const handleDelete = async (id) => {
    // Confirm deletion with user before proceeding
    if (!window.confirm('Are you sure you want to delete this sweet?')) {
      return;
    }

    try {
      // Call delete API to remove the sweet
      await deleteSweet(id);
      // Reload sweets list to reflect the deletion
      await loadSweets();
      // Show success message to user
      alert('Sweet deleted successfully!');
    } catch (err) {
      // Display error message if deletion fails
      alert(err.response?.data?.message || 'Failed to delete sweet.');
    }
  };

  // Function to handle restocking a sweet
  const handleRestock = async (id, quantity) => {
    // Prompt user to enter restock quantity
    const restockQty = prompt('Enter quantity to restock:');
    // Validate that quantity is a valid positive number
    if (!restockQty || isNaN(restockQty) || parseInt(restockQty) <= 0) {
      alert('Please enter a valid quantity.');
      return;
    }

    try {
      // Call restock API to add quantity to existing stock
      await restockSweet(id, parseInt(restockQty));
      // Reload sweets list to show updated quantities
      await loadSweets();
      // Show success message to user
      alert('Restock successful!');
    } catch (err) {
      // Display error message if restock fails
      alert(err.response?.data?.message || 'Failed to restock.');
    }
  };

  // Function to handle form submission (both create and update)
  const handleSubmit = async (sweetData) => {
    try {
      // Check if we're editing an existing sweet or creating a new one
      if (editingSweet) {
        // Update existing sweet with new data
        await updateSweet(editingSweet._id, sweetData);
        alert('Sweet updated successfully!');
      } else {
        // Create new sweet with provided data
        await createSweet(sweetData);
        alert('Sweet created successfully!');
      }
      // Close the modal after successful operation
      setIsModalOpen(false);
      // Clear editing state
      setEditingSweet(null);
      // Reload sweets list to show changes
      await loadSweets();
    } catch (err) {
      // Display error message if operation fails
      alert(err.response?.data?.message || 'Operation failed. Please try again.');
    }
  };

  // Access control: Check if user has admin role
  if (user?.role !== 'admin') {
    // Render access denied message if user is not an admin
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
          <p className="text-gray-600">You need admin privileges to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    // Main container: Full screen height with gradient background
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Content container: Centered with padding */}
      <div className="container mx-auto px-4 py-8">
        {/* Header section: Title and create button */}
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-4xl font-bold text-gray-800">Admin Panel</h1>
          {/* Button to open modal for creating a new sweet */}
          <Button onClick={handleCreate} variant="success">
            + Add New Sweet
          </Button>
        </div>

        {/* Error message display: Shows error if API calls fail */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Conditional rendering based on loading state */}
        {loading ? (
          // Loading state: Show spinner while fetching data
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        ) : (
          // Sweets table: Display all sweets in a table format
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              {/* Table header: Column names */}
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              {/* Table body: Map through sweets and display each in a row */}
              <tbody className="bg-white divide-y divide-gray-200">
                {sweets.map((sweet) => (
                  <tr key={sweet._id} className="hover:bg-gray-50">
                    {/* Sweet name and description */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{sweet.name}</div>
                      {/* Conditionally show description if it exists */}
                      {sweet.description && (
                        <div className="text-sm text-gray-500">{sweet.description}</div>
                      )}
                    </td>
                    {/* Category badge */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {sweet.category}
                      </span>
                    </td>
                    {/* Price formatted as currency */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${sweet.price.toFixed(2)}
                    </td>
                    {/* Current stock quantity */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {sweet.quantity}
                    </td>
                    {/* Action buttons: Edit, Restock, Delete */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      {/* Edit button: Opens modal with sweet data for editing */}
                      <Button
                        variant="secondary"
                        onClick={() => handleEdit(sweet)}
                        className="text-xs"
                      >
                        Edit
                      </Button>
                      {/* Restock button: Prompts for quantity and adds to stock */}
                      <Button
                        variant="success"
                        onClick={() => handleRestock(sweet._id)}
                        className="text-xs"
                      >
                        Restock
                      </Button>
                      {/* Delete button: Removes sweet after confirmation */}
                      <Button
                        variant="danger"
                        onClick={() => handleDelete(sweet._id)}
                        className="text-xs"
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal component: Displays form for creating/editing sweets */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            // Close modal and clear editing state when modal is closed
            setIsModalOpen(false);
            setEditingSweet(null);
          }}
          title={editingSweet ? 'Edit Sweet' : 'Add New Sweet'}
        >
          {/* Admin form component: Handles sweet creation and editing */}
          <AdminSweetForm
            sweet={editingSweet}
            onSubmit={handleSubmit}
            onCancel={() => {
              // Close modal and clear editing state when form is cancelled
              setIsModalOpen(false);
              setEditingSweet(null);
            }}
          />
        </Modal>
      </div>
    </div>
  );
};

export default AdminPage;

