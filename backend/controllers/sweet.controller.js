// Import the Sweet model to interact with the sweets collection in the database
import Sweet from '../models/Sweet.js';

/**
 * Controller function to create a new sweet
 * Handles POST requests to create a sweet in the database
 */
export const createSweet = async (req, res) => {
  try {
    // Extract sweet data from request body
    const { name, category, price, quantity, description, image } = req.body;

    // Validate required fields: name, category, price, and quantity must be provided
    if (!name || !category || price === undefined || quantity === undefined) {
      return res.status(400).json({ message: 'Name, category, price, and quantity are required' });
    }

    // Create a new sweet document in the database with provided data
    // Use empty strings as defaults for optional fields (description and image)
    const sweet = await Sweet.create({
      name,
      category,
      price,
      quantity,
      description: description || '',
      image: image || '',
    });

    // Return success response with created sweet data (HTTP 201 Created)
    res.status(201).json({
      message: 'Sweet created successfully',
      sweet,
    });
  } catch (error) {
    // Handle validation errors from Mongoose schema
    if (error.name === 'ValidationError') {
      // Extract all validation error messages and join them
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    // Handle any other errors (database connection, etc.)
    res.status(500).json({ message: 'Failed to create sweet', error: error.message });
  }
};

/**
 * Controller function to get all sweets
 * Handles GET requests to retrieve all sweets from the database
 */
export const getAllSweets = async (req, res) => {
  try {
    // Find all sweets and sort by creation date (newest first)
    // -1 means descending order (newest to oldest)
    const sweets = await Sweet.find().sort({ createdAt: -1 });
    // Return all sweets as JSON response
    res.json({ sweets });
  } catch (error) {
    // Handle any errors that occur during database query
    res.status(500).json({ message: 'Failed to fetch sweets', error: error.message });
  }
};

/**
 * Controller function to search sweets with filters
 * Handles GET requests with query parameters to filter sweets
 */
export const searchSweets = async (req, res) => {
  try {
    // Extract search parameters from query string
    const { name, category, minPrice, maxPrice } = req.query;
    // Initialize empty query object to build MongoDB query
    const query = {};

    // If name is provided, add case-insensitive regex search for name
    // $regex: name - matches any sweet name containing the search term
    // $options: 'i' - makes the search case-insensitive
    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }

    // If category is provided, filter by exact category match
    if (category) {
      query.category = category;
    }

    // If price range is specified, build price filter
    if (minPrice !== undefined || maxPrice !== undefined) {
      query.price = {};
      // $gte: greater than or equal to minimum price
      if (minPrice !== undefined) {
        query.price.$gte = parseFloat(minPrice);
      }
      // $lte: less than or equal to maximum price
      if (maxPrice !== undefined) {
        query.price.$lte = parseFloat(maxPrice);
      }
    }

    // Execute search query with filters and sort by creation date (newest first)
    const sweets = await Sweet.find(query).sort({ createdAt: -1 });
    // Return filtered sweets as JSON response
    res.json({ sweets });
  } catch (error) {
    // Handle any errors that occur during search
    res.status(500).json({ message: 'Search failed', error: error.message });
  }
};

/**
 * Controller function to get a single sweet by ID
 * Handles GET requests to retrieve a specific sweet from the database
 */
export const getSweetById = async (req, res) => {
  try {
    // Find sweet by ID from URL parameters
    const sweet = await Sweet.findById(req.params.id);

    // Check if sweet exists in database
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    // Return the found sweet as JSON response
    res.json({ sweet });
  } catch (error) {
    // Handle invalid ID format (CastError occurs when ID format is invalid)
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid sweet ID' });
    }
    // Handle any other errors
    res.status(500).json({ message: 'Failed to fetch sweet', error: error.message });
  }
};

/**
 * Controller function to update an existing sweet
 * Handles PUT/PATCH requests to update a sweet's information
 */
export const updateSweet = async (req, res) => {
  try {
    // Extract update data from request body
    const { name, category, price, quantity, description, image } = req.body;

    // Find the sweet by ID from URL parameters
    const sweet = await Sweet.findById(req.params.id);

    // Check if sweet exists in database
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    // Update only the fields that are provided (partial update)
    // Check if each field is defined before updating to allow partial updates
    if (name !== undefined) sweet.name = name;
    if (category !== undefined) sweet.category = category;
    if (price !== undefined) sweet.price = price;
    if (quantity !== undefined) sweet.quantity = quantity;
    if (description !== undefined) sweet.description = description;
    if (image !== undefined) sweet.image = image;

    // Save the updated sweet to the database
    await sweet.save();

    // Return success response with updated sweet data
    res.json({
      message: 'Sweet updated successfully',
      sweet,
    });
  } catch (error) {
    // Handle validation errors from Mongoose schema
    if (error.name === 'ValidationError') {
      // Extract all validation error messages and join them
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    // Handle invalid ID format
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid sweet ID' });
    }
    // Handle any other errors
    res.status(500).json({ message: 'Failed to update sweet', error: error.message });
  }
};

/**
 * Controller function to delete a sweet
 * Handles DELETE requests to remove a sweet from the database
 */
export const deleteSweet = async (req, res) => {
  try {
    // Find and delete the sweet by ID in one operation
    // findByIdAndDelete returns the deleted document or null if not found
    const sweet = await Sweet.findByIdAndDelete(req.params.id);

    // Check if sweet was found and deleted
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    // Return success response confirming deletion
    res.json({ message: 'Sweet deleted successfully' });
  } catch (error) {
    // Handle invalid ID format
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid sweet ID' });
    }
    // Handle any other errors
    res.status(500).json({ message: 'Failed to delete sweet', error: error.message });
  }
};

/**
 * Controller function to handle sweet purchase
 * Handles POST requests to purchase a quantity of sweets (decreases stock)
 */
export const purchaseSweet = async (req, res) => {
  try {
    // Extract purchase quantity from request body (renamed to purchaseQuantity for clarity)
    const { quantity: purchaseQuantity } = req.body;
    // Find the sweet by ID from URL parameters
    const sweet = await Sweet.findById(req.params.id);

    // Check if sweet exists in database
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    // Validate that purchase quantity is provided and is a positive number
    if (!purchaseQuantity || purchaseQuantity <= 0) {
      return res.status(400).json({ message: 'Purchase quantity must be greater than 0' });
    }

    // Check if there's enough stock available for the purchase
    if (sweet.quantity < purchaseQuantity) {
      return res.status(400).json({
        message: `Insufficient stock. Available: ${sweet.quantity}, Requested: ${purchaseQuantity}`,
      });
    }

    // Decrease the sweet's quantity by the purchase quantity
    sweet.quantity -= purchaseQuantity;
    // Save the updated quantity to the database
    await sweet.save();

    // Return success response with updated sweet data
    res.json({
      message: 'Purchase successful',
      sweet,
    });
  } catch (error) {
    // Handle invalid ID format
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid sweet ID' });
    }
    // Handle any other errors
    res.status(500).json({ message: 'Purchase failed', error: error.message });
  }
};

/**
 * Controller function to handle sweet restocking
 * Handles POST requests to add more quantity to a sweet's stock (increases stock)
 */
export const restockSweet = async (req, res) => {
  try {
    // Extract restock quantity from request body (renamed to restockQuantity for clarity)
    const { quantity: restockQuantity } = req.body;
    // Find the sweet by ID from URL parameters
    const sweet = await Sweet.findById(req.params.id);

    // Check if sweet exists in database
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    // Validate that restock quantity is provided and is a positive number
    if (!restockQuantity || restockQuantity <= 0) {
      return res.status(400).json({ message: 'Restock quantity must be greater than 0' });
    }

    // Increase the sweet's quantity by the restock quantity
    sweet.quantity += restockQuantity;
    // Save the updated quantity to the database
    await sweet.save();

    // Return success response with updated sweet data
    res.json({
      message: 'Restock successful',
      sweet,
    });
  } catch (error) {
    // Handle invalid ID format
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid sweet ID' });
    }
    // Handle any other errors
    res.status(500).json({ message: 'Restock failed', error: error.message });
  }
};

