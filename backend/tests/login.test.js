const request = require('supertest');
const app = require('../app'); 
const { PrismaClient } = require('@prisma/client');
const mongoose = require('mongoose');

const prisma = new PrismaClient();
const TEST_EMAIL = 'integration_test_user@example.com';

describe('🔐 Auth Registration Subsystem Integration Suite', () => {

    
    beforeEach(async () => {
        try {
            await prisma.user.deleteMany({
                where: { email: TEST_EMAIL }
            });
        } catch (err) {
            
        }
    });

    
    afterAll(async () => {
        
        try {
            await prisma.user.deleteMany({
                where: { email: TEST_EMAIL }
            });
        } catch (err) {}

        await prisma.$disconnect();
        await mongoose.connection.close();
    });

        it('❌ [STATUS 200] Should login in if user already exists', async () => {
        
        const response = await request(app)
            .post('/api/auth/signup')
            .send({
                name: 'Runner',
                email: TEST_EMAIL,
                password: 'Password123',
                age: 18,
                gender: 'FEMALE'
            });

        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('success');
    });
    
    it('❌ [STATUS 400] Should block account creation if email already exists', async () => {
        
        await request(app)
            .post('/api/signup')
            .send({
                name: 'Runner',
                email: TEST_EMAIL,
                password: 'Password123',
                age: 18,
                gender: 'FEMALE'
            })
        const response = await request(app)
            .post('/api/auth/signup')
            .send({
                name: 'Imposter Runner',
                email: TEST_EMAIL,
                password: 'DifferentPassword456',
                age: 22,
                gender: 'FEMALE'
            });

        expect(response.statusCode).toBe(409);
        expect(response.body).toHaveProperty('error');
    });

    
    it('❌ [STATUS 400] Should reject payloads missing essential fields', async () => {
        const response = await request(app)
            .post('/api/auth/signup')
            .send({
                name: 'Incomplete Payload'
            });

        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty('error');
    });
});