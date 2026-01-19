import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'


const Navbar = () => {
  const [nav,setnav]=useState("shop")

  return (
 <div>  
  <div className='ab' style={{height:'71px'}}>  
  <center>
    <ul className='nav-menu' style={{ }} >
    <li><h2>Artsy</h2></li><li></li><li></li>
    <li onClick={()=>{setnav("signin")}}><Link style={{textDecoration:'none'}} to='/signin'>Login/Register</Link>{nav==="signin"?<hr/>:<></>}</li>
    </ul></center>
  </div> 
 
  </div>
  )
}

export default Navbar