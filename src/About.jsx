
import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          About Us
        </h1>

        <p className="text-gray-600 text-center mb-6">
          Welcome to our website! We are passionate about creating
          amazing websites and providing the best user experience.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-blue-50 p-5 rounded-lg">
            <h2 className="text-xl font-bold text-blue-600 mb-2">
              Our Mission
            </h2>
            <p className="text-gray-600">
              Our mission is to provide quality services and
              make technology easy for everyone.
            </p>
          </div>

          <div className="bg-blue-50 p-5 rounded-lg">
            <h2 className="text-xl font-bold text-blue-600 mb-2">
              Our Vision
            </h2>
            <p className="text-gray-600">
              Our vision is to become a trusted platform
              for people around the world.
            </p>
          </div>

        </div>

        <div className="text-center mt-8">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Learn More
          </button>
        </div>

      </div>
    </div>
  );
}

export default About;
