import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { patientsAPI } from '../services/api';
import { PatientFormData } from '../types';
import toast from 'react-hot-toast';

export const PatientForm: React.FC = () => {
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
  } = useForm<PatientFormData>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      gender: 'male',
      address: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'USA',
      },
      medicalHistory: [],
      emergencyContact: {
        name: '',
        relationship: '',
        phone: '',
      },
    },
  });

  const { fields: medicalHistoryFields, append: appendMedicalHistory, remove: removeMedicalHistory } = useFieldArray({
    control,
    name: 'medicalHistory',
  });

  useEffect(() => {
    if (isEdit && id) {
      const fetchPatient = async () => {
        try {
          setInitialLoading(true);
          const response = await patientsAPI.getById(id);
          if (response.success && response.data) {
            reset(response.data);
          }
        } catch (error) {
          console.error('Error fetching patient:', error);
          toast.error('Failed to fetch patient details');
          navigate('/patients');
        } finally {
          setInitialLoading(false);
        }
      };
      fetchPatient();
    }
  }, [id, isEdit, reset, navigate]);

  const onSubmit = async (data: PatientFormData) => {
    try {
      setLoading(true);
      
      if (isEdit && id) {
        await patientsAPI.update(id, data);
        toast.success('Patient updated successfully');
      } else {
        await patientsAPI.create(data);
        toast.success('Patient created successfully');
      }
      
      navigate('/patients');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to save patient';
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
          to="/patients"
          className="text-gray-400 hover:text-gray-600"
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Patient' : 'Add New Patient'}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {isEdit ? 'Update patient information' : 'Enter patient details'}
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
                  <label className="label">Date of Birth *</label>
                  <input
                    {...register('dateOfBirth', { required: 'Date of birth is required' })}
                    type="date"
                    className="input"
                  />
                  {errors.dateOfBirth && (
                    <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth.message}</p>
                  )}
                </div>

                <div>
                  <label className="label">Gender *</label>
                  <select
                    {...register('gender', { required: 'Gender is required' })}
                    className="input"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.gender && (
                    <p className="mt-1 text-sm text-red-600">{errors.gender.message}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Address Information</h3>
            </div>
            <div className="card-content space-y-4">
              <div>
                <label className="label">Street Address *</label>
                <input
                  {...register('address.street', { required: 'Street address is required' })}
                  className="input"
                  placeholder="Enter street address"
                />
                {errors.address?.street && (
                  <p className="mt-1 text-sm text-red-600">{errors.address.street.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">City *</label>
                  <input
                    {...register('address.city', { required: 'City is required' })}
                    className="input"
                    placeholder="Enter city"
                  />
                  {errors.address?.city && (
                    <p className="mt-1 text-sm text-red-600">{errors.address.city.message}</p>
                  )}
                </div>

                <div>
                  <label className="label">State *</label>
                  <input
                    {...register('address.state', { required: 'State is required' })}
                    className="input"
                    placeholder="Enter state"
                  />
                  {errors.address?.state && (
                    <p className="mt-1 text-sm text-red-600">{errors.address.state.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">ZIP Code *</label>
                  <input
                    {...register('address.zipCode', { required: 'ZIP code is required' })}
                    className="input"
                    placeholder="Enter ZIP code"
                  />
                  {errors.address?.zipCode && (
                    <p className="mt-1 text-sm text-red-600">{errors.address.zipCode.message}</p>
                  )}
                </div>

                <div>
                  <label className="label">Country</label>
                  <input
                    {...register('address.country')}
                    className="input"
                    placeholder="Enter country"
                  />
                </div>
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
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <div>
                <label className="label">Name *</label>
                <input
                  {...register('emergencyContact.name', { required: 'Emergency contact name is required' })}
                  className="input"
                  placeholder="Enter contact name"
                />
                {errors.emergencyContact?.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.emergencyContact.name.message}</p>
                )}
              </div>

              <div>
                <label className="label">Relationship *</label>
                <input
                  {...register('emergencyContact.relationship', { required: 'Relationship is required' })}
                  className="input"
                  placeholder="e.g., Spouse, Parent, Sibling"
                />
                {errors.emergencyContact?.relationship && (
                  <p className="mt-1 text-sm text-red-600">{errors.emergencyContact.relationship.message}</p>
                )}
              </div>

              <div>
                <label className="label">Phone Number *</label>
                <input
                  {...register('emergencyContact.phone', {
                    required: 'Emergency contact phone is required',
                    pattern: {
                      value: /^\+?[\d\s-()]+$/,
                      message: 'Invalid phone number',
                    },
                  })}
                  className="input"
                  placeholder="Enter phone number"
                />
                {errors.emergencyContact?.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.emergencyContact.phone.message}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Medical History */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center justify-between">
              <h3 className="card-title">Medical History</h3>
              <button
                type="button"
                onClick={() => appendMedicalHistory({ condition: '', diagnosedDate: '', notes: '' })}
                className="btn btn-secondary btn-sm"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Condition
              </button>
            </div>
          </div>
          <div className="card-content">
            {medicalHistoryFields.length === 0 ? (
              <p className="text-sm text-gray-500">No medical history recorded</p>
            ) : (
              <div className="space-y-4">
                {medicalHistoryFields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-1 gap-4 lg:grid-cols-4">
                    <div>
                      <label className="label">Condition</label>
                      <input
                        {...register(`medicalHistory.${index}.condition`)}
                        className="input"
                        placeholder="Enter condition"
                      />
                    </div>

                    <div>
                      <label className="label">Diagnosed Date</label>
                      <input
                        {...register(`medicalHistory.${index}.diagnosedDate`)}
                        type="date"
                        className="input"
                      />
                    </div>

                    <div>
                      <label className="label">Notes</label>
                      <input
                        {...register(`medicalHistory.${index}.notes`)}
                        className="input"
                        placeholder="Additional notes"
                      />
                    </div>

                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() => removeMedicalHistory(index)}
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
            to="/patients"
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
              isEdit ? 'Update Patient' : 'Create Patient'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
