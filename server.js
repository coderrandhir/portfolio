const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    // In a real application, you would save this to a database or send an email.
    // For now, we will just log it and return a success response.
    console.log(`New message from ${name} (${email}):`);
    console.log(message);
    console.log('-----------------------------------');

    res.status(200).json({ success: true, message: 'Message received successfully!' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Backend server is running on http://localhost:${PORT}`);
});
