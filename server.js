const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));


app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    
    console.log(`New message from ${name} (${email}):`);
    console.log(message);
    console.log('-----------------------------------');

    res.status(200).json({ success: true, message: 'Message received successfully!' });
});

app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Backend server is running on http://localhost:${PORT}`);
    });
}

module.exports = app;
