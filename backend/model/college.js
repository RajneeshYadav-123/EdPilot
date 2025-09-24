const mongoose = require('mongoose');

const universitySchema = new mongoose.Schema({
    universityName: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
    },
    password: {
        type: String,
        required: true,
        minlength: [8, 'Password must be at least 8 characters long']
    },
    coursesOffered: [{
        courseName: {
            type: String,
            required: true,
            trim: true
        },
        duration: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            trim: true
        }
    }],
    eligibilityCriteria: [{
        courseName: {
            type: String,
            required: true,
            trim: true
        },
        criteria: {
            type: String,
            required: true,
            trim: true
        },
        minQualification: {
            type: String,
            required: true
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const University = mongoose.model('University', universitySchema);

module.exports = University ;