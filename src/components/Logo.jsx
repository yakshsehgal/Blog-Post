import React from 'react'
import logo from "../assets/logo.png";

function Logo({ width = '250px' }) {
  return (
    <img 
      src={logo}   // ✅ use imported logo
      alt="Logo"
      style={{ width }}
      className="object-contain transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:drop-shadow-lg h-20"
    />
  )
}

export default Logo