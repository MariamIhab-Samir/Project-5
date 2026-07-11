const mockFindUnique= jest.fn();
const mockCreate=jest.fn();
// 1. Mock the Prisma Client module entirely to isolate route logic
jest.mock('@prisma/client', () => {
    return {
        PrismaClient: jest.fn().mockImplementation(() => {
            return {
                user: {
                    findUnique: mockFindUnique,
                    create: mockCreate,
                },
            };
        }),
    };
});

const request = require('supertest');
const app = require('../app');
const prisma = require('@prisma/client'); // Path to your generated client location

describe('POST /api/signup - Registration System', () => {
    let mockPrismaInstance;

    beforeEach(() => {
        jest.clearAllMocks();
        // Grab the mocked user functions so we can control their return values per test
        const { PrismaClient } = require('@prisma/client');
        mockPrismaInstance = new PrismaClient();
    });

    it('should register a valid user and return 201 status', async () => {
        // Mock finding no existing user, then mock successful creation
        mockFindUnique.mockResolvedValue(null);
        mockCreate.mockResolvedValue({
            id: 1,
            name:'Username',
            email: 'mariam@example.com',
            gender: 'female',
            age: 17,
        });

        const res = await request(app)
            .post('/api/signup')
            .send({
                name:'Mariam',
                email: 'mariam@example.com',
                password: 'SecurePassword123',
                gender: 'female',
                age: 18,
            });

        expect(res.status).toBe(201);
        expect(res.body).toHaveProperty('message');
    });

    it('should reject registration if required fields are missing', async () => {
        const res = await request(app)
            .post('/api/signup')
            .send({
                email: 'incomplete@example.com',
                // password, gender, and age are missing
            });

        expect(res.status).toBe(400);
        expect(res.body.error).toMatch(/missing/i);
    });

    it('should reject registration if the user age is under 16', async () => {
        const res = await request(app)
            .post('/api/signup')
            .send({
                name: 'Young user',
                email: 'youngeruser@example.com',
                password: 'SecurePassword123',
                gender: 'female',
                age: 15
            });

        expect(res.status).toBe(403);
        expect(res.body.error).toBe('Registration denied. You must be at least 16 years old to create an account.')
    });

    it('should reject registration if the email is already registered', async () => {
        // Mock that a user with this email already exists in the system
        mockFindUnique.mockResolvedValue({ id: 5, email: 'duplicate@example.com' });

        const res = await request(app)
            .post('/api/signup')
            .send({
                name:'Duplicate User',
                email: 'duplicate@example.com',
                password: 'SecurePassword123',
                gender: 'female',
                age: 20,
            });

        expect(res.status).toBe(409);
        expect(res.body.error).toMatch(/already exists/i);
    });
});