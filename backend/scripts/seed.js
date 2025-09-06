const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');
const PatientDoctorMapping = require('../models/PatientDoctorMapping');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/healthcare_db', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected for seeding');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Doctor.deleteMany({});
    await Patient.deleteMany({});
    await PatientDoctorMapping.deleteMany({});

    // Create test user
    const testUser = await User.create({
      name: 'Test Admin',
      email: 'admin@healthcare.com',
      password: 'password123',
      role: 'admin'
    });

    console.log('✅ Test user created');

    // Create sample doctors
    const doctors = await Doctor.create([
      {
        name: 'Dr. John Smith',
        email: 'john.smith@hospital.com',
        phone: '+1234567890',
        specialization: 'Cardiology',
        licenseNumber: 'LIC001',
        experience: 15,
        workingHours: { start: '09:00', end: '17:00' },
        availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        consultationFee: 200,
        hospital: { name: 'City General Hospital', address: '123 Medical Center Dr' },
        createdBy: testUser._id
      },
      {
        name: 'Dr. Sarah Johnson',
        email: 'sarah.johnson@hospital.com',
        phone: '+1234567891',
        specialization: 'Pediatrics',
        licenseNumber: 'LIC002',
        experience: 8,
        workingHours: { start: '08:00', end: '16:00' },
        availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        consultationFee: 150,
        hospital: { name: 'Children\'s Hospital', address: '456 Kids Care Ave' },
        createdBy: testUser._id
      },
      {
        name: 'Dr. Michael Brown',
        email: 'michael.brown@hospital.com',
        phone: '+1234567892',
        specialization: 'Orthopedics',
        licenseNumber: 'LIC003',
        experience: 12,
        workingHours: { start: '10:00', end: '18:00' },
        availableDays: ['Monday', 'Wednesday', 'Friday'],
        consultationFee: 250,
        hospital: { name: 'Orthopedic Specialty Center', address: '789 Bone Health Blvd' },
        createdBy: testUser._id
      }
    ]);

    console.log('✅ Sample doctors created');

    // Create sample patients
    const patients = await Patient.create([
      {
        name: 'Alice Wilson',
        email: 'alice.wilson@email.com',
        phone: '+1234567893',
        dateOfBirth: new Date('1985-03-15'),
        gender: 'female',
        address: {
          street: '123 Oak Street',
          city: 'Springfield',
          state: 'IL',
          zipCode: '62701'
        },
        emergencyContact: {
          name: 'Bob Wilson',
          relationship: 'husband',
          phone: '+1234567894'
        },
        createdBy: testUser._id
      },
      {
        name: 'Robert Davis',
        email: 'robert.davis@email.com',
        phone: '+1234567895',
        dateOfBirth: new Date('1978-07-22'),
        gender: 'male',
        address: {
          street: '456 Pine Avenue',
          city: 'Springfield',
          state: 'IL',
          zipCode: '62702'
        },
        emergencyContact: {
          name: 'Mary Davis',
          relationship: 'wife',
          phone: '+1234567896'
        },
        createdBy: testUser._id
      }
    ]);

    console.log('✅ Sample patients created');

    // Create sample mappings
    await PatientDoctorMapping.create([
      {
        patient: patients[0]._id,
        doctor: doctors[0]._id,
        notes: 'Regular cardiology checkup',
        createdBy: testUser._id
      },
      {
        patient: patients[1]._id,
        doctor: doctors[2]._id,
        notes: 'Knee pain consultation',
        createdBy: testUser._id
      }
    ]);

    console.log('✅ Sample mappings created');
    console.log('\n🎉 Database seeded successfully!');
    console.log('\nTest credentials:');
    console.log('Email: admin@healthcare.com');
    console.log('Password: password123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
};

const runSeed = async () => {
  await connectDB();
  await seedData();
};

runSeed();