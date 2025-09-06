# Healthcare Management System - Frontend

A modern React frontend for the Healthcare Management System built with TypeScript, Vite, and Tailwind CSS.

## Features

- **Authentication**: Secure login and registration with JWT tokens
- **Patient Management**: Create, read, update, and delete patient records
- **Doctor Management**: Manage doctor profiles with specializations and qualifications
- **Patient-Doctor Mappings**: Assign doctors to patients with status tracking
- **Responsive Design**: Mobile-first design that works on all devices
- **Modern UI**: Clean, intuitive interface with Tailwind CSS
- **Real-time Feedback**: Toast notifications for user actions
- **Form Validation**: Comprehensive client-side validation
- **Search & Filtering**: Advanced search and filter capabilities

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **React Hook Form** - Form management
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Backend API running on port 5000

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Update the API URL in `.env` if needed:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:3001`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout wrapper
│   └── ProtectedRoute.tsx
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication context
├── pages/              # Page components
│   ├── Dashboard.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Patients.tsx
│   ├── PatientForm.tsx
│   ├── PatientDetails.tsx
│   ├── Doctors.tsx
│   ├── DoctorForm.tsx
│   ├── DoctorDetails.tsx
│   ├── Mappings.tsx
│   └── MappingForm.tsx
├── services/           # API services
│   └── api.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   └── index.ts
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## API Integration

The frontend integrates with the backend API through the `services/api.ts` file. All API calls are centralized and include:

- Authentication (login/register)
- Patient CRUD operations
- Doctor CRUD operations
- Patient-Doctor mapping management

## Authentication

The app uses JWT tokens for authentication. Tokens are stored in localStorage and automatically included in API requests. The `AuthContext` manages the authentication state throughout the app.

## Styling

The app uses Tailwind CSS for styling with a custom design system. Key features:

- Responsive design
- Dark/light mode support
- Consistent spacing and typography
- Custom component classes
- Accessible color palette

## Form Handling

Forms are managed with React Hook Form for optimal performance and validation. All forms include:

- Client-side validation
- Error handling
- Loading states
- Success feedback

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
