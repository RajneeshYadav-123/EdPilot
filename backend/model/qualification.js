const mongoose = require('mongoose');

const qualSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    standard: {
        type: String,
        required: true,
        trim: true
    },
    subjects: [{
        subjectName: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },
        obtainedMarks: {
            type: Number,
            required: true,
            min: [0, 'Marks cannot be negative'],
            validate: {
                validator: function(value) {
                    return value <= this.totalMarks;
                },
                message: 'Obtained marks cannot exceed total marks'
            }
        },
        totalMarks: {
            type: Number,
            required: true,
            min: [0, 'Total marks cannot be negative']
        }
    }],
});

const Qual = mongoose.model('Qualification', qualSchema);

module.exports = Qual;