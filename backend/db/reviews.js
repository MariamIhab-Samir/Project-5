const mongoose = require('mongoose');

const reviewsSchema = new mongoose.Schema({
    product: {
        id: {
            type: String,
            required: true,
            index: true
        }
    },
    user: {
        id: {
            type: String,
            required: true,
            index: true
        },
        email: {
            type: String,
            required: true
        },
    },
    rating: {
        type: Number,
        required: false,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        required: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Review', reviewsSchema);