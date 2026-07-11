const jwt = require('jsonwebtoken');

// 1. Authentication Guard: Validates identity (Returns 401 if invalid)
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access Denied: No Token Provided' });
    }

    try {
        // Verify token. If expired or fake, catch block triggers
        const verified = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret_key');
        req.user = verified; // Payload contains: { id: x, email: y, role: 'USER' | 'ADMIN' }
        next();
    } catch (err) {
        return res.status(401).json({ error: 'Unauthorized: Invalid or Expired Token' });
    }
};

// 2. Authorization Guard: Validates permissions (Returns 403 if forbidden)
const isAdmin = (req, res, next) => {
    // If verifyToken passed, we have req.user populated
    if (req.user && req.user.role === 'ADMIN') {
        next(); // User is an admin, let them through to the product CRUD lifecycle
    } else {
        return res.status(403).json({ error: 'Forbidden: Administrative Privileges Required' });
    }
};

module.exports = { verifyToken, isAdmin };