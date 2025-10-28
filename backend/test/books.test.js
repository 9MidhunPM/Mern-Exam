require('dotenv').config();
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const Book = require('../src/models/Book');

describe('Book API Endpoints', () => {
  // Connect to test database before tests
  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_URI;
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri);
    }
  }, 30000); // 30 second timeout for connection

  // Clear database after each test
  afterEach(async () => {
    await Book.deleteMany({});
  });

  // Close database connection after all tests
  afterAll(async () => {
    await mongoose.connection.close();
  });

  describe('POST /api/books', () => {
    it('should create a new book with all required fields', async () => {
      const bookData = {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        price: 15.99,
        stock: 10
      };

      const response = await request(app)
        .post('/api/books')
        .send(bookData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Book created successfully');
      expect(response.body.data).toHaveProperty('_id');
      expect(response.body.data.title).toBe(bookData.title);
      expect(response.body.data.author).toBe(bookData.author);
      expect(response.body.data.price).toBe(bookData.price);
      expect(response.body.data.stock).toBe(bookData.stock);
    });

    it('should fail when title is missing', async () => {
      const bookData = {
        author: 'John Doe',
        price: 19.99,
        stock: 5
      };

      const response = await request(app)
        .post('/api/books')
        .send(bookData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Validation failed');
      expect(response.body.errors).toContain('Title is required');
    });

    it('should fail when author is missing', async () => {
      const bookData = {
        title: 'Test Book',
        price: 19.99,
        stock: 5
      };

      const response = await request(app)
        .post('/api/books')
        .send(bookData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.errors).toContain('Author is required');
    });

    it('should fail when price is missing', async () => {
      const bookData = {
        title: 'Test Book',
        author: 'Test Author',
        stock: 5
      };

      const response = await request(app)
        .post('/api/books')
        .send(bookData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.errors).toContain('Price is required');
    });

    it('should fail when stock is missing', async () => {
      const bookData = {
        title: 'Test Book',
        author: 'Test Author',
        price: 19.99
      };

      const response = await request(app)
        .post('/api/books')
        .send(bookData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.errors).toContain('Stock is required');
    });

    it('should fail when price is negative', async () => {
      const bookData = {
        title: 'Test Book',
        author: 'Test Author',
        price: -10,
        stock: 5
      };

      const response = await request(app)
        .post('/api/books')
        .send(bookData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.errors).toContain('Price must be a positive number');
    });

    it('should fail when stock is negative', async () => {
      const bookData = {
        title: 'Test Book',
        author: 'Test Author',
        price: 19.99,
        stock: -5
      };

      const response = await request(app)
        .post('/api/books')
        .send(bookData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.errors).toContain('Stock must be a non-negative number');
    });
  });

  describe('GET /api/books', () => {
    it('should get all books sorted by created date', async () => {
      // Create test books with delays to ensure different timestamps
      const book1 = await Book.create({
        title: 'Book 1',
        author: 'Author 1',
        price: 10,
        stock: 5
      });

      await new Promise(resolve => setTimeout(resolve, 10));

      const book2 = await Book.create({
        title: 'Book 2',
        author: 'Author 2',
        price: 15,
        stock: 10
      });

      const response = await request(app)
        .get('/api/books')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(2);
      expect(response.body.data).toHaveLength(2);
      // Verify sorted by createdAt descending (newest first)
      expect(response.body.data[0].title).toBe('Book 2');
      expect(response.body.data[1].title).toBe('Book 1');
    });

    it('should return empty array when no books exist', async () => {
      const response = await request(app)
        .get('/api/books')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(0);
      expect(response.body.data).toHaveLength(0);
    });
  });

  describe('PUT /api/books/:id', () => {
    it('should update a book successfully', async () => {
      const book = await Book.create({
        title: 'Original Title',
        author: 'Original Author',
        price: 10.99,
        stock: 5
      });

      const updateData = {
        title: 'Updated Title',
        price: 15.99,
        stock: 20
      };

      const response = await request(app)
        .put(`/api/books/${book._id}`)
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Book updated successfully');
      expect(response.body.data.title).toBe(updateData.title);
      expect(response.body.data.price).toBe(updateData.price);
      expect(response.body.data.stock).toBe(updateData.stock);
      expect(response.body.data.author).toBe('Original Author');
    });

    it('should fail validation when updating with negative price', async () => {
      const book = await Book.create({
        title: 'Test Book',
        author: 'Test Author',
        price: 10.99,
        stock: 5
      });

      const response = await request(app)
        .put(`/api/books/${book._id}`)
        .send({ price: -5 })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Validation failed');
      expect(response.body.errors).toContain('Price must be a positive number');
    });

    it('should fail validation when updating with negative stock', async () => {
      const book = await Book.create({
        title: 'Test Book',
        author: 'Test Author',
        price: 10.99,
        stock: 5
      });

      const response = await request(app)
        .put(`/api/books/${book._id}`)
        .send({ stock: -10 })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Validation failed');
      expect(response.body.errors).toContain('Stock must be a non-negative number');
    });

    it('should return 404 for non-existent book', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      
      const response = await request(app)
        .put(`/api/books/${fakeId}`)
        .send({ price: 15.99 })
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Book not found');
    });
  });

  describe('DELETE /api/books/:id', () => {
    it('should delete a book successfully', async () => {
      const book = await Book.create({
        title: 'Test Book',
        author: 'Test Author',
        price: 10.99,
        stock: 5
      });

      const response = await request(app)
        .delete(`/api/books/${book._id}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Book deleted successfully');

      // Verify book is actually deleted
      const deletedBook = await Book.findById(book._id);
      expect(deletedBook).toBeNull();
    });

    it('should return 404 for non-existent book', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      
      const response = await request(app)
        .delete(`/api/books/${fakeId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Book not found');
    });

    it('should not affect other books when deleting one', async () => {
      const book1 = await Book.create({
        title: 'Book 1',
        author: 'Author 1',
        price: 10,
        stock: 5
      });

      const book2 = await Book.create({
        title: 'Book 2',
        author: 'Author 2',
        price: 15,
        stock: 10
      });

      await request(app)
        .delete(`/api/books/${book1._id}`)
        .expect(200);

      // Verify book2 still exists
      const remainingBook = await Book.findById(book2._id);
      expect(remainingBook).not.toBeNull();
      expect(remainingBook.title).toBe('Book 2');

      // Verify only one book remains
      const allBooks = await Book.find();
      expect(allBooks).toHaveLength(1);
    });
  });
});
