import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true // Mandatory
    },
    email: { 
        type: String, 
        required: true, // Mandatory
        unique: true // Good practice for emails
    },
    phone: { 
        type: Number, // Numbers only, no strings
        required: false // Optional
    }
});

export default userSchema;