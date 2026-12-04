
import React from "react";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      <h1 className="text-3xl font-bold text-center text-blue-600">
        Welcome to Home Page
      </h1>

      <p className="text-center text-gray-600 mt-3">
        This is a React Home Page.
      </p>

      <div className="flex justify-center mt-8">
        <div className="bg-white p-6 rounded-xl shadow-lg w-80">
          <h2 className="text-xl font-bold mb-3">
            Just a Card
          </h2>

          <p className="text-gray-500 mb-4">
            This is a simple card using Tailwind CSS.
          </p>

          <button onClick={() => alert("Button clicked!")} className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
           
            Get Started
          </button>
        </div>
      </div>

    </div>
  );
}

export default Home;
