import mongoose from 'mongoose';
import userSchema from '../schemas/userSchema.js';

// The third argument ensures it hits your specific collection in Atlas
const User = mongoose.model('User', userSchema, 'expTableOn');

export default User;