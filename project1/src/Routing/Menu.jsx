import React from 'react'
import {Link } from "react-router-dom"

export default function Menu() {
  return (
    <div>
        <p>Menu</p><br/>
            <Link to="/aboutus">About Us</Link><br/>
            <Link to="/services">Services</Link><br/>
            <Link to="/">Home</Link>
    </div>

  )
}
