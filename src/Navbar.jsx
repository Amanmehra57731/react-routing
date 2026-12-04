
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="bg-gray-900 p-4 shadow-lg">

      <div className="flex justify-center items-center gap-10">

        <Link className="text-white hover:text-blue-400 font-semibold" to="/">
          Home
        </Link>

        <Link className="text-white hover:text-blue-400 font-semibold" to="/about">
          About
        </Link>

        <Link className="text-white hover:text-blue-400 font-semibold" to="/skill">
          Skill
        </Link>

        <Link className="text-white hover:text-blue-400 font-semibold" to="/product">
          Product
        </Link>

        

      </div>

    </div>
  )
}

export default Navbar
