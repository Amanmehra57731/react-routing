
import React from "react";

function Men() {

  let products = [
    {
      id: 1,
      name: "Men's T-Shirt",
      price: "₹599",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
      id: 2,
      name: "Men's Jacket",
      price: "₹1,499",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400"
    },
    {
      id: 3,
      name: "Men's Jeans",
      price: "₹999",
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400"
    },
    {
      id: 4,
      name: "Men's Shoes",
      price: "₹1,999",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
        Men's Collection
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-xl shadow-lg hover:scale-105 duration-300"
          >

            <img
              src={item.image}
              alt={item.name}
              className="w-full h-52 object-cover rounded-lg"
            />

            <h2 className="text-xl font-bold mt-4">
              {item.name}
            </h2>

            <p className="text-blue-600 font-bold mt-2">
              {item.price}
            </p>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700">
              Shop Now
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Men;
