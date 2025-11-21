import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Landing from "./components/Stats";




export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stats" element={<Landing />} />
      </Routes>
    </>
  )
}
