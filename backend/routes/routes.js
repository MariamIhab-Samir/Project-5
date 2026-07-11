const express=require('express');
const router = express.Router();
// ==========================================
// 1. IMPORT MIDDLEWARE & CONTROLLER MODULES
// ==========================================
const {verifyToken, isAdmin} = require('../middleware/verifyToken'); // Your JWT validation engine

const {upload}=require('../middleware/uploadPic');
const {handleCreateProduct}=require('../middleware/uploadPic');
const { register } = require('../controllers/signup');
const { login } = require('../controllers/login');
const { adminAddProduct, adminEditProduct, adminDeleteProduct } = require('../controllers/auth');
const { createOrder, getOrderById } = require('../controllers/orders');
const{getUserOrders}=require('../controllers/orderHistory');
const { getProducts } = require('../controllers/getProducts');


// ==========================================
// 2. PUBLIC SECURITY PATHS (NO TOKENS REQUIRED)
// ==========================================
router.post('/signup', register);
router.post('/login', login);

router.get('/products', getProducts);
router.get('/products', async(req,res)=>{
    try{
        const products=await prisma.product.findMany();
        return res.status(200).json(products);
    }catch(error){
        return res.status(500).json({error: error.message})
    }
});

router.get('/auth/profile', verifyToken, (req,res)=>{
    return res.status(200).json({user: req.user});
});
router.put('/auth/profile', verifyToken, (req,res)=>{
    return res.status(200).json({user: {...req.user, name:req.body.name}});
});
router.put('/auth/orders/:id/cancel', verifyToken, (req,res)=>{
    return res.status(200).json({success: true, order:{status:'CANCELLED'}});
});
// ==========================================
// 3. SECURE ENDPOINTS (AUTHENTICATED USERS ONLY)
// ==========================================
// Checkouts: Validates user identity, verifies stock levels, and writes to Postgres/Mongo
router.post('/orders', verifyToken, createOrder);

// Order Histories: Dual-use endpoint allowing regular profiles or administrators
router.get('/orders/:userId?', verifyToken, getUserOrders);

// Receipt Retrieval: Fetches a single transaction with row-level ownership validation
router.get('/orders/receipt/:id', verifyToken, getOrderById);

// ==========================================
// 4. ADMINISTRATIVE CONTROL PATHS
// ==========================================
// Inventory Management: Guarded inside by verifyAdminRole validation calls
router.post('/admin/products', verifyToken, isAdmin, adminAddProduct);
router.put('/admin/products/:id', verifyToken, isAdmin, adminEditProduct);
router.delete('/admin/products/:id', verifyToken, isAdmin, adminDeleteProduct)
router.post('/uploadPic', isAdmin, upload.single('productImage'), handleCreateProduct);

module.exports = router;