const express = require("express");

const Workout = require("../models/Workout");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const exerciseFactors = {

  "Bench Press": 0.12,
  "Incline Dumbbell Press": 0.11,
  "Chest Fly": 0.10,
  "Push Ups": 0.08,

  "Deadlift": 0.18,
  "Lat Pulldown": 0.12,
  "Barbell Row": 0.13,
  "Pull Ups": 0.10,

  "Squats": 0.16,
  "Leg Press": 0.14,
  "Lunges": 0.13,
  "Romanian Deadlift": 0.15,

  "Overhead Press": 0.11,
  "Lateral Raises": 0.08,

  "Bicep Curls": 0.07,
  "Hammer Curls": 0.07,
  "Tricep Pushdown": 0.08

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

    // Strength Workouts

    if (category === "Strength") {

      const factor =
        exerciseFactors[exercise] || 0.1;

      caloriesBurned = Math.round(

        ((sets || 0) *
          (reps || 0) *
          (weight || 0) *
          factor) / 10

      );

    }

    // Running

    else if (category === "Running") {

      caloriesBurned = Math.round(

        (duration || 0) * 10

      );

    }

    // Cycling

    else if (category === "Cycling") {

      caloriesBurned = Math.round(

        (distance || 0) * 30

      );

    }

    // Swimming

    else if (category === "Swimming") {

      caloriesBurned = Math.round(

        (duration || 0) * 12

      );

    }

    // Yoga

    else if (category === "Yoga") {

      caloriesBurned = Math.round(

        (duration || 0) * 4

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

    const workouts = await Workout.find({
      user: req.userId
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