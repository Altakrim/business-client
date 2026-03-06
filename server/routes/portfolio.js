const express = require('express');
const router = express.Router();
const Portfolio = require('../models/Portfolio');

// GET - All published portfolio items
router.get('/', async (req, res) => {
  try {
    const { category, featured } = req.query;
    
    let query = { status: 'published' };
    if (category) query.category = category;
    if (featured === 'true') query.featured = true;

    const portfolios = await Portfolio.find(query)
      .sort({ order: 1, createdAt: -1 })
      .limit(12);

    res.json({
      success: true,
      count: portfolios.length,
      data: portfolios
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve portfolio items',
      error: error.message
    });
  }
});

// GET - Featured portfolio items (for homepage)
router.get('/featured', async (req, res) => {
  try {
    const portfolios = await Portfolio.find({
      status: 'published',
      featured: true
    })
      .sort({ order: 1 })
      .limit(3);

    res.json({
      success: true,
      count: portfolios.length,
      data: portfolios
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve featured items',
      error: error.message
    });
  }
});

// GET - Single portfolio item
router.get('/:id', async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio item not found'
      });
    }

    res.json({
      success: true,
      data: portfolio
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve portfolio item',
      error: error.message
    });
  }
});

// POST - Create portfolio item (admin)
router.post('/', async (req, res) => {
  try {
    const portfolio = new Portfolio(req.body);
    await portfolio.save();

    res.status(201).json({
      success: true,
      message: 'Portfolio item created',
      data: portfolio
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to create portfolio item',
      error: error.message
    });
  }
});

// PATCH - Update portfolio item(admin)
router.patch('/:id', async (req, res) => {
  try {
    const portfolio = await Portfolio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio item not found'
      });
    }

    res.json({
      success: true,
      message: 'Portfolio item updated',
      data: portfolio
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to update portfolio item',
      error: error.message
    });
  }
});

// DELETE - Delete portfolio item (admin)
router.delete('/:id', async (req, res) => {
  try {
    const portfolio = await Portfolio.findByIdAndDelete(req.params.id);

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio item not found'
      });
    }

    res.json({
      success: true,
      message: 'Portfolio item deleted'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete portfolio item',
      error: error.message
    });
  }
});

module.exports = router;
