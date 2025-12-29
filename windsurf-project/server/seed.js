    // Create Modules for courses
    console.log('Creating modules...');
    const modulesData = [
      // Modules for Full-Stack JavaScript
      {
        title: 'JavaScript Fundamentals',
        description: 'Learn the basics of JavaScript: variables, data types, control flow, and functions.',
        order: 1,
        courseIndex: 0, // Custom property to link to course
      },
      {
        title: 'React Basics',
        description: 'Introduction to React: components, JSX, props, and state management.',
        order: 2,
        courseIndex: 0,
      },
      {
        title: 'Node.js and Express',
        description: 'Build backend APIs using Node.js and Express framework.',
        order: 3,
        courseIndex: 0,
      },
      // Modules for Python Data Science
      {
        title: 'Python Basics and Data Types',
        description: 'Python fundamentals: syntax, data structures, and control flow.',
        order: 1,
        courseIndex: 1,
      },
      {
        title: 'Data Manipulation with Pandas',
        description: 'Learn to work with DataFrames and data cleaning techniques.',
        order: 2,
        courseIndex: 1,
      },
      {
        title: 'Machine Learning Fundamentals',
        description: 'Introduction to supervised and unsupervised learning algorithms.',
        order: 3,
        courseIndex: 1,
      },
    ];

    const createdModules = await Module.insertMany(modulesData.map(({ courseIndex, ...rest }) => rest));
    console.log(`${createdModules.length} modules created.`);

    const courseModules = createdModules.reduce((acc, module, index) => {
      const courseIndex = modulesData[index].courseIndex;
      if (!acc[courseIndex]) {
        acc[courseIndex] = [];
      }
      acc[courseIndex].push(module._id);
      return acc;
    }, {});


    // Create Courses with realistic dates and data
    console.log('Creating courses...');
    const now = new Date();
    const courses = await Course.create([
      {
        title: 'Full-Stack JavaScript with MERN',
        description: 'Comprehensive guide to building modern full-stack web applications using MongoDB, Express, React, and Node.js. Learn best practices, performance optimization, and deployment strategies.',
        teacher: teachers[0]._id,
        category: categories[0]._id,
        registrationStart: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
        registrationDeadline: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
        courseStart: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        courseEnd: new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
        mode: 'public',
        students: [
          { student: studentUsers[0]._id, registeredAt: new Date(now.getTime() - 25 * 24 * 60 * 60 * 1000), progress: 75 },
          { student: studentUsers[1]._id, registeredAt: new Date(now.getTime() - 20 * 24 * 60 * 60 * 1000), progress: 60 },
          { student: studentUsers[2]._id, registeredAt: new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000), progress: 45 },
          { student: studentUsers[3]._id, registeredAt: new Date(now.getTime() - 12 * 24 * 60 * 60 * 1000), progress: 30 },
          { student: studentUsers[4]._id, registeredAt: new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000), progress: 15 },
        ],
        modules: courseModules[0],
      },
      {
        title: 'Python for Data Science and Machine Learning',
        description: 'Master Python programming with focus on data manipulation, visualization, and machine learning algorithms. Use pandas, NumPy, scikit-learn, and TensorFlow.',
        teacher: teachers[1]._id,
        category: categories[1]._id,
        registrationStart: new Date(now.getTime() - 20 * 24 * 60 * 60 * 1000),
        registrationDeadline: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
        courseStart: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
        courseEnd: new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000),
        mode: 'private',
        password: '$2b$10$YourHashedPasswordHere', // In production, properly hash this
        students: [
          { student: studentUsers[5]._id, registeredAt: new Date(now.getTime() - 18 * 24 * 60 * 60 * 1000), progress: 50 },
          { student: studentUsers[6]._id, registeredAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000), progress: 40 },
          { student: studentUsers[7]._id, registeredAt: new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000), progress: 80 },
        ],
        modules: courseModules[1],
      },
      {
        title: 'React Native Mobile Development',
        description: 'Build native mobile applications for iOS and Android using React Native. Learn components, state management, networking, and app deployment.',
        teacher: teachers[2]._id,
        category: categories[2]._id,
        registrationStart: new Date(now.getTime() - 40 * 24 * 60 * 60 * 1000),
        registrationDeadline: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000),
        courseStart: new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000),
        courseEnd: new Date(now.getTime() + 120 * 24 * 60 * 60 * 1000),
        mode: 'invite',
        students: [
          { student: studentUsers[8]._id, registeredAt: new Date(now.getTime() - 35 * 24 * 60 * 60 * 1000), progress: 0 },
          { student: studentUsers[9]._id, registeredAt: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000), progress: 0 },
        ],
        modules: [], // No modules for this course yet
      },
    ]);
    console.log(`${courses.length} courses created.`);

    // Assign course to modules
    for (let i = 0; i < createdModules.length; i++) {
        const module = createdModules[i];
        const courseIndex = modulesData[i].courseIndex;
        if (courses[courseIndex]) {
            module.course = courses[courseIndex]._id;
            await module.save();
        }
    }
    console.log('Course references updated in modules.');

    // Create Lessons with videos
    console.log('Creating lessons...');
    const lessons = await Lesson.insertMany([
        // Lessons for JavaScript Fundamentals
      {
        title: 'Introduction to Variables and Data Types',
        type: 'video',
        videoUrl: 'https://example.com/videos/js-variables.mp4',
        module: createdModules[0]._id,
        course: courses[0]._id,
        order: 1,
      },
      {
        title: 'Control Flow: If, Else, and Loops',
        type: 'video',
        videoUrl: 'https://example.com/videos/js-control-flow.mp4',
        module: createdModules[0]._id,
        course: courses[0]._id,
        order: 2,
      },
      {
        title: 'Functions and Scope',
        type: 'video',
        videoUrl: 'https://example.com/videos/js-functions.mp4',
        module: createdModules[0]._id,
        course: courses[0]._id,
        order: 3,
      },
      // Lessons for React Basics
      {
        title: 'React Components and JSX',
        type: 'video',
        videoUrl: 'https://example.com/videos/react-components.mp4',
        module: createdModules[1]._id,
        course: courses[0]._id,
        order: 1,
      },
      {
        title: 'Props and State Management',
        type: 'video',
        videoUrl: 'https://example.com/videos/react-state.mp4',
        module: createdModules[1]._id,
        course: courses[0]._id,
        order: 2,
      },
      // Lessons for Python Basics
      {
        title: 'Getting Started with Python',
        type: 'video',
        videoUrl: 'https://example.com/videos/python-intro.mp4',
        module: createdModules[3]._id,
        course: courses[1]._id,
        order: 1,
      },
      {
        title: 'Lists, Tuples, and Dictionaries',
        type: 'video',
        videoUrl: 'https://example.com/videos/python-datatypes.mp4',
        module: createdModules[3]._id,
        course: courses[1]._id,
        order: 2,
      },
    ]);
    console.log(`${lessons.length} lessons created.`);
    
    // Create Tests with questions
    console.log('Creating tests...');
    const tests = await Test.insertMany([
      {
        lesson: lessons[0]._id, // Variables lesson
        questions: [
          {
            question: 'What is a variable in JavaScript?',
            options: [
              'A container for storing data values',
              'A function that performs calculations',
              'A type of loop',
              'A CSS class',
            ],
            correctAnswer: 0,
          },
          {
            question: 'Which keyword is used to declare a constant?',
            options: ['let', 'var', 'const', 'constant'],
            correctAnswer: 2,
          },
          {
            question: 'What is the result of typeof 42?',
            options: ['string', 'number', 'integer', 'value'],
            correctAnswer: 1,
          },
        ],
        duration: 15,
      },
      {
        lesson: lessons[1]._id, // Control Flow lesson
        questions: [
          {
            question: 'What will this loop print? for(let i=0; i<3; i++) console.log(i);',
            options: ['0 1 2', '1 2 3', '0 1 2 3', 'Nothing'],
            correctAnswer: 0,
          },
          {
            question: 'How do you write an if statement in JavaScript?',
            options: [
              'if x > 5 then',
              'if (x > 5)',
              'if x > 5:',
              'if: x > 5',
            ],
            correctAnswer: 1,
          },
        ],
        duration: 20,
      },
      {
        lesson: lessons[3]._id, // React Components lesson
        questions: [
          {
            question: 'What does JSX stand for?',
            options: [
              'JavaScript XML',
              'Java Syntax Extension',
              'JavaScript Extra',
              'None of the above',
            ],
            correctAnswer: 0,
          },
          {
            question: 'How do you pass data to a React component?',
            options: ['Through props', 'Through state', 'Through context', 'Through events'],
            correctAnswer: 0,
          },
        ],
        duration: 25,
      },
    ]);
    console.log(`${tests.length} tests created.`);

    // Create Test Submissions (student attempts)
    console.log('Creating test submissions...');
    await TestSubmission.insertMany([
      {
        test: tests[0]._id,
        student: studentUsers[0]._id,
        answers: [0, 2, 1],
        score: 100,
        submittedAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
      },
      {
        test: tests[0]._id,
        student: studentUsers[1]._id,
        answers: [0, 1, 1],
        score: 66.67,
        submittedAt: new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000),
      },
      {
        test: tests[1]._id,
        student: studentUsers[0]._id,
        answers: [0, 1],
        score: 100,
        submittedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log('Test submissions created.');

    // Create Video Progress records
    console.log('Creating video progress records...');
    await VideoProgress.insertMany([
      {
        student: studentUsers[0]._id,
        lesson: lessons[0]._id,
        course: courses[0]._id,
        progressPercentage: 100,
        totalSecondsWatched: 1200,
        isCompleted: true,
        completedAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
      },
      {
        student: studentUsers[0]._id,
        lesson: lessons[1]._id,
        course: courses[0]._id,
        progressPercentage: 100,
        totalSecondsWatched: 1500,
        isCompleted: true,
        completedAt: new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000),
      },
      {
        student: studentUsers[1]._id,
        lesson: lessons[0]._id,
        course: courses[0]._id,
        progressPercentage: 65,
        totalSecondsWatched: 780,
        isCompleted: false,
      },
      {
        student: studentUsers[2]._id,
        lesson: lessons[0]._id,
        course: courses[0]._id,
        progressPercentage: 45,
        totalSecondsWatched: 540,
        isCompleted: false,
      },
      {
        student: studentUsers[5]._id,
        lesson: lessons[5]._id,
        course: courses[1]._id,
        progressPercentage: 100,
        totalSecondsWatched: 1800,
        isCompleted: true,
        completedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log('Video progress records created.');

    // Create Reviews
    console.log('Creating reviews...');
    await Review.insertMany([
      {
        course: courses[0]._id,
        student: studentUsers[0]._id,
        rating: 5,
        text: 'Excellent course! Very well structured and easy to follow. Highly recommended!',
      },
      {
        course: courses[0]._id,
        student: studentUsers[1]._id,
        rating: 4,
        text: 'Great content, but could use more real-world projects.',
      },
      {
        course: courses[1]._id,
        student: studentUsers[5]._id,
        rating: 5,
        text: 'Best Python course I have taken. Prof. Johnson explains concepts clearly.',
      },
    ]);
    console.log('Reviews created.');

    // Update module lessons references
    await Module.findByIdAndUpdate(createdModules[0]._id, {
      lessons: [lessons[0]._id, lessons[1]._id, lessons[2]._id],
    });
    await Module.findByIdAndUpdate(createdModules[1]._id, {
      lessons: [lessons[3]._id, lessons[4]._id],
    });
    await Module.findByIdAndUpdate(createdModules[3]._id, {
      lessons: [lessons[5]._id, lessons[6]._id],
    });