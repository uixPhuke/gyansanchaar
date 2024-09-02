import React from "react";

const NewsLetter = () => {
  return (
    <div>
      <div className="bg-purple-400 p-4 rounded-lg text-center">
        <h1 className="text-white text-xl font-bold mb-4">
          Subscribe to Our Newsletter
        </h1>
        <div>
          <button className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
