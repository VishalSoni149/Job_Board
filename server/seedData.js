const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Job = require('./models/Job');
require('dotenv').config();

const sampleJobs = [
  {
    title: 'Senior React Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    description: 'We are looking for a talented Senior React Developer to join our dynamic team. You will be responsible for building scalable web applications and mentoring junior developers.',
    requirements: ['React', 'JavaScript', 'TypeScript', 'Node.js', '5+ years experience'],
    salary: '$120,000 - $150,000',
    type: 'Full-time',
    experience: 'Senior Level',
    isActive: true
  },
  {
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    description: 'Join our fast-growing startup as a Frontend Developer. You will work on cutting-edge web applications and have the opportunity to make a significant impact.',
    requirements: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js'],
    salary: '$80,000 - $100,000',
    type: 'Full-time',
    experience: 'Mid Level',
    isActive: true
  },
  {
    title: 'Full Stack Developer',
    company: 'Digital Solutions Ltd.',
    location: 'New York, NY',
    description: 'We are seeking a Full Stack Developer to help us build robust web applications. You will work with modern technologies and collaborate with cross-functional teams.',
    requirements: ['JavaScript', 'Python', 'React', 'Django', 'PostgreSQL'],
    salary: '$90,000 - $120,000',
    type: 'Full-time',
    experience: 'Mid Level',
    isActive: true
  },
  {
    title: 'UI/UX Designer',
    company: 'Creative Agency',
    location: 'London, UK',
    description: 'Join our creative team as a UI/UX Designer. You will create beautiful and functional user interfaces for web and mobile applications.',
    requirements: ['Figma', 'Adobe Creative Suite', 'User Research', 'Prototyping'],
    salary: '£45,000 - £60,000',
    type: 'Full-time',
    experience: 'Mid Level',
    isActive: true
  },
  {
    title: 'DevOps Engineer',
    company: 'CloudTech Solutions',
    location: 'Austin, TX',
    description: 'We are looking for a DevOps Engineer to help us build and maintain our cloud infrastructure. You will work with AWS, Docker, and Kubernetes.',
    requirements: ['AWS', 'Docker', 'Kubernetes', 'Linux', 'CI/CD'],
    salary: '$100,000 - $130,000',
    type: 'Full-time',
    experience: 'Senior Level',
    isActive: true
  },
  {
    title: 'Data Scientist',
    company: 'Analytics Pro',
    location: 'Boston, MA',
    description: 'Join our data science team to build machine learning models and analyze complex datasets. You will work on exciting projects that drive business decisions.',
    requirements: ['Python', 'R', 'Machine Learning', 'Statistics', 'SQL'],
    salary: '$110,000 - $140,000',
    type: 'Full-time',
    experience: 'Senior Level',
    isActive: true
  },
  {
    title: 'Product Manager',
    company: 'Innovation Labs',
    location: 'Seattle, WA',
    description: 'We are seeking a Product Manager to lead product development initiatives. You will work closely with engineering, design, and business teams.',
    requirements: ['Product Strategy', 'Agile', 'User Research', 'Analytics'],
    salary: '$120,000 - $160,000',
    type: 'Full-time',
    experience: 'Senior Level',
    isActive: true
  },
  {
    title: 'Mobile App Developer',
    company: 'AppWorks',
    location: 'Toronto, Canada',
    description: 'Join our mobile development team to build iOS and Android applications. You will work with React Native and native mobile technologies.',
    requirements: ['React Native', 'JavaScript', 'iOS', 'Android', 'Mobile Development'],
    salary: 'CAD 80,000 - 110,000',
    type: 'Full-time',
    experience: 'Mid Level',
    isActive: true
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/job-board');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Job.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@jobboard.com',
      password: hashedPassword,
      role: 'admin'
    });
    await adminUser.save();
    console.log('Created admin user: admin@jobboard.com / admin123');

    // Create sample jobs
    for (const jobData of sampleJobs) {
      const job = new Job(jobData);
      await job.save();
    }
    console.log(`Created ${sampleJobs.length} sample jobs`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase(); 