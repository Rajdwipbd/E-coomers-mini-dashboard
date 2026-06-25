import { Routes, Route } from "react-router-dom";
import './App.css'

import Dashboard from './Pages/Dashboard'
import Login from './Pages/Login'
import Product from './Pages/Product'
import Hero from "./Component/Hero";
import Layout from "./Component/Layout";
import Navbar from "./Component/Navbar";
import TotalSels from "./Component/TotalSels";
import { useEffect, useState } from "react";

function App() {

  const [mySells,setMysells]=useState([]);

  const dashboardData ={
    totalsells:45,
    totalOrder:20,
    totalUser: 200,
    totalProducts:60
  }
  useEffect(()=>{
    fetch('totalsels.json')
    .then(res=>res.json())
    .then(data=>setMysells(data))
  },[])
  

  return (
    <>
   <div className="mx-4">
    <div>
        {/* <Navbar/> */}
          <Routes>
              <Route path="/" element={<Layout/>}>
                <Route path="dashboard" element={<Dashboard mySells={mySells} dashboardData={dashboardData}/>}/>
                <Route path="totalSeles" element={<TotalSels mySells={mySells}/>}/>
                <Route path="login" element={<Login/>}/>
              </Route>
          </Routes>
    </div>
   </div>
    </>
  )
}

export default App
