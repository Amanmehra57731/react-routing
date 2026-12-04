
import React from "react";
import { Link } from "react-router-dom";

function Notfound() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="text-center">

        <h1 className="text-9xl font-bold text-blue-600">
          404
        </h1>

        <h2 className="text-3xl font-bold text-gray-800 mt-4">
          Page Not Found!
        </h2>

        <p className="text-gray-500 mt-3">
          Sorry, the page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Go Back Home
        </Link>

      </div>

    </div>
  );
}

export default Notfound;
