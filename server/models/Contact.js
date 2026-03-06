const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    phone: {
      type: String,
      trim: true
    },
    service: {
      type: String,
      enum: ['Web Design', 'Portfolio Websites', 'E-Commerce Solutions', 'Web Optimization', 'Branding', 'Website Maintenance', 'Other'],
      default: 'Other'
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      minlength: [10, 'Message must be at least 10 characters']
    },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'responded', 'completed'],
      default: 'new'
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    notes: String,
    ip: String,
    userAgent: String
  },
  {
    timestamps: true
  }
);

// Index for searching
contactSchema.index({ email: 1, status: 1 });

module.exports = mongoose.model('Contact', contactSchema);
