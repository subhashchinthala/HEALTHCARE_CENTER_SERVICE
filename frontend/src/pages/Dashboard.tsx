import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Stethoscope, 
  UserCheck
} from 'lucide-react';
import { patientsAPI, doctorsAPI, mappingsAPI } from '../services/api';
import { Patient, Doctor, PatientDoctorMapping } from '../types';
import { formatDate } from '../utils';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    mappings: 0,
    recentPatients: [] as Patient[],
    recentDoctors: [] as Doctor[],
    recentMappings: [] as PatientDoctorMapping[],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [patientsResponse, doctorsResponse, mappingsResponse] = await Promise.all([
          patientsAPI.getAll(1, 5),
          doctorsAPI.getAll(1, 5),
          mappingsAPI.getAll(1, 5),
        ]);

        setStats({
          patients: patientsResponse.count,
          doctors: doctorsResponse.count,
          mappings: mappingsResponse.count,
          recentPatients: patientsResponse.data,
          recentDoctors: doctorsResponse.data,
          recentMappings: mappingsResponse.data,
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const quickActions = [
    {
      name: 'Add Patient',
      href: '/patients/new',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      name: 'Add Doctor',
      href: '/doctors/new',
      icon: Stethoscope,
      color: 'bg-green-500',
    },
    {
      name: 'Create Mapping',
      href: '/mappings/new',
      icon: UserCheck,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome to your healthcare management system
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Patients
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats.patients}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Stethoscope className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Doctors
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats.doctors}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <UserCheck className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Active Mappings
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats.mappings}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Quick Actions</h3>
          <p className="card-description">
            Common tasks you can perform
          </p>
        </div>
        <div className="card-content">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.name}
                  to={action.href}
                  className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary-500 rounded-lg border border-gray-200 hover:border-gray-300"
                >
                  <div>
                    <span className={`rounded-lg inline-flex p-3 ${action.color} text-white`}>
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-lg font-medium text-gray-900">
                      {action.name}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      Click to {action.name.toLowerCase()}
                    </p>
                  </div>
                  <span
                    className="absolute inset-0 rounded-lg"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Patients */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Patients</h3>
            <p className="card-description">
              Latest patients added to the system
            </p>
          </div>
          <div className="card-content">
            <div className="flow-root">
              <ul className="-my-5 divide-y divide-gray-200">
                {stats.recentPatients.length === 0 ? (
                  <li className="py-4">
                    <p className="text-sm text-gray-500">No patients found</p>
                  </li>
                ) : (
                  stats.recentPatients.map((patient) => (
                    <li key={patient._id} className="py-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                            <Users className="h-4 w-4 text-blue-600" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {patient.name}
                          </p>
                          <p className="text-sm text-gray-500 truncate">
                            {patient.email}
                          </p>
                        </div>
                        <div className="flex-shrink-0 text-sm text-gray-500">
                          {formatDate(patient.createdAt)}
                        </div>
                      </div>
                    </li>
                  ))
                )}
              </ul>
            </div>
            <div className="card-footer">
              <Link
                to="/patients"
                className="btn btn-secondary btn-sm"
              >
                View all patients
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Doctors */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Doctors</h3>
            <p className="card-description">
              Latest doctors added to the system
            </p>
          </div>
          <div className="card-content">
            <div className="flow-root">
              <ul className="-my-5 divide-y divide-gray-200">
                {stats.recentDoctors.length === 0 ? (
                  <li className="py-4">
                    <p className="text-sm text-gray-500">No doctors found</p>
                  </li>
                ) : (
                  stats.recentDoctors.map((doctor) => (
                    <li key={doctor._id} className="py-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                            <Stethoscope className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {doctor.name}
                          </p>
                          <p className="text-sm text-gray-500 truncate">
                            {doctor.specialization}
                          </p>
                        </div>
                        <div className="flex-shrink-0 text-sm text-gray-500">
                          {formatDate(doctor.createdAt)}
                        </div>
                      </div>
                    </li>
                  ))
                )}
              </ul>
            </div>
            <div className="card-footer">
              <Link
                to="/doctors"
                className="btn btn-secondary btn-sm"
              >
                View all doctors
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
