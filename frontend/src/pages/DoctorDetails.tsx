import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Phone, 
  Mail, 
  Stethoscope,
  Clock,
  DollarSign,
  GraduationCap,
  Building
} from 'lucide-react';
import { doctorsAPI } from '../services/api';
import { Doctor } from '../types';
import { formatDate, formatCurrency } from '../utils';
import toast from 'react-hot-toast';

export const DoctorDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchDoctor = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const response = await doctorsAPI.getById(id);
        if (response.success && response.data) {
          setDoctor(response.data);
        }
      } catch (error) {
        console.error('Error fetching doctor details:', error);
        toast.error('Failed to fetch doctor details');
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  const handleDelete = async () => {
    if (!id || !window.confirm('Are you sure you want to delete this doctor? This action cannot be undone.')) {
      return;
    }

    try {
      setDeleting(true);
      await doctorsAPI.delete(id);
      toast.success('Doctor deleted successfully');
      window.location.href = '/doctors';
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to delete doctor';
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

  if (!doctor) {
    return (
      <div className="text-center py-12">
        <Stethoscope className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Doctor not found</h3>
        <p className="mt-1 text-sm text-gray-500">
          The doctor you're looking for doesn't exist.
        </p>
        <div className="mt-6">
          <Link to="/doctors" className="btn btn-primary">
            Back to Doctors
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
            to="/doctors"
            className="text-gray-400 hover:text-gray-600"
          >
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{doctor.name}</h1>
            <p className="mt-1 text-sm text-gray-500">
              {doctor.specialization} • License: {doctor.licenseNumber}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Link
            to={`/doctors/${doctor._id}/edit`}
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
        {/* Doctor Information */}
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
                    <p className="mt-1 text-sm text-gray-900">{doctor.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Email</label>
                    <div className="mt-1 flex items-center">
                      <Mail className="h-4 w-4 text-gray-400 mr-2" />
                      <p className="text-sm text-gray-900">{doctor.email}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Phone</label>
                    <div className="mt-1 flex items-center">
                      <Phone className="h-4 w-4 text-gray-400 mr-2" />
                      <p className="text-sm text-gray-900">{doctor.phone}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Specialization</label>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {doctor.specialization}
                    </span>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Experience</label>
                    <p className="mt-1 text-sm text-gray-900">{doctor.experience} years</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Status</label>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      doctor.isActive 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {doctor.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Information */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Professional Information</h3>
            </div>
            <div className="card-content">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-gray-500">License Number</label>
                  <p className="mt-1 text-sm text-gray-900 font-mono">{doctor.licenseNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Consultation Fee</label>
                  <div className="mt-1 flex items-center">
                    <DollarSign className="h-4 w-4 text-gray-400 mr-1" />
                    <p className="text-sm text-gray-900">{formatCurrency(doctor.consultationFee)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Working Hours */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Working Hours</h3>
            </div>
            <div className="card-content">
              <div className="space-y-4">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-900">
                      {doctor.workingHours.start} - {doctor.workingHours.end}
                    </p>
                    <p className="text-sm text-gray-500">Daily working hours</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Available Days</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {doctor.availableDays.map((day) => (
                      <span
                        key={day}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hospital Information */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Hospital Information</h3>
            </div>
            <div className="card-content">
              <div className="flex items-start">
                <Building className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{doctor.hospital.name}</p>
                  <p className="text-sm text-gray-500">{doctor.hospital.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Qualifications */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Qualifications</h3>
            </div>
            <div className="card-content">
              {doctor.qualifications.length === 0 ? (
                <p className="text-sm text-gray-500">No qualifications recorded</p>
              ) : (
                <div className="space-y-4">
                  {doctor.qualifications.map((qualification, index) => (
                    <div key={index} className="flex items-start">
                      <GraduationCap className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">
                          {qualification.degree}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {qualification.institution} • {qualification.year}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Doctor Stats */}
        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Doctor Statistics</h3>
            </div>
            <div className="card-content">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Created</span>
                  <span className="text-sm text-gray-900">{formatDate(doctor.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Last Updated</span>
                  <span className="text-sm text-gray-900">{formatDate(doctor.updatedAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Experience</span>
                  <span className="text-sm text-gray-900">{doctor.experience} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Consultation Fee</span>
                  <span className="text-sm text-gray-900">{formatCurrency(doctor.consultationFee)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Available Days</span>
                  <span className="text-sm text-gray-900">{doctor.availableDays.length} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Qualifications</span>
                  <span className="text-sm text-gray-900">{doctor.qualifications.length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Quick Actions</h3>
            </div>
            <div className="card-content">
              <div className="space-y-2">
                <Link
                  to="/mappings/new"
                  state={{ doctorId: doctor._id }}
                  className="btn btn-primary btn-sm w-full"
                >
                  Assign to Patient
                </Link>
                <Link
                  to={`/doctors/${doctor._id}/edit`}
                  className="btn btn-secondary btn-sm w-full"
                >
                  Edit Doctor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
