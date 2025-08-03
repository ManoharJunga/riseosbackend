import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

import authRoutes from './routes/authRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js'
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

console.log('Middlewares applied');

// Routes
app.use('/api/auth', (req, res, next) => {
  console.log(`[AUTH ROUTE] ${req.method} ${req.url}`);
  next();
}, authRoutes);

app.use('/api/profile', (req, res, next) => {
  console.log(`[PROFILE ROUTE] ${req.method} ${req.url}`);
  next();
}, profileRoutes);

app.use('/api/jobs', (req, res, next) => {
  console.log(`[JOBS ROUTE] ${req.method} ${req.url}`);
  next();
}, jobRoutes);
app.use("/api/payments", paymentRoutes);

console.log('Routes mounted');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5001, () => console.log("Server running on port 5001"));
  })
  .catch(err => {
    console.error("DB connection error:", err);
  });
