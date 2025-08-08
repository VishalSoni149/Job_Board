import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Eye, 
  Trash2, 
  Loader2,
  Search,
  Filter,
  Download,
  ExternalLink
} from 'lucide-react';

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedApplication, setSelectedApplication] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await axios.get('/api/applications');
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (applicationId, newStatus) => {
    try {
      await axios.put(`/api/applications/${applicationId}/status`, {
        status: newStatus
      });
      fetchApplications();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async (applicationId) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await axios.delete(`/api/applications/${applicationId}`);
        fetchApplications();
      } catch (error) {
        console.error('Error deleting application:', error);
      }
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesSearch = 
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.jobId?.title?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = !statusFilter || app.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending': return 'badge-warning';
      case 'reviewed': return 'badge-secondary';
      case 'accepted': return 'badge-success';
      case 'rejected': return 'badge-danger';
      default: return 'badge-secondary';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin text-primary-600" />
          <span className="text-gray-600">Loading applications...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Applications</h1>
        <p className="text-gray-600">Review and manage job applications</p>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search applications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="reviewed">Reviewed</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div className="text-sm text-gray-600 flex items-center">
            {filteredApplications.length} applications found
          </div>
        </div>
      </div>

      {/* Applications List */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">All Applications</h2>
        <div className="space-y-4">
          {filteredApplications.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No applications found</p>
          ) : (
            filteredApplications.map((application) => (
              <div key={application._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-gray-900">{application.name}</h3>
                    <p className="text-sm text-gray-600">{application.email}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`badge ${getStatusBadgeClass(application.status)}`}>
                      {application.status}
                    </span>
                    <button
                      onClick={() => setSelectedApplication(application)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(application._id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">
                      <span className="font-medium">Applied for:</span> {application.jobId?.title || 'Unknown Job'}
                    </p>
                    <p className="text-gray-600">
                      <span className="font-medium">Company:</span> {application.jobId?.company || 'Unknown'}
                    </p>
                    {application.phone && (
                      <p className="text-gray-600">
                        <span className="font-medium">Phone:</span> {application.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-gray-600">
                      <span className="font-medium">Applied:</span> {new Date(application.createdAt).toLocaleDateString()}
                    </p>
                    {application.resumeUrl && (
                      <a
                        href={application.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700 flex items-center"
                      >
                        <Download className="h-4 w-4 mr-1" />
                        View Resume
                      </a>
                    )}
                  </div>
                </div>

                {/* Status Update */}
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-700">Update Status:</span>
                    <select
                      value={application.status}
                      onChange={(e) => handleStatusUpdate(application._id, e.target.value)}
                      className="text-sm border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="accepted">Accepted</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Application Detail Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Application Details</h2>
                <button
                  onClick={() => setSelectedApplication(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900">Personal Information</h3>
                  <p><span className="font-medium">Name:</span> {selectedApplication.name}</p>
                  <p><span className="font-medium">Email:</span> {selectedApplication.email}</p>
                  {selectedApplication.phone && (
                    <p><span className="font-medium">Phone:</span> {selectedApplication.phone}</p>
                  )}
                </div>

                <div>
                  <h3 className="font-medium text-gray-900">Job Information</h3>
                  <p><span className="font-medium">Position:</span> {selectedApplication.jobId?.title}</p>
                  <p><span className="font-medium">Company:</span> {selectedApplication.jobId?.company}</p>
                  <p><span className="font-medium">Location:</span> {selectedApplication.jobId?.location}</p>
                </div>

                {selectedApplication.linkedin && (
                  <div>
                    <h3 className="font-medium text-gray-900">LinkedIn</h3>
                    <a
                      href={selectedApplication.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 flex items-center"
                    >
                      <ExternalLink className="h-4 w-4 mr-1" />
                      View Profile
                    </a>
                  </div>
                )}

                {selectedApplication.portfolio && (
                  <div>
                    <h3 className="font-medium text-gray-900">Portfolio</h3>
                    <a
                      href={selectedApplication.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 flex items-center"
                    >
                      <ExternalLink className="h-4 w-4 mr-1" />
                      View Portfolio
                    </a>
                  </div>
                )}

                {selectedApplication.resumeUrl && (
                  <div>
                    <h3 className="font-medium text-gray-900">Resume</h3>
                    <a
                      href={selectedApplication.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 flex items-center"
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Download Resume
                    </a>
                  </div>
                )}

                {selectedApplication.coverLetter && (
                  <div>
                    <h3 className="font-medium text-gray-900">Cover Letter</h3>
                    <div className="bg-gray-50 p-3 rounded text-sm">
                      {selectedApplication.coverLetter}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="font-medium text-gray-900">Application Status</h3>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className={`badge ${getStatusBadgeClass(selectedApplication.status)}`}>
                      {selectedApplication.status}
                    </span>
                    <select
                      value={selectedApplication.status}
                      onChange={(e) => {
                        handleStatusUpdate(selectedApplication._id, e.target.value);
                        setSelectedApplication({
                          ...selectedApplication,
                          status: e.target.value
                        });
                      }}
                      className="text-sm border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="accepted">Accepted</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setSelectedApplication(null)}
                  className="btn btn-secondary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminApplications; 