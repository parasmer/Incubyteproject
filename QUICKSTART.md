# Quick Start Guide

Follow these steps to get the Sweet Shop Management System up and running.

## Prerequisites Check

Make sure you have installed:
- ✅ Node.js (v18 or higher) - Check with: `node --version`
- ✅ npm - Check with: `npm --version`
- ✅ MongoDB running locally OR MongoDB Atlas account

## Step-by-Step Setup

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Set Up Backend Environment Variables

Create a `.env` file in the `backend` folder:

```bash
# In the backend folder
touch .env
```

Add the following content to `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sweet-shop
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

**Important**: 
- If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string
- Change `JWT_SECRET` to a strong random string in production

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 4. Set Up Frontend Environment Variables (Optional)

Create a `.env` file in the `frontend` folder (optional, defaults to `http://localhost:5000/api`):

```bash
# In the frontend folder
touch .env
```

Add to `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start MongoDB

**Option A: Local MongoDB**
```bash
# macOS (Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

**Option B: MongoDB Atlas**
- Use your Atlas connection string in the `MONGODB_URI` in `backend/.env`
- No local MongoDB installation needed

### 6. Start the Backend Server

```bash
cd backend
npm run dev
```

You should see:
```
MongoDB Connected: localhost:27017
Server running on port 5000
```

✅ Backend is now running at `http://localhost:5000`

### 7. Start the Frontend Server

Open a **new terminal window** and run:

```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

✅ Frontend is now running at `http://localhost:5173`

### 8. Create an Admin User (Optional but Recommended)

In a **new terminal window**:

```bash
cd backend
npm run create-admin
```

This creates a default admin user:
- Email: `admin@example.com`
- Password: `admin123`

Or create a custom admin:
```bash
npm run create-admin myadmin admin@myshop.com mypassword123
```

### 9. Access the Application

1. Open your browser and go to: `http://localhost:5173`
2. Register a new account OR login with the admin account
3. Start exploring!

## Testing the Application

### Run Backend Tests

```bash
cd backend
npm test
```

### Run Tests with Coverage Report

```bash
cd backend
npm test -- --coverage
```

## Troubleshooting

### MongoDB Connection Error

**Error**: `MongoServerError: connect ECONNREFUSED`

**Solution**: 
- Make sure MongoDB is running: `brew services list` (macOS) or check MongoDB service status
- Verify the `MONGODB_URI` in `backend/.env` is correct
- If using Atlas, check your connection string and IP whitelist

### Port Already in Use

**Error**: `Port 5000 is already in use`

**Solution**: 
- Change `PORT` in `backend/.env` to another port (e.g., `5001`)
- Update `VITE_API_URL` in `frontend/.env` accordingly

### Frontend Can't Connect to Backend

**Error**: `Network Error` or `CORS Error`

**Solution**:
- Make sure backend is running on port 5000
- Check `VITE_API_URL` in `frontend/.env` matches your backend URL
- Verify CORS is enabled in backend (it should be by default)

### Module Not Found Errors

**Error**: `Cannot find module 'xyz'`

**Solution**:
- Run `npm install` in both `backend` and `frontend` folders
- Delete `node_modules` and `package-lock.json`, then run `npm install` again

## Default Credentials

After running `npm run create-admin`:
- **Email**: `admin@example.com`
- **Password**: `admin123`
- **Role**: Admin (can manage sweets)

## Next Steps

1. ✅ Register a new user account
2. ✅ Browse sweets on the homepage
3. ✅ Try searching for sweets
4. ✅ Purchase a sweet (if logged in as regular user)
5. ✅ Login as admin and manage sweets
6. ✅ Add, edit, delete sweets in Admin Panel
7. ✅ Restock inventory

## Production Deployment

For production deployment:
1. Change `JWT_SECRET` to a strong random string
2. Set `NODE_ENV=production`
3. Use a production MongoDB instance
4. Build frontend: `cd frontend && npm run build`
5. Serve frontend build files with a web server (nginx, etc.)
6. Use environment variables for all sensitive data
7. Enable HTTPS
8. Set up proper error logging and monitoring

Happy coding! 🍭

