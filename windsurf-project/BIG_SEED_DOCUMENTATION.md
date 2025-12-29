# Big Seed Data Documentation 🌱

## Overview

The `seed-big.js` file creates a comprehensive dataset for the EduPlatform with extensive sample data for testing, development, and demonstration purposes.

---

## 📊 Data Generated

### Categories (10)
- Web Development
- Data Science
- Mobile Development
- Cloud Computing
- Machine Learning
- DevOps
- Cybersecurity
- Artificial Intelligence
- Blockchain
- Game Development

### Users

#### Admin (1)
- Email: `admin@eduplatform.com`
- Password: `AdminPass123!`

#### Teachers (15)
- Dr. John Anderson - Full-Stack Development
- Prof. Sarah Johnson - Data Science
- Mike Chen - Mobile Development
- Dr. Emily Rodriguez - Cloud Architecture
- Prof. James Wilson - Machine Learning
- Dr. Lisa Park - DevOps Engineering
- Prof. Robert Taylor - Cybersecurity
- Dr. Amanda Martinez - AI & NLP
- Prof. David Lee - Blockchain
- Dr. Sophie Brown - Game Development
- Prof. Michael Garcia - React & Vue
- Dr. Jennifer White - Python Programming
- Prof. Christopher Davis - AWS & Azure
- Dr. Rachel Green - Database Design
- Prof. Kevin Harris - UI/UX Design

**Email Pattern**: `firstname.lastname@eduplatform.com`
**Password**: `TeacherPass123!`

#### Students (50)
- Alice Brown through Ximena Brooks
- **Email Pattern**: `student1@eduplatform.com` through `student50@eduplatform.com`
- **Password**: `StudentPass123!`

### Courses (20)
1. Full-Stack JavaScript with MERN
2. Python for Data Science and Machine Learning
3. React Native Mobile Development
4. AWS Cloud Architecture and Deployment
5. Advanced Machine Learning Algorithms
6. Docker and Kubernetes for DevOps
7. Cybersecurity Fundamentals
8. Natural Language Processing with Python
9. Blockchain Development and Smart Contracts
10. Game Development with Unity
11. Vue.js and Nuxt.js Mastery
12. Advanced Python Programming
13. Microsoft Azure Cloud Solutions
14. Database Design and SQL Optimization
15. UI/UX Design Principles
16. TypeScript Advanced Patterns
17. GraphQL API Development
18. TensorFlow and Keras Deep Learning
19. Microservices Architecture
20. Web Security Best Practices

### Modules
- **Per Course**: 3-4 modules
- **Total**: ~70 modules
- **Structure**: Fundamentals → Intermediate → Advanced → Capstone

### Lessons
- **Per Module**: 4-6 lessons
- **Total**: ~300+ lessons
- **Types**: Video, Assignment, Test
- **Duration**: 30-90 minutes each

### Tests
- **Total**: ~150+ tests
- **Questions per Test**: 5 questions
- **Question Types**: Multiple choice
- **Duration**: 20-50 minutes

### Test Submissions
- **Total**: ~750+ submissions
- **Per Test**: 5 submissions on average
- **Score Range**: 0-100%

### Video Progress Records
- **Total**: ~1500+ records
- **Tracks**: Watch time, completion status, progress percentage

### Reviews
- **Total**: ~100+ reviews
- **Per Course**: 5 reviews on average
- **Rating Range**: 3-5 stars

---

## 🚀 How to Use

### Run the Big Seed

```bash
cd server
npm run seed:big
```

### Run the Original Seed

```bash
cd server
npm run seed
```

### Clear Database Only

```bash
# Connect to MongoDB and run:
db.dropDatabase()
```

---

## 📈 Data Statistics

| Entity | Count |
|--------|-------|
| Categories | 10 |
| Admin Users | 1 |
| Teachers | 15 |
| Students | 50 |
| Courses | 20 |
| Modules | ~70 |
| Lessons | ~300+ |
| Tests | ~150+ |
| Test Submissions | ~750+ |
| Video Progress | ~1500+ |
| Reviews | ~100+ |
| **Total Data Points** | ~3000+ |

---

## 🔐 Test Credentials

### Admin Account
```
Email: admin@eduplatform.com
Password: AdminPass123!
```

### Teacher Accounts
```
Email: firstname.lastname@eduplatform.com
Password: TeacherPass123!

Examples:
- john.anderson@eduplatform.com
- sarah.johnson@eduplatform.com
- mike.chen@eduplatform.com
```

### Student Accounts
```
Email: student1@eduplatform.com through student50@eduplatform.com
Password: StudentPass123!

Examples:
- student1@eduplatform.com
- student2@eduplatform.com
- student50@eduplatform.com
```

---

## 🎯 Use Cases

### 1. **Development Testing**
- Test course enrollment flow
- Test lesson navigation
- Test test submission
- Test progress tracking

### 2. **Performance Testing**
- Load test with 50+ students
- Query optimization testing
- Database indexing verification
- API response time testing

### 3. **Feature Demonstration**
- Show course catalog
- Demonstrate learning interface
- Show teacher dashboard
- Display student progress

### 4. **UI/UX Testing**
- Test responsive design with real data
- Test pagination with many courses
- Test search and filter functionality
- Test dark mode with content

### 5. **Analytics Testing**
- Test student progress analytics
- Test course popularity metrics
- Test teacher performance stats
- Test enrollment trends

---

## 📝 Data Relationships

### Course Structure
```
Course
├── Teacher (1)
├── Category (1)
├── Modules (3-4)
│   ├── Lessons (4-6 per module)
│   │   ├── Tests
│   │   ├── Video Progress
│   │   └── Assignments
│   └── Reviews
└── Students (5+ per course)
    ├── Enrollments
    ├── Progress
    └── Test Submissions
```

### User Relationships
```
Teacher
├── Courses (1-2 per teacher)
└── Reviews (via courses)

Student
├── Enrollments (5+ courses)
├── Test Submissions (multiple)
├── Video Progress (multiple)
└── Reviews (multiple)
```

---

## 🔄 Data Generation Process

1. **Clear Database** - Remove all existing data
2. **Create Categories** - 10 categories
3. **Create Users** - 1 admin, 15 teachers, 50 students
4. **Create Courses** - 20 courses with random assignments
5. **Create Modules** - 3-4 per course
6. **Create Lessons** - 4-6 per module
7. **Create Tests** - 5 questions per test
8. **Create Submissions** - Student test attempts
9. **Create Progress** - Video watching progress
10. **Create Reviews** - Course reviews
11. **Link References** - Connect all relationships

---

## ⚙️ Customization

### Modify Student Count
Edit `seed-big.js` line ~90:
```javascript
const studentNames = [
  // Add more names here
];
```

### Modify Course Count
Edit `seed-big.js` line ~150:
```javascript
const courseData = [
  // Add more courses here
];
```

### Modify Lessons per Module
Edit `seed-big.js` line ~250:
```javascript
const lessonCount = 4 + Math.floor(Math.random() * 3); // Change range
```

### Modify Test Questions
Edit `seed-big.js` line ~300:
```javascript
questions: [
  // Add more questions here
];
```

---

## 🐛 Troubleshooting

### Connection Error
```
Error: connect ECONNREFUSED
```
**Solution**: Ensure MongoDB is running
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

### Authentication Error
```
Error: authentication failed
```
**Solution**: Check MongoDB credentials in `.env`
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
```

### Duplicate Key Error
```
Error: E11000 duplicate key error
```
**Solution**: Clear database first
```bash
npm run seed:big
```

### Memory Error
```
Error: JavaScript heap out of memory
```
**Solution**: Increase Node.js memory
```bash
node --max-old-space-size=4096 seed-big.js
```

---

## 📊 Performance Notes

- **Seed Time**: ~30-60 seconds (depending on MongoDB connection)
- **Database Size**: ~50-100 MB
- **Memory Usage**: ~200-300 MB during seeding
- **Recommended RAM**: 2GB minimum

---

## 🔄 Resetting Data

### Option 1: Run Seed Again
```bash
npm run seed:big
```

### Option 2: Manual Database Reset
```bash
# Connect to MongoDB
mongo

# Select database
use eduplatform

# Drop database
db.dropDatabase()

# Exit
exit
```

### Option 3: Delete Collections
```bash
# Connect to MongoDB
mongo

# Select database
use eduplatform

# Drop specific collections
db.users.deleteMany({})
db.courses.deleteMany({})
db.modules.deleteMany({})
db.lessons.deleteMany({})
db.tests.deleteMany({})
db.reviews.deleteMany({})
```

---

## 📚 Related Files

- **Original Seed**: `/server/seed.js` (small dataset)
- **Big Seed**: `/server/seed-big.js` (comprehensive dataset)
- **Package.json**: `/server/package.json` (npm scripts)
- **Models**: `/server/models/` (database schemas)

---

## ✅ Verification Checklist

After running the big seed:

- [ ] 10 categories created
- [ ] 1 admin user created
- [ ] 15 teachers created
- [ ] 50 students created
- [ ] 20 courses created
- [ ] ~70 modules created
- [ ] ~300+ lessons created
- [ ] ~150+ tests created
- [ ] ~750+ test submissions created
- [ ] ~1500+ video progress records created
- [ ] ~100+ reviews created
- [ ] All relationships linked correctly
- [ ] Can login with admin account
- [ ] Can login with teacher account
- [ ] Can login with student account

---

## 🎉 Conclusion

The big seed file provides a comprehensive dataset for testing and development. Use it to:
- Test application functionality
- Perform load testing
- Demonstrate features
- Test UI/UX with real data
- Verify analytics and reporting

For questions or issues, refer to the troubleshooting section or check the application logs.

---

**Last Updated**: December 6, 2025
**Status**: ✅ Ready to Use
