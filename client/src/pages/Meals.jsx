import { useEffect, useState } from "react";

import axios from "axios";

import { Plus, X } from "lucide-react";

import { BASE_URL } from "../utils/api";

function Meals() {

  const [showModal, setShowModal] = useState(false);

  const [mealData, setMealData] = useState({

    mealType: "Breakfast",

    foodName: "Oats",

    quantity: ""

  });

  const [meals, setMeals] = useState([]);

  const foodOptions = [

    // Breakfast

    "Oats",
    "Poha",
    "Upma",
    "Bread",
    "PeanutButter",
    "Egg",
    "Milk",
    "GreekYogurt",

    // Indian Meals

    "Rice",
    "BrownRice",
    "Roti",
    "Dal",
    "Rajma",
    "Chole",
    "Paneer",
    "Chicken",
    "Fish",
    "Biryani",

    // Fruits

    "Banana",
    "Apple",
    "Mango",
    "Orange",
    "Watermelon",

    // Snacks

    "Almonds",
    "Cashews",
    "Popcorn",
    "DarkChocolate",

    // Fitness Foods

    "WheyProtein",
    "Tofu",
    "SweetPotato",
    "Broccoli",

    // Drinks

    "Coffee",
    "GreenTea",
    "OrangeJuice"

  ];

  const handleChange = (e) => {

    setMealData({

      ...mealData,

      [e.target.name]: e.target.value

    });

  };

  const fetchMeals = async () => {

    try {

      const token =
        localStorage.getItem("token");

      const response = await axios.get(

        `${BASE_URL}/api/meals`,

        {
          headers: {
            authorization: token
          }
        }

      );

      setMeals(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleMealSubmit = async () => {

    try {

      const token =
        localStorage.getItem("token");

      await axios.post(

        `${BASE_URL}/api/meals/add`,

        mealData,

        {
          headers: {
            authorization: token
          }
        }

      );

      setShowModal(false);

      fetchMeals();

      setMealData({

        mealType: "Breakfast",

        foodName: "Oats",

        quantity: ""

      });

    } catch (error) {

      console.log(error);

      alert("Failed to add meal");

    }

  };

  useEffect(() => {

    fetchMeals();

  }, []);

  const breakfastMeals = meals.filter(

    (meal) => meal.mealType === "Breakfast"

  );

  const lunchMeals = meals.filter(

    (meal) => meal.mealType === "Lunch"

  );

  const dinnerMeals = meals.filter(

    (meal) => meal.mealType === "Dinner"

  );

  const snackMeals = meals.filter(

    (meal) => meal.mealType === "Snacks"

  );

  const totalCalories = meals.reduce(

  (acc, meal) => acc + meal.calories,

  0

);

const totalProtein = meals.reduce(

  (acc, meal) => acc + meal.protein,

  0

);

const totalCarbs = meals.reduce(

  (acc, meal) => acc + meal.carbs,

  0

);

const totalFat = meals.reduce(

  (acc, meal) => acc + meal.fat,

  0

);

const breakfastCalories = breakfastMeals.reduce(

  (acc, meal) => acc + meal.calories,

  0

);

const lunchCalories = lunchMeals.reduce(

  (acc, meal) => acc + meal.calories,

  0

);

const dinnerCalories = dinnerMeals.reduce(

  (acc, meal) => acc + meal.calories,

  0

);

const snackCalories = snackMeals.reduce(

  (acc, meal) => acc + meal.calories,

  0

);

  return (

    <div className="min-h-screen bg-[#14110f] text-white px-8 py-10">

      {/* Header */}

      <div className="flex items-center justify-between mb-12">

        <div>

          <p className="text-[#c2b6ab] text-sm mb-3 tracking-wide uppercase">

            Nutrition Tracker

          </p>

          <h1 className="text-5xl font-semibold tracking-tight text-[#f8f5f2]">

            Meals & Nutrition

          </h1>

          <p className="text-[#9f9489] mt-4 text-[15px] max-w-xl leading-relaxed">

            Track your meals, monitor nutrition intake, and maintain balance throughout the day.

          </p>

        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-3 bg-[#2a211c] hover:bg-[#332923] transition px-6 py-4 rounded-2xl border border-[#3d322b]"
        >

          <Plus size={18} />

          <span className="text-[15px] font-medium">

            Add Meal

          </span>

        </button>

      </div>

      {/* Nutrition Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">

        <div className="bg-[#1d1815] rounded-3xl p-7 border border-[#2e2722]">

          <p className="text-[#9f9489] text-sm mb-5">

            Calories

          </p>

          <h2 className="text-5xl font-semibold text-[#fffaf5]">

            0

          </h2>

          <p className="text-[#b8aa9d] mt-4 text-sm">

            kcal consumed today

          </p>

        </div>

        <div className="bg-[#1d1815] rounded-3xl p-7 border border-[#2e2722]">

          <p className="text-[#9f9489] text-sm mb-5">

            Protein

          </p>

          <h2 className="text-5xl font-semibold text-[#fffaf5]">

            {totalProtein}g

          </h2>

          <p className="text-[#b8aa9d] mt-4 text-sm">

            daily intake

          </p>

        </div>

        <div className="bg-[#1d1815] rounded-3xl p-7 border border-[#2e2722]">

          <p className="text-[#9f9489] text-sm mb-5">

            Carbohydrates

          </p>

          <h2 className="text-5xl font-semibold text-[#fffaf5]">

            {totalCarbs}g

          </h2>

          <p className="text-[#b8aa9d] mt-4 text-sm">

            energy source

          </p>

        </div>

        <div className="bg-[#1d1815] rounded-3xl p-7 border border-[#2e2722]">

          <p className="text-[#9f9489] text-sm mb-5">

            Fats

          </p>

          <h2 className="text-5xl font-semibold text-[#fffaf5]">

            {totalFat}g

          </h2>

          <p className="text-[#b8aa9d] mt-4 text-sm">

            healthy balance

          </p>

        </div>

      </div>

      {/* Meal Sections */}

      <div className="space-y-8">

        {/* Breakfast */}

        <div className="bg-[#1a1613] border border-[#2b241f] rounded-[30px] p-8">

          <div className="flex items-center justify-between mb-8">

            <div>

              <p className="text-[#c7b8ab] text-sm mb-2">

                Morning Meal

              </p>

              <h2 className="text-3xl font-semibold">

                Breakfast

              </h2>

            </div>

            <p className="text-[#8d8177]">

              {breakfastCalories} kcal

            </p>

          </div>

          {
            breakfastMeals.length === 0 ? (

              <div className="text-[#7f746a] text-sm">

                No meals added yet.

              </div>

            ) : (

              <div className="space-y-4">

                {
                  breakfastMeals.map((meal) => (

                    <div
                      key={meal._id}
                      className="flex items-center justify-between border-b border-[#2a231e] pb-4"
                    >

                      <div>

                        <h3 className="text-lg text-[#f8f5f2] font-medium">

                          {meal.foodName}

                        </h3>

                        <p className="text-[#8f8478] text-sm mt-1">

                          {meal.quantity}g

                        </p>

                      </div>

                      <div className="text-right">

                        <p className="text-[#f0e2d2] font-medium">

                          {meal.calories} kcal

                        </p>

                        <p className="text-[#7f746a] text-sm mt-1">

                          P {meal.protein}g • C {meal.carbs}g • F {meal.fat}g

                        </p>

                      </div>

                    </div>

                  ))
                }

              </div>

            )
          }

        </div>

        {/* Lunch */}

<div className="bg-[#1a1613] border border-[#2b241f] rounded-[30px] p-8">

  <div className="flex items-center justify-between mb-8">

    <div>

      <p className="text-[#c7b8ab] text-sm mb-2">

        Midday Meal

      </p>

      <h2 className="text-3xl font-semibold">

        Lunch

      </h2>

    </div>

    <p className="text-[#8d8177]">

      {lunchCalories} kcal

    </p>

  </div>

  {
    lunchMeals.length === 0 ? (

      <div className="text-[#7f746a] text-sm">

        No meals added yet.

      </div>

    ) : (

      <div className="space-y-4">

        {
          lunchMeals.map((meal) => (

            <div
              key={meal._id}
              className="flex items-center justify-between border-b border-[#2a231e] pb-4"
            >

              <div>

                <h3 className="text-lg text-[#f8f5f2] font-medium">

                  {meal.foodName}

                </h3>

                <p className="text-[#8f8478] text-sm mt-1">

                  {meal.quantity}g

                </p>

              </div>

              <div className="text-right">

                <p className="text-[#f0e2d2] font-medium">

                  {meal.calories} kcal

                </p>

                <p className="text-[#7f746a] text-sm mt-1">

                  P {meal.protein}g • C {meal.carbs}g • F {meal.fat}g

                </p>

              </div>

            </div>

          ))
        }

      </div>

    )
  }

</div>

{/* Dinner */}

<div className="bg-[#1a1613] border border-[#2b241f] rounded-[30px] p-8">

  <div className="flex items-center justify-between mb-8">

    <div>

      <p className="text-[#c7b8ab] text-sm mb-2">

        Evening Meal

      </p>

      <h2 className="text-3xl font-semibold">

        Dinner

      </h2>

    </div>

    <p className="text-[#8d8177]">

      {dinnerCalories} kcal

    </p>

  </div>

  {
    dinnerMeals.length === 0 ? (

      <div className="text-[#7f746a] text-sm">

        No meals added yet.

      </div>

    ) : (

      <div className="space-y-4">

        {
          dinnerMeals.map((meal) => (

            <div
              key={meal._id}
              className="flex items-center justify-between border-b border-[#2a231e] pb-4"
            >

              <div>

                <h3 className="text-lg text-[#f8f5f2] font-medium">

                  {meal.foodName}

                </h3>

                <p className="text-[#8f8478] text-sm mt-1">

                  {meal.quantity}g

                </p>

              </div>

              <div className="text-right">

                <p className="text-[#f0e2d2] font-medium">

                  {meal.calories} kcal

                </p>

                <p className="text-[#7f746a] text-sm mt-1">

                  P {meal.protein}g • C {meal.carbs}g • F {meal.fat}g

                </p>

              </div>

            </div>

          ))
        }

      </div>

    )
  }

</div>

{/* Snacks */}

<div className="bg-[#1a1613] border border-[#2b241f] rounded-[30px] p-8">

  <div className="flex items-center justify-between mb-8">

    <div>

      <p className="text-[#c7b8ab] text-sm mb-2">

        Light Intake

      </p>

      <h2 className="text-3xl font-semibold">

        Snacks

      </h2>

    </div>

    <p className="text-[#8d8177]">

      {snackCalories} kcal

    </p>

  </div>

  {
    snackMeals.length === 0 ? (

      <div className="text-[#7f746a] text-sm">

        No meals added yet.

      </div>

    ) : (

      <div className="space-y-4">

        {
          snackMeals.map((meal) => (

            <div
              key={meal._id}
              className="flex items-center justify-between border-b border-[#2a231e] pb-4"
            >

              <div>

                <h3 className="text-lg text-[#f8f5f2] font-medium">

                  {meal.foodName}

                </h3>

                <p className="text-[#8f8478] text-sm mt-1">

                  {meal.quantity}g

                </p>

              </div>

              <div className="text-right">

                <p className="text-[#f0e2d2] font-medium">

                  {meal.calories} kcal

                </p>

                <p className="text-[#7f746a] text-sm mt-1">

                  P {meal.protein}g • C {meal.carbs}g • F {meal.fat}g

                </p>

              </div>

            </div>

          ))
        }

      </div>

    )
  }

</div>

      </div>

      {/* Modal */}

      {
        showModal && (

          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-5">

            <div className="w-full max-w-lg bg-[#1b1612] border border-[#332922] rounded-[32px] p-8">

              <div className="flex items-center justify-between mb-8">

                <div>

                  <p className="text-[#c2b6ab] text-sm mb-2">

                    Nutrition Entry

                  </p>

                  <h2 className="text-3xl font-semibold text-white">

                    Add Meal

                  </h2>

                </div>

                <button
                  onClick={() => setShowModal(false)}
                  className="text-[#9f9489] hover:text-white transition"
                >

                  <X size={22} />

                </button>

              </div>

              <div className="space-y-5">

                <select
                  name="mealType"
                  value={mealData.mealType}
                  onChange={handleChange}
                  className="w-full bg-[#241d19] border border-[#3a3028] rounded-2xl p-4 outline-none text-white"
                >

                  <option value="Breakfast">

                    Breakfast

                  </option>

                  <option value="Lunch">

                    Lunch

                  </option>

                  <option value="Dinner">

                    Dinner

                  </option>

                  <option value="Snacks">

                    Snacks

                  </option>

                </select>

                <select
                  name="foodName"
                  value={mealData.foodName}
                  onChange={handleChange}
                  className="w-full bg-[#241d19] border border-[#3a3028] rounded-2xl p-4 outline-none text-white"
                >

                  {
                    foodOptions.map((food) => (

                      <option
                        key={food}
                        value={food}
                      >

                        {food}

                      </option>

                    ))
                  }

                </select>

                <input
                  type="number"
                  name="quantity"
                  placeholder="Quantity in grams"
                  value={mealData.quantity}
                  onChange={handleChange}
                  className="w-full bg-[#241d19] border border-[#3a3028] rounded-2xl p-4 outline-none text-white placeholder:text-[#7f746a]"
                />

                <button
                  onClick={handleMealSubmit}
                  className="w-full bg-[#f0e2d2] text-[#1a1511] font-medium rounded-2xl p-4 hover:opacity-90 transition"
                >

                  Save Meal

                </button>

              </div>

            </div>

          </div>

        )
      }

    </div>

  )

}

export default Meals;