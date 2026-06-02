import express from 'express';
import mongoose from 'mongoose';

const app = express();
const port = Number(process.env.PORT ?? 8000);
const mongoUrl = process.env.MONGO_URL ?? 'mongodb://127.0.0.1:27017/octofit';

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ status: 'OctoFit Tracker backend is running' });
});

async function start() {
  try {
    await mongoose.connect(mongoUrl);
    console.log('Connected to MongoDB at', mongoUrl);
    app.listen(port, () => {
      console.log(`Backend listening on port ${port}`);
    });
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
}

start();
