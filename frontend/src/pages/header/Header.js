import React, { useState } from "react";
import { FaSearch, FaBars, FaTimes, FaMapMarkerAlt } from "react-icons/fa";

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <header className="bg-white bg-opacity-80 backdrop-blur-md fixed top-0 w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Logo */}
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-indigo-600">gyansanchaar</div>

          {/* Search and other actions */}
          <div className="flex items-center space-x-4">
            {/* Search bar */}
            <div className="relative hidden md:block">
              <input
                type="text"
                className="border rounded-full py-2 px-4 pl-10 w-full focus:outline-none"
                placeholder="Search for Colleges, Exams, Courses and More.."
              />
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            </div>

            {/* Write a Review Button */}
            <button className="hidden md:block bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition duration-200">
              Write a Review
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-600"
              onClick={() => setIsNavOpen(!isNavOpen)}
            >
              {isNavOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* First Row Navbar for larger screens */}
        <nav className="hidden md:flex items-center justify-between space-x-4 mt-4">
          <div className="flex items-center space-x-4">
            {/* Select Goal & City Dropdown */}
            <div className="relative">
              <button className="text-gray-700 hover:text-indigo-600 transition duration-200 flex items-center">
                <FaMapMarkerAlt className="mr-1" />
                Select Goal & City
              </button>
              {/* Dropdown content placeholder */}
              <div className="absolute top-8 left-0 w-48 bg-white shadow-md rounded-md hidden group-hover:block">
                {/* Add your dropdown items here */}
              </div>
            </div>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition duration-200"
            >
              All Courses
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition duration-200"
            >
              B.Tech
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition duration-200"
            >
              MBA
            </a>
          </div>

          {/* Second Row Navbar for larger screens */}
          <div className="flex items-center space-x-4">
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition duration-200"
            >
              Home
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition duration-200"
            >
              About
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition duration-200"
            >
              Blog
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition duration-200"
            >
              Testimonials
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition duration-200"
            >
              Login
            </a>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isNavOpen && (
          <div className="md:hidden bg-white shadow-md mt-4">
            <nav className="flex flex-col p-4 space-y-4">
              {/* First Row Menu for Mobile */}
              <div className="flex flex-col space-y-4">
                <button className="text-gray-700 hover:text-indigo-600 transition duration-200 flex items-center">
                  <FaMapMarkerAlt className="mr-1" />
                  Select Goal & City
                </button>
                <a
                  href="#"
                  className="text-gray-700 hover:text-indigo-600 transition duration-200"
                >
                  All Courses
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-indigo-600 transition duration-200"
                >
                  B.Tech
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-indigo-600 transition duration-200"
                >
                  MBA
                </a>
              </div>
              {/* Second Row Menu for Mobile */}
              <div className="flex flex-col space-y-4 mt-4">
                <a
                  href="#"
                  className="text-gray-700 hover:text-indigo-600 transition duration-200"
                >
                  Home
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-indigo-600 transition duration-200"
                >
                  About
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-indigo-600 transition duration-200"
                >
                  Blog
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-indigo-600 transition duration-200"
                >
                  Testimonials
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-indigo-600 transition duration-200"
                >
                  Login
                </a>
              </div>
              {/* Search bar for Mobile */}
              <div className="relative mt-4">
                <input
                  type="text"
                  className="border rounded-full py-2 px-4 w-full focus:outline-none"
                  placeholder="Search for Colleges, Exams, Courses and More.."
                />
              </div>
              {/* Write a Review Button for Mobile */}
              <button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition duration-200 mt-4">
                Write a Review
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
