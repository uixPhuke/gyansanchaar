import React from 'react';
import { FaChevronRight } from 'react-icons/fa';

const ExplorePrograms = () => {
  const programs = [
    { name: 'All' },
    { name: 'BE/B.Tech' },
    { name: 'MBA/PGDM' },
    { name: 'MBBS' },
    { name: 'ME/M.Tech' },
    { name: 'B.Sc' },
    { name: 'BA' },
    { name: 'B.Com' },
    { name: 'BCA' },
    { name: 'BBA/BMS' },
    { name: 'B.Sc (Nursing)' },
  ];

  const cards = [
    {
      title: 'Ranking',
      description: 'College ranked based on real data',
      tags: ['Indiatoday - 1726', 'Outlook - 1287', 'NIRF - 1293', 'IIRF - 1403'],
      link: 'Top Ranked Colleges in India',
      icon: '⭐',
    },
    {
      title: 'Find Colleges',
      description: 'Discover 19000+ colleges via preferences',
      tags: ['Best MBA colleges in India', 'Best BTech colleges in India'],
      link: 'Discover Top Colleges in India',
      icon: '🔍',
    },
    {
      title: 'Compare Colleges',
      description: 'Compare on the basis of rank, fees, etc.',
      tags: [
        'IIT Madras BE/B.Tech',
        'IIT Delhi BE/B.Tech',
        'IIT Bombay BE/B.Tech',
      ],
      link: 'Compare Colleges',
      icon: '🏛️',
    },
    {
      title: 'Exams',
      description: 'Know more about your exams',
      tags: ['B.Com', 'B.Sc', 'B.Sc (Nursing)', 'BA', 'BE/B.Tech'],
      link: 'Check All Entrance Exams in India',
      icon: '📝',
    },
    {
      title: 'College Predictor',
      description: 'Know your college admission chances',
      tags: ['NEET', 'CAT', 'JEE Main', 'JEE Advanced', 'MAT', 'GATE', 'NMAT'],
      link: 'Find Where you may get Admission',
      icon: '🎓',
    },
    {
      title: 'Course Finder',
      description: 'Discover top courses in Indian Colleges 2024',
      tags: ['BE/B.Tech - 1177', 'MBA/PGDM - 1132', 'ME/M.Tech - 1240'],
      link: 'Get Top Courses in Indian Colleges',
      icon: '📱',
    },
  ];

  return (
    <div className="bg-white bg-opacity-90 p-4 md:p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-4">Explore Programs</h2>
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {programs.map((program, index) => (
          <button
            key={index}
            className="bg-white bg-opacity-70 text-gray-800 hover:bg-opacity-90 transition duration-300 px-4 py-2 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {program.name}
          </button>
        ))}
        <button className="bg-blue-500 text-white hover:bg-blue-600 transition duration-300 px-4 py-2 rounded-full shadow-md flex items-center">
          <FaChevronRight />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white bg-opacity-90 p-4 rounded-lg shadow-lg transition-transform transform hover:scale-105 duration-300"
          >
            <div className="flex items-center mb-2">
              <span className="text-3xl">{card.icon}</span>
              <h3 className="text-xl font-bold ml-2">{card.title}</h3>
            </div>
            <p className="text-gray-600 mb-3">{card.description}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {card.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-gray-200 text-gray-800 text-sm px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href="#"
              className="text-blue-500 hover:text-blue-600 transition duration-300 text-sm"
            >
              {card.link} &gt;
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExplorePrograms;
