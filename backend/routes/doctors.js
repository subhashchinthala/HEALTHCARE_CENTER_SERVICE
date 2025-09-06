const express = require('express');
const { body, validationResult } = require('express-validator');
const Doctor = require('../models/Doctor');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Apply authentication middleware to all routes
router.use(authenticateToken);

const specializations = [
  'Cardiology', 'Dermatology', 'Emergency Medicine', 'Endocrinology',
  'Gastroenterology', 'General Practice', 'Neurology', 'Oncology',
  'Orthopedics', 'Pediatrics', 'Psychiatry', 'Radiology', 'Surgery'
];

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// @route   POST /api/doctors
// @desc    Add a new doctor
// @access  Private
router.post('/', [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('phone').matches(/^\+?[\d\s-()]+$/).withMessage('Please provide a valid phone number'),
  body('specialization').isIn(specializations).withMessage('Please select a valid specialization'),
  body('licenseNumber').notEmpty().withMessage('License number is required'),
  body('experience').isInt({ min: 0 }).withMessage('Experience must be a non-negative number'),
  body('workingHours.start').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Start time must be in HH:MM format'),
  body('workingHours.end').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('End time must be in HH:MM format'),
  body('availableDays').isArray({ min: 1 }).withMessage('At least one available day is required'),
  body('availableDays.*').isIn(daysOfWeek).withMessage('Invalid day provided'),
  body('consultationFee').isFloat({ min: 0 }).withMessage('Consultation fee must be a non-negative number'),
  body('hospital.name').notEmpty().withMessage('Hospital name is required'),
  body('hospital.address').notEmpty().withMessage('Hospital address is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    // Check if doctor with same email or license exists
    const existingDoctor = await Doctor.findOne({
      $or: [
        { email: req.body.email },
        { licenseNumber: req.body.licenseNumber }
      ]
    });

    if (existingDoctor) {
      return res.status(400).json({
        success: false,
        message: 'Doctor with this email or license number already exists'
      });
    }

    const doctorData = {
      ...req.body,
      createdBy: req.user._id
    };

    const doctor = await Doctor.create(doctorData);
    
    res.status(201).json({
      success: true,
      message: 'Doctor created successfully',
      data: doctor
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error creating doctor'
    });
  }
});

// @route   GET /api/doctors
// @desc    Get all doctors
// @access  Private
router.get('/', async (req, res) => {
  try {
    const { specialization, page = 1, limit = 10, search } = req.query;
    
    const query = {};
    if (specialization) {
      query.specialization = specialization;
    }
    
    // Add search functionality
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { specialization: { $regex: search, $options: 'i' } }
      ];
    }

    const doctors = await Doctor.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('createdBy', 'name email');

    const total = await Doctor.countDocuments(query);

    res.status(200).json({
      success: true,
      count: doctors.length,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      data: doctors
    });

  } catch (error) {
    console.error('Fetch doctors error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching doctors',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

// @route   GET /api/doctors/:id
// @desc    Get specific doctor details
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    // Validate ObjectId format
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid doctor ID format'
      });
    }

    const doctor = await Doctor.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    res.status(200).json({
      success: true,
      data: doctor
    });

  } catch (error) {
    console.error('Fetch doctor error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching doctor',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

// @route   PUT /api/doctors/:id
// @desc    Update doctor details
// @access  Private
router.put('/:id', [
  body('name').optional().trim().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  body('email').optional().isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('phone').optional().matches(/^\+?[\d\s-()]+$/).withMessage('Please provide a valid phone number'),
  body('specialization').optional().isIn(specializations).withMessage('Please select a valid specialization'),
  body('experience').optional().isInt({ min: 0 }).withMessage('Experience must be a non-negative number'),
  body('consultationFee').optional().isFloat({ min: 0 }).withMessage('Consultation fee must be a non-negative number')
], async (req, res) => {
  try {
    // Validate ObjectId format
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid doctor ID format'
      });
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Doctor updated successfully',
      data: doctor
    });

  } catch (error) {
    console.error('Update doctor error:', error);
    
    // Handle duplicate key error
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        success: false,
        message: `Doctor with this ${field} already exists`
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error updating doctor',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

// @route   DELETE /api/doctors/:id
// @desc    Delete doctor record
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    // Validate ObjectId format
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid doctor ID format'
      });
    }

    const doctor = await Doctor.findByIdAndDelete(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    // Also delete any patient-doctor mappings
    const PatientDoctorMapping = require('../models/PatientDoctorMapping');
    await PatientDoctorMapping.deleteMany({ doctor: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Doctor and related mappings deleted successfully'
    });

  } catch (error) {
    console.error('Delete doctor error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting doctor',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

module.exports = router;