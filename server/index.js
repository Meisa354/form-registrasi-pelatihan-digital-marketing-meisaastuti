const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pelatihan-digital-marketing')
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error. Please ensure MongoDB is running.', err));

// Create Schema
const participantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  reason: { type: String, required: true },
  program: { type: String, default: 'Pelatihan Digital Marketing' },
  createdAt: { type: Date, default: Date.now }
});

const Participant = mongoose.model('Participant', participantSchema);

// API Routes
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, phone, reason } = req.body;
    
    // Create new participant
    const newParticipant = new Participant({
      name,
      email,
      phone,
      reason
    });

    await newParticipant.save();
    
    res.status(201).json({ message: 'Pendaftaran berhasil!', participant: newParticipant });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});

app.get('/api/participants', async (req, res) => {
  try {
    const participants = await Participant.find().sort({ createdAt: -1 });
    res.status(200).json(participants);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
