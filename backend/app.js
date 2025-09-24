require('dotenv').config()

const express = require('express');

const mongoose = require('mongoose');
const cors = require('cors');
const auths = require('./routes/authRoutes');
const profile = require('./routes/profileRoutes');
const guidanceRoutes = require('./routes/guidance.routes');
const uni = require('./routes/uniRoutes')

const app = express();

app.use(cors({
    origin: true,
    credentials: true
}));

app.use(express.json());

app.use('/auth',auths);
app.use('/profile',profile)
app.use('/api/guidance', guidanceRoutes);
app.use('/',uni);

mongoose.connect(process.env.MONGO)
    .then(() => {
        app.listen(process.env.PORT, () => {
            console.log("Listening everything", process.env.PORT)
        });
    })
    .catch((error) => {
        console.log(error);
    })

// mongoose.connect(process.env.MONGO_URI)
//     .then(() => console.log('Connected to MongoDB'))
//   .catch((error) => console.error('MongoDB connection error:', error));


// module.exports = app;


