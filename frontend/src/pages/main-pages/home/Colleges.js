import React, { useState } from "react";

const Colleges = () => {
  // State to manage how many colleges are displayed
  const [visibleColleges, setVisibleColleges] = useState(10);

  // List of colleges (assuming 50 colleges for the example)
  const colleges = [
    // Add 50 college objects here, for brevity I'm using placeholders
    {
      rank: 1,
      college: "IIT Madras - Indian Institute of Technology - [IITM]",
      location: "Chennai, Tamil Nadu",
      rating: 5,
      ranking: "#1 out of 200 in India 2024",
      cutoff: "JEE-Advanced 2024 Cut off 419",
      deadline: "27 Apr - 18 Jun 2024",
      fees: "₹2,42,000 1st Year Fees",
    },
    {
      rank: 1,
      college: "IIT Madras - Indian Institute of Technology - [IITM]",
      location: "Chennai, Tamil Nadu",
      rating: 5,
      ranking: "#1 out of 200 in India 2024",
      cutoff: "JEE-Advanced 2024 Cut off 419",
      deadline: "27 Apr - 18 Jun 2024",
      fees: "₹2,42,000 1st Year Fees",
    },
    {
      rank: 2,
      college: "IIT Kharagpur - Indian Institute of Technology - [IITKGP]",
      location: "Kharagpur, West Bengal",
      rating: 4.9,
      ranking: "#6 out of 200 in India 2024",
      cutoff: "JEE-Advanced 2024 Cut off 898",
      deadline: "10 June - 18 Jun 2024",
      fees: "₹2,62,360 1st Year Fees",
    },
    {
      rank: 3,
      college: "IIMA - Indian Institute of Management",
      location: "Ahmedabad, Gujarat",
      rating: 4.9,
      ranking: "#2 out of 50 in India 2019",
      cutoff: "CAT 2023 Cut off 99",
      deadline: "24 June - 31 Mar 2025",
      fees: "₹33,00,000 Total Fees",
    },
    {
      rank: 4,
      college: "IIM Bangalore - Indian Institute of Management",
      location: "Bangalore, Karnataka",
      rating: 4.9,
      ranking: "#1 out of 50 in India 2019",
      cutoff: "CAT 2023 Cut off 99",
      deadline: "21 June - 07 Aug 2024",
      fees: "₹1,25,000 1st Year Fees",
    },
    {
      rank: 5,
      college: "IIMC - Indian Institute of Management",
      location: "Kolkata, West Bengal",
      rating: 4.9,
      ranking: "#99 out of 200 in India 2023",
      cutoff: "CAT 2023 Cut off 99",
      deadline: "8 July - 26 Nov 2024",
      fees: "₹31,00,000 Total Fees",
    },
    {
      rank: 6,
      college: "IIT Delhi - Indian Institute of Technology [IITD]",
      location: "New Delhi, Delhi NCR",
      rating: 4.9,
      ranking: "#1 out of 27 in India 2024",
      cutoff: "JEE-Advanced 2024 Cut off 417",
      deadline: "14 Mar - 31 Mar 2024",
      fees: "₹2,28,650 1st Year Fees",
    },
    {
      rank: 7,
      college: "XLRI",
      location: "Jamshedpur, Jharkhand",
      rating: 4.9,
      ranking: "#1 out of 80 in India 2021",
      cutoff: "-",
      deadline: "22 Feb 24",
      fees: "₹4,00,000",
    },
    {
      rank: 1,
      college: "IIT Madras - Indian Institute of Technology - [IITM]",
      location: "Chennai, Tamil Nadu",
      rating: 5,
      ranking: "#1 out of 200 in India 2024",
      cutoff: "JEE-Advanced 2024 Cut off 419",
      deadline: "27 Apr - 18 Jun 2024",
      fees: "₹2,42,000 1st Year Fees",
    },
    {
      rank: 2,
      college: "IIT Kharagpur - Indian Institute of Technology - [IITKGP]",
      location: "Kharagpur, West Bengal",
      rating: 4.9,
      ranking: "#6 out of 200 in India 2024",
      cutoff: "JEE-Advanced 2024 Cut off 898",
      deadline: "10 June - 18 Jun 2024",
      fees: "₹2,62,360 1st Year Fees",
    },
    {
      rank: 3,
      college: "IIMA - Indian Institute of Management",
      location: "Ahmedabad, Gujarat",
      rating: 4.9,
      ranking: "#2 out of 50 in India 2019",
      cutoff: "CAT 2023 Cut off 99",
      deadline: "24 June - 31 Mar 2025",
      fees: "₹33,00,000 Total Fees",
    },
    {
      rank: 4,
      college: "IIM Bangalore - Indian Institute of Management",
      location: "Bangalore, Karnataka",
      rating: 4.9,
      ranking: "#1 out of 50 in India 2019",
      cutoff: "CAT 2023 Cut off 99",
      deadline: "21 June - 07 Aug 2024",
      fees: "₹1,25,000 1st Year Fees",
    },
    {
      rank: 5,
      college: "IIMC - Indian Institute of Management",
      location: "Kolkata, West Bengal",
      rating: 4.9,
      ranking: "#99 out of 200 in India 2023",
      cutoff: "CAT 2023 Cut off 99",
      deadline: "8 July - 26 Nov 2024",
      fees: "₹31,00,000 Total Fees",
    },
    {
      rank: 6,
      college: "IIT Delhi - Indian Institute of Technology [IITD]",
      location: "New Delhi, Delhi NCR",
      rating: 4.9,
      ranking: "#1 out of 27 in India 2024",
      cutoff: "JEE-Advanced 2024 Cut off 417",
      deadline: "14 Mar - 31 Mar 2024",
      fees: "₹2,28,650 1st Year Fees",
    },
    {
      rank: 7,
      college: "XLRI",
      location: "Jamshedpur, Jharkhand",
      rating: 4.9,
      ranking: "#1 out of 80 in India 2021",
      cutoff: "-",
      deadline: "22 Feb 24",
      fees: "₹4,00,000",
    },
    // Repeat or add more college objects up to 50...
    // Copy the structure above and add more items to this array
  ];

  // Function to load more colleges
  const loadMoreColleges = () => {
    setVisibleColleges((prevCount) => prevCount + 10);
  };

  return (
    <div className="p-4 md:p-8 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Top Colleges</h2>
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          "BE/B.Tech",
          "MBA/PGDM",
          "MBBS",
          "ME/M.Tech",
          "B.Sc",
          "BA",
          "B.Com",
          "BCA",
          "BBA/BMS",
          "B.Sc (Nursing)",
        ].map((item, index) => (
          <button
            key={index}
            className="bg-gray-200 text-black px-4 py-2 rounded-full shadow-sm hover:bg-gray-300"
          >
            {item}
          </button>
        ))}
        <button className="bg-gray-200 text-black px-4 py-2 rounded-full shadow-sm hover:bg-gray-300">
          →
        </button>
      </div>
      <table className="min-w-full bg-white">
        <thead>
          <tr>
            <th className="text-left py-2 px-4">Rank</th>
            <th className="text-left py-2 px-4">College</th>
            <th className="text-left py-2 px-4">Ranking</th>
            <th className="text-left py-2 px-4">Cutoff</th>
            <th className="text-left py-2 px-4">Application Deadline</th>
            <th className="text-left py-2 px-4">Fees</th>
          </tr>
        </thead>
        <tbody>
          {colleges.slice(0, visibleColleges).map((college, index) => (
            <tr key={index} className="border-b hover:bg-gray-100">
              <td className="py-2 px-4">{college.rank}</td>
              <td className="py-2 px-4">
                <div className="flex items-center">
                  <span className="font-bold">{college.college}</span>
                  <span className="ml-2 text-sm text-gray-500">
                    {college.location}
                  </span>
                </div>
                <div className="text-yellow-500 text-sm mt-1">
                  {"★".repeat(Math.floor(college.rating))}
                </div>
              </td>
              <td className="py-2 px-4">{college.ranking}</td>
              <td className="py-2 px-4">{college.cutoff}</td>
              <td className="py-2 px-4">{college.deadline}</td>
              <td className="py-2 px-4">{college.fees}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Load More Button */}
      {visibleColleges < colleges.length && (
        <div className="flex justify-center mt-4">
          <button
            onClick={loadMoreColleges}
            className="bg-blue-500 text-white px-6 py-2 rounded-full shadow-lg hover:bg-blue-600"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default Colleges;
