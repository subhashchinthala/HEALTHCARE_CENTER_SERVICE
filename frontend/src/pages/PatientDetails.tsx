import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar,
  User,
  AlertTriangle
} from 'lucide-react';
import { patientsAPI, mappingsAPI } from '../services/api';
import { Patient, PatientDoctorMapping } from '../types';
import { formatDate, calculateAge, formatPhoneNumber } from '../utils';
import toast from 'react-hot-toast';

export const PatientDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [mappings, setMappings] = useState<PatientDoctorMapping[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const [patientResponse, mappingsResponse] = await Promise.all([
          patientsAPI.getById(id),
          mappingsAPI.getByPatientId(id),
        ]);

        if (patientResponse.success && patientResponse.data) {
          setPatient(patientResponse.data);
        }

        if (mappingsResponse.success && mappingsResponse.data) {
          setMappings(mappingsResponse.data);
        }
      } catch (error) {
        console.error('Error fetching patient details:', error);
        toast.error('Failed to fetch patient details');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleDelete = async () => {
    if (!id || !window.confirm('Are you sure you want to delete this patient? This action cannot be undone.')) {
      return;
    }

    try {
      setDeleting(true);
      await patientsAPI.delete(id);
      toast.success('Patient deleted successfully');
      window.location.href = '/patients';
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to delete patient';
      toast.error(errorMessage);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="text-center py-12">
        <User className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Patient not found</h3>
        <p className="mt-1 text-sm text-gray-500">
          The patient you're looking for doesn't exist.
        </p>
        <div className="mt-6">
          <Link to="/patients" className="btn btn-primary">
            Back to Patients
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/patients"
            className="text-gray-400 hover:text-gray-600"
          >
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{patient.name}</h1>
            <p className="mt-1 text-sm text-gray-500">
              Patient ID: {patient._id.slice(-8)}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Link
            to={`/patients/${patient._id}/edit`}
            className="btn btn-secondary"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="btn btn-danger"
          >
            {deleting ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            ) : (
              <Trash2 className="h-4 w-4 mr-2" />
            )}
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Patient Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Basic Information</h3>
            </div>
            <div className="card-content">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Full Name</label>
                    <p className="mt-1 text-sm text-gray-900">{patient.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Email</label>
                    <div className="mt-1 flex items-center">
                      <Mail className="h-4 w-4 text-gray-400 mr-2" />
                      <p className="text-sm text-gray-900">{patient.email}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Phone</label>
                    <div className="mt-1 flex items-center">
                      <Phone className="h-4 w-4 text-gray-400 mr-2" />
                      <p className="text-sm text-gray-900">{formatPhoneNumber(patient.phone)}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                    <div className="mt-1 flex items-center">
                      <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                      <p className="text-sm text-gray-900">{formatDate(patient.dateOfBirth)}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Age</label>
                    <p className="mt-1 text-sm text-gray-900">{calculateAge(patient.dateOfBirth)} years old</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Gender</label>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {patient.gender}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Address Information</h3>
            </div>
            <div className="card-content">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-900">{patient.address.street}</p>
                  <p className="text-sm text-gray-900">
                    {patient.address.city}, {patient.address.state} {patient.address.zipCode}
                  </p>
                  <p className="text-sm text-gray-500">{patient.address.country}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Emergency Contact</h3>
            </div>
            <div className="card-content">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-red-400 mr-3 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{patient.emergencyContact.name}</p>
                  <p className="text-sm text-gray-500">{patient.emergencyContact.relationship}</p>
                  <p className="text-sm text-gray-900">{formatPhoneNumber(patient.emergencyContact.phone)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Medical History */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Medical History</h3>
            </div>
            <div className="card-content">
              {patient.medicalHistory.length === 0 ? (
                <p className="text-sm text-gray-500">No medical history recorded</p>
              ) : (
                <div className="space-y-4">
                  {patient.medicalHistory.map((condition, index) => (
                    <div key={index} className="border-l-4 border-blue-400 pl-4">
                      <h4 className="text-sm font-medium text-gray-900">{condition.condition}</h4>
                      {condition.diagnosedDate && (
                        <p className="text-sm text-gray-500">
                          Diagnosed: {formatDate(condition.diagnosedDate)}
                        </p>
                      )}
                      {condition.notes && (
                        <p className="text-sm text-gray-600 mt-1">{condition.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Assigned Doctors */}
        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <div className="flex items-center justify-between">
                <h3 className="card-title">Assigned Doctors</h3>
                <Link
                  to="/mappings/new"
                  state={{ patientId: patient._id }}
                  className="btn btn-primary btn-sm"
                >
                  Assign Doctor
                </Link>
              </div>
            </div>
            <div className="card-content">
              {mappings.length === 0 ? (
                <p className="text-sm text-gray-500">No doctors assigned</p>
              ) : (
                <div className="space-y-3">
                  {mappings.map((mapping) => (
                    <div key={mapping._id} className="border rounded-lg p-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">
                            {mapping.doctor.name}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {mapping.doctor.specialization}
                          </p>
                          <p className="text-xs text-gray-400">
                            Assigned: {formatDate(mapping.assignedDate)}
                          </p>
                        </div>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          mapping.status === 'active' 
                            ? 'bg-green-100 text-green-800'
                            : mapping.status === 'inactive'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {mapping.status}
                        </span>
                      </div>
                      {mapping.notes && (
                        <p className="text-xs text-gray-600 mt-2">{mapping.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Patient Stats */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Patient Statistics</h3>
            </div>
            <div className="card-content">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Created</span>
                  <span className="text-sm text-gray-900">{formatDate(patient.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Last Updated</span>
                  <span className="text-sm text-gray-900">{formatDate(patient.updatedAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Assigned Doctors</span>
                  <span className="text-sm text-gray-900">{mappings.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Medical Conditions</span>
                  <span className="text-sm text-gray-900">{patient.medicalHistory.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
