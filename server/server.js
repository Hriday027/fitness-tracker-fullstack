const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");

const workoutRoutes = require("./routes/workoutRoutes");

const mealRoutes = require("./routes/mealRoutes");

const dashboardRoutes = require("./routes/dashboardRoutes");

const profileRoutes = require("./routes/profileRoutes");

// Middleware
app.use(express.json());
app.use(cors());

app.use('/api/auth', authRoutes);

app.use('/api/test', testRoutes);

app.use("/api/workouts", workoutRoutes);

app.use("/api/meals", mealRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/profile", profileRoutes);

app.get('/', (req, res) => {
  res.send('Fitness Tracker Api Running');
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})
.catch((err) => {
  console.log(err);
});
