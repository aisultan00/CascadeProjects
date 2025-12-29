# Test Creation Guide 📝

Complete walkthrough for creating tests in your Khan Academy-style course platform.

## Quick Start

### Method 1: From Course Editor (Recommended)
1. Go to **Dashboard** → **Your Courses**
2. Click **Edit** on any course
3. Go to **Modules & Lessons** tab
4. Hover over any lesson
5. Click the **purple document icon** to create a test
6. Fill in test details (see below)

### Method 2: Direct URL
Navigate directly to:
```
/dashboard/lessons/:lessonId/create-test
```

---

## Step-by-Step Test Creation

### Step 1: Access Test Creation
Start from the course editor and click the test icon next to a lesson:

```
┌─────────────────────────────────────────┐
│ Module: JavaScript Basics               │
├─────────────────────────────────────────┤
│ ├─ Lesson: Variables                   │
│ │  [📄] [✏️] [🗑️]                      │
│ │        ↑ Click here to create test   │
│ └─ Lesson: Data Types                  │
│    [📄] [✏️] [🗑️]                      │
└─────────────────────────────────────────┘
```

### Step 2: Set Test Duration
At the top of the Create Test page, set how long students have to take the test (in minutes):

```
Create Test
           Duration (minutes): [60]
```

### Step 3: Add Questions

For each question:

1. **Enter the question text**
   ```
   Example: "What is a variable in JavaScript?"
   ```

2. **Enter 4 answer options**
   ```
   ○ A container for storing data values
   ○ A mathematical equation
   ○ A function parameter
   ○ A loop counter
   ```

3. **Select the correct answer** (radio button)
   ```
   ✓ A container for storing data values  ← Correct answer
   ○ A mathematical equation
   ○ A function parameter
   ○ A loop counter
   ```

4. **Repeat for each question or click "+ Add Question"**

### Step 4: Save Test

Click **"Save Test"** button at the bottom. 

After saving:
- Test automatically appears in your course
- Students can see it in their **Available Tests** section
- Students can take the test and receive scores

---

## Test Structure

Each test consists of:

```javascript
{
  lesson: ObjectId,              // Which lesson this test belongs to
  questions: [
    {
      question: "Question text",
      options: [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],
      correctAnswer: 0            // Index of correct option (0-3)
    },
    // ... more questions
  ],
  duration: 60,                   // Time limit in minutes
  createdAt: Date,
  updatedAt: Date
}
```

---

## Example: Creating a Complete Test

### Scenario
Teaching a JavaScript course and want to create a test for the "Functions" lesson.

### Steps:

**1. Navigate to Course Editor**
- Dashboard → Your Courses → Edit JavaScript Course

**2. Go to Modules & Lessons Tab**
- Find Module: "Advanced JavaScript"
- Find Lesson: "Functions"

**3. Click Create Test Icon**
- Purple document icon next to "Functions"

**4. Set Duration**
- Set to: 30 minutes (reasonable for 5 questions)

**5. Add First Question**
```
Question: "What is a function?"
Options:
  ✓ A reusable block of code
    A type of variable
    A loop structure
    A conditional statement
```

**6. Add Second Question**
```
Question: "What does 'return' do in a function?"
Options:
    It ends the program
  ✓ It sends a value back to the caller
    It creates a new function
    It declares a variable
```

**7. Add Third Question**
```
Question: "How do you call a function?"
Options:
    function myFunc;
  ✓ myFunc();
    call myFunc;
    myFunc->execute();
```

**8. Save Test**
- Click "Save Test" button
- You'll see success notification

**9. Verify**
- Test now appears in student's dashboard
- Students can take the test
- Scores are recorded

---

## Features After Creating a Test

### For Teachers:
- ✅ Test is linked to the lesson
- ✅ Can see test statistics (later update)
- ✅ Can edit test content (later update)
- ✅ Can delete test (later update)

### For Students:
- ✅ Test appears in "Available Tests" on dashboard
- ✅ Can click "Take Test" button
- ✅ Gets immediate score and feedback
- ✅ Can retake test if allowed
- ✅ Score is displayed with indicator:
  - 🟢 Green (80%+) = Passed
  - 🔴 Red (below 80%) = Needs Retry

### Dashboard Display:
```
┌─────────────────────────────────┐
│ Available Tests                 │
├─────────────────────────────────┤
│ Functions Quiz                  │
│ Course: JavaScript              │
│ Score: 92% ✓ PASSED            │
│ Date: 2 days ago               │
│ [Retake Test]                  │
├─────────────────────────────────┤
│ Variables Fundamentals          │
│ Course: JavaScript              │
│ Score: 65% ✗ FAILED            │
│ Date: 1 week ago               │
│ [Retake Test]                  │
└─────────────────────────────────┘
```

---

## Tips for Creating Good Tests

### Question Design
- ✅ Make questions clear and concise
- ✅ Use specific, measurable content
- ✅ Avoid ambiguous wording
- ✅ Ensure only ONE correct answer

### Answer Options
- ✅ Make distractors plausible
- ✅ Keep option lengths similar
- ✅ Randomize correct answer position (don't always A)
- ✅ Avoid "all of the above" or "none of the above"

### Test Difficulty
- ✅ Mix easy, medium, and hard questions
- ✅ Start with easier questions
- ✅ Build toward more complex concepts
- ✅ End with application-level questions

### Duration
- 📊 **Rule of thumb**: 1 minute per question + buffer
  - 5 questions = 8-10 minutes minimum
  - 10 questions = 15-20 minutes
  - 20 questions = 30-40 minutes

---

## Student Test-Taking Experience

### What Students See:

```
1. Test Page
   ┌─────────────────────────────────────┐
   │ Functions Quiz                      │
   │ Time Remaining: 28:45               │
   │ Question 1 of 5                     │
   ├─────────────────────────────────────┤
   │ What is a function?                 │
   │ ○ A reusable block of code          │
   │ ○ A type of variable                │
   │ ○ A loop structure                  │
   │ ○ A conditional statement           │
   │                  [Submit Answer]    │
   └─────────────────────────────────────┘

2. Results Page (After Completion)
   ┌─────────────────────────────────────┐
   │ Test Results                        │
   │                                     │
   │ Score: 92%                          │
   │ Status: ✓ PASSED                    │
   │                                     │
   │ Question Review:                    │
   │ ✓ Question 1: Correct               │
   │ ✓ Question 2: Correct               │
   │ ✗ Question 3: Incorrect             │
   │ ✓ Question 4: Correct               │
   │ ✓ Question 5: Correct               │
   │                                     │
   │ [Retake Test]  [Back to Dashboard]  │
   └─────────────────────────────────────┘
```

---

## API Integration

### Creating Test via API
```javascript
POST /api/tests

Request Body:
{
  lesson: "lesson-id-here",
  questions: [
    {
      question: "What is x?",
      options: ["A", "B", "C", "D"],
      correctAnswer: 0
    }
  ],
  duration: 60
}

Response:
{
  _id: "test-id",
  lesson: "lesson-id",
  questions: [...],
  duration: 60,
  createdAt: "2024-01-15T10:30:00Z",
  createdBy: "teacher-id"
}
```

### Getting Tests for a Course
```javascript
GET /api/courses/:courseId/tests

Response:
[
  {
    _id: "test-1",
    lesson: { _id: "lesson-1", title: "Functions" },
    questions: [...],
    duration: 60,
    createdAt: "2024-01-15T10:30:00Z"
  },
  // ... more tests
]
```

### Submitting Test Answers
```javascript
POST /api/tests/:testId/submit

Request Body:
{
  answers: [0, 2, 1, 3, 0]  // Index of selected option per question
}

Response:
{
  score: 92,
  passed: true,
  answers: [...],
  correctAnswers: [...],
  feedback: [...]
}
```

---

## Troubleshooting

### Test Not Appearing
- ✅ Verify lesson ID is correct
- ✅ Check that at least 1 question is added
- ✅ Ensure all questions have a correct answer selected
- ✅ Try page refresh

### Students Can't See Test
- ✅ Verify student is enrolled in the course
- ✅ Check test is saved (look for success notification)
- ✅ Verify lesson is in an active module
- ✅ Check course status is "active"

### Score Not Recording
- ✅ Verify backend connection
- ✅ Check database logs
- ✅ Try test submission again
- ✅ Check browser console for errors

### Can't Edit Test
- 🔄 Feature coming soon! (In development)
- 📝 Delete and recreate test if needed

---

## Next Steps

After creating tests:

1. **Share with Students**
   - Tests automatically visible in student dashboard
   - Students can access through "Available Tests" section

2. **Monitor Performance**
   - View test statistics (feature coming soon)
   - Track class average scores
   - Identify challenging topics

3. **Iterate**
   - Review student answers
   - Update difficult questions
   - Add more tests for reinforcement

4. **Advanced Features** (Coming Soon)
   - Edit existing tests
   - Delete tests
   - Test analytics dashboard
   - Student performance reports
   - Question difficulty analysis

---

## Quick Reference Commands

### Create Test Flow:
1. Dashboard → Your Courses → Edit
2. Modules & Lessons tab
3. Click 📄 icon next to lesson
4. Enter questions (4 options each)
5. Select correct answer
6. Set duration
7. Click "Save Test"

### View Tests:
- Students: Dashboard → Available Tests section
- Teachers: Dashboard → Your Courses → Edit → Modules & Lessons

### Retake Test:
- Students: Click "Retake Test" button on test card

---

## Support

For issues or questions:
- Check this guide's Troubleshooting section
- Review browser console for errors
- Check server logs for API errors
- Contact development team

---

**Test Creation System Ready to Use! 🚀**

Your platform is fully equipped for creating and managing tests. Start creating tests today to assess student knowledge!
