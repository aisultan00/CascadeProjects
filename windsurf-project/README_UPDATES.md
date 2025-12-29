# EduPlatform - Learning Management System

A comprehensive full-stack learning management system built with MERN stack (MongoDB, Express, React, Node.js) with real-time chat, video progress tracking, testing, and analytics.

## Features

✅ **User Management**
- Student and Teacher roles
- Role-based access control
- Secure JWT authentication with refresh tokens

✅ **Course Management**
- Teachers can create, edit, and manage courses
- Multiple course modes (public, private, invite-only)
- Modules and lessons organization
- Category-based filtering

✅ **Video Learning**
- Video player with progress tracking
- Anti-skip functionality to ensure completion
- Real-time progress updates saved to database
- Watch time tracking

✅ **Assessment System**
- Create tests with multiple choice questions
- Automatic grading
- Score tracking and analytics
- Student submissions monitoring

✅ **Real-time Chat**
- WebSocket-based course chat
- JWT-authenticated connections
- Message timestamps and history
- Connection status indicator

✅ **Analytics & Statistics**
- Real-time statistics calculations
- Teacher dashboard: student count, ratings, performance metrics
- Student dashboard: progress tracking, test scores, learning streak
- Admin dashboard: platform-wide analytics

✅ **Production Ready**
- Security: Helmet, CORS, rate limiting, input sanitization
- Error handling and logging
- Database optimization with indexes
- API response standardization

## Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone and setup:**
```bash
cd windsurf-project
```

2. **Backend setup:**
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your settings
npm run seed  # Populate test data
npm start     # Start server on port 5000
```

3. **Frontend setup:**
```bash
cd client
npm install
npm run dev   # Start dev server on port 5173
```

### Environment Variables

**Server (.env):**
```
MONGODB_URI=mongodb://localhost:27017/eduplatform
JWT_ACCESS_SECRET=your-access-secret
JWT_REFRESH_SECRET=your-refresh-secret
CORS_ORIGIN=http://localhost:5173
PORT=5000
ENVIRONMENT=development
```

### Test Accounts

After running the seed script, use these accounts:

**Admin:**
- Email: admin@eduplatform.com
- Password: AdminPass123!

**Teachers:**
- john.anderson@eduplatform.com / TeacherPass123!
- sarah.johnson@eduplatform.com / TeacherPass123!
- mike.chen@eduplatform.com / TeacherPass123!

**Students:**
- student1@eduplatform.com / StudentPass123!
- student2@eduplatform.com / StudentPass123!
- ... (student1-20)

## Project Structure

```
windsurf-project/
├── server/
│   ├── models/          # MongoDB schemas
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── routes/          # API routes
│   ├── middlewares/     # Auth, validation, etc.
│   ├── jobs/            # Scheduled tasks
│   ├── utils/           # Helper functions
│   ├── config/          # Configuration
│   └── server.js        # Entry point
├── client/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API calls
│   │   ├── hooks/       # Custom React hooks
│   │   ├── store/       # Zustand state management
│   │   └── main.jsx     # Entry point
│   └── package.json
└── PRODUCTION_READINESS.md
```

## API Documentation

### Authentication
```
POST /api/auth/register       - Register new user
POST /api/auth/login          - Login user
POST /api/auth/refresh-token  - Refresh access token
POST /api/auth/logout         - Logout user
```

### Courses
```
POST   /api/courses           - Create course (teacher)
GET    /api/courses           - Get all courses
GET    /api/courses/:id       - Get course details
PUT    /api/courses/:id       - Update course (teacher)
DELETE /api/courses/:id       - Delete course (teacher)
```

### Video Progress
```
POST   /api/video-progress                      - Record progress
GET    /api/video-progress/lesson/:lessonId     - Get lesson progress
GET    /api/video-progress/course/:courseId     - Get course progress
GET    /api/video-progress/course/:courseId/completion - Get completion %
```

### Statistics
```
GET /api/statistics/teacher       - Teacher stats
GET /api/statistics/student       - Student stats
GET /api/statistics/platform      - Platform stats (admin)
GET /api/statistics/course/:id    - Course stats
```

### Tests
```
POST   /api/tests              - Create test (teacher)
GET    /api/tests/:id          - Get test
POST   /api/tests/:id/submit   - Submit test answers (student)
```

### Chat
```
WebSocket: ws://localhost:5000/chat/:courseId?token=JWT_TOKEN
```

## Key Components

### VideoProgress Model
Tracks detailed video viewing progress for each student including:
- Progress percentage (0-100%)
- Total seconds watched
- Completion status
- Timestamps

### Statistics Service
Calculates real-time statistics including:
- Student count per course
- Average ratings and reviews
- Course performance metrics
- Learning streaks
- At-risk student identification

### Enhanced Chat
- JWT-authenticated WebSocket connections
- Auto-scrolling message history
- Connection status indicator
- Real-time message delivery

## Testing

### Run Test Scenarios
1. See `PRODUCTION_READINESS.md` for detailed test scenarios
2. Use test accounts provided in seed data
3. Follow step-by-step testing guide for each feature

### Example Test Flow
1. Login as teacher
2. Create a course with modules and lessons
3. Add a video to a lesson
4. Create a test with questions
5. Logout and login as student
6. Enroll in course
7. Watch video (progress tracked)
8. Take test
9. Check teacher dashboard for statistics

## Security Features

- **Authentication**: JWT with access/refresh tokens
- **Authorization**: Role-based access control
- **Input Validation**: Express-validator on all inputs
- **Sanitization**: XSS protection
- **Rate Limiting**: 5 requests/15 minutes on auth
- **Headers**: Helmet.js for HTTP security
- **Password**: Bcrypt with salt rounds = 10
- **CORS**: Whitelist configured origins

## Performance Optimizations

- Database indexes on frequently queried fields
- Aggregation pipelines for statistics
- Lazy loading on frontend
- Memoized React components
- Pagination on list endpoints
- Skeleton loaders for UX
- Toast notifications (lightweight)

## Troubleshooting

**MongoDB connection error:**
```bash
# Ensure MongoDB is running
mongod

# Or check connection string in .env
```

**CORS errors:**
- Verify CORS_ORIGIN in .env matches your frontend URL

**Video progress not saving:**
- Check browser console for network errors
- Verify student is enrolled in course
- Check backend is receiving POST requests

**Chat not connecting:**
- Verify WebSocket URL is correct
- Check JWT token is valid
- Ensure backend is running

## Project Status

### Completed ✅
- User authentication and authorization
- Course creation and management
- Video progress tracking
- Test creation and grading
- Real-time chat
- Real statistics calculations
- Comprehensive seed data
- Security hardening
- API documentation
- Production deployment guide

### Future Enhancements
- File upload system
- Payment gateway integration
- Email notifications
- Discussion forums
- Certificates
- Advanced gamification
- Mobile app

## Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## Deployment

See `PRODUCTION_READINESS.md` for detailed deployment instructions and checklist.

## License

MIT

## Support

For issues or questions, please refer to `PRODUCTION_READINESS.md` for troubleshooting guide.

---

**Last Updated:** November 27, 2025  
**Version:** 1.0.0  
**Status:** Production Ready ✅
