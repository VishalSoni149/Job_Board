# 🚀 JobBoard - Modern Job Board Application

A full-stack job board application built with React and Node.js, featuring a modern UI, real-time search, and comprehensive admin panel. Perfect for companies looking to manage job postings and applications efficiently.

## ✨ Features

### 🎯 Job Seeker Features
- **Browse Jobs**: View all available job listings with detailed information
- **Advanced Search**: Filter jobs by keyword, location, job type, and experience level
- **Job Details**: Comprehensive job descriptions with requirements and salary information
- **Easy Application**: Simple application form with resume upload support
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### 🔧 Admin Features
- **Admin Dashboard**: Complete overview of jobs, applications, and statistics
- **Job Management**: Create, edit, delete, and manage job postings
- **Application Tracking**: Review and manage job applications with status updates
- **Analytics**: View detailed statistics about jobs and applications
- **User Management**: Secure admin authentication system

### 🛠 Technical Features
- **File-Based Storage**: No database setup required - uses JSON files for data persistence
- **JWT Authentication**: Secure admin login with token-based authentication
- **RESTful API**: Clean and well-structured API endpoints
- **Real-time Updates**: Instant updates across the application
- **Modern UI**: Beautiful interface built with TailwindCSS

## 🏗 Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **React Router v6** - Client-side routing
- **Context API** - State management
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **JWT** - JSON Web Token authentication
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing
- **bcryptjs** - Password hashing

### Storage
- **File-Based System** - JSON files for data persistence (no database required)
- **Automatic Setup** - Sample data created on first run

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/job-board-app.git
cd job-board-app
```

2. **Install backend dependencies**
```bash
cd server
npm install
```

3. **Install frontend dependencies**
```bash
cd ../client
npm install
```

4. **Start the backend server**
```bash
cd ../server
npm start
```
The server will run on `http://localhost:5000`

5. **Start the frontend application**
```bash
cd ../client
npm start
```
The application will run on `http://localhost:3000`

### Default Admin Credentials
- **Email**: `admin@jobboard.com`
- **Password**: `admin123`

## 📁 Project Structure

```
job-board-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # React context for state
│   │   ├── pages/          # Page components
│   │   └── App.js          # Main app component
│   ├── package.json
│   └── tailwind.config.js
├── server/                 # Node.js backend
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── models/             # Data models
│   ├── routes/             # API routes
│   ├── data/               # JSON data files
│   ├── uploads/            # File uploads
│   ├── package.json
│   └── server.js
└── README.md
```

## 🔌 API Endpoints

### Jobs
- `GET /api/jobs` - Get all jobs (with search/filter support)
- `GET /api/jobs/:id` - Get specific job
- `POST /api/jobs` - Create new job (Admin)
- `PUT /api/jobs/:id` - Update job (Admin)
- `DELETE /api/jobs/:id` - Delete job (Admin)

### Applications
- `POST /api/applications/:jobId` - Submit application
- `GET /api/applications` - Get all applications (Admin)
- `GET /api/applications/:id` - Get specific application (Admin)
- `PUT /api/applications/:id/status` - Update application status (Admin)

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Register new admin

## 🎨 Features in Detail

### Job Search & Filtering
- **Keyword Search**: Search by job title, company, or description
- **Location Filter**: Filter jobs by location
- **Job Type Filter**: Full-time, Part-time, Contract, etc.
- **Experience Level Filter**: Entry, Mid, Senior level
- **Real-time Results**: Instant search results as you type

### Admin Dashboard
- **Overview Statistics**: Total jobs, applications, and trends
- **Job Management**: Full CRUD operations for job postings
- **Application Management**: Review and update application statuses
- **Analytics**: Detailed charts and statistics
- **User Management**: Secure admin authentication

### Application System
- **Easy Application**: Simple form with resume upload
- **Status Tracking**: Track application status (Pending, Reviewed, Accepted, Rejected)
- **Duplicate Prevention**: Prevents multiple applications for the same job
- **File Upload**: Support for resume and portfolio links

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Cross-origin request protection
- **File Upload Security**: Secure file upload handling

## 📱 Responsive Design

The application is fully responsive and works perfectly on:
- 📱 Mobile devices
- 📱 Tablets
- 💻 Desktop computers
- 🖥 Large screens

## 🚀 Deployment

### Easy Deployment Options

**Option 1: Vercel + Railway**
- Frontend: Deploy to Vercel
- Backend: Deploy to Railway
- No database setup required

**Option 2: Netlify + Heroku**
- Frontend: Deploy to Netlify
- Backend: Deploy to Heroku
- Simple environment variable setup

**Option 3: Local Development**
- Perfect for development and testing
- No external dependencies

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with React and Node.js
- Styled with TailwindCSS
- Icons from Lucide React
- File-based storage for simplicity

## 📞 Support

If you have any questions or need help:
- Create an issue on GitHub
- Check the documentation
- Review the code comments

---

**Made with ❤️ for the developer community** 