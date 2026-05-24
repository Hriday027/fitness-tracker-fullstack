import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import axios from "axios";

import { BASE_URL } from "../utils/api";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    name: "",
    email: "",
    password: ""

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(

        `${BASE_URL}/api/auth/register`,
        formData

      );

      alert(response.data.message);

      navigate("/");

    } catch (error) {

      console.log(error);

      alert("Registration failed");

    }

  };

  return (

    <div className="relative min-h-screen overflow-hidden bg-[#0b1120] flex items-center justify-center px-5">

      {/* Background Glow */}

      <div className="absolute top-[-100px] left-[-100px] w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-[-120px] right-[-100px] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-3xl"></div>

      {/* Register Card */}

      <div className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-white mb-2">

            Create Account

          </h1>

          <p className="text-slate-400 leading-relaxed">

            Start tracking your workouts and daily nutrition.

          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <label className="text-slate-300 text-sm block mb-2">

              Full Name

            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-slate-900/80 border border-slate-700 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition rounded-2xl p-4 text-white placeholder:text-slate-500 outline-none"
            />

          </div>

          <div>

            <label className="text-slate-300 text-sm block mb-2">

              Email

            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-slate-900/80 border border-slate-700 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition rounded-2xl p-4 text-white placeholder:text-slate-500 outline-none"
            />

          </div>

          <div>

            <label className="text-slate-300 text-sm block mb-2">

              Password

            </label>

            <input
              type="password"
              name="password"
              placeholder="Create password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-slate-900/80 border border-slate-700 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition rounded-2xl p-4 text-white placeholder:text-slate-500 outline-none"
            />

          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 transition-all duration-300 text-white font-semibold rounded-2xl p-4 shadow-lg shadow-sky-500/10"
          >

            Create Account

          </button>

        </form>

        <p className="text-slate-400 text-center mt-6">

          Already have an account?{" "}

          <Link
            to="/"
            className="text-sky-400 hover:text-sky-300 transition"
          >

            Login

          </Link>

        </p>

      </div>

    </div>

  )

}

export default Register