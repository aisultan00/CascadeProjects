// server/seed-big.js
// Comprehensive seed file with extensive sample data

const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const User = require('./models/User');
const Course = require('./models/Course');
const Module = require('./models/Module');
const Lesson = require('./models/Lesson');
const Assignment = require('./models/Assignment');
const Submission = require('./models/Submission');
const Review = require('./models/Review');
const Category = require('./models/Category');
const Test = require('./models/Test');
const TestSubmission = require('./models/TestSubmission');
const VideoProgress = require('./models/VideoProgress');

const connectDB = require('./config/db');

const seedBigData = async () => {
  await connectDB();

  try {
    console.log('🔄 Clearing database...');
    await Promise.all([
      User.deleteMany({}),
      Course.deleteMany({}),
      Module.deleteMany({}),
      Lesson.deleteMany({}),
      Assignment.deleteMany({}),
      Submission.deleteMany({}),
      Review.deleteMany({}),
      Category.deleteMany({}),
      Test.deleteMany({}),
      TestSubmission.deleteMany({}),
      VideoProgress.deleteMany({}),
    ]);
    console.log('✓ Database cleared.');

    // Create Categories
    console.log('📚 Creating categories...');
    const categories = await Category.create([
      { name: 'Web Development' },
      { name: 'Data Science' },
      { name: 'Mobile Development' },
      { name: 'Cloud Computing' },
      { name: 'Machine Learning' },
      { name: 'DevOps' },
      { name: 'Cybersecurity' },
      { name: 'Artificial Intelligence' },
      { name: 'Blockchain' },
      { name: 'Game Development' },
    ]);
    console.log(`✓ ${categories.length} categories created.`);

    // Create Users - Extensive teacher list
    console.log('👥 Creating users...');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@eduplatform.com',
      password: 'AdminPass123!',
      role: 'admin',
    });

    // Create 15 teachers
    const teachers = [];
    const teacherData = [
      { name: 'Dr. John Anderson', email: 'john.anderson@eduplatform.com', specialty: 'Full-Stack Development' },
      { name: 'Prof. Sarah Johnson', email: 'sarah.johnson@eduplatform.com', specialty: 'Data Science' },
      { name: 'Mike Chen', email: 'mike.chen@eduplatform.com', specialty: 'Mobile Development' },
      { name: 'Dr. Emily Rodriguez', email: 'emily.rodriguez@eduplatform.com', specialty: 'Cloud Architecture' },
      { name: 'Prof. James Wilson', email: 'james.wilson@eduplatform.com', specialty: 'Machine Learning' },
      { name: 'Dr. Lisa Park', email: 'lisa.park@eduplatform.com', specialty: 'DevOps Engineering' },
      { name: 'Prof. Robert Taylor', email: 'robert.taylor@eduplatform.com', specialty: 'Cybersecurity' },
      { name: 'Dr. Amanda Martinez', email: 'amanda.martinez@eduplatform.com', specialty: 'AI & NLP' },
      { name: 'Prof. David Lee', email: 'david.lee@eduplatform.com', specialty: 'Blockchain' },
      { name: 'Dr. Sophie Brown', email: 'sophie.brown@eduplatform.com', specialty: 'Game Development' },
      { name: 'Prof. Michael Garcia', email: 'michael.garcia@eduplatform.com', specialty: 'React & Vue' },
      { name: 'Dr. Jennifer White', email: 'jennifer.white@eduplatform.com', specialty: 'Python Programming' },
      { name: 'Prof. Christopher Davis', email: 'christopher.davis@eduplatform.com', specialty: 'AWS & Azure' },
      { name: 'Dr. Rachel Green', email: 'rachel.green@eduplatform.com', specialty: 'Database Design' },
      { name: 'Prof. Kevin Harris', email: 'kevin.harris@eduplatform.com', specialty: 'UI/UX Design' },
    ];

    for (const teacherDataItem of teacherData) {
      const teacher = await User.create({
        ...teacherDataItem,
        password: 'TeacherPass123!',
        role: 'teacher',
      });
      teachers.push(teacher);
    }

    // Create 50 students
    const studentNames = [
      'Alice Brown', 'Bob Wilson', 'Carol Davis', 'David Martinez', 'Emma Taylor',
      'Frank Rodriguez', 'Grace Lee', 'Henry White', 'Iris Thompson', 'Jack Harris',
      'Katie Green', 'Liam King', 'Monica Garcia', 'Nathan Jackson', 'Olivia Martin',
      'Peter Clark', 'Quinn Lewis', 'Rachel Walker', 'Samuel Young', 'Tina Allen',
      'Uma Patel', 'Victor Hernandez', 'Wendy Scott', 'Xavier Lopez', 'Yara Khan',
      'Zoe Mitchell', 'Aaron Phillips', 'Bella Campbell', 'Caleb Parker', 'Diana Evans',
      'Ethan Edwards', 'Fiona Collins', 'George Reeves', 'Hannah Morris', 'Isaac Rogers',
      'Julia Reed', 'Kyle Cook', 'Laura Morgan', 'Mason Bell', 'Natalie Murphy',
      'Oscar Cox', 'Piper Howard', 'Quincy Ward', 'Riley Torres', 'Stella Peterson',
      'Tyler Gray', 'Ursula Ramirez', 'Violet James', 'William Watson', 'Ximena Brooks',
    ];

    const studentUsers = [];
    for (let i = 0; i < studentNames.length; i++) {
      const student = await User.create({
        name: studentNames[i],
        email: `student${i + 1}@eduplatform.com`,
        password: 'StudentPass123!',
        role: 'student',
      });
      studentUsers.push(student);
    }
    console.log(`✓ Created 1 admin, ${teachers.length} teachers, and ${studentUsers.length} students.`);

    // Create 20 Courses
    console.log('📖 Creating courses...');
    const now = new Date();
    const courseData = [
      {
        title: 'Full-Stack JavaScript with MERN',
        description: 'Comprehensive guide to building modern full-stack web applications using MongoDB, Express, React, and Node.js.',
        teacher: teachers[0]._id,
        category: categories[0]._id,
      },
      {
        title: 'Python for Data Science and Machine Learning',
        description: 'Master Python programming with focus on data manipulation, visualization, and machine learning algorithms.',
        teacher: teachers[1]._id,
        category: categories[1]._id,
      },
      {
        title: 'React Native Mobile Development',
        description: 'Build native mobile applications for iOS and Android using React Native.',
        teacher: teachers[2]._id,
        category: categories[2]._id,
      },
      {
        title: 'AWS Cloud Architecture and Deployment',
        description: 'Learn to design, build, and deploy scalable applications on AWS.',
        teacher: teachers[3]._id,
        category: categories[3]._id,
      },
      {
        title: 'Advanced Machine Learning Algorithms',
        description: 'Deep dive into advanced ML algorithms, neural networks, and deep learning.',
        teacher: teachers[4]._id,
        category: categories[4]._id,
      },
      {
        title: 'Docker and Kubernetes for DevOps',
        description: 'Master containerization and orchestration with Docker and Kubernetes.',
        teacher: teachers[5]._id,
        category: categories[5]._id,
      },
      {
        title: 'Cybersecurity Fundamentals',
        description: 'Learn essential cybersecurity concepts, threats, and defense strategies.',
        teacher: teachers[6]._id,
        category: categories[6]._id,
      },
      {
        title: 'Natural Language Processing with Python',
        description: 'Build NLP applications using Python libraries like NLTK and spaCy.',
        teacher: teachers[7]._id,
        category: categories[8]._id,
      },
      {
        title: 'Blockchain Development and Smart Contracts',
        description: 'Create decentralized applications and smart contracts on Ethereum.',
        teacher: teachers[8]._id,
        category: categories[8]._id,
      },
      {
        title: 'Game Development with Unity',
        description: 'Create 2D and 3D games using Unity game engine.',
        teacher: teachers[9]._id,
        category: categories[9]._id,
      },
      {
        title: 'Vue.js and Nuxt.js Mastery',
        description: 'Build modern web applications with Vue.js and Nuxt.js frameworks.',
        teacher: teachers[10]._id,
        category: categories[0]._id,
      },
      {
        title: 'Advanced Python Programming',
        description: 'Master advanced Python concepts: decorators, generators, metaclasses.',
        teacher: teachers[11]._id,
        category: categories[1]._id,
      },
      {
        title: 'Microsoft Azure Cloud Solutions',
        description: 'Design and implement cloud solutions using Microsoft Azure.',
        teacher: teachers[12]._id,
        category: categories[3]._id,
      },
      {
        title: 'Database Design and SQL Optimization',
        description: 'Learn to design efficient databases and optimize SQL queries.',
        teacher: teachers[13]._id,
        category: categories[1]._id,
      },
      {
        title: 'UI/UX Design Principles',
        description: 'Master user interface and user experience design principles.',
        teacher: teachers[14]._id,
        category: categories[0]._id,
      },
      {
        title: 'TypeScript Advanced Patterns',
        description: 'Learn advanced TypeScript patterns and best practices.',
        teacher: teachers[0]._id,
        category: categories[0]._id,
      },
      {
        title: 'GraphQL API Development',
        description: 'Build efficient APIs using GraphQL and Apollo Server.',
        teacher: teachers[1]._id,
        category: categories[0]._id,
      },
      {
        title: 'TensorFlow and Keras Deep Learning',
        description: 'Build deep learning models using TensorFlow and Keras.',
        teacher: teachers[4]._id,
        category: categories[4]._id,
      },
      {
        title: 'Microservices Architecture',
        description: 'Design and implement microservices-based applications.',
        teacher: teachers[5]._id,
        category: categories[5]._id,
      },
      {
        title: 'Web Security Best Practices',
        description: 'Learn to secure web applications against common vulnerabilities.',
        teacher: teachers[6]._id,
        category: categories[6]._id,
      },
    ];

    const courses = [];
    for (let i = 0; i < courseData.length; i++) {
      const course = await Course.create({
        ...courseData[i],
        registrationStart: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000),
        registrationDeadline: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
        courseStart: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
        courseEnd: new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000),
        mode: i % 3 === 0 ? 'private' : i % 3 === 1 ? 'invite' : 'public',
        students: studentUsers.slice(i * 2, i * 2 + 5).map(student => ({
          student: student._id,
          registeredAt: new Date(now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000),
          progress: Math.floor(Math.random() * 100),
        })),
      });
      courses.push(course);
    }
    console.log(`✓ ${courses.length} courses created.`);

    // Create Modules - 3-4 modules per course
    console.log('📚 Creating modules...');
    const modules = [];
    for (let i = 0; i < courses.length; i++) {
      const moduleCount = 3 + Math.floor(Math.random() * 2);
      for (let j = 0; j < moduleCount; j++) {
        const module = await Module.create({
          title: `Module ${j + 1}: ${['Fundamentals', 'Intermediate', 'Advanced', 'Capstone'][j]}`,
          description: `Learn the ${['basics', 'intermediate concepts', 'advanced techniques', 'capstone project'][j]} of this course.`,
          course: courses[i]._id,
          order: j + 1,
        });
        modules.push(module);
      }
    }
    console.log(`✓ ${modules.length} modules created.`);

    // Create Lessons - 4-6 lessons per module
    console.log('🎥 Creating lessons...');
    const lessons = [];
    for (let i = 0; i < modules.length; i++) {
      const lessonCount = 4 + Math.floor(Math.random() * 3);
      for (let j = 0; j < lessonCount; j++) {
        const lesson = await Lesson.create({
          title: `Lesson ${j + 1}: ${['Introduction', 'Core Concepts', 'Practical Application', 'Advanced Topics', 'Real-world Examples', 'Best Practices'][j]}`,
          type: j % 3 === 0 ? 'assignment' : j % 3 === 1 ? 'test' : 'video',
          videoUrl: `https://example.com/videos/lesson-${i}-${j}.mp4`,
          module: modules[i]._id,
          course: modules[i].course,
          order: j + 1,
          duration: 30 + Math.floor(Math.random() * 60),
        });
        lessons.push(lesson);
      }
    }
    console.log(`✓ ${lessons.length} lessons created.`);

    // Create Tests
    console.log('✏️ Creating tests...');
    const tests = [];
    for (let i = 0; i < Math.floor(lessons.length / 2); i++) {
      const test = await Test.create({
        lesson: lessons[i * 2]._id,
        questions: [
          {
            question: `What is the main concept of ${lessons[i * 2].title}?`,
            options: ['Option A', 'Option B', 'Option C', 'Option D'],
            correctAnswer: Math.floor(Math.random() * 4),
          },
          {
            question: `How would you apply ${lessons[i * 2].title} in practice?`,
            options: ['Approach 1', 'Approach 2', 'Approach 3', 'Approach 4'],
            correctAnswer: Math.floor(Math.random() * 4),
          },
          {
            question: `What is the best practice for ${lessons[i * 2].title}?`,
            options: ['Practice A', 'Practice B', 'Practice C', 'Practice D'],
            correctAnswer: Math.floor(Math.random() * 4),
          },
          {
            question: `Which tool is best for ${lessons[i * 2].title}?`,
            options: ['Tool 1', 'Tool 2', 'Tool 3', 'Tool 4'],
            correctAnswer: Math.floor(Math.random() * 4),
          },
          {
            question: `What is the limitation of ${lessons[i * 2].title}?`,
            options: ['Limitation A', 'Limitation B', 'Limitation C', 'Limitation D'],
            correctAnswer: Math.floor(Math.random() * 4),
          },
        ],
        duration: 20 + Math.floor(Math.random() * 30),
      });
      tests.push(test);
    }
    console.log(`✓ ${tests.length} tests created.`);

    // Create Test Submissions
    console.log('📊 Creating test submissions...');
    let testSubmissionCount = 0;
    const usedPairs = new Set(); // Track student-test pairs to avoid duplicates
    
    for (let i = 0; i < tests.length; i++) {
      const submissionCount = 3 + Math.floor(Math.random() * 5);
      let createdForThisTest = 0;
      
      for (let j = 0; j < submissionCount && createdForThisTest < studentUsers.length; j++) {
        let studentIndex = Math.floor(Math.random() * studentUsers.length);
        let attempts = 0;
        
        // Find a unique student for this test
        while (usedPairs.has(`${tests[i]._id}-${studentUsers[studentIndex]._id}`) && attempts < 20) {
          studentIndex = Math.floor(Math.random() * studentUsers.length);
          attempts++;
        }
        
        const pairKey = `${tests[i]._id}-${studentUsers[studentIndex]._id}`;
        
        // Only create if this pair hasn't been used
        if (!usedPairs.has(pairKey)) {
          await TestSubmission.create({
            test: tests[i]._id,
            student: studentUsers[studentIndex]._id,
            answers: Array(5).fill(0).map(() => Math.floor(Math.random() * 4)),
            score: Math.floor(Math.random() * 100),
            submittedAt: new Date(now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000),
          });
          usedPairs.add(pairKey);
          testSubmissionCount++;
          createdForThisTest++;
        }
      }
    }
    console.log(`✓ ${testSubmissionCount} test submissions created.`);

    // Create Video Progress
    console.log('⏱️ Creating video progress records...');
    let progressCount = 0;
    const usedProgressPairs = new Set(); // Track student-lesson pairs to avoid duplicates
    
    for (let i = 0; i < lessons.length; i++) {
      const progressCount_lesson = 5 + Math.floor(Math.random() * 10);
      let createdForThisLesson = 0;
      
      for (let j = 0; j < progressCount_lesson && createdForThisLesson < studentUsers.length; j++) {
        let studentIndex = Math.floor(Math.random() * studentUsers.length);
        let attempts = 0;
        
        // Find a unique student for this lesson
        while (usedProgressPairs.has(`${lessons[i]._id}-${studentUsers[studentIndex]._id}`) && attempts < 20) {
          studentIndex = Math.floor(Math.random() * studentUsers.length);
          attempts++;
        }
        
        const progressPairKey = `${lessons[i]._id}-${studentUsers[studentIndex]._id}`;
        
        // Only create if this pair hasn't been used
        if (!usedProgressPairs.has(progressPairKey)) {
          await VideoProgress.create({
            student: studentUsers[studentIndex]._id,
            lesson: lessons[i]._id,
            course: lessons[i].course,
            progressPercentage: Math.floor(Math.random() * 100),
            totalSecondsWatched: Math.floor(Math.random() * 3600),
            isCompleted: Math.random() > 0.5,
            completedAt: Math.random() > 0.5 ? new Date(now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000) : null,
          });
          usedProgressPairs.add(progressPairKey);
          progressCount++;
          createdForThisLesson++;
        }
      }
    }
    console.log(`✓ ${progressCount} video progress records created.`);

    // Create Reviews
    console.log('⭐ Creating reviews...');
    let reviewCount = 0;
    const usedReviewPairs = new Set(); // Track student-course pairs to avoid duplicates
    
    for (let i = 0; i < courses.length; i++) {
      const reviewCount_course = 3 + Math.floor(Math.random() * 5);
      let createdForThisCourse = 0;
      
      for (let j = 0; j < reviewCount_course && createdForThisCourse < studentUsers.length; j++) {
        let studentIndex = Math.floor(Math.random() * studentUsers.length);
        let attempts = 0;
        
        // Find a unique student for this course
        while (usedReviewPairs.has(`${courses[i]._id}-${studentUsers[studentIndex]._id}`) && attempts < 20) {
          studentIndex = Math.floor(Math.random() * studentUsers.length);
          attempts++;
        }
        
        const reviewPairKey = `${courses[i]._id}-${studentUsers[studentIndex]._id}`;
        
        // Only create if this pair hasn't been used
        if (!usedReviewPairs.has(reviewPairKey)) {
          await Review.create({
            course: courses[i]._id,
            student: studentUsers[studentIndex]._id,
            rating: 3 + Math.floor(Math.random() * 3),
            text: `This is a great course! ${['Very well structured.', 'Excellent instructor.', 'Great content.', 'Highly recommended.', 'Worth the time.'][Math.floor(Math.random() * 5)]}`,
          });
          usedReviewPairs.add(reviewPairKey);
          reviewCount++;
          createdForThisCourse++;
        }
      }
    }
    console.log(`✓ ${reviewCount} reviews created.`);

    // Update course modules references
    console.log('🔗 Linking modules to courses...');
    for (let i = 0; i < courses.length; i++) {
      const courseModules = modules.filter(m => m.course.toString() === courses[i]._id.toString());
      await Course.findByIdAndUpdate(courses[i]._id, {
        modules: courseModules.map(m => m._id),
      });
    }
    console.log('✓ Modules linked to courses.');

    // Update module lessons references
    console.log('🔗 Linking lessons to modules...');
    for (let i = 0; i < modules.length; i++) {
      const moduleLessons = lessons.filter(l => l.module.toString() === modules[i]._id.toString());
      await Module.findByIdAndUpdate(modules[i]._id, {
        lessons: moduleLessons.map(l => l._id),
      });
    }
    console.log('✓ Lessons linked to modules.');

    console.log('\n✅ ✅ ✅ BIG SEED DATA IMPORTED SUCCESSFULLY! ✅ ✅ ✅\n');
    console.log('📊 Data Summary:');
    console.log(`   • Categories: ${categories.length}`);
    console.log(`   • Teachers: ${teachers.length}`);
    console.log(`   • Students: ${studentUsers.length}`);
    console.log(`   • Courses: ${courses.length}`);
    console.log(`   • Modules: ${modules.length}`);
    console.log(`   • Lessons: ${lessons.length}`);
    console.log(`   • Tests: ${tests.length}`);
    console.log(`   • Test Submissions: ${testSubmissionCount}`);
    console.log(`   • Video Progress Records: ${progressCount}`);
    console.log(`   • Reviews: ${reviewCount}`);
    console.log(`   • Total Data Points: ${categories.length + teachers.length + studentUsers.length + courses.length + modules.length + lessons.length + tests.length + testSubmissionCount + progressCount + reviewCount}`);

    console.log('\n🔐 Test Accounts:');
    console.log(`   Admin: admin@eduplatform.com / AdminPass123!`);
    console.log(`   Teachers: teacher1-15@eduplatform.com / TeacherPass123!`);
    console.log(`   Students: student1-50@eduplatform.com / StudentPass123!`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error.message);
    console.error('❌ Stack trace:', error.stack);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
  }
};

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection:', reason);
  process.exit(1);
});

seedBigData();
