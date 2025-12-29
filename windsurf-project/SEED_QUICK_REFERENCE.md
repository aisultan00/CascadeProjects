# Seed Data Quick Reference 🌱

## Quick Start

### Run Big Seed (Recommended)
```bash
cd server
npm run seed:big
```

### Run Small Seed
```bash
cd server
npm run seed
```

---

## 📊 What Gets Created

### Big Seed (seed-big.js)
- ✅ 10 Categories
- ✅ 1 Admin + 15 Teachers + 50 Students
- ✅ 20 Courses
- ✅ ~70 Modules
- ✅ ~300+ Lessons
- ✅ ~150+ Tests
- ✅ ~750+ Test Submissions
- ✅ ~1500+ Video Progress Records
- ✅ ~100+ Reviews
- **Total**: 3000+ data points

### Small Seed (seed.js)
- ✅ 5 Categories
- ✅ 1 Admin + 3 Teachers + 20 Students
- ✅ 3 Courses
- ✅ 6 Modules
- ✅ 7 Lessons
- ✅ 3 Tests
- ✅ 3 Test Submissions
- ✅ 5 Video Progress Records
- ✅ 3 Reviews

---

## 🔐 Test Accounts

### Admin
```
Email: admin@eduplatform.com
Password: AdminPass123!
```

### Teachers (15 total)
```
Email: firstname.lastname@eduplatform.com
Password: TeacherPass123!

Examples:
- john.anderson@eduplatform.com
- sarah.johnson@eduplatform.com
- emily.rodriguez@eduplatform.com
```

### Students (50 total)
```
Email: student1@eduplatform.com through student50@eduplatform.com
Password: StudentPass123!
```

---

## 🎯 Use Cases

| Use Case | Seed | Reason |
|----------|------|--------|
| Quick Testing | Small | Fast, minimal data |
| Feature Demo | Big | Shows real scenarios |
| Load Testing | Big | Tests performance |
| UI Testing | Big | Tests with real content |
| Development | Big | Comprehensive data |

---

## ⚡ Commands

```bash
# Navigate to server
cd server

# Run big seed
npm run seed:big

# Run small seed
npm run seed

# Start server
npm start

# Start server with auto-reload
npm run dev
```

---

## 🔄 Reset Database

### Option 1: Re-run Seed
```bash
npm run seed:big
```

### Option 2: MongoDB CLI
```bash
mongo
use eduplatform
db.dropDatabase()
exit
```

---

## 📈 Data Breakdown

### Big Seed Distribution
- **Courses per Teacher**: 1-2
- **Modules per Course**: 3-4
- **Lessons per Module**: 4-6
- **Tests per Course**: ~7-8
- **Students per Course**: 5+
- **Reviews per Course**: 5

### Student Enrollment
- Each student enrolled in: 5+ courses
- Each student has: Multiple test submissions
- Each student has: Multiple video progress records

---

## 🚀 Performance

| Metric | Value |
|--------|-------|
| Seed Time | 30-60 seconds |
| Database Size | 50-100 MB |
| Memory Usage | 200-300 MB |
| Recommended RAM | 2GB+ |

---

## ✅ Verification

After seeding, verify:

```bash
# Check MongoDB
mongo
use eduplatform

# Count documents
db.users.countDocuments()        # Should be 66 (1 admin + 15 teachers + 50 students)
db.courses.countDocuments()      # Should be 20
db.modules.countDocuments()      # Should be ~70
db.lessons.countDocuments()      # Should be ~300+
db.tests.countDocuments()        # Should be ~150+
db.reviews.countDocuments()      # Should be ~100+
```

---

## 🐛 Common Issues

### MongoDB Not Running
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Connection Refused
- Check `.env` file for correct MongoDB URI
- Verify MongoDB is running
- Check network connectivity

### Duplicate Key Error
- Database already has data
- Run seed again (it clears first)
- Or manually clear database

### Out of Memory
```bash
node --max-old-space-size=4096 seed-big.js
```

---

## 📚 Related Files

- **Big Seed**: `server/seed-big.js`
- **Small Seed**: `server/seed.js`
- **Documentation**: `BIG_SEED_DOCUMENTATION.md`
- **Config**: `server/config/db.js`
- **Models**: `server/models/`

---

## 🎓 Learning Path

1. **Start Small**: Run `npm run seed` for quick testing
2. **Go Big**: Run `npm run seed:big` for comprehensive testing
3. **Customize**: Modify `seed-big.js` for your needs
4. **Test**: Use test accounts to explore features
5. **Develop**: Build features with real data

---

## 💡 Tips

- Run big seed once, then use for all testing
- Use different student accounts to test different scenarios
- Check test submissions to see score distribution
- Review video progress to see completion rates
- Check reviews to see rating distribution

---

**Last Updated**: December 6, 2025
**Status**: ✅ Ready to Use
