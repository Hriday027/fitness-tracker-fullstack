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


    // Find User

    const user = await User.findById(

      req.userId

    );


    // BMI

    const heightInMeters =

      height / 100;

    const bmi =

      weight /

      (heightInMeters * heightInMeters);


    // BMR

    let bmr = 0;

    if (gender === "Male") {

      bmr =

        (10 * weight) +

        (6.25 * height) -

        (5 * age) +

        5;

    }

    else {

      bmr =

        (10 * weight) +

        (6.25 * height) -

        (5 * age) -

        161;

    }


    // Activity Multiplier

    let multiplier = 1.2;

    if (activityLevel === "Moderate") {

      multiplier = 1.375;

    }

    else if (activityLevel === "Active") {

      multiplier = 1.55;

    }

    else if (activityLevel === "Athlete") {

      multiplier = 1.9;

    }


    // TDEE

    const tdee =

      bmr * multiplier;


    // Goal Calories

    let recommendedCalories = tdee;

    if (goal === "Lean") {

      recommendedCalories =
        tdee - 200;

    }

    else if (goal === "Fat Loss") {

      recommendedCalories =
        tdee - 500;

    }

    else if (goal === "Bulk") {

      recommendedCalories =
        tdee + 300;

    }

// Macro Distribution

let proteinFactor = 1.6;

let fatFactor = 0.9;


// Goal Based Macros

if (goal === "Fat Loss") {

  proteinFactor = 2.2;

  fatFactor = 0.7;

}

else if (goal === "Lean") {

  proteinFactor = 2.0;

  fatFactor = 0.8;

}

else if (goal === "Bulk") {

  proteinFactor = 1.8;

  fatFactor = 1.0;

}


// Protein

const recommendedProtein =

  Math.round(

    weight * proteinFactor

  );


// Fat

const recommendedFat =

  Math.round(

    weight * fatFactor

  );


// Remaining Calories For Carbs

const remainingCalories =

  recommendedCalories -

  (recommendedProtein * 4) -

  (recommendedFat * 9);


// Carbs

const recommendedCarbs =

  Math.round(

    remainingCalories / 4

  );


    // Save User Data

    user.age = age;

    user.gender = gender;

    user.height = height;

    user.weight = weight;

    user.activityLevel =
      activityLevel;

    user.goal = goal;

    user.bmi =
      bmi.toFixed(1);

    user.recommendedCalories =

      Math.round(recommendedCalories);

    user.recommendedProtein =

      recommendedProtein;

    user.recommendedCarbs =

      recommendedCarbs;

    user.recommendedFat =

      recommendedFat;


    await user.save();


    res.status(200).json({

      message:
        "Profile updated successfully",

      bmi:
        bmi.toFixed(1),

      bmr:
        Math.round(bmr),

      tdee:
        Math.round(tdee),

      recommendedCalories:
        Math.round(recommendedCalories),

      recommendedProtein,

      recommendedCarbs,

      recommendedFat

    });

  }

  catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

});


// GET PROFILE

router.get("/", authMiddleware, async (req, res) => {

  try {

    const user = await User.findById(

      req.userId

    ).select("-password");


    res.status(200).json(user);

  }

  catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

});


module.exports = router;