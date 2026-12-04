import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Skill from './Skill'
import Navbar from './navbar'
import Products from './Products'
import Men from './Men'
import Women from './Women'
import Notfound from './Notfound'


const App = () => {
  return (
    <div>
      <BrowserRouter>

    <Navbar/>
        <Routes >
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/Skill" element={<Skill />} />
          <Route path='*' element={<Notfound/>} />

          <Route path='/product' element={<Products/>}>
          <Route path='men' element={<Men/>}/>
          <Route path='women' element={<Women/>}/>
          </Route>

        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App