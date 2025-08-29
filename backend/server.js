// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Festival = require('./models/Festival');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/festive-finds", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected successfully!"))
.catch(err => console.error("❌ MongoDB connection error:", err));

app.get('/api/festivals', async (req, res) => {
    try {
        const festivals = await Festival.find();
        res.json(festivals);
    } catch (error) {
        // ✨ NEW: Detailed error logging added below
        console.error("--- ERROR FETCHING FESTIVALS ---");
        console.error(error); // This will print the full error to the terminal
        res.status(500).json({ message: "A detailed error occurred", error: error.message });
    }
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});