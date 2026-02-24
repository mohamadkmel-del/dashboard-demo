import mongoose from 'mongoose';

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Red', 'Amber', 'Green'],
    required: true
  },
  statusNote: {
    type: String,
    required: true
  }
});

const Team = mongoose.model('Team', teamSchema);

export default Team;
