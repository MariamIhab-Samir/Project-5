const { PrismaClient } = require('@prisma/client');
const activityLogModel = require('../config/activityLog');

const prisma = new PrismaClient();

const getUserOrders = async (req, res) => {
    // 1. Clean extraction: Pull the requester's personal ID and role from the JWT payload
    const authenticatedUserId = req.user.id; 
    const authenticatedUserRole = req.user.role;

    // Default target is the user's own profile history
    let targetUserId = authenticatedUserId;

    // 2. Dynamic Authorization Logic:
    // If a specific target userId parameter is present in the route URL
    if (req.params.userId) {
        // If the requester is NOT an admin, block them immediately
        if (authenticatedUserRole !== 'ADMIN') {
            return res.status(403).json({ 
                error: 'Access Denied. Only administrators can inspect external user order history.' 
            });
        }
        // If they ARE an admin, successfully point the target ID to the requested param
        targetUserId = req.params.userId;
    }

    try {
        // 3. Database Execution: Query using the dynamically resolved target ID
        const orders = await prisma.order.findMany({
            where: { userId: targetUserId }, 
            include: {
                items: {
                    include: {
                        product: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return res.status(200).json({ success: true, orders });
        
    } catch (error) {
        console.error('Get user orders error:', error);
        return res.status(500).json({ error: 'Failed to fetch user order history.' });
    }
};

module.exports = {
    getUserOrders
};