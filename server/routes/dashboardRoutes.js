const express = require("express");

const Meal = require("../models/Meal");
const Workout = require("../models/Workout");
const User = require("../models/User");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// DAILY SUMMARY
router.get("/summary", authMiddleware, async (req, res) => {

  try {

    // get user
    const user = await User.findById(req.userId);

    // today's date
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);

    tomorrow.setDate(today.getDate() + 1);

    // get meals
    const meals = await Meal.find({

        user: req.userId,

        date: {
            $gte: today,
            $lt: tomorrow
        }

    });
    // get workouts
    const workouts = await Workout.find({

        user: req.userId,

        date: {
            $gte: today,
            $lt: tomorrow
        }

    });
    // calculate intake
    const totalIntake = meals.reduce(
      (sum, meal) => sum + meal.calories,
      0
    );

    // calculate burned
    const totalBurned = workouts.reduce(
      (sum, workout) => sum + workout.caloriesBurned,
      0
    );

        // recommended calories

    const recommendedCalories =

      user.recommendedCalories || 2000;

    const remainingCalories =

      recommendedCalories - totalIntake;

    // status

    let status = "";


    if (remainingCalories > 500) {

      status =

        "Large calorie deficit today";

    }

    else if (remainingCalories > 0) {

      status =

        "Balanced calorie intake";

    }

    else {

      status =

        "Daily calorie target exceeded";

    }

    res.status(200).json({

      totalIntake,
      totalBurned,
      netCalories: remainingCalories,
      recommendedCalories,
      status

    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// DAILY MEAL BREAKDOWN
router.get("/meals-breakdown", authMiddleware, async (req, res) => {

  try {

    // today's date
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);

    tomorrow.setDate(today.getDate() + 1);

    // get today's meals
    const meals = await Meal.find({

      user: req.userId,

      date: {
        $gte: today,
        $lt: tomorrow
      }

    });

    // meal totals
    let breakfast = 0;
    let lunch = 0;
    let snacks = 0;
    let dinner = 0;

    meals.forEach((meal) => {

      if (meal.mealType === "Breakfast") {
        breakfast += meal.calories;
      }

      else if (meal.mealType === "Lunch") {
        lunch += meal.calories;
      }

      else if (meal.mealType === "Snacks") {
        snacks += meal.calories;
      }

      else if (meal.mealType === "Dinner") {
        dinner += meal.calories;
      }

    });

    res.status(200).json({

      breakfast,
      lunch,
      snacks,
      dinner

    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// DAILY WORKOUT BREAKDOWN
router.get("/workout-breakdown", authMiddleware, async (req, res) => {

  try {

    // today's date
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);

    tomorrow.setDate(today.getDate() + 1);

    // get today's workouts
    const workouts = await Workout.find({

      user: req.userId,

      date: {
        $gte: today,
        $lt: tomorrow
      }

    });

    // category totals
    let chest = 0;
    let legs = 0;
    let cardio = 0;
    let back = 0;
    let arms = 0;

    workouts.forEach((workout) => {

      if (workout.category === "Chest") {
        chest += workout.caloriesBurned;
      }

      else if (workout.category === "Legs") {
        legs += workout.caloriesBurned;
      }

      else if (workout.category === "Cardio") {
        cardio += workout.caloriesBurned;
      }

      else if (workout.category === "Back") {
        back += workout.caloriesBurned;
      }

      else if (workout.category === "Arms") {
        arms += workout.caloriesBurned;
      }

    });

    res.status(200).json({

      chest,
      legs,
      cardio,
      back,
      arms

    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// WEEKLY NUTRITION ANALYTICS

router.get(

  "/weekly-nutrition",

  authMiddleware,

  async (req, res) => {

    try {

      const meals = await Meal.find({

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

        Sun: {
          calories: 0,
          protein: 0
        },

        Mon: {
          calories: 0,
          protein: 0
        },

        Tue: {
          calories: 0,
          protein: 0
        },

        Wed: {
          calories: 0,
          protein: 0
        },

        Thu: {
          calories: 0,
          protein: 0
        },

        Fri: {
          calories: 0,
          protein: 0
        },

        Sat: {
          calories: 0,
          protein: 0
        }

      };


      meals.forEach((meal) => {

        const day =

          weekDays[
            new Date(meal.createdAt).getDay()
          ];


        stats[day].calories +=

          meal.calories || 0;


        stats[day].protein +=

          meal.protein || 0;

      });


      const formattedData =

        Object.keys(stats).map((day) => ({

          day,

          calories:

            stats[day].calories,

          protein:

            stats[day].protein

        }));


      res.status(200).json(

        formattedData

      );

    }

    catch (error) {

      res.status(500).json({

        message: error.message

      });

    }

  }

);

module.exports = router;