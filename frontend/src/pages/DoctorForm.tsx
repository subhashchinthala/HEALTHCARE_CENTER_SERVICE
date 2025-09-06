import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { doctorsAPI } from '../services/api';
import { DoctorFormData, SPECIALIZATIONS, DAYS_OF_WEEK } from '../types';
import toast from 'react-hot-toast';

export const DoctorForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEdit);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<DoctorFormData>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      specialization: 'General Practice',
      licenseNumber: '',
      experience: 0,
      qualifications: [],
      workingHours: {
        start: '09:00',
        end: '17:00',
      },
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      consultationFee: 0,
      hospital: {
        name: '',
        address: '',
      },
      isActive: true,
    },
  });

  const { fields: qualificationFields, append: appendQualification, remove: removeQualification } = useFieldArray({
    control,
    name: 'qualifications',
  });

  useEffect(() => {
    if (isEdit && id) {
      const fetchDoctor = async () => {
        try {
          setInitialLoading(true);
          const response = await doctorsAPI.getById(id);
          if (response.success && response.data) {
            reset(response.data);
          }
        } catch (error) {
          console.error('Error fetching doctor:', error);
          toast.error('Failed to fetch doctor details');
          navigate('/doctors');
        } finally {
          setInitialLoading(false);
        }
      };
      fetchDoctor();
    }
  }, [id, isEdit, reset, navigate]);

  const onSubmit = async (data: DoctorFormData) => {
    try {
      setLoading(true);
      
      if (isEdit && id) {
        await doctorsAPI.update(id, data);
        toast.success('Doctor updated successfully');
      } else {
        await doctorsAPI.create(data);
        toast.success('Doctor created successfully');
      }
      
      navigate('/doctors');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to save doctor';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link
          to="/doctors"
          className="text-gray-400 hover:text-gray-600"
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Doctor' : 'Add New Doctor'}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {isEdit ? 'Update doctor information' : 'Enter doctor details'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Basic Information */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Basic Information</h3>
            </div>
            <div className="card-content space-y-4">
              <div>
                <label className="label">Full Name *</label>
                <input
                  {...register('name', { required: 'Name is required' })}
                  className="input"
                  placeholder="Enter full name"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="label">Email Address *</label>
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Invalid email address',
                    },
                  })}
                  type="email"
                  className="input"
                  placeholder="Enter email address"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="label">Phone Number *</label>
                <input
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^\+?[\d\s-()]+$/,
                      message: 'Invalid phone number',
                    },
                  })}
                  className="input"
                  placeholder="Enter phone number"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Specialization *</label>
                  <select
                    {...register('specialization', { required: 'Specialization is required' })}
                    className="input"
                  >
                    {SPECIALIZATIONS.map((spec) => (
                      <option key={spec} value={spec}>
                        {spec}
                      </option>
                    ))}
                  </select>
                  {errors.specialization && (
                    <p className="mt-1 text-sm text-red-600">{errors.specialization.message}</p>
                  )}
                </div>

                <div>
                  <label className="label">License Number *</label>
                  <input
                    {...register('licenseNumber', { required: 'License number is required' })}
                    className="input"
                    placeholder="Enter license number"
                  />
                  {errors.licenseNumber && (
                    <p className="mt-1 text-sm text-red-600">{errors.licenseNumber.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Years of Experience *</label>
                  <input
                    {...register('experience', {
                      required: 'Experience is required',
                      min: { value: 0, message: 'Experience cannot be negative' },
                    })}
                    type="number"
                    min="0"
                    className="input"
                    placeholder="0"
                  />
                  {errors.experience && (
                    <p className="mt-1 text-sm text-red-600">{errors.experience.message}</p>
                  )}
                </div>

                <div>
                  <label className="label">Consultation Fee *</label>
                  <input
                    {...register('consultationFee', {
                      required: 'Consultation fee is required',
                      min: { value: 0, message: 'Fee cannot be negative' },
                    })}
                    type="number"
                    min="0"
                    step="0.01"
                    className="input"
                    placeholder="0.00"
                  />
                  {errors.consultationFee && (
                    <p className="mt-1 text-sm text-red-600">{errors.consultationFee.message}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Working Hours & Availability */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Working Hours & Availability</h3>
            </div>
            <div className="card-content space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Start Time *</label>
                  <input
                    {...register('workingHours.start', { required: 'Start time is required' })}
                    type="time"
                    className="input"
                  />
                  {errors.workingHours?.start && (
                    <p className="mt-1 text-sm text-red-600">{errors.workingHours.start.message}</p>
                  )}
                </div>

                <div>
                  <label className="label">End Time *</label>
                  <input
                    {...register('workingHours.end', { required: 'End time is required' })}
                    type="time"
                    className="input"
                  />
                  {errors.workingHours?.end && (
                    <p className="mt-1 text-sm text-red-600">{errors.workingHours.end.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="label">Available Days *</label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {DAYS_OF_WEEK.map((day) => (
                    <label key={day} className="flex items-center">
                      <input
                        {...register('availableDays', { required: 'At least one day is required' })}
                        type="checkbox"
                        value={day}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">{day}</span>
                    </label>
                  ))}
                </div>
                {errors.availableDays && (
                  <p className="mt-1 text-sm text-red-600">{errors.availableDays.message}</p>
                )}
              </div>

              <div>
                <label className="flex items-center">
                  <input
                    {...register('isActive')}
                    type="checkbox"
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Active</span>
                </label>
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
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div>
                <label className="label">Hospital Name *</label>
                <input
                  {...register('hospital.name', { required: 'Hospital name is required' })}
                  className="input"
                  placeholder="Enter hospital name"
                />
                {errors.hospital?.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.hospital.name.message}</p>
                )}
              </div>

              <div>
                <label className="label">Hospital Address *</label>
                <input
                  {...register('hospital.address', { required: 'Hospital address is required' })}
                  className="input"
                  placeholder="Enter hospital address"
                />
                {errors.hospital?.address && (
                  <p className="mt-1 text-sm text-red-600">{errors.hospital.address.message}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Qualifications */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center justify-between">
              <h3 className="card-title">Qualifications</h3>
              <button
                type="button"
                onClick={() => appendQualification({ degree: '', institution: '', year: new Date().getFullYear() })}
                className="btn btn-secondary btn-sm"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Qualification
              </button>
            </div>
          </div>
          <div className="card-content">
            {qualificationFields.length === 0 ? (
              <p className="text-sm text-gray-500">No qualifications added</p>
            ) : (
              <div className="space-y-4">
                {qualificationFields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-1 gap-4 lg:grid-cols-4">
                    <div>
                      <label className="label">Degree</label>
                      <input
                        {...register(`qualifications.${index}.degree`)}
                        className="input"
                        placeholder="e.g., MD, PhD"
                      />
                    </div>

                    <div>
                      <label className="label">Institution</label>
                      <input
                        {...register(`qualifications.${index}.institution`)}
                        className="input"
                        placeholder="University name"
                      />
                    </div>

                    <div>
                      <label className="label">Year</label>
                      <input
                        {...register(`qualifications.${index}.year`)}
                        type="number"
                        min="1900"
                        max={new Date().getFullYear()}
                        className="input"
                        placeholder="2020"
                      />
                    </div>

                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() => removeQualification(index)}
                        className="btn btn-danger btn-sm"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-4">
          <Link
            to="/doctors"
            className="btn btn-secondary"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                {isEdit ? 'Updating...' : 'Creating...'}
              </div>
            ) : (
              isEdit ? 'Update Doctor' : 'Create Doctor'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
