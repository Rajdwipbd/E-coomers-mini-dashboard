import React from 'react'
import Hero from '../Component/Hero'
import { Link } from 'react-router-dom'
import Navbar from '../Component/Navbar'

const Header = () => {
  return (
    <div>
        <Navbar/>
        <h1>Header</h1>
    </div>
  )
}

export default Header