
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const { GoogleGenAI } = require('@google/genai');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Create Gemini AI client
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// Chat API
app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                error: 'Please enter a question.'
            });
        }

        const response = await ai.models.generateContent({
           model: 'gemini-3.5-flash-lite',
            contents: message
        });

        res.json({
            reply: response.text
        });

    } catch (error) {
        console.error('Gemini Error:', error.message);

        res.status(500).json({
            error: 'Unable to generate response. Please try again.'
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
