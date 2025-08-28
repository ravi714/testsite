const express = require('express');
const Joi = require('joi');
const CompanyStats = require('../models/Stats');

const router = express.Router();

// Validation schema for stats update
const statsUpdateSchema = Joi.object({
  clients: Joi.number().integer().min(0).required()
    .messages({
      'number.min': 'Clients count cannot be negative',
      'any.required': 'Clients count is required'
    }),
  projects: Joi.number().integer().min(0).required()
    .messages({
      'number.min': 'Projects count cannot be negative',
      'any.required': 'Projects count is required'
    }),
  successRate: Joi.number().min(0).max(100).required()
    .messages({
      'number.min': 'Success rate cannot be less than 0',
      'number.max': 'Success rate cannot exceed 100',
      'any.required': 'Success rate is required'
    }),
  experience: Joi.number().integer().min(0).required()
    .messages({
      'number.min': 'Experience cannot be negative',
      'any.required': 'Experience is required'
    })
});

// GET /api/stats - Get company statistics
router.get('/', async (req, res) => {
  try {
    // Get or create default stats
    const stats = await CompanyStats.getOrCreateDefault();

    res.json({
      success: true,
      data: {
        id: stats.id,
        clients: stats.clients,
        projects: stats.projects,
        success_rate: stats.successRate, // Convert camelCase to snake_case for API consistency
        experience: stats.experience,
        updated_at: stats.updatedAt
      }
    });

  } catch (error) {
    console.error('❌ Error fetching company stats:', error);
    
    // Return default stats in case of error (fallback)
    res.json({
      success: true,
      data: {
        id: 'company_stats',
        clients: 150,
        projects: 200,
        success_rate: 98,
        experience: 5,
        updated_at: new Date().toISOString()
      },
      fallback: true // Indicate this is fallback data
    });
  }
});

// PUT /api/stats - Update company statistics (Admin endpoint)
router.put('/', async (req, res) => {
  try {
    // Validate input data
    const { error, value } = statsUpdateSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: error.details.map(detail => detail.message)
      });
    }

    // Map API fields to database fields
    const updateData = {
      clients: value.clients,
      projects: value.projects,
      successRate: value.successRate,
      experience: value.experience,
      updatedAt: new Date()
    };

    // Update or create stats
    let stats = await CompanyStats.findOneAndUpdate(
      { id: 'company_stats' },
      updateData,
      { 
        new: true, 
        upsert: true, // Create if doesn't exist
        runValidators: true 
      }
    );

    console.log('✅ Company stats updated successfully');

    res.json({
      success: true,
      message: 'Company statistics updated successfully',
      data: {
        id: stats.id,
        clients: stats.clients,
        projects: stats.projects,
        success_rate: stats.successRate,
        experience: stats.experience,
        updated_at: stats.updatedAt
      }
    });

  } catch (error) {
    console.error('❌ Error updating company stats:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: Object.values(error.errors).map(err => err.message)
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to update company statistics'
    });
  }
});

// PATCH /api/stats - Partially update company statistics (Admin endpoint)
router.patch('/', async (req, res) => {
  try {
    const allowedFields = ['clients', 'projects', 'successRate', 'experience'];
    const updateData = {};

    // Only include allowed fields that are provided
    for (const [key, value] of Object.entries(req.body)) {
      if (allowedFields.includes(key) && value !== undefined) {
        updateData[key] = value;
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update'
      });
    }

    updateData.updatedAt = new Date();

    // Update stats
    const stats = await CompanyStats.findOneAndUpdate(
      { id: 'company_stats' },
      updateData,
      { 
        new: true, 
        upsert: true,
        runValidators: true 
      }
    );

    console.log('✅ Company stats partially updated');

    res.json({
      success: true,
      message: 'Company statistics updated successfully',
      data: {
        id: stats.id,
        clients: stats.clients,
        projects: stats.projects,
        success_rate: stats.successRate,
        experience: stats.experience,
        updated_at: stats.updatedAt
      }
    });

  } catch (error) {
    console.error('❌ Error partially updating company stats:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: Object.values(error.errors).map(err => err.message)
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to update company statistics'
    });
  }
});

module.exports = router;