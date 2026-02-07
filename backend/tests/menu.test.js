const request = require('supertest');
const app = require('../src/app');

describe('Menu API', () => {

    it('should fetch menu items', async () => {
        const res = await request(app).get('/api/menu');

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});
