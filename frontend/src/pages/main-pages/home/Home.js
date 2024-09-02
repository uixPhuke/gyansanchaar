import React from "react";
import "./Hero.css"; // Ensure you have the necessary styles in your Hero.css
import { TypeAnimation } from "react-type-animation";
import { FaSearch } from "react-icons/fa";
import i1 from "./assests/940503.jpg";
import i2 from "./assests/port.png";
import i3 from "./assests/port-2.png";
import i4 from "./assests/masterclass.png";

const Home = () => {
  return (
    <section className="relative h-[60vh] flex items-center justify-between text-white bg-cover bg-center">
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Left Side Content */}
      <div className="z-10 ml-8 md:ml-16 flex-1 gap-3">
        <TypeAnimation
          className="text-4xl md:text-6xl font-bold mb-4"
          sequence={[
            "Looking for Colleges ",
            2000,
            "Searching for Courses",
            2000,
          ]}
          speed={40}
          repeat={Infinity}
        />
        <p className="mb-6 text-lg md:text-xl">gyansanchaar tagline</p>

        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search all "
            className="w-full px-4 py-3 pl-6 pr-14 rounded-full text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <FaSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer" />
        </div>
      </div>

      {/* Right Side Image Slider */}
      <div className="z-10 mr-8 md:mr-16 w-1/3 relative slider-container">
        <div className="slider h-full animate-scroll">
          <img src={i1} alt="Slide 1" className="object-cover w-full" />
          <img src={i2} alt="Slide 2" className="object-cover w-full" />
          <img src={i3} alt="Slide 3" className="object-cover w-full" />
          <img src={i4} alt="Slide 4" className="object-cover w-full" />
        </div>
      </div>
    </section>
  );
};

export default Home;
