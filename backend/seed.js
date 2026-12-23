require('dotenv').config();
const mongoose = require('mongoose');
const seedDatabase = require('./seedData');

const MONGODB_URI =
  process.env.MONGODB_URI ||
  'mongodb+srv://sirmd211_db_user:ItwkCf3XxAGpVP3Q@paper.cwr43rn.mongodb.net/globalbookpublication?retryWrites=true&w=majority';

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    await seedDatabase();
    console.log('Seeding complete!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
