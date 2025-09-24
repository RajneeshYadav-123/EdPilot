const express = require('express');
const Qual = require('../model/qualification');

const postQual = async (req, res) => {
    try {

        const { userId } = req.params;
        const { standard, subjects } = req.body;

        if (!userId || !standard || !subjects || !Array.isArray(subjects)) {
            return res.status(400).json({ message: 'Missing required fields: userId, standard, or subjects array' });
        }

        const newQualification = new Qual({
            userId,
            standard,
            subjects
        });

        const savedQualification = await newQualification.save();

        res.status(201).json({
            message: 'Qualification added successfully',
            data: savedQualification
        });
    } catch (error) {
        console.error('Error saving qualification:', error);
        res.status(400).json({ message: error.message });
    }
};

const getQual = async (req, res) => {
    try {
        const { userId } = req.params;

        if (!userId) {
            return res.status(400).json({ message: 'Missing required field: userId' });
        }

        const qualifications = await Qual.find({ userId });

        if (!qualifications || qualifications.length === 0) {
            return res.status(404).json({ message: 'No qualifications found for this user' });
        }

        res.status(200).json({
            message: 'Qualifications retrieved successfully',
            data: qualifications
        });
    } catch (error) {
        console.error('Error retrieving qualifications:', error);
        res.status(500).json({ message: error.message });
    }
};

const updateQual = async (req, res) => {
    try {
        const { userId } = req.params;
        const { qualId, standard, subjects } = req.body;

        if (!qualId || !userId) {
            return res.status(400).json({ message: 'Missing required fields: qualId or userId' });
        }

        if (!standard && (!subjects || !Array.isArray(subjects))) {
            return res.status(400).json({ message: 'At least one field (standard or subjects) must be provided for update' });
        }

        const qualification = await Qual.findOne({ _id: qualId, userId });

        if (!qualification) {
            return res.status(404).json({ message: 'Qualification not found or user not authorized' });
        }

        if (standard) qualification.standard = standard;
        if (subjects) qualification.subjects = subjects;

        const updatedQualification = await qualification.save();

        res.status(200).json({
            message: 'Qualification updated successfully',
            data: updatedQualification
        });
    } catch (error) {
        console.error('Error updating qualification:', error);
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    postQual,
    getQual,
    updateQual
};