import { useState } from 'react'
// import React from 'react';
// import './App.css'
import Navbar from './components/Navbar';
import Skill from './components/Skill';
import About from './components/About';
import Project from './components/Project';
import Contact from './components/Contact';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
// import { useState } from 'react';
function App() {
const [mode, setMode] = useState('light');

  return (
    <BrowserRouter>
     <Navbar mode={mode} setMode={setMode}/>
     <Routes>
      <Route path="/About" element={<About mode={mode}/>}/>
     <Route path="/skill" element={<Skill mode={mode}/>}/>
     <Route path="/project" element={<Project mode={mode}/>}/>
     <Route path="/contact" element={<Contact mode={mode}/>}/>
     
     </Routes>   
    </BrowserRouter>
    
  )
    
}

export default App
