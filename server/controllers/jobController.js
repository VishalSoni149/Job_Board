const Job = require('../models/Job');
const fs = require('fs');
const path = require('path');

// Temporary data file path
const dataFilePath = path.join(__dirname, '../data/jobs.json');

// Ensure data directory exists
const dataDir = path.dirname(dataFilePath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize with sample data if file doesn't exist
if (!fs.existsSync(dataFilePath)) {
  const sampleJobs = [
    {
      _id: '1',
      title: 'Senior React Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      description: 'We are looking for a talented Senior React Developer to join our dynamic team. You will be responsible for building scalable web applications and mentoring junior developers.',
      requirements: ['React', 'JavaScript', 'TypeScript', 'Node.js', '5+ years experience'],
      salary: '$120,000 - $150,000',
      type: 'Full-time',
      experience: 'Senior Level',
      isActive: true,
      createdAt: new Date()
    },
    {
      _id: '2',
      title: 'Frontend Developer',
      company: 'StartupXYZ',
      location: 'Remote',
      description: 'Join our fast-growing startup as a Frontend Developer. You will work on cutting-edge web applications and have the opportunity to make a significant impact.',
      requirements: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js'],
      salary: '$80,000 - $100,000',
      type: 'Full-time',
      experience: 'Mid Level',
      isActive: true,
      createdAt: new Date()
    },
    {
      _id: '3',
      title: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      location: 'New York, NY',
      description: 'We are seeking a Full Stack Developer to help us build robust web applications. You will work with modern technologies and collaborate with cross-functional teams.',
      requirements: ['JavaScript', 'Python', 'React', 'Django', 'PostgreSQL'],
      salary: '$90,000 - $120,000',
      type: 'Full-time',
      experience: 'Mid Level',
      isActive: true,
      createdAt: new Date()
    }
  ];
  fs.writeFileSync(dataFilePath, JSON.stringify(sampleJobs, null, 2));
}

// Helper functions for file operations
const readJobsFromFile = () => {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading jobs file:', error);
    return [];
  }
};

const writeJobsToFile = (jobs) => {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(jobs, null, 2));
  } catch (error) {
    console.error('Error writing jobs file:', error);
  }
};

// Get all jobs with search and filter
const getJobs = async (req, res) => {
  try {
    const { search, location, type, experience } = req.query;
    let jobs = readJobsFromFile().filter(job => job.isActive);

    // Search functionality
    if (search) {
      const searchLower = search.toLowerCase();
      jobs = jobs.filter(job => 
        job.title.toLowerCase().includes(searchLower) ||
        job.company.toLowerCase().includes(searchLower) ||
        job.description.toLowerCase().includes(searchLower)
      );
    }

    // Filter by location
    if (location) {
      jobs = jobs.filter(job => 
        job.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Filter by job type
    if (type) {
      jobs = jobs.filter(job => job.type === type);
    }

    // Filter by experience level
    if (experience) {
      jobs = jobs.filter(job => job.experience === experience);
    }

    // Sort by creation date (newest first)
    jobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(jobs);
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single job
const getJob = async (req, res) => {
  try {
    const jobs = readJobsFromFile();
    const job = jobs.find(job => job._id === req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    console.error('Get job error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create new job (Admin only)
const createJob = async (req, res) => {
  try {
    const { title, company, location, description, requirements, salary, type, experience } = req.body;
    const jobs = readJobsFromFile();
    
    const newJob = {
      _id: Date.now().toString(),
      title,
      company,
      location,
      description,
      requirements: requirements ? requirements.split(',').map(req => req.trim()) : [],
      salary,
      type,
      experience,
      isActive: true,
      createdAt: new Date()
    };

    jobs.push(newJob);
    writeJobsToFile(jobs);
    res.status(201).json(newJob);
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update job (Admin only)
const updateJob = async (req, res) => {
  try {
    const { title, company, location, description, requirements, salary, type, experience, isActive } = req.body;
    const jobs = readJobsFromFile();
    
    const jobIndex = jobs.findIndex(job => job._id === req.params.id);
    if (jobIndex === -1) {
      return res.status(404).json({ message: 'Job not found' });
    }

    jobs[jobIndex] = {
      ...jobs[jobIndex],
      title: title || jobs[jobIndex].title,
      company: company || jobs[jobIndex].company,
      location: location || jobs[jobIndex].location,
      description: description || jobs[jobIndex].description,
      requirements: requirements ? requirements.split(',').map(req => req.trim()) : jobs[jobIndex].requirements,
      salary: salary || jobs[jobIndex].salary,
      type: type || jobs[jobIndex].type,
      experience: experience || jobs[jobIndex].experience,
      isActive: isActive !== undefined ? isActive : jobs[jobIndex].isActive
    };

    writeJobsToFile(jobs);
    res.json(jobs[jobIndex]);
  } catch (error) {
    console.error('Update job error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete job (Admin only)
const deleteJob = async (req, res) => {
  try {
    const jobs = readJobsFromFile();
    const jobIndex = jobs.findIndex(job => job._id === req.params.id);
    
    if (jobIndex === -1) {
      return res.status(404).json({ message: 'Job not found' });
    }

    jobs.splice(jobIndex, 1);
    writeJobsToFile(jobs);
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error('Delete job error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get job statistics (Admin only)
const getJobStats = async (req, res) => {
  try {
    const jobs = readJobsFromFile();
    const totalJobs = jobs.length;
    const activeJobs = jobs.filter(job => job.isActive).length;
    
    // Group jobs by type
    const jobsByType = {};
    jobs.forEach(job => {
      jobsByType[job.type] = (jobsByType[job.type] || 0) + 1;
    });
    
    // Group jobs by experience
    const jobsByExperience = {};
    jobs.forEach(job => {
      jobsByExperience[job.experience] = (jobsByExperience[job.experience] || 0) + 1;
    });

    res.json({
      totalJobs,
      activeJobs,
      jobsByType: Object.entries(jobsByType).map(([type, count]) => ({ _id: type, count })),
      jobsByExperience: Object.entries(jobsByExperience).map(([experience, count]) => ({ _id: experience, count }))
    });
  } catch (error) {
    console.error('Get job stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  getJobStats
}; 