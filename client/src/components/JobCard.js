import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Building, Clock, DollarSign } from 'lucide-react';

const JobCard = ({ job }) => {
  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            <Link 
              to={`/job/${job._id}`}
              className="hover:text-primary-600 transition-colors"
            >
              {job.title}
            </Link>
          </h3>
          <div className="flex items-center text-gray-600 mb-1">
            <Building className="h-4 w-4 mr-1" />
            <span>{job.company}</span>
          </div>
          <div className="flex items-center text-gray-600 mb-1">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{job.location}</span>
          </div>
        </div>
        <div className="flex flex-col items-end space-y-1">
          <span className="badge badge-primary">{job.type}</span>
          <span className="badge badge-secondary">{job.experience}</span>
        </div>
      </div>
      
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {job.description}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center text-gray-600 text-sm">
          <DollarSign className="h-4 w-4 mr-1" />
          <span>{job.salary || 'Salary not specified'}</span>
        </div>
        <div className="flex items-center text-gray-500 text-sm">
          <Clock className="h-4 w-4 mr-1" />
          <span>{new Date(job.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
      
      {job.requirements && job.requirements.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Requirements:</h4>
          <div className="flex flex-wrap gap-1">
            {job.requirements.slice(0, 3).map((req, index) => (
              <span key={index} className="badge badge-secondary text-xs">
                {req}
              </span>
            ))}
            {job.requirements.length > 3 && (
              <span className="text-xs text-gray-500">
                +{job.requirements.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <Link 
          to={`/apply/${job._id}`}
          className="btn btn-primary w-full text-center"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
};

export default JobCard; 