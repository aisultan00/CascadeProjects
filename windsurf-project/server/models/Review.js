// server/models/Review.js

const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  text: { type: String },
}, { timestamps: true });

// Ensure a student can only review a course once
reviewSchema.index({ course: 1, student: 1 }, { unique: true });

// Static method to calculate average rating for a teacher
reviewSchema.statics.calculateAverageRating = async function (teacherId) {
  const Course = this.model('Course');
  const courses = await Course.find({ teacher: teacherId });
  const courseIds = courses.map(course => course._id);

  const stats = await this.aggregate([
    { $match: { course: { $in: courseIds } } },
    {
      $group: {
        _id: null,
        avgRating: { $avg: '$rating' },
      },
    },
  ]);

  try {
    const User = this.model('User');
    await User.findByIdAndUpdate(teacherId, {
      'teacherInfo.rating': stats.length > 0 ? stats[0].avgRating : 0,
    });
  } catch (err) {
    console.error(err);
  }
};

// Recalculate teacher rating on save
reviewSchema.post('save', async function () {
  const course = await this.model('Course').findById(this.course);
  if (course) {
    await this.constructor.calculateAverageRating(course.teacher);
  }
});

// Recalculate teacher rating on remove
reviewSchema.post('remove', async function () {
    const course = await this.model('Course').findById(this.course);
    if (course) {
      await this.constructor.calculateAverageRating(course.teacher);
    }
});

module.exports = mongoose.model('Review', reviewSchema);
