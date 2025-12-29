require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('./models/User');

async function testLogin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const user = await User.findOne({ email: 'student1@eduplatform.com' }).select('+password');
    console.log('User found:', user?.name, user?.email);
    
    if (user) {
      const passwordMatch = await user.comparePassword('StudentPass123!');
      console.log('Password match:', passwordMatch);
      
      const wrongPasswordMatch = await user.comparePassword('WrongPassword');
      console.log('Wrong password match:', wrongPasswordMatch);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

testLogin();
