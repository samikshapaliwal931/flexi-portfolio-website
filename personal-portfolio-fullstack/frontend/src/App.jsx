import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

export default function App(){
  return (
    <div>
      <nav style={{padding:16, borderBottom:"1px solid #ddd"}}>
        <Link to="/" style={{marginRight:12}}>Home</Link>
        <Link to="/projects" style={{marginRight:12}}>Projects</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <main style={{padding:20}}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/projects" element={<Projects/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </main>
    </div>
  );
}
