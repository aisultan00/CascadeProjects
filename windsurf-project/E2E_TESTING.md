# End-to-End Testing Guide

## Overview
This document outlines comprehensive end-to-end testing scenarios for the EduPlatform learning management system.

---

## Test Environment Setup

### Prerequisites
- Backend running on `http://localhost:5000`
- Frontend running on `http://localhost:3001`
- MongoDB Atlas database with seed data
- Browser: Chrome/Firefox with Developer Tools

### Test Accounts

**Teacher:**
- Email: `john.anderson@eduplatform.com`
- Password: `TeacherPass123!`

**Student:**
- Email: `student1@eduplatform.com`
- Password: `StudentPass123!`

---

## Test Scenarios

### Scenario 1: Authentication & Login
**Goal:** Verify login system works correctly

**Steps:**
1. Navigate to `http://localhost:3001/login`
2. Enter teacher email and password
3. Click "Sign In"
4. Verify redirected to dashboard
5. Check JWT token in localStorage
6. Logout and verify redirected to home page

**Expected Results:**
- ✅ Login successful, dashboard shows
- ✅ JWT token stored in localStorage
- ✅ Navigation to protected routes works
- ✅ Logout clears authentication state

---

### Scenario 2: View Dashboard
**Goal:** Verify both student and teacher dashboards display correct data

**Teacher Dashboard:**
1. Login as teacher
2. Navigate to `/dashboard`
3. Verify showing:
   - Number of courses created
   - Total students enrolled
   - Average course rating
   - Revenue metrics
4. Check "Top Performing Students" section
5. Check "Recent Reviews" section

**Student Dashboard:**
1. Login as student
2. Navigate to `/dashboard`
3. Verify showing:
   - Enrolled courses
   - Course progress bars
   - Test scores
   - Learning streak
4. Check "Recent Activities" section

**Expected Results:**
- ✅ All statistics calculated from database
- ✅ Data displays correctly
- ✅ No undefined errors
- ✅ Responsive layout works

---

### Scenario 3: Course Management (Teacher)
**Goal:** Verify course CRUD operations

**Create Course:**
1. Login as teacher
2. Navigate to `/dashboard/courses/create`
3. Fill in course details:
   - Title: "React Advanced Patterns"
   - Description: "Learn advanced React concepts"
   - Category: "Programming"
   - Difficulty: "Intermediate"
4. Click "Create Course"
5. Verify redirected to edit page

**Expected Results:**
- ✅ Course created in database
- ✅ Redirected to edit page
- ✅ Success toast notification shows
- ✅ Course appears in teacher's course list

**Edit Course:**
1. Navigate to `/dashboard/courses/:id/edit`
2. Modify course title to "React Advanced Patterns - Updated"
3. Click "Save"
4. Verify course updated

**Expected Results:**
- ✅ Course updated successfully
- ✅ Changes persist in database

---

### Scenario 4: Module & Lesson Management
**Goal:** Verify module/lesson CRUD operations

**Create Module:**
1. On edit course page, go to "Modules & Lessons" tab
2. Click "Add Module"
3. Enter module title: "Hooks and State Management"
4. Click "Save"

**Expected Results:**
- ✅ Module created
- ✅ Appears in module list
- ✅ Success notification shows

**Add Lesson to Module:**
1. Click "Add Lesson" under the module
2. Fill in lesson details:
   - Title: "Understanding useState"
   - Video URL: `https://example.com/useState.mp4`
   - Duration: 15
3. Click "Save"

**Expected Results:**
- ✅ Lesson created in module
- ✅ Appears in lesson list
- ✅ Progress tracking initialized

**Edit Lesson:**
1. Click edit button on lesson
2. Change title to "Understanding useState - Deep Dive"
3. Click "Save"

**Expected Results:**
- ✅ Lesson updated
- ✅ Changes persist

**Delete Lesson:**
1. Click delete button on lesson
2. Confirm deletion
3. Verify lesson removed from list

**Expected Results:**
- ✅ Lesson deleted
- ✅ Confirmation dialog appears
- ✅ List updates

---

### Scenario 5: Student Enrollment
**Goal:** Verify student enrollment process

**Method 1: Public Enrollment:**
1. Login as student (or not logged in)
2. Navigate to `/courses`
3. Find a public course
4. Click "Enroll"
5. Verify enrolled

**Method 2: Invite Link:**
1. Login as teacher
2. Go to course edit page
3. Click "Generate Invite Link"
4. Copy invite link
5. Logout and open invite link in new tab
6. Create new account (or login)
7. Accept invite
8. Verify enrolled in course

**Expected Results:**
- ✅ Both enrollment methods work
- ✅ Student appears in course student list
- ✅ Course appears in student's enrolled courses

---

### Scenario 6: Course Learning Page (Khan Academy Style)
**Goal:** Verify course player with module/lesson navigation

**Navigation:**
1. Login as student
2. Go to course detail page
3. Click "Start Learning" or "Continue Learning"
4. Verify CourseLearningPage loads
5. Check module/lesson sidebar on left
6. Verify lesson content displays on right

**Lesson Navigation:**
1. Click on different lessons in sidebar
2. Verify lesson content updates
3. Check "Previous" and "Next" buttons work
4. Navigate to first and last lessons
5. Verify buttons disable appropriately

**Video Player:**
1. Watch video for a few seconds
2. Check progress bar updates
3. Try to skip ahead (should prevent)
4. Complete video
5. Check completion message

**Expected Results:**
- ✅ CourseLearningPage renders properly
- ✅ Sidebar shows all modules and lessons
- ✅ Lesson content updates on selection
- ✅ Navigation buttons work
- ✅ Video player prevents skipping
- ✅ Completion logged to database
- ✅ Progress tracking updates

---

### Scenario 7: Test Taking
**Goal:** Verify test functionality

**Take Test:**
1. From lesson page, click "Take Test for This Module"
2. Verify TestPage loads with test title
3. See progress bar and question counter
4. Answer multiple choice questions
5. Navigate between questions using Previous/Next buttons
6. Click on question numbers to jump
7. Click "Submit Test" when all answered

**Expected Results:**
- ✅ Test page loads
- ✅ All questions display correctly
- ✅ Navigation works between questions
- ✅ Progress bar shows current position

**Test Submission:**
1. Submit completed test
2. Verify score calculated correctly
3. See score in large circle
4. View answer review with:
   - Correct answers shown in green
   - Incorrect answers shown in red
   - Feedback for each question
5. Click "Return to Course"
6. Verify redirected to course

**Expected Results:**
- ✅ Score calculated accurately
- ✅ Score > 80% shows "Excellent" message
- ✅ Score > 60% shows "Good Job" message
- ✅ Score < 60% shows "Keep Practicing"
- ✅ Answer review displays correctly
- ✅ Return button works
- ✅ TestSubmission created in database

---

### Scenario 8: Video Progress Tracking
**Goal:** Verify video progress is tracked

**Before Test:**
1. Navigate to course learning page
2. Open MongoDB and check VideoProgress collection
3. Note current progress for a lesson

**During Watching:**
1. Play a video for 30 seconds
2. Close the page
3. Check MongoDB - progress should be logged

**After Completion:**
1. Play video to completion
2. See "Lesson video completed!" message
3. Check database - progress marked as 100%

**Expected Results:**
- ✅ VideoProgress entries created
- ✅ Progress percentage calculated correctly
- ✅ Completion flag set when video finishes
- ✅ Re-watching doesn't create duplicates

---

### Scenario 9: Statistics & Analytics
**Goal:** Verify statistics calculations

**Teacher View:**
1. Navigate to teacher dashboard
2. Check statistics cards:
   - Total Courses
   - Total Students
   - Average Rating
   - Revenue
3. Verify numbers match database

**Student View:**
1. Navigate to student dashboard
2. Check statistics:
   - Average Test Score
   - Learning Streak
   - Course Progress
3. Enroll in new course, check updates

**Course Statistics:**
1. Go to `/api/statistics/course/:courseId`
2. Verify returns enrollment and progress data

**Expected Results:**
- ✅ All statistics calculated from aggregations
- ✅ Numbers update in real-time
- ✅ No hardcoded mock data
- ✅ API endpoints return correct structure

---

### Scenario 10: Error Handling
**Goal:** Verify error handling and user feedback

**Test Invalid Data:**
1. Try to create module without title
2. Verify validation error appears
3. Try to create lesson with invalid video URL
4. Verify URL validation error appears
5. Try to access another user's course
6. Verify access denied

**Test Network Errors:**
1. Open DevTools Network tab
2. Throttle to Offline
3. Try to load course
4. Verify error message displays
5. Restore connection
6. Verify retry works

**Expected Results:**
- ✅ Validation errors show clearly
- ✅ Access control prevents unauthorized access
- ✅ Network errors handled gracefully
- ✅ Toast notifications inform user

---

### Scenario 11: Real Activities Tracking
**Goal:** Verify student activities are logged

**Setup:**
1. Login as student
2. Open MongoDB: db.activities.find()

**Perform Activities:**
1. Enroll in course
2. View a lesson
3. Watch video
4. Submit test
5. Check activities collection

**Expected Results:**
- ✅ Activity created on enrollment with action='enrolled_course'
- ✅ Activity created on lesson view with action='viewed_lesson'
- ✅ Activity created on video progress with metadata
- ✅ Activity created on test submission with score

**Activity API:**
1. Navigate to `/api/activities/my-activities`
2. Verify returns recent activities for student
3. Go to `/api/activities/course/:courseId`
4. Verify returns all course activities

**Expected Results:**
- ✅ Activities API returns correct data
- ✅ Recent activities show on dashboard
- ✅ Activity history queryable

---

### Scenario 12: Mobile Responsiveness
**Goal:** Verify UI works on mobile devices

**Test on Mobile View:**
1. Open DevTools
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select iPhone 12 preset
4. Test course learning page:
   - Sidebar toggles
   - Lesson content readable
   - Video player works
5. Test test page:
   - Questions readable
   - Options clickable
   - Progress bar visible

**Expected Results:**
- ✅ Sidebar collapses on mobile
- ✅ Text remains readable
- ✅ Buttons easily clickable
- ✅ No horizontal scrolling

---

### Scenario 13: Performance
**Goal:** Verify application performance

**Measure Load Times:**
1. Open DevTools Network tab
2. Hard refresh course page (Ctrl+Shift+R)
3. Note total load time (should be < 3s)
4. Check for console errors

**Database Queries:**
1. Add logging to backend queries
2. Verify population of nested data works efficiently
3. Check for N+1 query problems
4. Verify indexes on frequently queried fields

**Expected Results:**
- ✅ Page loads in < 3 seconds
- ✅ No console errors
- ✅ No N+1 queries
- ✅ Efficient database queries

---

## Automated Test Checklist

### Frontend Tests
- [ ] Login/logout flows
- [ ] Route guards work
- [ ] Forms validate correctly
- [ ] API calls succeed
- [ ] Error handling works
- [ ] Responsive layout

### Backend Tests
- [ ] All endpoints return correct data
- [ ] Authentication required where needed
- [ ] Authorization checks work
- [ ] Database operations succeed
- [ ] Error responses meaningful
- [ ] Validation prevents bad data

### Integration Tests
- [ ] Full enrollment flow
- [ ] Course creation → module → lesson → test
- [ ] Student viewing course content
- [ ] Progress tracking end-to-end
- [ ] Statistics calculation

---

## Known Issues & Fixes

### Issue: Video progress not saving
**Fix:** Ensure videoProgressService is properly importing Activity model

### Issue: Duplicate module lesson push
**Fix:** Removed duplicate in lessons.controller.js line 107

### Issue: Nested data not populating
**Fix:** Updated courses.service.js with nested populate

### Issue: TestSubmission unique index error
**Fix:** Ensure create not insertMany in seed.js

---

## Success Criteria

✅ **All tests pass without errors**
✅ **No console errors in DevTools**
✅ **All API endpoints respond correctly**
✅ **Database queries efficient**
✅ **UI responsive on mobile**
✅ **User flows smooth and intuitive**
✅ **Error handling clear and helpful**
✅ **Performance acceptable (< 3s load)**

---

## Test Execution Log

Document test results here:

Date: _______________
Tester: ______________
Status: [ ] Pass [ ] Fail

Notes:
_____________________
_____________________
