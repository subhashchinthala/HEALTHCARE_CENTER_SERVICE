const express = require('express');
const { body, validationResult } = require('express-validator');
const PatientDoctorMapping = require('../models/PatientDoctorMapping');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Apply authentication middleware to all routes
router.use(authenticateToken);

// @route   POST /api/mappings
// @desc    Assign a doctor to a patient
// @access  Private
router.post('/', [
  body('patient').isMongoId().withMessage('Valid patient ID is required'),
  body('doctor').isMongoId().withMessage('Valid doctor ID is required'),
  body('notes').optional().isLength({ max: 500 }).withMessage('Notes cannot exceed 500 characters')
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

    const { patient: patientId, doctor: doctorId, notes } = req.body;

    // Check if patient exists and belongs to the user
    const patient = await Patient.findOne({
      _id: patientId,
      createdBy: req.user._id
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found or not authorized'
      });
    }

    // Check if doctor exists
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    // Check if mapping already exists
    const existingMapping = await PatientDoctorMapping.findOne({
      patient: patientId,
      doctor: doctorId,
      status: 'active'
    });

    if (existingMapping) {
      return res.status(400).json({
        success: false,
        message: 'This doctor is already assigned to this patient'
      });
    }

    const mapping = await PatientDoctorMapping.create({
      patient: patientId,
      doctor: doctorId,
      notes,
      createdBy: req.user._id
    });

    // Populate the mapping with patient and doctor details
    const populatedMapping = await PatientDoctorMapping.findById(mapping._id)
      .populate('patient', 'name email phone')
      .populate('doctor', 'name email specialization consultationFee')
      .populate('createdBy', 'name email');

    res.status(201).json({
      success: true,
      message: 'Doctor assigned to patient successfully',
      data: populatedMapping
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error creating patient-doctor mapping'
    });
  }
});

// @route   GET /api/mappings
// @desc    Get all patient-doctor mappings
// @access  Private
router.get('/', async (req, res) => {
  try {
    const { status, page = 1, limit = 10, patientId, doctorId } = req.query;
    
    const query = { createdBy: req.user._id };
    if (status) {
      query.status = status;
    }
    if (patientId) {
      query.patient = patientId;
    }
    if (doctorId) {
      query.doctor = doctorId;
    }

    const mappings = await PatientDoctorMapping.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('patient', 'name email phone gender')
      .populate('doctor', 'name email specialization consultationFee')
      .populate('createdBy', 'name email');

    const total = await PatientDoctorMapping.countDocuments(query);

    res.status(200).json({
      success: true,
      count: mappings.length,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      data: mappings
    });

  } catch (error) {
    console.error('Fetch mappings error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching mappings',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

// @route   GET /api/mappings/:patient_id
// @desc    Get all doctors assigned to a specific patient
// @access  Private
router.get('/:patient_id', async (req, res) => {
  try {
    const { patient_id } = req.params;

    // Validate ObjectId format
    if (!patient_id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid patient ID format'
      });
    }

    // Check if patient exists and belongs to the user
    const patient = await Patient.findOne({
      _id: patient_id,
      createdBy: req.user._id
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found or not authorized'
      });
    }

    const mappings = await PatientDoctorMapping.find({
      patient: patient_id,
      createdBy: req.user._id
    })
      .sort({ assignedDate: -1 })
      .populate('patient', 'name email phone')
      .populate('doctor', 'name email specialization consultationFee hospital')
      .populate('createdBy', 'name email');

    res.status(200).json({
      success: true,
      patient: {
        id: patient._id,
        name: patient.name,
        email: patient.email
      },
      assignedDoctors: mappings.length,
      data: mappings
    });

  } catch (error) {
    console.error('Fetch patient doctors error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching patient doctors',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

// @route   DELETE /api/mappings/:id
// @desc    Remove a doctor from a patient
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    // Validate ObjectId format
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mapping ID format'
      });
    }

    const mapping = await PatientDoctorMapping.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!mapping) {
      return res.status(404).json({
        success: false,
        message: 'Mapping not found or not authorized'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Doctor removed from patient successfully'
    });

  } catch (error) {
    console.error('Delete mapping error:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing doctor from patient',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

// @route   PUT /api/mappings/:id
// @desc    Update mapping status or notes
// @access  Private
router.put('/:id', [
  body('status').optional().isIn(['active', 'inactive', 'completed']).withMessage('Invalid status'),
  body('notes').optional().isLength({ max: 500 }).withMessage('Notes cannot exceed 500 characters')
], async (req, res) => {
  try {
    // Validate ObjectId format
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mapping ID format'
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

    const mapping = await PatientDoctorMapping.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      req.body,
      { new: true, runValidators: true }
    )
      .populate('patient', 'name email phone')
      .populate('doctor', 'name email specialization')
      .populate('createdBy', 'name email');

    if (!mapping) {
      return res.status(404).json({
        success: false,
        message: 'Mapping not found or not authorized'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Mapping updated successfully',
      data: mapping
    });

  } catch (error) {
    console.error('Update mapping error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating mapping',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

module.exports = router;