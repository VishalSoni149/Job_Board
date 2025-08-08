# Job Board App - Setup Guide

This guide will help you set up and run the Job Board application locally.

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- Git

## Quick Start

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd job-board-app
```

### 2. Backend Setup

Navigate to the server directory:
```bash
cd server
```

Install dependencies:
```bash
npm install
```

Create environment file:
```bash
# Copy the example environment file
cp env.example .env
```

Edit `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/job-board
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
```

**Note:** If you're using MongoDB Atlas, replace the MONGODB_URI with your connection string.

### 3. Frontend Setup

Navigate to the client directory:
```bash
cd ../client
```

Install dependencies:
```bash
npm install
```

### 4. Database Setup

Navigate back to server directory:
```bash
cd ../server
```

Seed the database with sample data:
```bash
npm run seed
```

This will create:
- Admin user: `admin@jobboard.com` / `admin123`
- 8 sample job listings

### 5. Start the Application

#### Start Backend (Terminal 1)
```bash
cd server
npm run dev
```

The server will run on `http://localhost:5000`

#### Start Frontend (Terminal 2)
```bash
cd client
npm start
```

The frontend will run on `http://localhost:3000`

## Features Available

### Public Features
- Browse job listings
- Search and filter jobs
- View job details
- Apply for jobs with resume upload

### Admin Features
- Login: `admin@jobboard.com` / `admin123`
- Dashboard with statistics
- Manage job listings (CRUD)
- Review and manage applications
- Update application status

## API Endpoints

### Public Endpoints
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get specific job
- `POST /api/applications/:jobId` - Submit application

### Admin Endpoints (Require Authentication)
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Register new admin
- `GET /api/auth/me` - Get current user
- `POST /api/jobs` - Create job
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job
- `GET /api/applications` - Get all applications
- `PUT /api/applications/:id/status` - Update application status

## File Structure

```
job-board-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # React context
│   │   ├── pages/          # Page components
│   │   └── App.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── uploads/           # File uploads
│   ├── seedData.js        # Database seeder
│   └── server.js
└── README.md
```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running locally
   - Check your connection string in `.env`
   - For Atlas, ensure your IP is whitelisted

2. **Port Already in Use**
   - Change the PORT in `.env` file
   - Kill processes using the port: `lsof -ti:5000 | xargs kill -9`

3. **CORS Issues**
   - The backend is configured to allow requests from `http://localhost:3000`
   - Check that both frontend and backend are running

4. **File Upload Issues**
   - Ensure the `uploads/` directory exists in the server folder
   - Check file size limits (5MB max)
   - Supported formats: PDF, DOC, DOCX, TXT

### Development Tips

1. **Hot Reload**: Both frontend and backend support hot reloading
2. **Database Reset**: Run `npm run seed` to reset and populate the database
3. **Environment Variables**: Always use `.env` file for sensitive data
4. **Logs**: Check console logs for debugging information

## Deployment

### Backend Deployment
1. Set up MongoDB Atlas or cloud MongoDB instance
2. Deploy to Heroku, Railway, or similar platforms
3. Set environment variables in your hosting platform
4. Ensure the `uploads/` directory is writable

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy to Vercel, Netlify, or similar platforms
3. Update API base URL to your production backend URL

## Support

If you encounter any issues:
1. Check the console logs for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB is running and accessible
4. Check that all environment variables are set correctly

## License

This project is licensed under the MIT License. 