const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  age: Number,

  gender: {

  type: String,

  enum: [

    "Male",
    "Female",
    "Other"

  ]

}, 

  height: Number,

  weight: Number,

  activityLevel: {

  type: String,

  enum: [

    "Sedentary",
    "Moderate",
    "Active",
    "Athlete"

  ]

},

  goal: {

  type: String,

  enum: [

    "Lean",
    "Maintain",
    "Bulk",
    "Fat Loss"

  ]

},

  bmi: Number,

  recommendedCalories: Number,

  recommendedProtein: Number,

  recommendedCarbs: Number,

  recommendedFat: Number

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);