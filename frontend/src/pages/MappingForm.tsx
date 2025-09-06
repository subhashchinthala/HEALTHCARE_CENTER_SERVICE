import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mappingsAPI, patientsAPI, doctorsAPI } from '../services/api';
import { MappingFormData, Patient, Doctor } from '../types';
import toast from 'react-hot-toast';

export const MappingForm: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patientSearch, setPatientSearch] = useState('');
  const [doctorSearch, setDoctorSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<MappingFormData>({
    defaultValues: {
      patient: '',
      doctor: '',
      notes: '',
    },
  });

  // Check if we have pre-selected patient or doctor from navigation state
  useEffect(() => {
    const state = location.state as { patientId?: string; doctorId?: string };
    if (state?.patientId) {
      setValue('patient', state.patientId);
    }
    if (state?.doctorId) {
      setValue('doctor', state.doctorId);
    }
  }, [location.state, setValue]);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [patientsResponse, doctorsResponse] = await Promise.all([
          patientsAPI.getAll(1, 50),
          doctorsAPI.getAll(1, 50),
        ]);

        setPatients(patientsResponse.data);
        setDoctors(doctorsResponse.data);

        // Set pre-selected patient/doctor if provided
        const state = location.state as { patientId?: string; doctorId?: string };
        if (state?.patientId) {
          const patient = patientsResponse.data.find(p => p._id === state.patientId);
          if (patient) setSelectedPatient(patient);
        }
        if (state?.doctorId) {
          const doctor = doctorsResponse.data.find(d => d._id === state.doctorId);
          if (doctor) setSelectedDoctor(doctor);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Failed to load data');
      }
    };

    fetchInitialData();
  }, [location.state]);

  const handlePatientSearch = async (searchTerm: string) => {
    setPatientSearch(searchTerm);
    if (searchTerm.length > 2) {
      try {
        const response = await patientsAPI.getAll(1, 20, searchTerm);
        setPatients(response.data);
      } catch (error) {
        console.error('Error searching patients:', error);
      }
    }
  };

  const handleDoctorSearch = async (searchTerm: string) => {
    setDoctorSearch(searchTerm);
    if (searchTerm.length > 2) {
      try {
        const response = await doctorsAPI.getAll(1, 20, searchTerm);
        setDoctors(response.data);
      } catch (error) {
        console.error('Error searching doctors:', error);
      }
    }
  };

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setValue('patient', patient._id);
    setPatientSearch(patient.name);
  };

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setValue('doctor', doctor._id);
    setDoctorSearch(doctor.name);
  };

  const onSubmit = async (data: MappingFormData) => {
    try {
      setLoading(true);
      await mappingsAPI.create(data);
      toast.success('Mapping created successfully');
      navigate('/mappings');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to create mapping';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link
          to="/mappings"
          className="text-gray-400 hover:text-gray-600"
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create Patient-Doctor Mapping</h1>
          <p className="mt-1 text-sm text-gray-500">
            Assign a doctor to a patient
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Patient Selection */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Select Patient</h3>
            </div>
            <div className="card-content space-y-4">
              <div>
                <label className="label">Search Patient *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="input pl-10"
                    placeholder="Search by name or email..."
                    value={patientSearch}
                    onChange={(e) => handlePatientSearch(e.target.value)}
                  />
                </div>
                {errors.patient && (
                  <p className="mt-1 text-sm text-red-600">Please select a patient</p>
                )}
              </div>

              {selectedPatient && (
                <div className="border rounded-lg p-3 bg-blue-50">
                  <h4 className="text-sm font-medium text-gray-900">{selectedPatient.name}</h4>
                  <p className="text-sm text-gray-500">{selectedPatient.email}</p>
                  <p className="text-sm text-gray-500">{selectedPatient.phone}</p>
                </div>
              )}

              <div className="max-h-60 overflow-y-auto space-y-2">
                {patients.map((patient) => (
                  <div
                    key={patient._id}
                    onClick={() => handlePatientSelect(patient)}
                    className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                      selectedPatient?._id === patient._id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <h4 className="text-sm font-medium text-gray-900">{patient.name}</h4>
                    <p className="text-sm text-gray-500">{patient.email}</p>
                    <p className="text-sm text-gray-500">{patient.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Doctor Selection */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Select Doctor</h3>
            </div>
            <div className="card-content space-y-4">
              <div>
                <label className="label">Search Doctor *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="input pl-10"
                    placeholder="Search by name or specialization..."
                    value={doctorSearch}
                    onChange={(e) => handleDoctorSearch(e.target.value)}
                  />
                </div>
                {errors.doctor && (
                  <p className="mt-1 text-sm text-red-600">Please select a doctor</p>
                )}
              </div>

              {selectedDoctor && (
                <div className="border rounded-lg p-3 bg-green-50">
                  <h4 className="text-sm font-medium text-gray-900">{selectedDoctor.name}</h4>
                  <p className="text-sm text-gray-500">{selectedDoctor.specialization}</p>
                  <p className="text-sm text-gray-500">{selectedDoctor.email}</p>
                </div>
              )}

              <div className="max-h-60 overflow-y-auto space-y-2">
                {doctors.map((doctor) => (
                  <div
                    key={doctor._id}
                    onClick={() => handleDoctorSelect(doctor)}
                    className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                      selectedDoctor?._id === doctor._id ? 'border-green-500 bg-green-50' : 'border-gray-200'
                    }`}
                  >
                    <h4 className="text-sm font-medium text-gray-900">{doctor.name}</h4>
                    <p className="text-sm text-gray-500">{doctor.specialization}</p>
                    <p className="text-sm text-gray-500">{doctor.email}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Additional Information</h3>
          </div>
          <div className="card-content">
            <div>
              <label className="label">Notes (Optional)</label>
              <textarea
                {...register('notes', {
                  maxLength: {
                    value: 500,
                    message: 'Notes cannot exceed 500 characters',
                  },
                })}
                rows={4}
                className="input"
                placeholder="Enter any additional notes about this assignment..."
              />
              {errors.notes && (
                <p className="mt-1 text-sm text-red-600">{errors.notes.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-4">
          <Link
            to="/mappings"
            className="btn btn-secondary"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading || !selectedPatient || !selectedDoctor}
            className="btn btn-primary"
          >
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating...
              </div>
            ) : (
              'Create Mapping'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
