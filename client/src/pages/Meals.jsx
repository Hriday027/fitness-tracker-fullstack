import { useEffect, useState } from "react";

import axios from "axios";

import { Plus, X, Trash2 } from "lucide-react";

import { BASE_URL } from "../utils/api";

import LoadingScreen
from "../components/LoadingScreen";

function Meals() {

  const [showModal, setShowModal] = useState(false);

  const [mealData, setMealData] = useState({

    mealType: "Breakfast",

    foodName: "Oats",

    quantity: ""

  });

  const [meals, setMeals] = useState([]);

  const [profile, setProfile] = useState(null);

  const foodOptions = [

    "Oats",
    "Poha",
    "Upma",
    "Bread",
    "PeanutButter",
    "Egg",
    "Milk",
    "GreekYogurt",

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

    "Banana",
    "Apple",
    "Mango",
    "Orange",
    "Watermelon",

    "Almonds",
    "Cashews",
    "Popcorn",
    "DarkChocolate",

    "WheyProtein",
    "Tofu",
    "SweetPotato",
    "Broccoli",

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
        sessionStorage.getItem("token");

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

  const fetchProfile = async () => {

  try {

    const token =
      sessionStorage.getItem("token");

    const response = await axios.get(

      `${BASE_URL}/api/profile`,

      {
        headers: {
          authorization: token
        }
      }

    );

    setProfile(response.data);

  }

  catch (error) {

    console.log(error);

  }

};

  const handleMealSubmit = async () => {

    try {

      const token =
        sessionStorage.getItem("token");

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

  const handleDeleteMeal = async (id) => {

    try {

      const token =
        sessionStorage.getItem("token");

      await axios.delete(

        `${BASE_URL}/api/meals/${id}`,

        {
          headers: {
            authorization: token
          }
        }

      );

      fetchMeals();

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

  fetchMeals();

  fetchProfile();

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

  const calorieGoal =

  profile?.recommendedCalories || 0;

const proteinGoal =

  profile?.recommendedProtein || 0;

const carbsGoal =

  profile?.recommendedCarbs || 0;

const fatGoal =

  profile?.recommendedFat || 0;

const calorieProgress = Math.min(

  (totalCalories / calorieGoal) * 100,

  100

);

const proteinProgress = Math.min(

  (totalProtein / proteinGoal) * 100,

  100

);

const carbsProgress = Math.min(

  (totalCarbs / carbsGoal) * 100,

  100

);

const fatProgress = Math.min(

  (totalFat / fatGoal) * 100,

  100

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

            {totalCalories}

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

      {/* Macro Progress */}

<div className="bg-[#1a1613] border border-[#2b241f] rounded-[32px] p-8 mb-12">

  <div className="mb-10">

    <p className="text-[#c7b8ab] text-sm mb-2">

      Daily Targets

    </p>

    <h2 className="text-3xl font-semibold">

      Nutrition Progress

    </h2>

  </div>

  <div className="space-y-8">

    {/* Calories */}

    <div>

      <div className="flex items-center justify-between mb-3">

        <p className="text-[#f5efe9] font-medium">

          Calories

        </p>

        <p className="text-[#9f9489] text-sm">

          {totalCalories} / {calorieGoal} kcal

        </p>

      </div>

      <div className="w-full h-3 bg-[#2a231e] rounded-full overflow-hidden">

        <div
          style={{
            width: `${calorieProgress}%`
          }}
          className="h-full bg-[#f0c9a4] rounded-full transition-all duration-500"
        />

      </div>

    </div>

    {/* Protein */}

    <div>

      <div className="flex items-center justify-between mb-3">

        <p className="text-[#f5efe9] font-medium">

          Protein

        </p>

        <p className="text-[#9f9489] text-sm">

          {totalProtein} / {proteinGoal} g

        </p>

      </div>

      <div className="w-full h-3 bg-[#2a231e] rounded-full overflow-hidden">

        <div
          style={{
            width: `${proteinProgress}%`
          }}
          className="h-full bg-[#d8b08c] rounded-full transition-all duration-500"
        />

      </div>

    </div>

    {/* Carbs */}

    <div>

      <div className="flex items-center justify-between mb-3">

        <p className="text-[#f5efe9] font-medium">

          Carbs

        </p>

        <p className="text-[#9f9489] text-sm">

          {totalCarbs} / {carbsGoal} g

        </p>

      </div>

      <div className="w-full h-3 bg-[#2a231e] rounded-full overflow-hidden">

        <div
          style={{
            width: `${carbsProgress}%`
          }}
          className="h-full bg-[#c8925b] rounded-full transition-all duration-500"
        />

      </div>

    </div>

    {/* Fats */}

    <div>

      <div className="flex items-center justify-between mb-3">

        <p className="text-[#f5efe9] font-medium">

          Fats

        </p>

        <p className="text-[#9f9489] text-sm">

          {totalFat} / {fatGoal} g

        </p>

      </div>

      <div className="w-full h-3 bg-[#2a231e] rounded-full overflow-hidden">

        <div
          style={{
            width: `${fatProgress}%`
          }}
          className="h-full bg-[#b97850] rounded-full transition-all duration-500"
        />

      </div>

    </div>

  </div>

</div>

      {/* Meal Sections */}

      <div className="space-y-8">

        {
          [
            {
              title: "Breakfast",
              subtitle: "Morning Meal",
              meals: breakfastMeals,
              calories: breakfastCalories
            },
            {
              title: "Lunch",
              subtitle: "Midday Meal",
              meals: lunchMeals,
              calories: lunchCalories
            },
            {
              title: "Dinner",
              subtitle: "Evening Meal",
              meals: dinnerMeals,
              calories: dinnerCalories
            },
            {
              title: "Snacks",
              subtitle: "Light Intake",
              meals: snackMeals,
              calories: snackCalories
            }
          ].map((section) => (

            <div
              key={section.title}
              className="bg-[#1a1613] border border-[#2b241f] rounded-[30px] p-8"
            >

              <div className="flex items-center justify-between mb-8">

                <div>

                  <p className="text-[#c7b8ab] text-sm mb-2">

                    {section.subtitle}

                  </p>

                  <h2 className="text-3xl font-semibold">

                    {section.title}

                  </h2>

                </div>

                <p className="text-[#8d8177]">

                  {section.calories} kcal

                </p>

              </div>

              {
                section.meals.length === 0 ? (

                  <div className="text-[#7f746a] text-sm">

                    No meals added yet.

                  </div>

                ) : (

                  <div className="space-y-4">

                    {
                      section.meals.map((meal) => (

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

                          <div className="flex items-center gap-5">

                            <div className="text-right">

                              <p className="text-[#f0e2d2] font-medium">

                                {meal.calories} kcal

                              </p>

                              <p className="text-[#7f746a] text-sm mt-1">

                                P {meal.protein}g • C {meal.carbs}g • F {meal.fat}g

                              </p>

                            </div>

                            <button
                              onClick={() => handleDeleteMeal(meal._id)}
                              className="text-[#7f746a] hover:text-red-400 transition"
                            >

                              <Trash2 size={24} />

                            </button>

                          </div>

                        </div>

                      ))
                    }

                  </div>

                )
              }

            </div>

          ))
        }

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