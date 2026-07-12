const request = require('supertest');
const app = require('../app'); // Pulls your centralized app.js engine
const { PrismaClient } = require('@prisma/client');
const mongoose = require('mongoose');
const jwt= require ('jsonwebtoken')

jest.mock('jsonwebtoken');

const prisma = new PrismaClient();

describe('🛒 Order Subsystem API Integration Suite', () => {

    
    afterAll(async () => {
        await prisma.$disconnect();
        await mongoose.connection.close();
    });


    it('❌ [STATUS 401] Should block anonymous order placement requests without a JWT token', async () => {
        const response = await request(app)
            .post('/api/auth/orders')
            .send({
                items: [{ productId: 'test-prod-123', quantity: 2 }]
            });

        
        expect(response.statusCode).toBe(401);
        expect(response.body).toHaveProperty('error');
    });

   
    it('❌ [STATUS 403] Should block a standard USER from accessing administrative inventory routes', async () => {
        
        const mockUserToken = 'MOCK_USER_TOKEN';

        jwt.verify.mockImplementation(()=>({
            id:42,
            email:'user@lionera.com',
            role:'USER'
        }))

        const response = await request(app)
            .post('/api/auth/admin/products')
            .set('Authorization', `Bearer ${mockUserToken}`)
            .send({
                name: 'Macbook',
                price: 800,
                stock: 20
            });

        
        expect(response.statusCode).toBe(403);
    });
});