import React from 'react'
import Header from '../Pages/Header'
import { Outlet } from 'react-router-dom'
import Footer from '../Pages/Footer'
import Sidebar from './Sidebar'

const Layout = () => {
  return (
    <div>
        <Header/>
         <div className='flex'>
              <Sidebar/>
               <div className="flex-1 p-4">
    <Outlet />
  </div>           
         </div>
        <Footer/>
    </div>
  )
}

export default Layout