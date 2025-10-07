import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Contact = () => {
  return (
    <div>
      <Link to='/home'>Home</Link>
      <hr />
      <Link to='/about'>About</Link>
      <hr />
      <Link to='/pages'>Pages</Link>
      <Outlet/>
    </div>
  )
}

export default Contact
