const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      minlength: [10, 'Description must be at least 10 characters']
    },
    category: {
      type: String,
      enum: ['portfolio', 'corporate', 'ecommerce', 'saas', 'branding', 'other'],
      default: 'other'
    },
    tools: [
      {
        type: String,
        trim: true
      }
    ],
    images: [
      {
        url: String,
        alt: String,
        isMain: { type: Boolean, default: false }
      }
    ],
    link: {
      type: String,
      trim: true
    },
    gitHub: {
      type: String,
      trim: true
    },
    featured: {
      type: Boolean,
      default: false
    },
    completedDate: Date,
    clientName: String,
    testimonial: String,
    testimonialAuthor: String,
    metrics: {
      performance: Number,
      accessibility: Number,
      seo: Number
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft'
    },
    order: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

// Sort by order and date
portfolioSchema.index({ status: 1, order: 1, createdAt: -1 });

module.exports = mongoose.model('Portfolio', portfolioSchema);
