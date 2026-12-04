
import React from "react";

function Skill() {

  let skills = [
    { id: 1, name: "HTML", percent: "90%" },
    { id: 2, name: "CSS", percent: "85%" },
    { id: 3, name: "JavaScript", percent: "75%" },
    { id: 4, name: "React JS", percent: "80%" },
    { id: 5, name: "Tailwind CSS", percent: "85%" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
        My Skills
      </h1>

      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        {skills.map((item) => (
          <div key={item.id} className="mb-6">

            <div className="flex justify-between mb-2">
              <h2 className="font-bold text-gray-700">
                {item.name}
              </h2>

              <span className="text-blue-600 font-bold">
                {item.percent}
              </span>
            </div>

            <div className="w-full bg-gray-200 h-3 rounded-full">

              <div
                className="bg-blue-600 h-3 rounded-full"
                style={{ width: item.percent }}
              ></div>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Skill;
