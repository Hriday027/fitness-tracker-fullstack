const express = require("express");

const Meal = require("../models/Meal");

const authMiddleware = require("../middleware/authMiddleware");

const nutritionData = require("../data/nutritionData");

const router = express.Router();


// ADD MEAL

router.post("/add", authMiddleware, async (req, res) => {

  try {

    const {

      mealType,
      foodName,
      quantity

    } = req.body;

    // Find food in nutrition DB

    const food =
      nutritionData[foodName];

    if (!food) {

      return res.status(404).json({

        message: "Food not found"

      });

    }

    // Quantity factor

    const factor =
      quantity / 100;

    // Auto calculations

    const calories = Math.round(

      food.calories * factor

    );

    const protein = Math.round(

      food.protein * factor

    );

    const carbs = Math.round(

      food.carbs * factor

    );

    const fat = Math.round(

      food.fat * factor

    );

    const meal = new Meal({

      user: req.userId,

      mealType,

      foodName,

      quantity,

      calories,

      protein,

      carbs,

      fat

    });

    await meal.save();

    res.status(201).json({

      message: "Meal added successfully",

      meal

    });

  } catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

});


// GET USER MEALS

router.get("/", authMiddleware, async (req, res) => {

  try {

    const meals = await Meal.find({

      user: req.userId

    }).sort({ createdAt: -1 });

    res.status(200).json(meals);

  } catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

});

module.exports = router;