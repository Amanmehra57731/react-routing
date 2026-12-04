
import React from "react";
import { Link, Outlet } from "react-router-dom";

function Products() {

  let products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹1,499",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹2,499",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
      id: 3,
      name: "Running Shoes",
      price: "₹1,999",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
      id: 4,
      name: "Camera",
      price: "₹5,999",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
    <div className="bg-gray-900 p-4 shadow-lg flex gap-20 justify-center">

      <Link className="text-white hover:text-blue-400 font-bold" to="/product/men">
          Men
        </Link>

        <Link className="text-white hover:text-blue-400 font-bold" to="/product/women">
          Women
        </Link>
        </div>

      <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-lg p-4 hover:scale-105 duration-300"
          >

            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover rounded-lg"
            />

            <h2 className="text-xl font-bold mt-4">
              {item.name}
            </h2>

            <p className="text-blue-600 font-bold mt-2">
              {item.price}
            </p>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700">
              Buy Now
            </button>

          </div>
        ))}
      </div>
<Outlet/>
    </div>
  );
}

export default Products;
