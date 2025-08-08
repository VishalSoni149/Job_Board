import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { 
  Briefcase, 
  Users, 
  FileText, 
  TrendingUp, 
  Plus, 
  Eye, 
  Loader2,
  Calendar,
  MapPin,
  Building
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentJobs, setRecentJobs] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [jobsResponse, applicationsResponse, jobStatsResponse, applicationStatsResponse] = await Promise.all([
        axios.get('/api/jobs'),
        axios.get('/api/applications'),
        axios.get('/api/jobs/stats/overview'),
        axios.get('/api/applications/stats')
      ]);

      setRecentJobs(jobsResponse.data.slice(0, 5));
      setRecentApplications(applicationsResponse.data.slice(0, 5));
      setStats({
        jobs: jobStatsResponse.data,
        applications: applicationStatsResponse.data
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin text-primary-600" />
          <span className="text-gray-600">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your job board and applications</p>
        </div>
        <Link to="/admin/jobs" className="btn btn-primary">
          <Plus className="h-4 w-4 mr-2" />
          Add New Job
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Briefcase className="h-6 w-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Jobs</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.jobs?.totalJobs || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Jobs</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.jobs?.activeJobs || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Applications</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.applications?.totalApplications || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Users className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Reviews</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.applications?.applicationsByStatus?.find(s => s._id === 'pending')?.count || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/admin/jobs" className="card hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Manage Jobs</h3>
              <p className="text-gray-600">Add, edit, or remove job listings</p>
            </div>
            <Briefcase className="h-8 w-8 text-primary-600" />
          </div>
        </Link>

        <Link to="/admin/applications" className="card hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">View Applications</h3>
              <p className="text-gray-600">Review and manage job applications</p>
            </div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
        </Link>

        <Link to="/" className="card hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">View Job Board</h3>
              <p className="text-gray-600">See how your job board looks to users</p>
            </div>
            <Eye className="h-8 w-8 text-green-600" />
          </div>
        </Link>
      </div>

      {/* Recent Jobs */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Recent Job Listings</h2>
          <Link to="/admin/jobs" className="text-primary-600 hover:text-primary-700 text-sm">
            View all jobs
          </Link>
        </div>
        <div className="space-y-4">
          {recentJobs.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No jobs posted yet</p>
          ) : (
            recentJobs.map((job) => (
              <div key={job._id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{job.title}</h3>
                  <div className="flex items-center text-sm text-gray-600 mt-1">
                    <Building className="h-4 w-4 mr-1" />
                    <span>{job.company}</span>
                    <span className="mx-2">•</span>
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{job.location}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`badge ${job.isActive ? 'badge-success' : 'badge-secondary'}`}>
                    {job.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <Link to={`/admin/jobs`} className="text-primary-600 hover:text-primary-700">
                    <Eye className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Recent Applications */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Recent Applications</h2>
          <Link to="/admin/applications" className="text-primary-600 hover:text-primary-700 text-sm">
            View all applications
          </Link>
        </div>
        <div className="space-y-4">
          {recentApplications.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No applications received yet</p>
          ) : (
            recentApplications.map((application) => (
              <div key={application._id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{application.name}</h3>
                  <p className="text-sm text-gray-600">{application.email}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Applied for: {application.jobId?.title || 'Unknown Job'}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`badge ${
                    application.status === 'pending' ? 'badge-warning' :
                    application.status === 'accepted' ? 'badge-success' :
                    application.status === 'rejected' ? 'badge-danger' :
                    'badge-secondary'
                  }`}>
                    {application.status}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(application.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 