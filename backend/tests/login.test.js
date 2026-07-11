const request = require('supertest');
const app = require('../app'); // Pulls your central server setup
const { PrismaClient } = require('@prisma/client');
const mongoose = require('mongoose');

const prisma = new PrismaClient();
const TEST_EMAIL = 'integration_test_user@example.com';

describe('🔐 Auth Registration Subsystem Integration Suite', () => {

    // Setup: Wipe any leftover testing accounts before running the test suite
    beforeEach(async () => {
        try {
            await prisma.user.deleteMany({
                where: { email: TEST_EMAIL }
            });
        } catch (err) {
            // Ignore if the user records do not exist yet
        }
    });

    // Cleanup: Disconnect our active database connections when finished
    afterAll(async () => {
        // Clear out the test user one final time
        try {
            await prisma.user.deleteMany({
                where: { email: TEST_EMAIL }
            });
        } catch (err) {}

        await prisma.$disconnect();
        await mongoose.connection.close();
    });

        it('❌ [STATUS 200] Should login in if user already exists', async () => {
        // Attempting to sign up with the exact same email created in Test 1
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
    // ==========================================
    // TEST 2: BLOCKING DUPLICATE REGISTRATIONS
    // ==========================================
    it('❌ [STATUS 400] Should block account creation if email already exists', async () => {
        // Attempting to sign up with the exact same email created in Test 1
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

    // ==========================================
    // TEST 3: INPUT COMPLIANCE AND VALIDATION
    // ==========================================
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