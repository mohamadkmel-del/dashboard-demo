import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Team from './models/Team.js';

dotenv.config();

const teamsData = [
  { name: 'Platform Engineering', department: 'Engineering', status: 'Green', statusNote: 'All systems operational' },
  { name: 'Frontend Guild', department: 'Engineering', status: 'Amber', statusNote: '2 blockers under review' },
  { name: 'Data & Analytics', department: 'Data', status: 'Red', statusNote: 'Critical pipeline failure' },
  { name: 'Mobile Squad', department: 'Engineering', status: 'Green', statusNote: 'Sprint on track' },
  { name: 'Security & Compliance', department: 'Operations', status: 'Amber', statusNote: 'Audit findings in progress' },
  { name: 'DevOps & Infrastructure', department: 'Operations', status: 'Green', statusNote: 'Deployments stable' }
];

export const seedTeams = async () => {
  try {
    await Team.deleteMany({});
    await Team.insertMany(teamsData);
    console.log('Teams seeded successfully');
  } catch (err) {
    console.error('Error seeding teams:', err);
  }
};

// Run if called directly
const runSeed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await seedTeams();
  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');
};

runSeed();
