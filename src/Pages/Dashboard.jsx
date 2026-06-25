import React from 'react'
import { Link } from 'react-router-dom'

const Dashboard = ({dashboardData,mySells}) => {
  return (
    <div className='m-2 grid grid-cols-3 max-h-24 items-center gap-4'>    
      <div className='border p-10 rounded bg-gray-200 hover:bg-gray-400 text-2xl hover:text-white transition delay-100'>
          <h1 className='font-semibold'>Total Sells : {mySells.length}</h1>
      </div>
      <div  className='border p-10 text-2xl rounded  bg-gray-200 hover:bg-gray-400 hover:text-white transition delay-100'>
          <h1 className='font-semibold'>Total Order : {dashboardData.totalOrder}</h1>
      </div>
      <div  className='border p-10 text-2xl rounded  bg-gray-200 hover:bg-gray-400 hover:text-white transition delay-75'>
          <h1 className='font-semibold'>Total User : {dashboardData.totalUser}</h1>
      </div>
    </div>
  )
}

export default Dashboard