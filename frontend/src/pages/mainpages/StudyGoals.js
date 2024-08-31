import React, { useState, useRef, useEffect } from "react";
import './studyGoals.css'
import {
  FaGraduationCap,
  FaChartBar,
  FaShoppingCart,
  FaPalette,
  FaAngleRight,
  FaAngleLeft,
  FaArrowRight,
} from "react-icons/fa";


// Example study goals
const initialStudyGoals = [
  {
    title: "Engineering",
    colleges: 6224,
    icon: <FaGraduationCap className="text-blue-500 text-4xl mx-auto" />,
    courses: ["BE/B.Tech", "Diploma in Engineering", "ME/M.Tech"],
  },
  {
    title: "Management",
    colleges: 7638,
    icon: <FaChartBar className="text-green-500 text-4xl mx-auto" />,
    courses: ["MBA/PGDM", "BBA/BMS", "Executive MBA"],
  },
  {
    title: "Commerce",
    colleges: 4910,
    icon: <FaShoppingCart className="text-yellow-500 text-4xl mx-auto" />,
    courses: ["B.Com", "M.Com"],
  },
  {
    title: "Arts",
    colleges: 5531,
    icon: <FaPalette className="text-pink-500 text-4xl mx-auto" />,
    courses: ["BA", "MA", "BFA", "BSW"],
  },
  // Duplicate for demonstration
  {
    title: "Engineering",
    colleges: 6224,
    icon: <FaGraduationCap className="text-blue-500 text-4xl mx-auto" />,
    courses: ["BE/B.Tech", "Diploma in Engineering", "ME/M.Tech"],
  },
  {
    title: "Management",
    colleges: 7638,
    icon: <FaChartBar className="text-green-500 text-4xl mx-auto" />,
    courses: ["MBA/PGDM", "BBA/BMS", "Executive MBA"],
  },
  {
    title: "Commerce",
    colleges: 4910,
    icon: <FaShoppingCart className="text-yellow-500 text-4xl mx-auto" />,
    courses: ["B.Com", "M.Com"],
  },
  {
    title: "Arts",
    colleges: 5531,
    icon: <FaPalette className="text-pink-500 text-4xl mx-auto" />,
    courses: ["BA", "MA", "BFA", "BSW"],
  },
];

const StudyGoals = () => {
  const [studyGoals, setStudyGoals] = useState(initialStudyGoals);
  const containerRef = useRef(null);

  // Simulate infinite scrolling by adding more items
  const loadMoreItems = () => {
    setTimeout(() => {
      setStudyGoals((prevGoals) => [...prevGoals, ...initialStudyGoals]);
    }, 1000);
  };

  const handleScroll = (event) => {
    const { scrollLeft, scrollWidth, clientWidth } = event.target;
    if (scrollLeft + clientWidth >= scrollWidth - 10) {
      loadMoreItems();
    }
  };

  const scrollContainer = (direction) => {
    if (containerRef.current) {
      const scrollAmount = 300; // Adjust scroll amount as needed
      containerRef.current.scrollBy({
        left: direction === "right" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    // Add event listener for horizontal scroll
    const container = containerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-center mb-8">
        Select Your Study Goal
      </h2>
      <div className="relative flex items-center">
        <button
          onClick={() => scrollContainer("left")}
          className="absolute left-0 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition -ml-10"
        >
          <FaAngleLeft className="text-gray-800 text-2xl " />
        </button>
        <div
          ref={containerRef}
          className="scroll-container flex overflow-x-auto space-x-6 py-4 scrollbar-hide"
        >
          {studyGoals.map((goal, index) => (
            <div
              key={index}
              className="relative bg-white bg-opacity-80 p-6 rounded-lg shadow-md text-center transition transform hover:-translate-y-2 hover:shadow-lg duration-300 hover:bg-opacity-100 group flex-shrink-0 w-60"
            >
              <div className="mb-4">{goal.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {goal.title}
              </h3>
              <p className="text-gray-500 mb-4">{goal.colleges} Colleges</p>
              <ul className="text-gray-700 text-left">
                {goal.courses.map((course, index) => (
                  <li key={index} className="mb-1">
                    {course}
                  </li>
                ))}
              </ul>
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <FaArrowRight className="text-gray-800 text-2xl" />
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => scrollContainer("right")}
          className="absolute right-0 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition -mr-10"
        >
          <FaAngleRight className="text-gray-800 text-2xl" />
        </button>
      </div>
    </section>
  );
};

export default StudyGoals;
