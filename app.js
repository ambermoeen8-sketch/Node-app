
const express = require('express');

const app = express();

const PORT = 3000;

// Home route
app.get('/', (req, res) => {
    res.send('Hello! My first Node.js Express App 🚀');
});

// About route
app.get('/about', (req, res) => {
    res.send('This is my simple Express application.');
});
app.get('/signup', (req, res) => {
    res.send('This is my simple signup page.');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
