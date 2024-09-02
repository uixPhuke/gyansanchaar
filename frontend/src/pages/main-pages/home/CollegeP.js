import React from "react";
import Slider from "react-slick";
import { FaStar } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Sample college data
const colleges = [
  {
    name: "IIT Madras - Indian Institute of Technology - [IITM]",
    location: "Chennai, Tamil Nadu | AICTE",
    program: "BE/B.Tech",
    fees: "2.42 Lacs First Year Fees",
    rating: 4.2,
    reviews: 365,
    ranking: "227 out of 1400 QS",
    imageUrl: "https://via.placeholder.com/400", // Replace with actual image URL
    totalRating: 10,
  },
  {
    name: "IIMA - Indian Institute of Management",
    location: "Ahmedabad, Gujarat | UGC",
    program: "MBA/PGDM",
    fees: "25.00 Lacs Total Fees",
    rating: 4.5,
    reviews: 51,
    ranking: "421 out of 2000 CWUR",
    imageUrl: "https://via.placeholder.com/400", // Replace with actual image URL
    totalRating: 10,
  },
  {
    name: "Chandigarh University - [CU]",
    location: "Chandigarh, Chandigarh | NCTE, AICTE",
    program: "BE/B.Tech",
    fees: "2.10 Lacs First Year Fees",
    rating: 4.4,
    reviews: 3264,
    ranking: "69 out of 1400 QS",
    imageUrl: "https://via.placeholder.com/400", // Replace with actual image URL
    totalRating: 9.5,
  },
  {
    name: "IIMA - Indian Institute of Management",
    location: "Ahmedabad, Gujarat | UGC",
    program: "MBA/PGDM",
    fees: "25.00 Lacs Total Fees",
    rating: 4.5,
    reviews: 51,
    ranking: "421 out of 2000 CWUR",
    imageUrl: "https://via.placeholder.com/400", // Replace with actual image URL
    totalRating: 10,
  },
  {
    name: "Chandigarh University - [CU]",
    location: "Chandigarh, Chandigarh | NCTE, AICTE",
    program: "BE/B.Tech",
    fees: "2.10 Lacs First Year Fees",
    rating: 4.4,
    reviews: 3264,
    ranking: "69 out of 1400 QS",
    imageUrl: "https://via.placeholder.com/400", // Replace with actual image URL
    totalRating: 9.5,
  },
  // Add more colleges as per your requirement
];

// Custom Next Arrow
const NextArrow = ({ onClick }) => (
  <div
    className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-gray-200 p-2 rounded-full cursor-pointer hover:bg-gray-400 z-10"
    onClick={onClick}
  >
    <IoIosArrowForward size={24} />
  </div>
);

// Custom Previous Arrow
const PrevArrow = ({ onClick }) => (
  <div
    className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-gray-200 p-2 rounded-full cursor-pointer hover:bg-gray-400 z-10"
    onClick={onClick}
  >
    <IoIosArrowBack size={24} />
  </div>
);

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const CollegeCard = ({ college }) => (
  <div className="bg-white bg-opacity-90 shadow-lg rounded-lg p-4 mb-6 transform hover:scale-105 transition-transform duration-300">
    <img
      src={college.imageUrl}
      alt={college.name}
      className="w-full h-40 object-cover rounded-md"
    />
    <div className="mt-4">
      <h2 className="text-lg font-semibold">{college.name}</h2>
      <p className="text-sm text-gray-500">{college.location}</p>
      <p className="text-md font-medium text-blue-600 mt-2">
        {college.program}
      </p>
      <p className="text-md text-gray-700">{college.fees}</p>
      <div className="flex items-center mt-2">
        <div className="flex items-center text-yellow-400">
          {[...Array(Math.round(college.rating))].map((_, index) => (
            <FaStar key={index} />
          ))}
        </div>
        <p className="text-sm text-gray-500 ml-2">
          ({college.reviews} reviews)
        </p>
      </div>
      <p className="text-sm text-gray-500 mt-1">{college.ranking}</p>
    </div>
    <button className="w-full mt-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
      View All Courses and Fees
    </button>
  </div>
);

const College = () => {
  return (
    <div className="container mx-auto px-4 py-8 relative">
      <h1 className="text-2xl font-bold text-center mb-8">
        Top Universities/Colleges
      </h1>
      <Slider {...sliderSettings}>
        {colleges.map((college, index) => (
          <CollegeCard key={index} college={college} />
        ))}
      </Slider>
    </div>
  );
};

export default College;
