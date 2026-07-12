const { PrismaClient } = require('@prisma/client');
const activityLogModel = require('../config/activityLog');

const prisma = new PrismaClient();

const getUserOrders = async (req, res) => {
    
    const authenticatedUserId = req.user.id; 
    const authenticatedUserRole = req.user.role;

    
    let targetUserId = authenticatedUserId;

    
    if (req.params.userId) {
        
        if (authenticatedUserRole !== 'ADMIN') {
            return res.status(403).json({ 
                error: 'Access Denied. Only administrators can inspect external user order history.' 
            });
        }
        
        targetUserId = req.params.userId;
    }

    try {
        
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