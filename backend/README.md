# Healthcare Backend API

A comprehensive healthcare backend system built with MERN stack (MongoDB, Express.js, Node.js) with JWT authentication.

## Features

- **User Authentication**: Register and login with JWT tokens
- **Patient Management**: CRUD operations for patient records
- **Doctor Management**: CRUD operations for doctor records
- **Patient-Doctor Mapping**: Assign and manage patient-doctor relationships
- **Secure API**: All endpoints protected with JWT authentication
- **Data Validation**: Comprehensive input validation and error handling
- **MongoDB Integration**: Using Mongoose ODM for database operations

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   Create a `.env` file in the root directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/healthcare_db
   PORT=5000
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

3. **Start MongoDB**
   Make sure MongoDB is running on your system.

4. **Run the Application**
   ```bash
   # Development mode with nodemon
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication APIs

#### Register User
- **POST** `/api/auth/register`
- **Body**: 
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

#### Login User
- **POST** `/api/auth/login`
- **Body**: 
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

### Patient Management APIs

> **Note**: All patient endpoints require authentication. Include `Authorization: Bearer <token>` in headers.

#### Create Patient
- **POST** `/api/patients/`
- **Body**: 
  ```json
  {
    "name": "Jane Patient",
    "email": "jane@example.com",
    "phone": "+1234567890",
    "dateOfBirth": "1990-01-01",
    "gender": "female",
    "address": {
      "street": "123 Main St",
      "city": "Anytown",
      "state": "CA",
      "zipCode": "12345"
    },
    "emergencyContact": {
      "name": "John Patient",
      "relationship": "husband",
      "phone": "+1234567891"
    }
  }
  ```

#### Get All Patients
- **GET** `/api/patients/`

#### Get Patient by ID
- **GET** `/api/patients/:id`

#### Update Patient
- **PUT** `/api/patients/:id`

#### Delete Patient
- **DELETE** `/api/patients/:id`

### Doctor Management APIs

> **Note**: All doctor endpoints require authentication.

#### Create Doctor
- **POST** `/api/doctors/`
- **Body**: 
  ```json
  {
    "name": "Dr. Smith",
    "email": "dr.smith@hospital.com",
    "phone": "+1234567890",
    "specialization": "Cardiology",
    "licenseNumber": "LIC123456",
    "experience": 10,
    "workingHours": {
      "start": "09:00",
      "end": "17:00"
    },
    "availableDays": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "consultationFee": 200,
    "hospital": {
      "name": "General Hospital",
      "address": "123 Hospital St"
    }
  }
  ```

#### Get All Doctors
- **GET** `/api/doctors/`
- **Query Parameters**: `specialization`, `page`, `limit`

#### Get Doctor by ID
- **GET** `/api/doctors/:id`

#### Update Doctor
- **PUT** `/api/doctors/:id`

#### Delete Doctor
- **DELETE** `/api/doctors/:id`

### Patient-Doctor Mapping APIs

> **Note**: All mapping endpoints require authentication.

#### Assign Doctor to Patient
- **POST** `/api/mappings/`
- **Body**: 
  ```json
  {
    "patient": "patient_id_here",
    "doctor": "doctor_id_here",
    "notes": "Initial consultation"
  }
  ```

#### Get All Mappings
- **GET** `/api/mappings/`
- **Query Parameters**: `status`, `page`, `limit`

#### Get Doctors for Patient
- **GET** `/api/mappings/:patient_id`

#### Update Mapping
- **PUT** `/api/mappings/:id`
- **Body**: 
  ```json
  {
    "status": "completed",
    "notes": "Treatment completed successfully"
  }
  ```

#### Remove Doctor from Patient
- **DELETE** `/api/mappings/:id`

## Data Models

### User Schema
- `name` (String, required)
- `email` (String, required, unique)
- `password` (String, required, hashed)
- `role` (String, default: 'user')

### Patient Schema
- `name` (String, required)
- `email` (String, required)
- `phone` (String, required)
- `dateOfBirth` (Date, required)
- `gender` (String, enum: ['male', 'female', 'other'])
- `address` (Object with street, city, state, zipCode, country)
- `medicalHistory` (Array of medical conditions)
- `emergencyContact` (Object with name, relationship, phone)
- `createdBy` (ObjectId, ref: User)

### Doctor Schema
- `name` (String, required)
- `email` (String, required, unique)
- `phone` (String, required)
- `specialization` (String, enum of medical specializations)
- `licenseNumber` (String, required, unique)
- `experience` (Number, required)
- `qualifications` (Array of degree objects)
- `workingHours` (Object with start/end times)
- `availableDays` (Array of weekdays)
- `consultationFee` (Number, required)
- `hospital` (Object with name/address)
- `createdBy` (ObjectId, ref: User)

### PatientDoctorMapping Schema
- `patient` (ObjectId, ref: Patient)
- `doctor` (ObjectId, ref: Doctor)
- `assignedDate` (Date, default: now)
- `status` (String, enum: ['active', 'inactive', 'completed'])
- `notes` (String, optional)
- `createdBy` (ObjectId, ref: User)

## Error Handling

The API includes comprehensive error handling:
- Input validation errors (400)
- Authentication errors (401)
- Authorization errors (403)
- Resource not found errors (404)
- Server errors (500)

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Input validation and sanitization
- CORS protection
- Environment-based configuration

## Testing

Test the API endpoints using tools like:
- **Postman**
- **Insomnia**
- **curl**
- **VS Code REST Client**

## Environment Variables

Required environment variables:
- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - JWT token expiration time
- `NODE_ENV` - Environment (development/production)