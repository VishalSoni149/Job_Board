const fs = require('fs');
const path = require('path');

// Temporary data file paths
const applicationsFilePath = path.join(__dirname, '../data/applications.json');
const jobsFilePath = path.join(__dirname, '../data/jobs.json');

// Ensure data directory exists
const dataDir = path.dirname(applicationsFilePath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize applications file if it doesn't exist
if (!fs.existsSync(applicationsFilePath)) {
  fs.writeFileSync(applicationsFilePath, JSON.stringify([], null, 2));
}

// Helper functions for file operations
const readApplicationsFromFile = () => {
  try {
    const data = fs.readFileSync(applicationsFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading applications file:', error);
    return [];
  }
};

const writeApplicationsToFile = (applications) => {
  try {
    fs.writeFileSync(applicationsFilePath, JSON.stringify(applications, null, 2));
  } catch (error) {
    console.error('Error writing applications file:', error);
  }
};

const readJobsFromFile = () => {
  try {
    const data = fs.readFileSync(jobsFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading jobs file:', error);
    return [];
  }
};

// Submit job application
const submitApplication = async (req, res) => {
  try {
    const { name, email, coverLetter, phone, linkedin, portfolio } = req.body;
    const { jobId } = req.params;
    const applications = readApplicationsFromFile();
    const jobs = readJobsFromFile();

    // Check if job exists
    const job = jobs.find(job => job._id === jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if job is active
    if (!job.isActive) {
      return res.status(400).json({ message: 'This job is no longer accepting applications' });
    }

    // Handle resume upload
    let resumeUrl = '';
    if (req.file) {
      resumeUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    } else if (req.body.resumeUrl) {
      resumeUrl = req.body.resumeUrl;
    } else {
      return res.status(400).json({ message: 'Resume is required' });
    }

    // Check if user already applied
    const existingApplication = applications.find(app => 
      app.jobId === jobId && app.email === email
    );

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    const application = {
      _id: Date.now().toString(),
      jobId,
      name,
      email,
      resumeUrl,
      coverLetter,
      phone,
      linkedin,
      portfolio,
      status: 'Pending',
      createdAt: new Date()
    };

    applications.push(application);
    writeApplicationsToFile(applications);

    res.status(201).json({
      message: 'Application submitted successfully',
      application
    });
  } catch (error) {
    console.error('Submit application error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all applications (Admin only)
const getApplications = async (req, res) => {
  try {
    const { status, jobId } = req.query;
    let applications = readApplicationsFromFile();
    const jobs = readJobsFromFile();

    // Filter by status
    if (status) {
      applications = applications.filter(app => app.status === status);
    }

    // Filter by jobId
    if (jobId) {
      applications = applications.filter(app => app.jobId === jobId);
    }

    // Populate job information
    applications = applications.map(app => {
      const job = jobs.find(job => job._id === app.jobId);
      return {
        ...app,
        jobId: job ? { _id: job._id, title: job.title, company: job.company } : null
      };
    });

    // Sort by creation date (newest first)
    applications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(applications);
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single application (Admin only)
const getApplication = async (req, res) => {
  try {
    const applications = readApplicationsFromFile();
    const jobs = readJobsFromFile();
    
    const application = applications.find(app => app._id === req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Populate job information
    const job = jobs.find(job => job._id === application.jobId);
    const applicationWithJob = {
      ...application,
      jobId: job ? {
        _id: job._id,
        title: job.title,
        company: job.company,
        location: job.location,
        description: job.description
      } : null
    };

    res.json(applicationWithJob);
  } catch (error) {
    console.error('Get application error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update application status (Admin only)
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;
    const applications = readApplicationsFromFile();
    
    const applicationIndex = applications.findIndex(app => app._id === id);
    if (applicationIndex === -1) {
      return res.status(404).json({ message: 'Application not found' });
    }

    applications[applicationIndex].status = status;
    writeApplicationsToFile(applications);

    res.json({
      message: 'Application status updated successfully',
      application: applications[applicationIndex]
    });
  } catch (error) {
    console.error('Update application status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete application (Admin only)
const deleteApplication = async (req, res) => {
  try {
    const applications = readApplicationsFromFile();
    const applicationIndex = applications.findIndex(app => app._id === req.params.id);
    
    if (applicationIndex === -1) {
      return res.status(404).json({ message: 'Application not found' });
    }

    applications.splice(applicationIndex, 1);
    writeApplicationsToFile(applications);
    
    res.json({ message: 'Application deleted successfully' });
  } catch (error) {
    console.error('Delete application error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get application statistics (Admin only)
const getApplicationStats = async (req, res) => {
  try {
    const applications = readApplicationsFromFile();
    const jobs = readJobsFromFile();
    
    const totalApplications = applications.length;
    
    // Group by status
    const applicationsByStatus = {};
    applications.forEach(app => {
      applicationsByStatus[app.status] = (applicationsByStatus[app.status] || 0) + 1;
    });
    
    // Group by job
    const applicationsByJob = {};
    applications.forEach(app => {
      const job = jobs.find(job => job._id === app.jobId);
      const jobTitle = job ? job.title : 'Unknown Job';
      applicationsByJob[jobTitle] = (applicationsByJob[jobTitle] || 0) + 1;
    });

    res.json({
      totalApplications,
      applicationsByStatus: Object.entries(applicationsByStatus).map(([status, count]) => ({ _id: status, count })),
      applicationsByJob: Object.entries(applicationsByJob)
        .map(([jobTitle, count]) => ({ _id: jobTitle, jobTitle, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10)
    });
  } catch (error) {
    console.error('Get application stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  submitApplication,
  getApplications,
  getApplication,
  updateApplicationStatus,
  deleteApplication,
  getApplicationStats
}; 