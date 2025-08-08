const express = require('express');
const { body } = require('express-validator');
const {
  submitApplication,
  getApplications,
  getApplication,
  updateApplicationStatus,
  deleteApplication,
  getApplicationStats
} = require('../controllers/applicationController');
const { adminAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Validation middleware
const validateApplication = [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters long'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('coverLetter').optional().trim().isLength({ min: 10 }).withMessage('Cover letter must be at least 10 characters long')
];

// Public routes
router.post('/:jobId', upload.single('resume'), validateApplication, submitApplication);

// Admin routes
router.get('/', adminAuth, getApplications);
router.get('/stats', adminAuth, getApplicationStats);
router.get('/:id', adminAuth, getApplication);
router.put('/:id/status', adminAuth, [
  body('status').isIn(['pending', 'reviewed', 'accepted', 'rejected']).withMessage('Invalid status')
], updateApplicationStatus);
router.delete('/:id', adminAuth, deleteApplication);

module.exports = router; 