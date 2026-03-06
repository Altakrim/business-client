const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const Contact = require('../models/Contact');
const Portfolio = require('../models/Portfolio');
const { verifyToken } = require('../middleware/auth');

// Middleware to verify admin token
router.use(verifyToken);

// GET - Dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const totalContacts = await Contact.countDocuments();
    const newContacts = await Contact.countDocuments({ status: 'new' });
    const totalProjects = await Portfolio.countDocuments({ status: 'published' });
    const totalAdmins = await Admin.countDocuments({ active: true });

    res.json({
      success: true,
      data: {
        totalContacts,
        newContacts,
        totalProjects,
        totalAdmins,
        timestamp: new Date()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch stats',
      error: error.message
    });
  }
});

// GET - All contacts (admin)
router.get('/contacts', async (req, res) => {
  try {
    const { status, sortBy = '-createdAt', page = 1, limit = 20 } = req.query;
    
    let query = {};
    if (status) query.status = status;

    const skip = (page - 1) * limit;
    const contacts = await Contact.find(query)
      .sort(sortBy)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Contact.countDocuments(query);

    res.json({
      success: true,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      },
      data: contacts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contacts',
      error: error.message
    });
  }
});

// GET - Single contact details
router.get('/contacts/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    res.json({
      success: true,
      data: contact
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact',
      error: error.message
    });
  }
});

// PATCH - Update contact
router.patch('/contacts/:id', async (req, res) => {
  try {
    const { status, notes, priority } = req.body;
    const updateData = {};

    if (status) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;
    if (priority) updateData.priority = priority;

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    res.json({
      success: true,
      message: 'Contact updated',
      data: contact
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to update contact',
      error: error.message
    });
  }
});

// GET - All portfolio items (admin)
router.get('/portfolio', async (req, res) => {
  try {
    const portfolios = await Portfolio.find()
      .sort({ order: 1, createdAt: -1 });

    res.json({
      success: true,
      count: portfolios.length,
      data: portfolios
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch portfolio items',
      error: error.message
    });
  }
});

// POST - Create admin user (super-admin only)
router.post('/users', async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    const admin = new Admin({
      email,
      password,
      name,
      role: role || 'editor'
    });

    await admin.save();

    res.status(201).json({
      success: true,
      message: 'Admin user created',
      data: {
        id: admin._id,
        email: admin.email,
        name: admin.name,
        role: admin.role
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to create admin user',
      error: error.message
    });
  }
});

// GET - All admin users
router.get('/users', async (req, res) => {
  try {
    const admins = await Admin.find({ active: true }).select('-password');

    res.json({
      success: true,
      count: admins.length,
      data: admins
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users',
      error: error.message
    });
  }
});

module.exports = router;
