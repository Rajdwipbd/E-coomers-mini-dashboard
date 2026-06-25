import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between'>
        <div>
            <h1 className='text-2xl font-semibold'>E-Commerce Mini Dashboard</h1>
        </div>

        <div className='my-1'>
            <Link to='/'> <button className='bg-amber-300'>Home</button> </Link>

            <Link to='dashboard'> <button className='bg-amber-300'>Dashboard</button> </Link>

            <Link to='login'> <button className='bg-amber-300'>login</button> </Link>
        </div>

        <div className='flex my-1 gap-3'>
            <p>Favourite</p>
            <p>Cart</p>
            <p>Profile</p>
        </div>
    </div>
  )
}

export default Navbar