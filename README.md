# Sweet Shop Management System

A full-stack web application for managing a sweet shop inventory, built with React (frontend) and Node.js/Express (backend), following Test-Driven Development (TDD) principles.

## 🎯 Project Overview

This application allows users to:
- Register and login with JWT authentication
- Browse and search for sweets by name, category, or price range
- Purchase sweets (decreasing inventory)
- Admin users can add, edit, delete, and restock sweets

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Testing**: Jest with Supertest
- **Password Hashing**: bcryptjs

### Frontend
- **Framework**: React 19
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **Build Tool**: Vite

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local installation or MongoDB Atlas account)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd IncuByteProject
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/sweet-shop
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

**Note**: Port 5000 is often used by macOS AirPlay Receiver. We use port 5001 to avoid conflicts.

**Note**: Replace `your-secret-key-change-in-production` with a strong, random secret key in production.

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory (optional, defaults to `http://localhost:5000/api`):

```env
VITE_API_URL=http://localhost:5001/api
```

### 4. Start MongoDB

Make sure MongoDB is running on your system. If using MongoDB locally:

```bash
# macOS (using Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

Or use MongoDB Atlas and update the `MONGODB_URI` in your `.env` file.

### 5. Run the Application

#### Start Backend Server

```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5001`

#### Start Frontend Development Server

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173` (or another port if 5173 is busy)

### 6. Create Admin User

To create an admin user, run:

```bash
cd backend
npm run create-admin [username] [email] [password]
```

Example:
```bash
npm run create-admin admin admin@example.com admin123
```

If no arguments are provided, it will create a default admin user:
- Username: `admin`
- Email: `admin@example.com`
- Password: `admin123`

**Note**: Change the default password in production!

### 7. Seed Sample Data (Optional)

To populate the database with sample sweets for testing:

```bash
cd backend
npm run seed
```

This will add 10 sample sweets to your database. You can run this command anytime to reset the sweets data.

### 8. Run Tests

#### Backend Tests

```bash
cd backend
npm test
```

To run tests with coverage:

```bash
npm test -- --coverage
```

## 📁 Project Structure

```
IncuByteProject/
├── backend/
│   ├── __tests__/          # Test files
│   │   ├── auth.test.js
│   │   ├── sweet.test.js
│   │   └── setup.js
│   ├── config/             # Configuration files
│   │   └── database.js
│   ├── controllers/        # Route controllers
│   │   ├── auth.controller.js
│   │   └── sweet.controller.js
│   ├── middleware/         # Custom middleware
│   │   └── auth.middleware.js
│   ├── models/             # Mongoose models
│   │   ├── User.js
│   │   └── Sweet.js
│   ├── routes/             # Express routes
│   │   ├── auth.routes.js
│   │   └── sweet.routes.js
│   ├── server.js           # Entry point
│   ├── package.json
│   └── jest.config.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/            # API client functions
│   │   ├── components/     # React components
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   └── sweets/
│   │   ├── context/        # React Context
│   │   ├── pages/          # Page components
│   │   └── routes/         # Route configuration
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
  ```json
  {
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

### Sweets (Protected - Requires Authentication)

- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search?name=chocolate&category=candy&minPrice=0&maxPrice=10` - Search sweets
- `GET /api/sweets/:id` - Get sweet by ID
- `POST /api/sweets` - Create new sweet (Admin only)
- `PUT /api/sweets/:id` - Update sweet (Admin only)
- `DELETE /api/sweets/:id` - Delete sweet (Admin only)
- `POST /api/sweets/:id/purchase` - Purchase sweet (decrease quantity)
- `POST /api/sweets/:id/restock` - Restock sweet (Admin only, increase quantity)

## 🧪 Testing

The backend follows Test-Driven Development (TDD) principles. Tests are written using Jest and Supertest.

### Test Coverage

Run tests with coverage report:

```bash
cd backend
npm test
```

The test suite includes:
- Authentication tests (register, login)
- Sweet CRUD operations tests
- Search functionality tests
- Purchase and restock tests
- Authorization tests (admin vs regular user)

## 👤 User Roles

- **Regular User**: Can view sweets, search, and purchase
- **Admin User**: Can perform all regular user actions plus:
  - Create, update, and delete sweets
  - Restock inventory

To create an admin user, use the provided script:
```bash
cd backend
npm run create-admin [username] [email] [password]
```

Alternatively, you can manually update a user in MongoDB:
```javascript
db.users.updateOne({email: "user@example.com"}, {$set: {role: "admin"}})
```

## 🎨 Features

- ✅ User authentication with JWT
- ✅ Responsive design with Tailwind CSS
- ✅ Search and filter sweets
- ✅ Purchase functionality with inventory management
- ✅ Admin panel for inventory management
- ✅ Protected routes
- ✅ Error handling
- ✅ Test coverage

## 📸 Screenshots

_Note: Add screenshots of your application here after running it locally_

## 🤖 My AI Usage

### AI Tools Used

I used **Cursor AI** (powered by Claude) extensively throughout the development of this project.

### How I Used AI

1. **Initial Project Setup**
   - Used AI to generate the project structure and boilerplate code for Express server, MongoDB connection, and React components
   - Asked AI to help set up Jest configuration for ES modules

2. **Test-Driven Development**
   - Used AI to generate comprehensive test cases for authentication endpoints
   - Asked AI to create test scenarios for sweet CRUD operations, including edge cases
   - Used AI to help structure test setup and teardown functions

3. **Code Implementation**
   - Used AI to implement authentication controllers and middleware following best practices
   - Asked AI to generate Mongoose models with proper validation
   - Used AI to create React components with proper state management

4. **Debugging and Problem Solving**
   - Used AI to troubleshoot MongoDB connection issues in test environment
   - Asked AI to help fix JWT token handling in axios interceptors
   - Used AI to resolve ES module import/export issues

5. **Code Review and Refactoring**
   - Asked AI to review code for potential security issues (password hashing, JWT handling)
   - Used AI to suggest improvements for error handling
   - Asked AI to help optimize database queries

6. **Documentation**
   - Used AI to help structure the README file
   - Asked AI to generate clear API endpoint documentation

### Reflection on AI Impact

**Positive Impacts:**
- **Speed**: AI significantly accelerated development, especially for boilerplate code and test generation
- **Best Practices**: AI helped ensure I followed security best practices (password hashing, JWT implementation)
- **Learning**: AI explanations helped me understand concepts better, especially around testing with Jest and MongoDB

**Challenges:**
- **Over-reliance**: Initially, I found myself accepting AI suggestions without fully understanding them. I had to consciously review and understand each piece of code.
- **Context Management**: Sometimes AI would suggest solutions that didn't fit the project structure, requiring manual adjustments.

**Key Learnings:**
- AI is an excellent tool for generating boilerplate and handling repetitive tasks
- It's crucial to understand and review AI-generated code, especially for security-critical features
- AI works best when you provide clear, specific prompts
- TDD workflow with AI: I found it helpful to ask AI to generate test cases first, then implement the functionality

**Responsible Usage:**
- I reviewed all AI-generated code before committing
- I ensured all security-sensitive code (authentication, password handling) was properly implemented
- I tested all AI-generated code thoroughly
- I maintained understanding of the codebase rather than blindly accepting suggestions

## 📝 License

This project is created for educational purposes as part of a TDD Kata.

## 👨‍💻 Author

Built as part of the IncuByte TDD Kata challenge.

## 🔮 Future Enhancements

- [ ] Add user profile management
- [ ] Implement shopping cart functionality
- [ ] Add order history
- [ ] Implement payment integration
- [ ] Add image upload for sweets
- [ ] Implement pagination for sweets list
- [ ] Add email notifications
- [ ] Implement rate limiting
- [ ] Add API documentation with Swagger

## 📞 Support

For issues or questions, please open an issue in the repository.

