# EduPlatform - Quick Start Guide 🚀

## Prerequisites
- Node.js (v18+)
- MongoDB (local or cloud)
- npm or yarn

## Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Navigate to project root
cd /home/aisultan/CascadeProjects/windsurf-project

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

### 2. Environment Configuration

Create/Update `.env` file in the project root:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# MongoDB Connection
MONGO_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/?appName=Cluster0

# JWT Secrets (Use strong, unique keys in production)
JWT_ACCESS_SECRET=your_super_secret_jwt_access_key
JWT_REFRESH_SECRET=your_super_secret_jwt_refresh_key

# JWT Expiration
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

### 3. Start the Application

#### Option A: Separate Terminals

**Terminal 1 - Start Backend Server:**
```bash
cd server
npm start
# Server runs on http://localhost:5000
```

**Terminal 2 - Start Frontend Development Server:**
```bash
cd client
npm run dev
# Client runs on http://localhost:3000
```

#### Option B: Using Docker (if configured)

```bash
docker-compose up
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Documentation**: Check server routes in `/server/routes/`

---

## 🎯 Key Features

### For Students
- Browse and enroll in courses
- Watch video lessons
- Track learning progress
- Take tests and quizzes
- View performance analytics
- Connect with instructors

### For Teachers
- Create and manage courses
- Upload video content
- Create tests and assignments
- Track student progress
- View analytics and insights
- Manage course modules

### For Administrators
- Manage users and roles
- Monitor platform activity
- View system statistics
- Manage categories
- Handle reports and issues

---

## 📁 Project Structure

```
windsurf-project/
├── client/                          # React frontend
│   ├── src/
│   │   ├── pages/                  # Page components
│   │   ├── components/             # Reusable components
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── services/               # API services
│   │   ├── store/                  # Zustand stores
│   │   ├── assets/                 # SVG icons and assets
│   │   ├── layouts/                # Layout components
│   │   ├── utils/                  # Utility functions
│   │   ├── App.jsx                 # Main app component
│   │   ├── main.jsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
├── server/                          # Express backend
│   ├── routes/                     # API routes
│   ├── controllers/                # Route controllers
│   ├── models/                     # MongoDB models
│   ├── middlewares/                # Express middlewares
│   ├── services/                   # Business logic
│   ├── config/                     # Configuration files
│   ├── jobs/                       # Cron jobs
│   ├── utils/                      # Utility functions
│   ├── server.js                   # Main server file
│   ├── package.json
│   └── .env                        # Environment variables
│
├── docker-compose.yml              # Docker configuration
├── .env                            # Environment variables
└── README.md                       # Project documentation
```

---

## 🔐 Authentication Flow

1. **Registration**: User creates account with email and password
2. **Login**: User logs in with credentials
3. **JWT Tokens**: Access token (15m) + Refresh token (7d)
4. **Protected Routes**: Routes require valid JWT token
5. **Token Refresh**: Automatic refresh when access token expires
6. **Logout**: Clears tokens and redirects to login

---

## 📊 Database Models

### User
- Email, password (hashed)
- Name, profile information
- Role (student, teacher, admin)
- Enrollment history
- Progress tracking

### Course
- Title, description
- Category
- Teacher/Instructor
- Modules and lessons
- Students enrolled
- Reviews and ratings

### Module
- Title, description
- Order/sequence
- Lessons
- Course reference

### Lesson
- Title, content
- Video URL
- Duration
- Type (video, text, assignment, etc.)
- Module reference

### Test
- Title, questions
- Passing score
- Time limit
- Course/Lesson reference

---

## 🎨 Design System

### Colors
- **Primary**: Blue (#222.2 47.4% 11.2%)
- **Secondary**: Light Blue (#210 40% 96.1%)
- **Background**: White/Dark based on theme
- **Foreground**: Dark/Light based on theme
- **Muted**: Gray tones for secondary text

### Typography
- **Headings**: Bold, gradient text for emphasis
- **Body**: Regular weight, good contrast
- **Captions**: Smaller, muted color

### Components
- Cards with shadows and hover effects
- Buttons with gradients and animations
- Forms with proper validation
- Modals for important actions
- Notifications with toast messages

---

## 🧪 Testing

### Manual Testing Checklist

**Authentication**
- [ ] Register new account
- [ ] Login with credentials
- [ ] Logout functionality
- [ ] Protected routes redirect to login
- [ ] Token refresh on expiry

**Courses**
- [ ] Browse all courses
- [ ] Filter by category
- [ ] Search courses
- [ ] View course details
- [ ] Enroll in course
- [ ] View enrolled courses

**Learning**
- [ ] Watch video lessons
- [ ] Navigate between lessons
- [ ] Track progress
- [ ] Take tests
- [ ] Submit assignments

**Dashboard**
- [ ] View student dashboard
- [ ] View teacher dashboard
- [ ] Check statistics
- [ ] View activity history

**Responsive Design**
- [ ] Mobile view (< 640px)
- [ ] Tablet view (640px - 1024px)
- [ ] Desktop view (> 1024px)

---

## 🚀 Deployment

### Production Build

```bash
# Build frontend
cd client
npm run build

# Output: dist/ folder ready for deployment

# Start server in production
cd ../server
NODE_ENV=production npm start
```

### Deployment Platforms

**Frontend**: Netlify, Vercel, AWS S3 + CloudFront
**Backend**: Heroku, AWS EC2, DigitalOcean, Railway
**Database**: MongoDB Atlas, AWS DocumentDB

---

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh token

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create course (teacher)
- `PUT /api/courses/:id` - Update course (teacher)
- `DELETE /api/courses/:id` - Delete course (teacher)

### Enrollment
- `POST /api/courses/:courseId/enroll` - Enroll in course
- `GET /api/users/me/courses` - Get user's courses

### Lessons
- `GET /api/lessons` - Get all lessons
- `GET /api/lessons/:id` - Get lesson details
- `POST /api/lessons` - Create lesson (teacher)

### Tests
- `GET /api/tests/:id` - Get test details
- `POST /api/tests/:id/submit` - Submit test

### Users
- `GET /api/users/me` - Get current user
- `PUT /api/users/me` - Update profile
- `GET /api/users/:id` - Get user profile

---

## 🐛 Troubleshooting

### Issue: Port 3000 already in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Issue: MongoDB connection failed
- Check MongoDB URI in `.env`
- Ensure MongoDB service is running
- Verify network access in MongoDB Atlas

### Issue: CORS errors
- Check CORS_ORIGIN in `.env`
- Ensure frontend and backend URLs match
- Clear browser cache

### Issue: JWT token expired
- Token automatically refreshes
- If issues persist, clear localStorage and login again

---

## 📚 Documentation

- **Frontend**: See component comments and README in `/client`
- **Backend**: See route documentation in `/server/routes`
- **Database**: See model schemas in `/server/models`

---

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m 'Add your feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Open Pull Request

---

## 📞 Support

For issues or questions:
1. Check existing documentation
2. Review error messages carefully
3. Check browser console for errors
4. Check server logs for backend issues

---

## ✅ Verification Checklist

Before going live:
- [ ] All dependencies installed
- [ ] Environment variables configured
- [ ] Database connection working
- [ ] Frontend builds without errors
- [ ] Backend starts without errors
- [ ] Can register and login
- [ ] Can browse courses
- [ ] Can enroll in courses
- [ ] Can watch lessons
- [ ] Can take tests
- [ ] Responsive design works
- [ ] Dark mode works
- [ ] All routes accessible

---

**Status**: ✅ Ready for Development/Production
**Last Updated**: December 6, 2025
