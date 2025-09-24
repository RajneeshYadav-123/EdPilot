const express = require('express')
const bcrypt = require('bcrypt');

const User = require('../model/user')

const userRegister = async (req, res) => {
    const { name, email, password } = req.body;

    if (password.length < 8) {
        return req.status(400).json({ message: "Minimum 8 characters are required" });
    }

    try {
        const hash = await bcrypt.hash(password, 12);

        const user = await User.create({ name, email, password: hash });

        res.status(200).json({
            user: { _id: user._id, name: user.name, email: user.email }
        });
    }
    catch (error) {
        console.error(error);
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Email already registered.' });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: 'Invalid email format.' });
        }

        res.status(500).json({ error: 'Registration failed.' });
    }
};

const userLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) throw new Error('Incorrect Email');

        const auth = await bcrypt.compare(password, user.password);

        if (!auth) throw new Error('Incorrect Password');

        res.status(200).json({
            user: { _id: user._id, name: user.name, email: user.email },
            message: "Login Successful"
        });
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};


const userLogout = async (req, res) => {
    try {
        res.status(200).json({ message: 'Logout successful. Please clear client-side authentication data.' });
    } catch (error) {
        console.error('Error during logout:', error);
        res.status(500).json({ error: 'Logout failed.' });
    }
};

module.exports = {
    userRegister,
    userLogin,
    userLogout
}