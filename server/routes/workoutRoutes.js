const express = require("express");

const Workout = require("../models/Workout");

const User = require("../models/User");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const metValues = {

  // Strength

  "Bench Press": 5.0,
  "Incline Dumbbell Press": 5.5,
  "Chest Fly": 4.5,
  "Push Ups": 4.0,

  "Deadlift": 6.0,
  "Lat Pulldown": 5.0,
  "Barbell Row": 5.5,
  "Pull Ups": 6.0,

  "Squats": 6.5,
  "Leg Press": 5.5,
  "Lunges": 5.0,
  "Romanian Deadlift": 6.0,

  "Overhead Press": 5.0,
  "Lateral Raises": 4.0,

  "Bicep Curls": 3.5,
  "Hammer Curls": 3.5,
  "Tricep Pushdown": 4.0,

  // Cardio

  Running: 9.8,
  Cycling: 7.5,
  Swimming: 8.3,
  Yoga: 3.0

};

const calculateCalories = (

  MET,
  weight,
  duration

) => {

  return Math.round(

    ((MET * 3.5 * weight) / 200)

    * duration

  );

};

// ADD WORKOUT
router.post("/add", authMiddleware, async (req, res) => {

  try {

    const {

      category,
      muscleGroup,
      exercise,

      sets,
      reps,
      weight,

      duration,
      distance,

      notes

    } = req.body;

    let caloriesBurned = 0;

    const user = await User.findById(

  req.userId

);

const bodyWeight =

  user.weight || 70;

    // Strength Workouts

    // Strength Workouts

if (category === "Strength") {

  const MET =

    metValues[exercise] || 5;


  const estimatedDuration =

    Math.max(

      ((sets || 1) *

      (reps || 1)) / 5,

      10

    );


  caloriesBurned =

    calculateCalories(

      MET,

      bodyWeight,

      estimatedDuration

    );

}


// Running

else if (category === "Running") {

  caloriesBurned =

    calculateCalories(

      metValues.Running,

      bodyWeight,

      duration || 0

    );

}


// Cycling

else if (category === "Cycling") {

  caloriesBurned =

    calculateCalories(

      metValues.Cycling,

      bodyWeight,

      duration || 0

    );

}


// Swimming

else if (category === "Swimming") {

  caloriesBurned =

    calculateCalories(

      metValues.Swimming,

      bodyWeight,

      duration || 0

    );

}


// Yoga

else if (category === "Yoga") {

  caloriesBurned =

    calculateCalories(

      metValues.Yoga,

      bodyWeight,

      duration || 0

    );

}

    const workout = new Workout({

      user: req.userId,

      category,
      muscleGroup,
      exercise,

      sets,
      reps,
      weight,

      duration,
      distance,

      caloriesBurned,

      notes

    });

    await workout.save();

    res.status(201).json({

      message: "Workout added successfully",

      workout

    });

  } catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

});

// GET ALL USER WORKOUTS
router.get("/", authMiddleware, async (req, res) => {

  try {

    const today = new Date();

today.setHours(0, 0, 0, 0);

const tomorrow = new Date(today);

tomorrow.setDate(

  today.getDate() + 1

);

const workouts = await Workout.find({

  user: req.userId,

  date: {

    $gte: today,

    $lt: tomorrow

  }

}).sort({ createdAt: -1 });

    res.status(200).json(workouts);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// WEEKLY ANALYTICS

router.get("/weekly-stats", authMiddleware, async (req, res) => {

  try {

    const workouts = await Workout.find({

      user: req.userId

    });

    const weekDays = [

      "Sun",
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat"

    ];

    const stats = {

      Sun: 0,
      Mon: 0,
      Tue: 0,
      Wed: 0,
      Thu: 0,
      Fri: 0,
      Sat: 0

    };

    workouts.forEach((workout) => {

      const day =
        weekDays[
          new Date(workout.createdAt).getDay()
        ];

      stats[day] +=
        workout.caloriesBurned || 0;

    });

    const formattedData = Object.keys(stats).map((day) => ({

      day,

      calories: stats[day]

    }));

    res.status(200).json(formattedData);

  } catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

});

module.exports = router;