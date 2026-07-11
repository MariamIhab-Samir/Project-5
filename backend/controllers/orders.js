const { PrismaClient } = require('@prisma/client');
const activityLogModel = require('../config/activityLog');

const prisma = new PrismaClient();

// ==========================================
// 1. CREATE NEW ORDER (CHECKOUT)
// ==========================================
const createOrder = async (req, res) => {
    // req.user is populated automatically by our central JWT verifyTokenMiddleware
    const userId = req.user.userId; 

    try {
        // Find the user's current active cart along with the product details
        const cart = await prisma.cart.findUnique({
            where: { userId },
            include: {
                items: {
                    include: { product: true }
                }
            }
        });

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ error: 'Cannot process checkout. Your shopping cart is empty.' });
        }

        // Execute a sequential database transaction block
        const orderResult = await prisma.$transaction(async (tx) => {
            let totalAmount = 0;
            const orderItemsData = [];

            // Step A: Validate stock levels and compute total transaction price
            for (const item of cart.items) {
                if (item.product.stock < item.quantity) {
                    throw new Error(`Insufficient stock for product: ${item.product.name}. Available: ${item.product.stock}`);
                }

                totalAmount += item.product.price * item.quantity;

                // Prepare the structured data rows for the OrderItem table assignment
                orderItemsData.push({
                    productId: item.productId,
                    quantity: item.quantity,
                    priceAtPurchase: item.product.price
                });

                // Step B: Deduct the purchased stock quantity from the database
                await tx.product.update({
                    where: { id: item.productId },
                    data: {
                        stock: {
                            decrement: item.quantity
                        }
                    }
                });
            }

            // Step C: Persist the main Order record row
            const newOrder = await tx.order.create({
                data: {
                    userId,
                    totalAmount,
                    status: 'PENDING', // Default state until processing or delivery hooks trip
                    items: {
                        create: orderItemsData
                    }
                },
                include: {
                    items: true
                }
            });

            // Step D: Flush the items out of the user's cart now that it is an official order
            await tx.cartItem.deleteMany({
                where: { cartId: cart.id }
            });

            return newOrder;
        });

        // Fire an audit trail event directly to MongoDB asynchronously
        activityLogModel.create({
            action: 'CHECKOUT_SUCCESS',
            status: 'SUCCESS',
            details: { userId, orderId: orderResult.id, total: orderResult.totalAmount }
        }).catch(err => console.error('Logging bypass on order confirmation:', err));

        return res.status(201).json({
            success: true,
            message: 'Order placed successfully.',
            order: orderResult
        });

    } catch (error) {
        console.error('Checkout error execution path:', error.message);
        
        // Log the failure to MongoDB for structural tracking
        activityLogModel.create({
            action: 'CHECKOUT_FAILED',
            status: 'FAILED',
            details: { userId, error: error.message }
        }).catch(err => console.error('Logging failure tracking catch:', err));

        // If our custom stock verification error threw inside the transaction block, catch it here cleanly
        if (error.message.includes('Insufficient stock')) {
            return res.status(400).json({ error: error.message });
        }

        return res.status(500).json({ error: 'An internal server error occurred while processing your order.' });
    }
};

// ==========================================
// 2. GET USER ORDER HISTORY
// ==========================================
const getUserOrders = async (req, res) => {
    const userId = req.user.userId;

    try {
        const orders = await prisma.order.findMany({
            where: { userId },
            include: {
                items: {
                    include: { product: true }
                }
            },
            orderBy: {
                createdAt: 'desc' // Newest orders first
            }
        });

        return res.status(200).json({ success: true, orders });
    } catch (error) {
        console.error('Get user orders error:', error);
        return res.status(500).json({ error: 'Failed to retrieve order history.' });
    }
};

// ==========================================
// 3. GET SINGLE ORDER DETAILS (WITH ACCESS CHECK)
// ==========================================
const getOrderById = async (req, res) => {
    const { id } = req.params;
    const { userId, role } = req.user;

    try {
        const order = await prisma.order.findUnique({
            where: { id },
            include: {
                items: {
                    include: { product: true }
                }
            }
        });

        if (!order) {
            return res.status(404).json({ error: 'Order records not located.' });
        }

        // Security Guard: Ensure regular users cannot read other people's receipts, but Admins can bypass
        if (order.userId !== userId && role !== 'ADMIN') {
            return res.status(403).json({ error: 'Access Denied. Unauthorized order query attempt.' });
        }

        return res.status(200).json({ success: true, order });
    } catch (error) {
        console.error('Get order by ID error:', error);
        return res.status(500).json({ error: 'Failed to retrieve order details.' });
    }
};

// ==========================================
// 4. ADMIN ONLY: GET ANY SPECIFIC USER'S ORDER HISTORY
// ==========================================
const getOrdersByUserAdmin = async (req, res) => {
    // 1. Grab the target user ID from the URL parameters
    const { userId } = req.params; 
    
    // 2. Extra Security Guard: Double-check the token role payload explicitly 
    // even though the central router middleware handles initial route blocking.
    if (req.user.role !== 'ADMIN') {
        return res.status(403).json({ 
            error: 'Access Denied. Administrative clearance required to view user profiles.' 
        });
    }

    try {
        // Query the database for the targeted user records
        const userOrders = await prisma.order.findMany({
            where: { userId },
            include: {
                items: {
                    include: { product: true }
                }
            },
            orderBy: {
                createdAt: 'desc' // Display newest orders first
            }
        });

        // Log the administrative audit event to MongoDB for logging compliance
        activityLogModel.create({
            action: 'ADMIN_VIEW_USER_ORDERS',
            status: 'SUCCESS',
            details: { 
                adminUserId: req.user.userId, 
                targetUserId: userId,
                ordersFoundCount: userOrders.length 
            }
        }).catch(err => console.error('Admin query logging bypass error:', err));

        return res.status(200).json({
            success: true,
            targetUserId: userId,
            orders: userOrders
        });

    } catch (error) {
        console.error('Admin user order query error:', error);
        return res.status(500).json({ 
            error: 'An internal server error occurred while retrieving user records.' 
        });
    }
};

module.exports = {
    createOrder,
    getUserOrders,
    getOrderById,
    getOrdersByUserAdmin 
};
