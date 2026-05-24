const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  category: {
    type: String,
    required: true
  },

  muscleGroup: String,

  exercise: {
    type: String,
    required: true
  },

  sets: Number,

  reps: Number,

  weight: Number,

  duration: Number,

  distance: Number,

  caloriesBurned: Number,

  completed: {
    type: Boolean,
    default: false
  },

  notes: String,

  date: {
    type: Date,
    default: Date.now
  }

}, { timestamps: true });

module.exports = mongoose.model("Workout", workoutSchema);