# Healthcare Management System

A complete MERN stack application for managing patients, doctors, and their relationships in a healthcare setting.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- MongoDB (local or cloud)
- npm or yarn

### Installation & Setup

1. **Clone or download the project**
2. **Run the setup script:**
   ```bash
   setup.bat
   ```
   This will:
   - Install all dependencies for both frontend and backend
   - Create necessary environment files
   - Set up the database connection

3. **Start the servers:**
   ```bash
   start-servers.bat
   ```
   Or manually:
   ```bash
   # Terminal 1 - Backend
   cd project
   node server.js
   
   # Terminal 2 - Frontend  
   cd frontend
   npm run dev
   ```

4. **Access the application:**
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:5000
   - Health Check: http://localhost:5000/health

## 📁 Project Structure

```
Task/
├── project/                 # Backend (Node.js + Express + MongoDB)
│   ├── middleware/         # Authentication & error handling
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── utils/             # Utility functions
│   └── server.js          # Main server file
├── frontend/              # Frontend (React + TypeScript + Vite)
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── contexts/      # React contexts
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── types/         # TypeScript types
│   │   └── utils/         # Utility functions
│   └── package.json
├── setup.bat              # Setup script
├── start-servers.bat      # Start both servers
└── README.md
```

## 🛠 Features

### Backend Features
- **Authentication**: JWT-based user authentication
- **Patient Management**: CRUD operations for patient records
- **Doctor Management**: CRUD operations for doctor profiles
- **Patient-Doctor Mappings**: Assign doctors to patients
- **Data Validation**: Comprehensive input validation
- **Error Handling**: Centralized error handling
- **Rate Limiting**: API rate limiting for security
- **MongoDB Integration**: Mongoose ODM for database operations

### Frontend Features
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Authentication**: Secure login/register with JWT tokens
- **Dashboard**: Overview of system statistics
- **Patient Management**: Complete patient lifecycle management
- **Doctor Management**: Doctor profile and qualification management
- **Mapping System**: Visual patient-doctor assignment interface
- **Search & Filter**: Advanced search across all modules
- **Form Validation**: Client-side validation with React Hook Form
- **Real-time Feedback**: Toast notifications for user actions

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Patients
- `GET /api/patients` - Get all patients (with pagination & search)
- `POST /api/patients` - Create new patient
- `GET /api/patients/:id` - Get patient by ID
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Doctors
- `GET /api/doctors` - Get all doctors (with pagination & search)
- `POST /api/doctors` - Create new doctor
- `GET /api/doctors/:id` - Get doctor by ID
- `PUT /api/doctors/:id` - Update doctor
- `DELETE /api/doctors/:id` - Delete doctor

### Mappings
- `GET /api/mappings` - Get all patient-doctor mappings
- `POST /api/mappings` - Create new mapping
- `GET /api/mappings/:patient_id` - Get doctors for specific patient
- `PUT /api/mappings/:id` - Update mapping status/notes
- `DELETE /api/mappings/:id` - Remove mapping

## 🗄 Database Schema

### User
- name, email, password, role, timestamps

### Patient
- name, email, phone, dateOfBirth, gender
- address (street, city, state, zipCode, country)
- medicalHistory, emergencyContact
- createdBy (reference to User)

### Doctor
- name, email, phone, specialization, licenseNumber
- experience, qualifications, workingHours
- availableDays, consultationFee, hospital
- isActive, createdBy (reference to User)

### PatientDoctorMapping
- patient (reference to Patient)
- doctor (reference to Doctor)
- assignedDate, status, notes
- createdBy (reference to User)

## 🔐 Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/healthcare_db
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=30d
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Update MONGODB_URI in .env
3. Set JWT_SECRET to a secure random string
4. Deploy to Heroku, Railway, or similar platform

### Frontend Deployment
1. Update VITE_API_URL to production backend URL
2. Run `npm run build`
3. Deploy dist folder to Netlify, Vercel, or similar platform

## 🧪 Testing

### Manual Testing
1. Register a new user account
2. Login with credentials
3. Create patient records
4. Add doctor profiles
5. Create patient-doctor mappings
6. Test search and filtering
7. Verify CRUD operations

### API Testing
Use Postman or similar tool to test API endpoints:
- Import the API collection
- Test authentication flow
- Verify all CRUD operations
- Check error handling

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env
   - Verify network connectivity

2. **Frontend Build Errors**
   - Run `npm install` in frontend directory
   - Check for TypeScript errors
   - Verify all dependencies are installed

3. **Authentication Issues**
   - Check JWT_SECRET is set
   - Verify token expiration
   - Clear browser localStorage

4. **CORS Errors**
   - Backend CORS is configured for localhost:3001
   - Update CORS settings for production

## 📝 Development

### Adding New Features
1. Backend: Add routes in appropriate files
2. Frontend: Create components and pages
3. Update types in frontend/src/types/
4. Test integration thoroughly

### Code Style
- Backend: Follow Express.js conventions
- Frontend: Use TypeScript, functional components
- Use consistent naming conventions
- Add proper error handling

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Check browser console for errors
4. Verify server logs for backend issues

---

**Happy Coding! 🎉**
