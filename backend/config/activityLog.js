// backend/config/activityLog.js
const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  action: {
    type: String, // What did they do? (e.g., "USER_LOGIN", "ADMIN_DELETE_PRODUCT")
    required: true,
    index: true
  },
  status: {
    type: String, // Did it work? ("SUCCESS" or "FAILED")
    required: true
  },
  details: {
    type: Object, // Flexible container for debugging data (IPs, errors, change payloads)
    default: {}
  },
  timestamp: {
    type: Date,
    default: Date.now,
    expires: '30d' // Automatically flushes old logs after 30 days
  }
});

module.exports = mongoose.model('ActivityLog', activityLogSchema);