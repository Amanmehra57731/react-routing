
import React from "react";

function Women() {

  let products = [
    {
      id: 1,
      name: "Women's Dress",
      price: "₹999",
      image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400"
    },
    {
      id: 2,
      name: "Women's Top",
      price: "₹599",
      image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=400"
    },
    {
      id: 3,
      name: "Women's Jeans",
      price: "₹1,299",
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400"
    },
    {
      id: 4,
      name: "Women's Handbag",
      price: "₹1,499",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center text-pink-600 mb-8">
        Women's Collection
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

            <p className="text-pink-600 font-bold mt-2">
              {item.price}
            </p>

            <button className="w-full bg-pink-600 text-white py-2 rounded-lg mt-4 hover:bg-pink-700">
              Shop Now
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Women;
