const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const activityLogModel = require('../config/activityLog');

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';

const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const login = async (req, res) => {
    try {
        // FIXED BUG #2: Added 'isAdminTab' to the incoming body parameters object
        const { email, password, isAdminTab } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required.' });
        }

        // FIXED BUG #1: Added the missing closing curly bracket (}) on the line below
        if (!isValidEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format.' });
        }

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        // Note: Assumes your PostgreSQL schema maps admin flags via 'user.role === "ADMIN"' 
        // or a boolean column named 'user.isAdmin'. 
        if (isAdminTab && user.role !== 'ADMIN') {
            activityLogModel.create({
                user: { id: user.id, email: user.email },
                action: 'Unauthorized Admin Access Attempt',
                status: 'forbidden',
                details: { attemptedAccess: 'admin tab', reason: 'User is not an admin' }
            }).catch(err => console.error('Error logging activity:', err));

            return res.status(403).json({ 
                error: 'Access denied. Admin privileges required.',
                redirectToUserTab: true 
            });
        }

        const token = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '2h' }
        );

        activityLogModel.create({
            user: { id: user.id, email: user.email },
            action: 'User Login',
            status: 'success',
            details: { message: 'User logged in successfully' }
        }).catch(err => console.error('Log bypass:', err));

        return res.status(200).json({
            success: true,
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role 
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        await activityLogModel.create({
            action: 'User Login Failed',
            status: 'failure',
            details: { error: error.message, errorStack: error.stack },
        }).catch(err => console.error('Error logging activity:', err));
        return res.status(500).json({ error: 'An error occurred during login.' });
    }
};

module.exports = { login };