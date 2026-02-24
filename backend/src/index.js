import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import Team from './models/Team.js';
import { seedTeams } from './seed.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
    
    // Seed data if database is empty
    const count = await Team.countDocuments();
    if (count === 0) {
      await seedTeams();
      console.log('Database seeded');
    }
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
  }
};

// Auth Middleware
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  const token = authHeader.split(' ')[1];
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

// Dummy user (seeded)
const dummyUser = {
  email: 'admin@company.com',
  password: await bcrypt.hash('Admin@123', 10)
};

// Login endpoint
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }
  
  // Check against dummy user
  if (email !== dummyUser.email) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  const isMatch = await bcrypt.compare(password, dummyUser.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  // Generate JWT
  const token = jwt.sign(
    { email: dummyUser.email },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
  
  res.json({ token });
});

// Protected routes
app.get('/api/teams', verifyToken, async (req, res) => {
  try {
    const teams = await Team.find({}, 'id name department');
    res.json(teams);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/teams/rag-status', verifyToken, async (req, res) => {
  try {
    const teams = await Team.find({}, 'id name department status statusNote');
    const ragStatus = teams.map(team => ({
      teamId: team._id,
      teamName: team.name,
      department: team.department,
      status: team.status,
      statusNote: team.statusNote
    }));
    res.json(ragStatus);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();

export default app;
