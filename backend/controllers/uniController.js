const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const UniversityModel = require('../model/college'); 

// Signup Controller
const registerUniversity = async (req, res) => {
    try {
        const { universityName: uniName, email: uniEmail, password: uniPassword, coursesOffered, eligibilityCriteria } = req.body;

        if (!uniName || !uniEmail || !uniPassword) {
            return res.status(400).json({ message: 'University name, email, and password are required' });
        }

      
        const saltRounds = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(uniPassword, saltRounds);

        const newUniversity = new UniversityModel({
            universityName: uniName,
            email: uniEmail,
            password: hashedPassword,
            coursesOffered: coursesOffered || [],
            eligibilityCriteria: eligibilityCriteria || [],
        });

        await newUniversity.save();

        res.status(201).json({
            message: 'University registered successfully',
            user: { id: newUniversity._id, universityName: uniName, email: uniEmail }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const authenticateUniversity = async (req, res) => {
    try {
        const { email: loginEmail, password: loginPassword } = req.body;

        if (!loginEmail || !loginPassword) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const foundUniversity = await UniversityModel.findOne({ email: loginEmail });
        if (!foundUniversity) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const isPasswordValid = await bcrypt.compare(loginPassword, foundUniversity.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        res.status(200).json({
            message: 'Login successful',
            user: { id: foundUniversity._id, universityName: foundUniversity.universityName, email: foundUniversity.email }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const fetchUniversityDetails = async (req, res) => {
    try {
        const { universityId: uniId } = req.body;

        if (!mongoose.Types.ObjectId.isValid(uniId)) {
            return res.status(400).json({ message: 'Invalid university ID' });
        }

        const universityDetails = await UniversityModel.findById(uniId).select('-password');
        if (!universityDetails) {
            return res.status(404).json({ message: 'University not found' });
        }

        res.status(200).json(universityDetails);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    registerUniversity,
    authenticateUniversity,
    fetchUniversityDetails
};
