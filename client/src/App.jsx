import {

  BrowserRouter,
  Routes,
  Route

} from "react-router-dom";

import Login from "./pages/Login";

import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";

import Workouts from "./pages/Workouts";

import Meals from "./pages/Meals";

import Analytics from "./pages/Analytics";

import Profile from "./pages/Profile";

import Sidebar from "./components/Sidebar";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Public Routes */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Protected Routes */}

        <Route
          path="/dashboard"
          element={

            <ProtectedRoute>

              <div className="flex bg-[#0b1120] min-h-screen text-white">

                <Sidebar />

                <div className="flex-1 ml-[110px]">

                  <Dashboard />

                </div>

              </div>

            </ProtectedRoute>

          }
        />

        <Route
          path="/workouts"
          element={

            <ProtectedRoute>

              <div className="flex bg-[#0b1120] min-h-screen text-white">

                <Sidebar />

                <div className="flex-1 ml-[110px]">

                  <Workouts />

                </div>

              </div>

            </ProtectedRoute>

          }
        />

        <Route
          path="/meals"
          element={

            <ProtectedRoute>

              <div className="flex bg-[#0b1120] min-h-screen text-white">

                <Sidebar />

                <div className="flex-1 ml-[110px]">

                  <Meals />

                </div>

              </div>

            </ProtectedRoute>

          }
        />

        <Route
          path="/analytics"
          element={

            <ProtectedRoute>

              <div className="flex bg-[#0b1120] min-h-screen text-white">

                <Sidebar />

                <div className="flex-1 ml-[110px]">

                  <Analytics />

                </div>

              </div>

            </ProtectedRoute>

          }
        />

        <Route
          path="/profile"
          element={

            <ProtectedRoute>

              <div className="flex bg-[#0b1120] min-h-screen text-white">

                <Sidebar />

                <div className="flex-1 ml-[110px]">

                  <Profile />

                </div>

              </div>

            </ProtectedRoute>

          }
        />

      </Routes>

    </BrowserRouter>

  )

}

export default App;