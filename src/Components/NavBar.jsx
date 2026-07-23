import React from "react";
import { NavLink } from "react-router-dom";
import Home from "./Home";
import Dashbord from "./Dashbord";
import About from "./About";
import ThemeToggle from "./redux/ThemeToggle";
import { useSelector } from "react-redux";
// import { lightTheme,darkTheme } from "./features/theme/theme";


function NavBar() {

  const theme=useSelector(state=>(state.theme.darkMode))
  console.log(theme)
  return (
    <div className="flex  justify-between fixed left-0 right-0 top-0 z-50  rounded-md  w-screen">
      <ul className=" flex  gap-4 justify-evenly items-center  h-16 max-w-[1100px] mx-auto px-4">
        <li
          className="p-4 transition-transform hover:-translate-x-2 hover:-translate-y-2 active:translate-x-0 active:translate-y-0
            "
        >
          <NavLink
            to="/"
            className={({ isActive }) => `
                 hover:text-blue-400 ${isActive ? "" : ""}`}
          >
            Home
          </NavLink>
        </li>
        <li className="p-4 transition-transform hover:-translate-x-2 hover:-translate-y-2 active:translate-x-0 active:translate-y-0">
          <NavLink to="/about" className="hover:text-blue-400">
            About
          </NavLink>
        </li>

        <li className="p-4 transition-transform hover:-translate-x-2 hover:-translate-y-2 active:translate-x-0 active:translate-y-0">
          <NavLink to="/products" className="hover:text-blue-400">
            Products
          </NavLink>
        </li>

        <li className="p-4 transition-transform hover:-translate-x-2 hover:-translate-y-2 active:translate-x-0 active:translate-y-0">
          <NavLink to="/dashboard" className="hover:text-blue-400">
            Dashboard
          </NavLink>
        </li>

        <li className="p-2 translate-x-[320px] transition-transform hover:scale-50 ease-in-out duration-500  border rounded-lg shadow-md shadow-blue-400 ">
          <NavLink to="/signIn" className="hover:text-blue-400">
            Sign In
          </NavLink>
        </li>

        <li className="p-2 translate-x-[330px] transition-transform hover:scale-50 ease-in-out duration-500 border rounded-lg shadow-md shadow-blue-400  ">
          <ThemeToggle theme={theme?'Dark':'Light'} />
        </li>

      </ul>
    </div>
  );
}

export default NavBar;
