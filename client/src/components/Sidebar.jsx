import {

  Home,
  Utensils,
  BarChart3,
  User

} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {

  const navItems = [

  {
    icon: <Home size={22} />,
    path: "/dashboard",
    active:
      "bg-cyan-400/10 text-cyan-300"
  },

  {
    icon: <Utensils size={22} />,
    path: "/meals",
    active:
      "bg-amber-400/10 text-amber-300"
  },

  {
    icon: <BarChart3 size={22} />,
    path: "/analytics",
    active:
      "bg-indigo-400/10 text-indigo-300"
  },

  {
  icon: <User size={22} />,
  path: "/profile",
  active:
    "bg-violet-400/10 text-violet-300"
}

];

  return (

    <div className="fixed z-50 left-1/2 -translate-x-1/2 bottom-5 md:left-6 md:top-1/2 md:-translate-y-1/2 md:translate-x-0">

      <div className="flex md:flex-col gap-5 bg-white/[0.04] border border-white/10 backdrop-blur-2xl rounded-full px-5 py-3 md:px-3 md:py-5 shadow-2xl">

        {
          navItems.map((item, index) => (

            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>

                `relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300

                ${isActive

                  ? `${item.active} scale-110`

                  : "text-slate-400 hover:text-white hover:bg-white/[0.06] hover:scale-105"

                }`
              }
            >

              {({ isActive }) => (

                <>

                  {
                    isActive && (

                      <div className={`

                        absolute -right-1 w-1.5 h-1.5 rounded-full

                        ${item.path === "/dashboard" && "bg-cyan-400"}

                        ${item.path === "/meals" && "bg-amber-400"}

                        ${item.path === "/analytics" && "bg-indigo-400"}

                        ${item.path === "/profile" && "bg-violet-400"}

                      `} />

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