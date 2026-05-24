import { useEffect, useState } from "react";

import axios from "axios";

import { BASE_URL } from "../utils/api";

import { Player } from "@lottiefiles/react-lottie-player";

import fitnessAnimation from "../assets/fitness-animation.json";

import {

  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer

} from "recharts";

function Dashboard() {

  const [summary, setSummary] = useState({

    totalIntake: 0,
    totalBurned: 0,
    netCalories: 0,
    recommendedCalories: 0,
    status: ""

  });

  const [workouts, setWorkouts] = useState([]);

  const [weeklyStats, setWeeklyStats] = useState([]);

  const [showWorkoutModal, setShowWorkoutModal] = useState(false);

  const [workoutData, setWorkoutData] = useState({

    category: "Strength",

    muscleGroup: "",

    exercise: "",

    sets: "",

    reps: "",

    weight: "",

    duration: "",

    distance: ""

  });

  useEffect(() => {

  fetchSummary();

  fetchWorkouts();

  fetchWeeklyStats();

}, []);

  const fetchSummary = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(

        `${BASE_URL}/api/dashboard/summary`,

        {
          headers: {
            authorization: token
          }
        }

      );

      setSummary(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const fetchWorkouts = async () => {

  try {

    const token =
      localStorage.getItem("token");

    const response = await axios.get(

      `${BASE_URL}/api/workouts`,

      {
        headers: {
          authorization: token
        }
      }

    );

    setWorkouts(response.data);

  } catch (error) {

    console.log(error);

  }

};

const fetchWeeklyStats = async () => {

  try {

    const token =
      localStorage.getItem("token");

    const response = await axios.get(

      `${BASE_URL}/api/workouts/weekly-stats`,

      {
        headers: {
          authorization: token
        }
      }

    );

    setWeeklyStats(response.data);

  } catch (error) {

    console.log(error);

  }

};

  const handleChange = (e) => {

    setWorkoutData({

      ...workoutData,

      [e.target.name]: e.target.value

    });

  };

  const handleWorkoutSubmit = async () => {

    try {

      const token =
        localStorage.getItem("token");

      await axios.post(

        `${BASE_URL}/api/workouts/add`,

        workoutData,

        {
          headers: {
            authorization: token
          }
        }

      );

      fetchSummary();

      fetchWorkouts();

      setWorkoutData({

        category: "Strength",

        muscleGroup: "",

        exercise: "",

        sets: "",

        reps: "",

        weight: "",

        duration: "",

        distance: ""

      });

      setShowWorkoutModal(false);

    } catch (error) {

      console.log(error);

      alert("Failed to save workout");

    }

  };

  const currentHour = new Date().getHours();

  let greeting = "";

  if (currentHour < 12) {

    greeting = "Rise & Thrive ☀️";

  }

  else if (currentHour < 18) {

    greeting = "Keep The Momentum ⚡";

  }

  else if (currentHour < 22) {

    greeting = "Evening Recharge 🌙";

  }

  else {

    greeting = "Night Reset ✨";

  }

  const strengthExercises = {

    Chest: [
      "Bench Press",
      "Incline Dumbbell Press",
      "Chest Fly",
      "Push Ups"
    ],

    Back: [
      "Deadlift",
      "Lat Pulldown",
      "Barbell Row",
      "Pull Ups"
    ],

    Legs: [
      "Squats",
      "Leg Press",
      "Lunges",
      "Romanian Deadlift"
    ],

    Shoulders: [
      "Overhead Press",
      "Lateral Raises",
      "Front Raises"
    ],

    Arms: [
      "Bicep Curls",
      "Hammer Curls",
      "Tricep Pushdown"
    ]

  };

  return (

    <div className="min-h-screen bg-[#0b1120] text-white overflow-hidden relative">

      {/* Background Glow */}

      <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-3xl"></div>

      {/* Main Container */}

      <div className="relative z-10 px-5 md:px-10 py-8">

        {/* Header */}

        <div className="flex items-center justify-between mb-12">

          <div>

            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">

              {greeting}

            </h1>

            <p className="text-slate-400 mt-2 text-sm md:text-base">

              Here's your fitness overview for today.

            </p>

          </div>

          <button
            onClick={() => setShowWorkoutModal(true)}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 rounded-2xl hover:scale-105 transition duration-300 shadow-lg shadow-cyan-500/10"
          >

            + Add Workout

          </button>

        </div>

        {/* Bento Grid */}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Main Card */}

          <div className="lg:col-span-2 bg-gradient-to-br from-sky-500/10 to-indigo-500/10 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl">

            <p className="text-slate-400 mb-3">

              Net Calories

            </p>

            <h2 className="text-6xl font-bold mb-6">

              {summary.netCalories}

            </h2>

            <div className="flex items-center gap-3">

              <div className="h-3 flex-1 bg-white/10 rounded-full overflow-hidden">

                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-blue-500 rounded-full"
                  style={{
                    width: `${Math.min(
                      (summary.netCalories /
                        summary.recommendedCalories) * 100,
                      100
                    )}%`
                  }}
                ></div>

              </div>

              <span className="text-slate-300 text-sm">

                Goal

              </span>

            </div>

          </div>

          {/* Intake */}

          <div className="bg-white/5 border border-white/10 rounded-[28px] p-6">

            <p className="text-slate-400 mb-4">

              Intake

            </p>

            <h2 className="text-5xl font-bold text-sky-400">

              {summary.totalIntake}

            </h2>

          </div>

          {/* Burned */}

          <div className="bg-white/5 border border-white/10 rounded-[28px] p-6">

            <p className="text-slate-400 mb-4">

              Burned

            </p>

            <h2 className="text-5xl font-bold text-indigo-400">

              {summary.totalBurned}

            </h2>

          </div>

          {/* Status */}

          <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-[32px] p-8">

            <p className="text-slate-400 mb-4">

              Daily Status

            </p>

            <h2 className="text-4xl font-bold leading-tight max-w-lg">

              {summary.status}

            </h2>

            <p className="text-slate-400 mt-5 leading-relaxed">

              Your body is responding well to today's activity and nutrition balance.

            </p>

          </div>

          {/* Recommended */}

          <div className="bg-white/5 border border-white/10 rounded-[28px] p-6 flex flex-col justify-between">

            <div>

              <p className="text-slate-400 mb-4">

                Recommended

              </p>

              <h2 className="text-5xl font-bold text-cyan-400">

                {summary.recommendedCalories}

              </h2>

            </div>

            <p className="text-slate-500 text-sm mt-8">

              Daily target calories

            </p>

          </div>

          {/* BMI */}

          <div className="bg-gradient-to-br from-blue-500/10 to-sky-500/10 border border-white/10 rounded-[28px] p-6">

            <p className="text-slate-400 mb-4">

              BMI Score

            </p>

            <h2 className="text-5xl font-bold text-white mb-3">

              23.7

            </h2>

            <p className="text-sky-300 text-sm">

              Healthy range

            </p>

          </div>

        </div>

        {/* Bottom Section */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">

          {/* Insights */}

          <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl">

            <div className="flex items-center justify-between mb-8">

              <div>

                <p className="text-slate-400 mb-2">

                  Today's Insights

                </p>

                <h2 className="text-3xl font-bold">

                  Your Body Status

                </h2>

              </div>

              <div className="w-3 h-3 rounded-full bg-sky-400 animate-pulse"></div>

            </div>

            <div className="space-y-5">

              <div className="bg-white/5 rounded-2xl p-5 border border-white/5">

                <h3 className="font-semibold text-lg mb-2">

                  Calorie Balance Stable

                </h3>

                <p className="text-slate-400 text-sm leading-relaxed">

                  Your calorie intake is aligned with your daily target.

                </p>

              </div>

              <div className="bg-white/5 rounded-2xl p-5 border border-white/5">

                <h3 className="font-semibold text-lg mb-2">

                  Workout Performance Improved

                </h3>

                <p className="text-slate-400 text-sm leading-relaxed">

                  You burned more calories today compared to your average.

                </p>

              </div>

              <div className="bg-white/5 rounded-2xl p-5 border border-white/5">

                <h3 className="font-semibold text-lg mb-2">

                  Hydration Reminder

                </h3>

                <p className="text-slate-400 text-sm leading-relaxed">

                  Drink more water to maintain recovery and energy levels.

                </p>

              </div>

            </div>

          </div>

          {/* Wellness Visual */}

          <div className="relative overflow-hidden bg-gradient-to-br from-sky-500/10 to-indigo-500/10 border border-white/10 rounded-[32px] p-8 min-h-[420px] flex flex-col justify-between">

            <div>

              <p className="text-slate-400 mb-2">

                Wellness Activity

              </p>

              <h2 className="text-3xl font-bold leading-tight">

                Stay Active Daily

              </h2>

            </div>

            <div className="absolute bottom-[-40px] right-[-40px] w-40 h-40 bg-sky-400/20 rounded-full blur-3xl"></div>

            <div className="relative z-10 flex justify-end items-end h-full">

              <div className="w-full max-w-[350px] opacity-90 hover:scale-105 transition duration-500">

                <Player
                  autoplay
                  loop
                  src={fitnessAnimation}
                />

              </div>

            </div>

          </div>

        </div>

        {/* Recent Workout Timeline */}

        <div className="mt-8 bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl">

        <div className="flex items-center justify-between mb-8">

            <div>

            <p className="text-slate-400 mb-2">

                Recent Activity

            </p>

            <h2 className="text-3xl font-bold">

                Workout Timeline

            </h2>

            </div>

            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>

        </div>

        <div className="space-y-5">

            {
            workouts.length === 0 ? (

                <p className="text-slate-500">

                No workouts added yet.

                </p>

            ) : (

                workouts.slice(0, 5).map((workout) => (

                <div
                    key={workout._id}
                    className="bg-white/5 border border-white/5 rounded-3xl p-6 hover:bg-white/[0.07] transition duration-300"
                >

                    <div className="flex items-center justify-between">

                    {/* Left */}

                    <div className="flex items-center gap-5">

                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center text-2xl">

                        {
                            workout.category === "Strength"
                            ? "🏋️"
                            : workout.category === "Running"
                            ? "🏃"
                            : workout.category === "Cycling"
                            ? "🚴"
                            : workout.category === "Swimming"
                            ? "🏊"
                            : "🧘"
                        }

                        </div>

                        <div>

                        <h3 className="text-xl font-semibold">

                            {workout.exercise || workout.category}

                        </h3>

                        <p className="text-slate-400 mt-1">

                            {
                            workout.category === "Strength"

                                ? `${workout.sets} sets × ${workout.reps} reps • ${workout.weight}kg`

                                : `${workout.duration || 0} mins`
                            }

                        </p>

                        </div>

                    </div>

                    {/* Right */}

                    <div className="text-right">

                        <h3 className="text-2xl font-bold text-cyan-400">

                        {workout.caloriesBurned} kcal

                        </h3>

                        <p className="text-slate-500 text-sm mt-1">

                        {
                            new Date(
                            workout.createdAt
                            ).toLocaleDateString()
                        }

                        </p>

                    </div>

                    </div>

                </div>

                ))

            )
            }

        </div>

        </div>

        {/* Weekly Analytics */}

        <div className="mt-8 bg-gradient-to-br from-[#0f172a] to-[#111827] border border-white/10 rounded-[32px] p-8 backdrop-blur-xl">

        <div className="flex items-center justify-between mb-8">

            <div>

            <p className="text-slate-400 mb-2">

                Weekly Progress

            </p>

            <h2 className="text-3xl font-bold">

                Calories Burned

            </h2>

            </div>

            <div className="px-4 py-2 rounded-2xl bg-cyan-500/10 text-cyan-400 text-sm">

            Last 7 Days

            </div>

        </div>

        <div className="h-[320px]">

            <ResponsiveContainer width="100%" height="100%">

            <LineChart data={weeklyStats}>

                <XAxis
                dataKey="day"
                stroke="#94a3b8"
                />

                <Tooltip
                contentStyle={{
                    background: "#0f172a",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "16px",
                    color: "white"
                }}
                />

                <Line
                type="monotone"
                dataKey="calories"
                stroke="#22d3ee"
                strokeWidth={4}
                dot={{
                    r: 6
                }}
                />

            </LineChart>

            </ResponsiveContainer>

        </div>

        </div>

        {/* Workout Modal */}

        {
          showWorkoutModal && (

            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-5">

              <div className="w-full max-w-xl bg-gradient-to-br from-[#0f172a] via-[#082f49] to-[#0f172a] border border-cyan-500/10 rounded-[32px] p-10 shadow-2xl shadow-cyan-500/10 relative overflow-hidden">

                <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-cyan-400/10 rounded-full blur-3xl"></div>

                <div className="relative z-10">

                  {/* Header */}

                  <div className="flex items-center justify-between mb-8">

                    <div>

                      <p className="text-cyan-400 mb-2">

                        Workout Session

                      </p>

                      <h2 className="text-4xl font-bold text-white">

                        Add Workout

                      </h2>

                    </div>

                    <button
                      onClick={() => setShowWorkoutModal(false)}
                      className="text-slate-400 hover:text-white text-2xl transition"
                    >

                      ✕

                    </button>

                  </div>

                  {/* Inputs */}

                  <div className="space-y-5">

                    {/* Category */}

                    <select
                      name="category"
                      value={workoutData.category}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-cyan-400 text-white"
                    >

                      <option value="Strength" className="bg-slate-900">

                        Strength

                      </option>

                      <option value="Running" className="bg-slate-900">

                        Running

                      </option>

                      <option value="Cycling" className="bg-slate-900">

                        Cycling

                      </option>

                      <option value="Swimming" className="bg-slate-900">

                        Swimming

                      </option>

                      <option value="Yoga" className="bg-slate-900">

                        Yoga

                      </option>

                    </select>

                    {/* Muscle Group */}

                    {
                      workoutData.category === "Strength" && (

                        <select
                          name="muscleGroup"
                          value={workoutData.muscleGroup}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-cyan-400 text-white"
                        >

                          <option value="" className="bg-slate-900">

                            Select Muscle Group

                          </option>

                          {
                            Object.keys(strengthExercises).map((group) => (

                              <option
                                key={group}
                                value={group}
                                className="bg-slate-900"
                              >

                                {group}

                              </option>

                            ))
                          }

                        </select>

                      )
                    }

                    {/* Strength Inputs */}

                    {
                      workoutData.category === "Strength" && (

                        <>

                          <select
                            name="exercise"
                            value={workoutData.exercise}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-cyan-400 text-white"
                          >

                            <option value="" className="bg-slate-900">

                              Select Exercise

                            </option>

                            {
                              workoutData.muscleGroup &&
                              strengthExercises[
                                workoutData.muscleGroup
                              ].map((exercise) => (

                                <option
                                  key={exercise}
                                  value={exercise}
                                  className="bg-slate-900"
                                >

                                  {exercise}

                                </option>

                              ))
                            }

                          </select>

                          <div className="grid grid-cols-3 gap-4">

                            <input
                              type="number"
                              name="sets"
                              placeholder="Sets"
                              value={workoutData.sets}
                              onChange={handleChange}
                              className="bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-cyan-400 text-white placeholder:text-slate-500"
                            />

                            <input
                              type="number"
                              name="reps"
                              placeholder="Reps"
                              value={workoutData.reps}
                              onChange={handleChange}
                              className="bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-cyan-400 text-white placeholder:text-slate-500"
                            />

                            <input
                              type="number"
                              name="weight"
                              placeholder="Weight"
                              value={workoutData.weight}
                              onChange={handleChange}
                              className="bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-cyan-400 text-white placeholder:text-slate-500"
                            />

                          </div>

                        </>

                      )
                    }

                    {/* Cardio Inputs */}

                    {
                      ["Running", "Cycling", "Swimming"].includes(
                        workoutData.category
                      ) && (

                        <>

                          <input
                            type="number"
                            name="duration"
                            placeholder="Duration (minutes)"
                            value={workoutData.duration}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-cyan-400 text-white placeholder:text-slate-500"
                          />

                          <input
                            type="number"
                            name="distance"
                            placeholder="Distance (km)"
                            value={workoutData.distance}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-cyan-400 text-white placeholder:text-slate-500"
                          />

                        </>

                      )
                    }

                    {/* Yoga */}

                    {
                      workoutData.category === "Yoga" && (

                        <input
                          type="number"
                          name="duration"
                          placeholder="Duration (minutes)"
                          value={workoutData.duration}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-cyan-400 text-white placeholder:text-slate-500"
                        />

                      )
                    }

                    {/* Save Button */}

                    <button
                      onClick={handleWorkoutSubmit}
                      className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl p-5 text-lg font-bold hover:scale-[1.02] transition duration-300 shadow-lg shadow-cyan-500/10"
                    >

                      Save Workout

                    </button>

                  </div>

                </div>

              </div>

            </div>

          )
        }

      </div>

    </div>

  )

}

export default Dashboard