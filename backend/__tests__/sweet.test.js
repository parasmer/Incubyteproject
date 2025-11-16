import request from 'supertest';
import app from '../server.js';
import User from '../models/User.js';
import Sweet from '../models/Sweet.js';
import { setupTestDB, teardownTestDB, clearDatabase } from './setup.js';

let userToken;
let adminToken;
let testSweet;

describe('Sweets API', () => {
  beforeAll(async () => {
    await setupTestDB();
  });

  afterAll(async () => {
    await teardownTestDB();
  });

  beforeEach(async () => {
    await clearDatabase();

    // Create regular user
    const user = await User.create({
      username: 'testuser',
      email: 'user@example.com',
      password: 'password123',
      role: 'user',
    });

    // Create admin user
    const admin = await User.create({
      username: 'admin',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
    });

    // Get tokens
    const userLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'user@example.com',
        password: 'password123',
      });
    userToken = userLogin.body.token;

    const adminLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@example.com',
        password: 'password123',
      });
    adminToken = adminLogin.body.token;

    // Create a test sweet
    testSweet = await Sweet.create({
      name: 'Chocolate Bar',
      category: 'chocolate',
      price: 5.99,
      quantity: 10,
      description: 'Delicious chocolate bar',
    });
  });

  describe('GET /api/sweets', () => {
    it('should get all sweets for authenticated user', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('sweets');
      expect(Array.isArray(response.body.sweets)).toBe(true);
      expect(response.body.sweets.length).toBeGreaterThan(0);
    });

    it('should return 401 without authentication', async () => {
      const response = await request(app).get('/api/sweets');

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/sweets/search', () => {
    it('should search sweets by name', async () => {
      const response = await request(app)
        .get('/api/sweets/search?name=Chocolate')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.sweets.length).toBeGreaterThan(0);
      expect(response.body.sweets[0].name).toContain('Chocolate');
    });

    it('should search sweets by category', async () => {
      const response = await request(app)
        .get('/api/sweets/search?category=chocolate')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.sweets.every((s) => s.category === 'chocolate')).toBe(true);
    });

    it('should search sweets by price range', async () => {
      const response = await request(app)
        .get('/api/sweets/search?minPrice=0&maxPrice=10')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.sweets.every((s) => s.price >= 0 && s.price <= 10)).toBe(true);
    });
  });

  describe('POST /api/sweets', () => {
    it('should create a new sweet (admin only)', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'New Candy',
          category: 'candy',
          price: 2.99,
          quantity: 20,
          description: 'A new candy',
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('sweet');
      expect(response.body.sweet.name).toBe('New Candy');
    });

    it('should return 403 if regular user tries to create', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'New Candy',
          category: 'candy',
          price: 2.99,
          quantity: 20,
        });

      expect(response.status).toBe(403);
    });

    it('should return 400 if required fields are missing', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'New Candy',
          // missing category, price, quantity
        });

      expect(response.status).toBe(400);
    });
  });

  describe('PUT /api/sweets/:id', () => {
    it('should update a sweet (admin only)', async () => {
      const response = await request(app)
        .put(`/api/sweets/${testSweet._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Updated Chocolate Bar',
          price: 6.99,
        });

      expect(response.status).toBe(200);
      expect(response.body.sweet.name).toBe('Updated Chocolate Bar');
      expect(response.body.sweet.price).toBe(6.99);
    });

    it('should return 403 if regular user tries to update', async () => {
      const response = await request(app)
        .put(`/api/sweets/${testSweet._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Updated Name',
        });

      expect(response.status).toBe(403);
    });

    it('should return 404 if sweet not found', async () => {
      const fakeId = '507f1f77bcf86cd799439011';
      const response = await request(app)
        .put(`/api/sweets/${fakeId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Updated Name',
        });

      expect(response.status).toBe(404);
    });
  });

  describe('DELETE /api/sweets/:id', () => {
    it('should delete a sweet (admin only)', async () => {
      const sweetToDelete = await Sweet.create({
        name: 'To Delete',
        category: 'candy',
        price: 1.99,
        quantity: 5,
      });

      const response = await request(app)
        .delete(`/api/sweets/${sweetToDelete._id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.message).toContain('deleted');

      // Verify it's deleted
      const deleted = await Sweet.findById(sweetToDelete._id);
      expect(deleted).toBeNull();
    });

    it('should return 403 if regular user tries to delete', async () => {
      const response = await request(app)
        .delete(`/api/sweets/${testSweet._id}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(403);
    });
  });

  describe('POST /api/sweets/:id/purchase', () => {
    it('should purchase a sweet and decrease quantity', async () => {
      const initialQuantity = testSweet.quantity;
      const purchaseQuantity = 3;

      const response = await request(app)
        .post(`/api/sweets/${testSweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: purchaseQuantity,
        });

      expect(response.status).toBe(200);
      expect(response.body.sweet.quantity).toBe(initialQuantity - purchaseQuantity);
    });

    it('should return 400 if insufficient stock', async () => {
      const response = await request(app)
        .post(`/api/sweets/${testSweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 1000, // more than available
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toContain('Insufficient stock');
    });

    it('should return 400 if quantity is invalid', async () => {
      const response = await request(app)
        .post(`/api/sweets/${testSweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: -1,
        });

      expect(response.status).toBe(400);
    });
  });

  describe('POST /api/sweets/:id/restock', () => {
    it('should restock a sweet (admin only)', async () => {
      const initialQuantity = testSweet.quantity;
      const restockQuantity = 5;

      const response = await request(app)
        .post(`/api/sweets/${testSweet._id}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: restockQuantity,
        });

      expect(response.status).toBe(200);
      expect(response.body.sweet.quantity).toBe(initialQuantity + restockQuantity);
    });

    it('should return 403 if regular user tries to restock', async () => {
      const response = await request(app)
        .post(`/api/sweets/${testSweet._id}/restock`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 5,
        });

      expect(response.status).toBe(403);
    });

    it('should return 400 if quantity is invalid', async () => {
      const response = await request(app)
        .post(`/api/sweets/${testSweet._id}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: -1,
        });

      expect(response.status).toBe(400);
    });
  });
});

