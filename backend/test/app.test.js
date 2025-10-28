const request = require('supertest');
const app = require('../src/app');

describe('GET /health', () => {
    it('should return a status of 200 and a message', async () => {
        const response = await request(app).get('/health');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ status: 'OK' });
    });
});

// Additional tests can be added here for other routes and functionalities.