import { useEffect, useState } from "react";

import axios from "axios";

import { BASE_URL } from "../utils/api";
import LoadingScreen
from "../components/LoadingScreen";

import {

  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip

} from "recharts";

import { Player }

from "@lottiefiles/react-lottie-player";

import fitnessAnimation

from "../assets/fitness-animation.json";

import energyAnimation
from "../assets/energy-animation.json";

function Analytics() {

  const [meals, setMeals] = useState([]);

  const [

  workoutStats,

  setWorkoutStats

] = useState([]);

  const [

  nutritionStats,

  setNutritionStats

] = useState([]);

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
const fetchNutritionStats = async () => {

  try {

    const token =

      sessionStorage.getItem("token");


    const response = await axios.get(

      `${BASE_URL}/api/dashboard/weekly-nutrition`,

      {
        headers: {
          authorization: token
        }
      }

    );


    setNutritionStats(

      response.data

    );

  }

  catch (error) {

    console.log(error);

  }

};

const fetchWorkoutStats = async () => {

  try {

    const token =

      sessionStorage.getItem("token");


    const response = await axios.get(

      `${BASE_URL}/api/workouts/weekly-stats`,

      {
        headers: {
          authorization: token
        }
      }

    );


    setWorkoutStats(

      response.data

    );

  }

  catch (error) {

    console.log(error);

  }

};

useEffect(() => {

  fetchMeals();
  fetchNutritionStats();
  fetchWorkoutStats();

}, []);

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

const totalMacros =

  totalProtein +
  totalCarbs +
  totalFat;

  const proteinPercentage = Math.round(

  (totalProtein / totalMacros) * 100 || 0

);

const carbsPercentage = Math.round(

  (totalCarbs / totalMacros) * 100 || 0

);

const fatPercentage = Math.round(

  (totalFat / totalMacros) * 100 || 0

);
const activeDays = workoutStats.map(

  (day) =>

    day.calories > 0 ? 1 : 0

);

let animationSource = energyAnimation;

// if (proteinPercentage > 35) {

//   animationSource =
//     energyAnimation;

// }
 
// else if (fatPercentage > 45) {

//   animationSource =

//     fitnessAnimation;

// }

  return (

    <div className="min-h-screen bg-[#0f1117] text-white px-4 sm:px-6 md:px-8 py-6 md:py-10">

      {/* Header */}

      <div className="mb-14">

        <p className="text-[#8f96b2] text-base mb-3 tracking-[0.2em] uppercase">

          Insights & Trends

        </p>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#f4f6f2]">

          Analytics

        </h1>

        <p className="text-[#7f89a1] mt-5 text-sm sm:text-base md:text-[17px] max-w-2xl leading-relaxed">

          Understand your nutrition and workout patterns through simple, focused insights designed to help you stay consistent.

        </p>

      </div>

      {/* Main Grid */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* Weekly Calories */}

        <div className="xl:col-span-2 bg-[#171c26] border border-[#2a3140] rounded-[32px] p-5 sm:p-6 md:p-8">

          <div className="mb-10">

            <p className="text-[#98a2c1] text-[15px] mb-2">

              Nutrition Trends

            </p>

            <h2 className="text-3xl font-semibold">

              Weekly Calories

            </h2>

          </div>

          <div className="h-[220px] sm:h-[280px] md:h-[320px] w-full rounded-[24px] bg-[#1c2330] border border-[#2a3140] p-4">

  <ResponsiveContainer
    width="100%"
    height="100%"
  >

    <LineChart data={nutritionStats}>

      <XAxis
        dataKey="day"
        stroke="#94a3b8"
      />

      <Tooltip
        contentStyle={{
          background: "#0f172a",
          border:
            "1px solid rgba(255,255,255,0.1)",
          borderRadius: "16px",
          color: "white"
        }}
      />

      <Line
        type="monotone"
        dataKey="calories"
        stroke="#f59e0b"
        strokeWidth={4}
        dot={{
          r: 6
        }}
      />

    </LineChart>

  </ResponsiveContainer>

</div>

      </div>

        {/* Animated Insight */}

        <div className="bg-[#171c26] border border-[#2a3140] rounded-[32px] p-6 flex items-center justify-center overflow-hidden">

          <Player
            autoplay
            loop
            src={animationSource}
            style={{
              height: "240px",
              width: "240px"
            }}
          />

        </div>

      </div>

      {/* Bottom Section */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">

        {/* Macro Balance */}

        <div className="bg-[#171c26] border border-[#2a3140] rounded-[32px] p-5 sm:p-6 md:p-8">

          <div className="mb-8">

            <p className="text-[#98a2c1] text-[15px] mb-2">

              Nutrition Balance

            </p>

            <h2 className="text-3xl font-semibold">

              Macro Distribution

            </h2>

          </div>

          <div className="space-y-6">

            {/* Protein */}

            <div>

              <div className="flex items-center justify-between mb-3">

                <p className="text-[#eef1eb]">

                  Protein

                </p>

                <p className="text-[#8f99b4] text-[15px]">

                  {proteinPercentage}%

                </p>

              </div>

              <div className="w-full h-3 rounded-full bg-[#252d3b] overflow-hidden">

                <div
                  style={{
                    width: `${proteinPercentage}%`
                  }}
                  className="h-full bg-[#8ea4ff] rounded-full transition-all duration-500"
                />

              </div>

            </div>

            {/* Carbs */}

            <div>

              <div className="flex items-center justify-between mb-3">

                <p className="text-[#eef1eb]">

                  Carbs

                </p>

                <p className="text-[#8f99b4] text-[15px]">

                  {carbsPercentage}%

                </p>

              </div>

              <div className="w-full h-3 rounded-full bg-[#252d3b] overflow-hidden">

              <div
                style={{
                  width: `${carbsPercentage}%`
                }}
                className="h-full bg-[#7b8cff] rounded-full transition-all duration-500"
              />
              </div>

            </div>

            {/* Fats */}

            <div>

              <div className="flex items-center justify-between mb-3">

                <p className="text-[#eef1eb]">

                  Fats

                </p>

                <p className="text-[#8f99b4] text-[15px]">

                  {fatPercentage}%

                </p>

              </div>

              <div className="w-full h-3 rounded-full bg-[#252d3b] overflow-hidden">

              <div
                style={{
                  width: `${fatPercentage}%`
                }}
                className="h-full bg-[#6574d6] rounded-full transition-all duration-500"
              />
              </div>

            </div>

          </div>

        </div>

        {/* Workout Consistency */}

        <div className="bg-[#171c26] border border-[#2a3140] rounded-[32px] p-5 sm:p-6 md:p-8">

          <div className="mb-8">

            <p className="text-[#98a2c1] text-[15px] mb-2">

              Activity Tracking

            </p>

            <h2 className="text-3xl font-semibold">

              Workout Consistency

            </h2>

          </div>

          <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">

            {
              activeDays.map((day, index) => (

                <div
                  key={index}
                  className={`h-16 rounded-2xl border ${
                    day
                      ? "bg-[#7d8fff] border-[#7d8fff]"
                      : "bg-[#1d2430] border-[#2a3140]"
                  }`}
                />

              ))
            }

          </div>

          <p className="text-[#7f89a1] text-[15px] mt-6">

            {activeDays.filter(day => day).length}

            {" "}active workout days this week

          </p>

        </div>

      </div>

    </div>

  )

}

export default Analytics;