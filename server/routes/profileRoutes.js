const express = require("express");

const User = require("../models/User");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// UPDATE PROFILE
router.post("/setup", authMiddleware, async (req, res) => {

  try {

    const {
      age,
      gender,
      height,
      weight,
      activityLevel,
      goal
    } = req.body;

    // find user
    const user = await User.findById(req.userId);

    // BMI
    const heightInMeters = height / 100;

    const bmi =
      weight / (heightInMeters * heightInMeters);

    // BMR
    let bmr = 0;

    if (gender === "Male") {

      bmr =
        (10 * weight) + (6.25 * height) - (5 * age) + 5;

    }

    else {

      bmr =
        (10 * weight) + (6.25 * height) - (5 * age) - 161;

    }

    // Activity Multiplier
    let multiplier = 1.2;

    if (activityLevel === "Light") {
      multiplier = 1.375;
    }

    else if (activityLevel === "Moderate") {
      multiplier = 1.55;
    }

    else if (activityLevel === "Heavy") {
      multiplier = 1.725;
    }

    // TDEE
    const tdee = bmr * multiplier;

    // Goal Calories
    let recommendedCalories = tdee;

    if (goal === "Lose Weight") {
      recommendedCalories = tdee - 400;
    }

    else if (goal === "Gain Muscle") {
      recommendedCalories = tdee + 300;
    }

    // update user
    user.age = age;
    user.gender = gender;
    user.height = height;
    user.weight = weight;
    user.activityLevel = activityLevel;
    user.goal = goal;

    user.bmi = bmi.toFixed(1);

    user.recommendedCalories =
      Math.round(recommendedCalories);

    await user.save();

    res.status(200).json({

      message: "Profile updated successfully",

      bmi: bmi.toFixed(1),

      bmr: Math.round(bmr),

      tdee: Math.round(tdee),

      recommendedCalories:
        Math.round(recommendedCalories)

    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;