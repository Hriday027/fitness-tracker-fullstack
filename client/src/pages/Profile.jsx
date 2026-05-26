import { useNavigate }

from "react-router-dom";

import toast

from "react-hot-toast";
import { useEffect, useState } from "react";

import axios from "axios";

import { BASE_URL } from "../utils/api";

function Profile() {

  const navigate = useNavigate();

  const [profileData, setProfileData] = useState({

    age: "",

    gender: "Male",

    height: "",

    weight: "",

    activityLevel: "Moderate",

    goal: "Maintain"

  });

  const [results, setResults] = useState({

    bmi: "--",

    recommendedCalories: "--",

    recommendedProtein: "--",

    recommendedCarbs: "--",

    recommendedFat: "--"

  });


  const handleChange = (e) => {

    setProfileData({

      ...profileData,

      [e.target.name]: e.target.value

    });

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

      const user = response.data;

      setProfileData({

        age: user.age || "",

        gender: user.gender || "Male",

        height: user.height || "",

        weight: user.weight || "",

        activityLevel:
          user.activityLevel || "Moderate",

        goal:
          user.goal || "Maintain"

      });

      setResults({

        bmi:
          user.bmi || "--",

        recommendedCalories:
          user.recommendedCalories || "--",

        recommendedProtein:
          user.recommendedProtein || "--",

        recommendedCarbs:
          user.recommendedCarbs || "--",

        recommendedFat:
          user.recommendedFat || "--"

      });

    }

    catch (error) {

      console.log(error);

    }

  };


  const handleSubmit = async () => {

    try {

      const token =
        sessionStorage.getItem("token");

      const response = await axios.post(

        `${BASE_URL}/api/profile/setup`,

        profileData,

        {
          headers: {
            authorization: token
          }
        }

      );

      setResults({

        bmi:
          response.data.bmi,

        recommendedCalories:
          response.data.recommendedCalories,

        recommendedProtein:
          response.data.recommendedProtein,

        recommendedCarbs:
          response.data.recommendedCarbs,

        recommendedFat:
          response.data.recommendedFat

      });

    }

    catch (error) {

      console.log(error);

    }

  };

  const handleLogout = () => {

  sessionStorage.removeItem(

    "token"

  );

  toast.success(

    "Logged out successfully"

  );

  navigate("/");

};

  useEffect(() => {

    fetchProfile();

  }, []);


  return (

    <div className="min-h-screen bg-[#10141d] text-white px-4 sm:px-6 md:px-8 py-6 md:py-10">

      {/* Header */}

      <div className="mb-14">

        <p className="text-[#8f98ad] text-base mb-3 tracking-[0.2em] uppercase">

          Fitness Identity

        </p>

        <h1 className="text-5xl font-semibold tracking-tight text-[#f5f7fc]">

          Profile

        </h1>

        <p className="text-[#7c859b] mt-5 text-sm sm:text-base md:text-[17px] max-w-2xl leading-relaxed">

          Personalize your fitness and nutrition targets based on your body, activity level, and goals.

        </p>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        {/* Left Section */}

        <div className="bg-[#171c26] border border-[#2a3140] rounded-[32px] p-8">

          <div className="mb-10">

            <p className="text-[#97a2bc] text-[15px] mb-2">

              Personal Details

            </p>

            <h2 className="text-3xl font-semibold">

              Fitness Profile

            </h2>

          </div>

          <div className="space-y-5">

            <input
              type="number"
              name="age"
              placeholder="Age"
              value={profileData.age}
              onChange={handleChange}
              className="w-full bg-[#1f2633] border border-[#2d3545] rounded-2xl p-4 outline-none"
            />

            <select
              name="gender"
              value={profileData.gender}
              onChange={handleChange}
              className="w-full bg-[#1f2633] border border-[#2d3545] rounded-2xl p-4 outline-none"
            >

              <option value="Male">

                Male

              </option>

              <option value="Female">

                Female

              </option>

              <option value="Other">

                Other

              </option>

            </select>

            <input
              type="number"
              name="height"
              placeholder="Height (cm)"
              value={profileData.height}
              onChange={handleChange}
              className="w-full bg-[#1f2633] border border-[#2d3545] rounded-2xl p-4 outline-none"
            />

            <input
              type="number"
              name="weight"
              placeholder="Weight (kg)"
              value={profileData.weight}
              onChange={handleChange}
              className="w-full bg-[#1f2633] border border-[#2d3545] rounded-2xl p-4 outline-none"
            />

            {/* Activity Level */}

            <select
              name="activityLevel"
              value={profileData.activityLevel}
              onChange={handleChange}
              className="w-full bg-[#1f2633] border border-[#2d3545] rounded-2xl p-4 outline-none"
            >

              <option value="Sedentary">

                Sedentary

              </option>

              <option value="Moderate">

                Moderate

              </option>

              <option value="Active">

                Active

              </option>

              <option value="Athlete">

                Athlete

              </option>

            </select>

            <div className="bg-[#1a2130] border border-[#2d3545] rounded-2xl p-4">

              <p className="text-[#eef2ff] text-sm mb-2 font-medium">

                Activity Levels

              </p>

              <div className="space-y-4 text-[15px] text-[#a8b1c5] leading-[1.8]">

                <p>

                  <span className="text-white">

                    Sedentary:

                  </span>

                  Little or no exercise.

                </p>

                <p>

                  <span className="text-white">

                    Moderate:

                  </span>

                  Exercise 2–4 days a week.

                </p>

                <p>

                  <span className="text-white">

                    Active:

                  </span>

                  Regular intense workouts.

                </p>

                <p>

                  <span className="text-white">

                    Athlete:

                  </span>

                  High-performance daily training.

                </p>

              </div>

            </div>

            {/* Goal */}

            <select
              name="goal"
              value={profileData.goal}
              onChange={handleChange}
              className="w-full bg-[#1f2633] border border-[#2d3545] rounded-2xl p-4 outline-none"
            >

              <option value="Maintain">

                Maintain

              </option>

              <option value="Lean">

                Lean

              </option>

              <option value="Bulk">

                Bulk

              </option>

              <option value="Fat Loss">

                Fat Loss

              </option>

            </select>

            <div className="bg-[#1a2130] border border-[#2d3545] rounded-2xl p-4">

              <p className="text-[#eef2ff] text-sm mb-2 font-medium">

                Fitness Goals

              </p>

              <div className="space-y-4 text-[15px] text-[#a8b1c5] leading-[1.8]">

                <p>

                  <span className="text-white">

                    Maintain: 

                  </span>

                  Stay at your current body weight.

                </p>

                <p>

                  <span className="text-white">

                    Lean:

                  </span>

                  Build lean muscle with slight fat reduction.

                </p>

                <p>

                  <span className="text-white">

                    Bulk:

                  </span>

                  Gain muscle and body mass.

                </p>

                <p>

                  <span className="text-white">

                    Fat Loss:

                  </span>

                  Reduce body fat through calorie deficit.

                </p>

              </div>

            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-[#8ea4ff] hover:bg-[#9db0ff] transition text-[#111827] font-semibold rounded-2xl py-4 mt-4"
            >

              Save Profile

            </button>

            <button
              onClick={handleLogout}
              className="w-full mt-4 bg-[#1f2633] border border-[#2d3545] hover:bg-[#2a3140] transition text-white font-semibold rounded-2xl py-4"
            >

              Logout

            </button>

          </div>

        </div>

        {/* Right Section */}

        <div className="space-y-6">

          <div className="bg-[#171c26] border border-[#2a3140] rounded-[32px] p-8">

            <p className="text-[#97a2bc] text-[15px] mb-3">

              Body Analysis

            </p>

            <h2 className="text-5xl font-semibold">

              BMI {results.bmi}

            </h2>

          </div>

          <div className="bg-[#171c26] border border-[#2a3140] rounded-[32px] p-8">

            <p className="text-[#97a2bc] text-[15px] mb-3">

              Daily Calories

            </p>

            <h2 className="text-5xl font-semibold">

              {results.recommendedCalories}

            </h2>

            <p className="text-[#7c859b] mt-4">

              Recommended daily intake

            </p>

          </div>

          <div className="grid grid-cols-3 gap-5">

            <div className="bg-[#171c26] border border-[#2a3140] rounded-[28px] p-6">

              <p className="text-[#97a2bc] text-sm mb-3">

                Protein

              </p>

              <h3 className="text-3xl font-semibold">

                {results.recommendedProtein}g

              </h3>

            </div>

            <div className="bg-[#171c26] border border-[#2a3140] rounded-[28px] p-6">

              <p className="text-[#97a2bc] text-sm mb-3">

                Carbs

              </p>

              <h3 className="text-3xl font-semibold">

                {results.recommendedCarbs}g

              </h3>

            </div>

            <div className="bg-[#171c26] border border-[#2a3140] rounded-[28px] p-6">

              <p className="text-[#97a2bc] text-sm mb-3">

                Fats

              </p>

              <h3 className="text-3xl font-semibold">

                {results.recommendedFat}g

              </h3>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}

export default Profile; 