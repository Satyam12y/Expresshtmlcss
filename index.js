const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const User = require('./modules/User');

const app = express();

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/SatyamDB')
.then(() => console.log('Connected To MongoDB'))
.catch((error) => console.log('MongoDB Error:', error));

// Middleware
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'publics')));
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/register', (req, res) => {
    res.render('register');
});

app.post('/register', async (req, res) => {
    try {
        const { name, email, dateOfBirth, age, password } = req.body;

        const user = new User({
            name,
            email,
            dateOfBirth,
            age,
            password
        });

        await user.save();

        res.send('Registration Successful');
    } catch (error) {
        console.log(error);
        res.send('Error while registering user');
    }
});

// Server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});