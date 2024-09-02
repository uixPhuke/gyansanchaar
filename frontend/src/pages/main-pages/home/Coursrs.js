import React, { useState, useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const coursesData = {
  Bachelors: [
    {
      title: "B.Com General",
      duration: "3 Years",
      fees: "68.24 K",
      colleges: "6673",
    },
    {
      title: "B.Ed General",
      duration: "2 Years",
      fees: "84.43 K",
      colleges: "5504",
    },
    {
      title: "BCA General",
      duration: "3 Years",
      fees: "1.44 L",
      colleges: "5101",
    },
    { title: "BA General", duration: "3 Years", fees: "47 K", colleges: "40" },
  ],
  Masters: [],
  Doctorate: [],
  Diploma: [],
  Certification: [],
};

const Courses = () => {
  const [activeCategory, setActiveCategory] = useState("Bachelors");
  const [courses, setCourses] = useState(coursesData[activeCategory]);
  const scrollRef = useRef(null);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCourses(coursesData[category]);
  };

  const scroll = (direction) => {
    if (direction === "left") {
      scrollRef.current.scrollLeft -= 200;
    } else {
      scrollRef.current.scrollLeft += 200;
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Explore Courses</h2>
      <div className="flex space-x-4 mb-6">
        {Object.keys(coursesData).map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`px-4 py-2 rounded-full border ${
              activeCategory === category ? "border-black" : "border-gray-300"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 z-10 p-2 bg-white rounded-full shadow-lg"
          style={{ top: "50%", transform: "translateY(-50%)" }}
        >
          <FaArrowLeft />
        </button>
        <div
          ref={scrollRef}
          className="flex space-x-4 overflow-x-auto scrollbar-hide"
        >
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg p-4 min-w-[200px] transition-transform transform hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="inline-block bg-gray-100 text-gray-600 text-sm px-2 py-1 rounded-full mb-2">
                Full Time
              </span>
              <h3 className="font-semibold">{course.title}</h3>
              <p className="text-sm text-gray-600">
                Duration: <span className="font-bold">{course.duration}</span>
              </p>
              <p className="text-sm text-gray-600">
                Total Avg. Fees:{" "}
                <span className="font-bold">{course.fees}</span>
              </p>
              <p className="text-sm text-gray-600">
                Colleges: <span className="font-bold">{course.colleges}</span>
              </p>
              <button className="mt-4 text-blue-500 text-sm">
                Course Overview
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 z-10 p-2 bg-white rounded-full shadow-lg"
          style={{ top: "50%", transform: "translateY(-50%)" }}
        >
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Courses;
