// src/components/Navbar.jsx
import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-white shadow-md">
      <div className="flex items-center space-x-2">
        <img
          src="https://www.codingninjas.com/assets-landing/images/CNLOGO.svg"
          alt="logo"
          className="h-8"
        />
      </div>

      <ul className="flex space-x-8 text-gray-700 font-medium">
        <li className="hover:text-orange-500 cursor-pointer">Courses</li>
        <li className="hover:text-orange-500 cursor-pointer">Bootcamp</li>
        <li className="hover:text-orange-500 cursor-pointer">Placements</li>
        <li className="hover:text-orange-500 cursor-pointer">Contact</li>
      </ul>

      <button className="bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600">
        Login
      </button>
    </nav>
  );
};

export default Navbar;