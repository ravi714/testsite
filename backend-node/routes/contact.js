const express = require('express');
const Joi = require('joi');
const ContactSubmission = require('../models/Contact');

const router = express.Router();

// Validation schema for contact submission
const contactSubmissionSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required()
    .messages({
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 100 characters',
      'any.required': 'Name is required'
    }),
  email: Joi.string().email().required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),
  message: Joi.string().trim().min(10).max(2000).required()
    .messages({
      'string.min': 'Message must be at least 10 characters long',
      'string.max': 'Message cannot exceed 2000 characters',
      'any.required': 'Message is required'
    })
});

// POST /api/contact/submit - Submit a new contact form
router.post('/submit', async (req, res) => {
  try {
    // Validate input data
    const { error, value } = contactSubmissionSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: error.details.map(detail => detail.message)
      });
    }

    // Create new contact submission
    const contactSubmission = new ContactSubmission(value);
    await contactSubmission.save();

    console.log(`✅ New contact submission created: ${contactSubmission.id}`);

    res.status(201).json({
      success: true,
      message: "Thank you for your message! We'll get back to you within 24 hours.",
      id: contactSubmission.id
    });

  } catch (error) {
    console.error('❌ Error submitting contact form:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Duplicate submission detected'
      });
    }

    res.status(500).json({
      success: false,
      message: 'An error occurred while processing your request. Please try again later.'
    });
  }
});

// GET /api/contact/submissions - Get all contact submissions (Admin endpoint)
router.get('/submissions', async (req, res) => {
  try {
    const { status, limit = 100, page = 1 } = req.query;
    
    // Build query
    let query = {};
    if (status && ['new', 'read', 'replied'].includes(status)) {
      query.status = status;
    }

    // Calculate pagination
    const limitNum = parseInt(limit);
    const pageNum = parseInt(page);
    const skip = (pageNum - 1) * limitNum;

    // Fetch submissions with pagination
    const submissions = await ContactSubmission
      .find(query)
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip(skip)
      .lean(); // Use lean() for better performance

    // Get total count for pagination info
    const totalCount = await ContactSubmission.countDocuments(query);

    res.json({
      success: true,
      data: submissions,
      count: submissions.length,
      totalCount,
      currentPage: pageNum,
      totalPages: Math.ceil(totalCount / limitNum)
    });

  } catch (error) {
    console.error('❌ Error fetching contact submissions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve contact submissions'
    });
  }
});

// PATCH /api/contact/submissions/:id/status - Update submission status (Admin endpoint)
router.patch('/submissions/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    if (!status || !['new', 'read', 'replied'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Must be 'new', 'read', or 'replied'"
      });
    }

    // Find and update submission
    const submission = await ContactSubmission.findOne({ id });
    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found'
      });
    }

    // Update status using the instance method
    await submission.updateStatus(status);

    console.log(`✅ Updated submission ${id} status to: ${status}`);

    res.json({
      success: true,
      message: `Status updated to ${status}`,
      data: {
        id: submission.id,
        status: submission.status,
        updatedAt: submission.updatedAt
      }
    });

  } catch (error) {
    console.error('❌ Error updating submission status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update submission status'
    });
  }
});

// DELETE /api/contact/submissions/:id - Delete a contact submission (Admin endpoint)
router.delete('/submissions/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const submission = await ContactSubmission.findOneAndDelete({ id });
    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found'
      });
    }

    console.log(`✅ Deleted contact submission: ${id}`);

    res.json({
      success: true,
      message: 'Contact submission deleted successfully'
    });

  } catch (error) {
    console.error('❌ Error deleting contact submission:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete contact submission'
    });
  }
});

// GET /api/contact/submissions/:id - Get a specific contact submission
router.get('/submissions/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const submission = await ContactSubmission.findOne({ id });
    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found'
      });
    }

    res.json({
      success: true,
      data: submission
    });

  } catch (error) {
    console.error('❌ Error fetching contact submission:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve contact submission'
    });
  }
});

module.exports = router;