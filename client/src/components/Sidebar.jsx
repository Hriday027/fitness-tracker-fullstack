import {

  Home,
  Dumbbell,
  Utensils,
  BarChart3,
  User

} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {

  const navItems = [

    {
      icon: <Home size={22} />,
      path: "/dashboard"
    },

    {
      icon: <Dumbbell size={22} />,
      path: "/workouts"
    },

    {
      icon: <Utensils size={22} />,
      path: "/meals"
    },

    {
      icon: <BarChart3 size={22} />,
      path: "/analytics"
    },

    {
      icon: <User size={22} />,
      path: "/profile"
    }

  ];

  return (

    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50">

      <div className="flex flex-col gap-5 bg-white/[0.04] border border-white/10 backdrop-blur-2xl rounded-full px-3 py-5 shadow-2xl">

        {
          navItems.map((item, index) => (

            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>

                `relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300

                ${isActive

                  ? "bg-white/10 text-cyan-300 scale-110"

                  : "text-slate-400 hover:text-white hover:bg-white/[0.06] hover:scale-105"

                }`
              }
            >

              {({ isActive }) => (

                <>

                  {
                    isActive && (

                      <div className="absolute -right-1 w-1.5 h-1.5 rounded-full bg-cyan-400"></div>

                    )
                  }

                  {item.icon}

                </>

              )}

            </NavLink>

          ))
        }

      </div>

    </div>

  )

}

export default Sidebar;