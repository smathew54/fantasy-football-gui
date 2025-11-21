import React from 'react'
import { NavLink } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";



export default function Home() {
  return (
    <>
      <div className ="home-container">
        <h1>Welcome to the Fantasy Football App!</h1>
      <nav className="navbar">
        <div className="navbar-brand">
            <span>Fantasy Football App</span>
        <NavLink to="/stats">Go to Stats
        </NavLink>
        </div>
      </nav>
      </div>
    </>
  )
}
