import React from 'react'
import {Link,Outlet} from 'react-router-dom'
const Home = () => {
  return (
    <div>
      <Link to='/contact'>Contact</Link> 
      <hr/>
      <Link to="/about">About</Link> 
      <hr/>
      <Link to="/service">Service</Link>
      <hr/>
      <Outlet/>
    </div>
  )
}

export default Home
