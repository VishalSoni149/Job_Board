const express = require('express');
const { body } = require('express-validator');
const {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  getJobStats
} = require('../controllers/jobController');
const { adminAuth } = require('../middleware/auth');

const router = express.Router();

// Validation middleware
const validateJob = [
  body('title').trim().isLength({ min: 3 }).withMessage('Title must be at least 3 characters long'),
  body('company').trim().isLength({ min: 2 }).withMessage('Company name must be at least 2 characters long'),
  body('location').trim().notEmpty().withMessage('Location is required'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters long')
];

// Public routes
router.get('/', getJobs);
router.get('/:id', getJob);

// Admin routes
router.post('/', adminAuth, validateJob, createJob);
router.put('/:id', adminAuth, validateJob, updateJob);
router.delete('/:id', adminAuth, deleteJob);
router.get('/stats/overview', adminAuth, getJobStats);

module.exports = router; 