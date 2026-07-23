import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between rounded bg-gradient-to-t from-cyan-700 to-blue-900 p-5 text-white dark:bg-gray-950">
        <h1>logo</h1>
        <div className="flex gap-6 items-center">
          <NavLink to={"/"}>Home</NavLink>
          <NavLink to={"/about"}>About</NavLink>
          <NavLink to={"/services"}>Services</NavLink>
        </div>
        <button className="cursor-pointer rounded-sm px-4 py-2 bg-orange-600 hover:bg-orange-700">Login</button>
    </div>
  );
};

export default Navbar;
