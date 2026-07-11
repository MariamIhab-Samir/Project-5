require('dotenv').config(); // Load ambient environment variables from your .env file
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRouter = require('./routes/routes');

const app = express();
const PORT = 5000;
// ==========================================
// 1. GLOBAL CORE MIDDLEWARE
// ==========================================
app.use(cors()); // Allows your React frontend to communicate across ports safely
app.use(express.json()); // Essential body-parsing guard to read JSON payloads (req.body)

// Simple base health check route to ensure the server is alive
app.get('/health', (req, res) => {
    return res.status(200).json({ status: 'UP', timestamp: new Date() });
});

app.get('/', (req,res)=>{
    return res.status(200).json({status: 'UP', message: 'Core baseline operational'})
})
// ==========================================
// 2. BACKEND API ROUTE MOUNTING
// ==========================================
// Mount the authorization and order subsystems under a clean global API namespace
app.use('/api/auth', authRouter);
app.use('/api', authRouter);


// ==========================================
// 3. DUAL-DATABASE ASYNC BOOTSTRAP ENGINE
// ==========================================
const startServer = async () => {
    try {
        console.log('🔄 Initializing system data engines...');

        // Step A: Secure connection to your MongoDB logging layer
        const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce_logs';
        await mongoose.connect(mongoUri);
        
        // [STATUS 200] Trace tag confirming successful environment readiness
        console.log('🍃 [STATUS 200] MongoDB connected successfully. (Activity Logging Engine online).');

        // Step B: Boot up the Express network listener
        if (process.env.NODE_ENV !== 'test'){
            app.listen(PORT, () => {
                console.log(`🚀 [STATUS 200] Backend service deployed successfully on port: ${PORT}`);
                console.log(`📡 Health Check active at http://localhost:${PORT}/health`);
            });
        }

    } catch (error) {
        // [STATUS 500] Critical infrastructure block fault trace
        console.error(`❌ [STATUS 500] Critical failure during backend boot sequence: ${error.message}`);
        
        // Terminate process with standard exit code 1 to indicate structural system crash
        if (process.env.NODE_ENV !== 'test'){
            process.exit(1); 
        }
    }
};

// Execute the bootstrap sequence
startServer();

module.exports = app; // Export the app instance for your supertest integration framework!