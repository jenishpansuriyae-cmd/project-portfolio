import React,{useState} from 'react'
// import Navbar from 'Navbar.css'
import { Link } from "react-router-dom";
import './Navbar.css';


export default function Navbar({mode}) {
  const [menuOpen, setMenuOpen] = useState(false);
  console.log
  return (
    <div>
      <nav className="navbar-div">
      <p className='logo'>LOGO</p>
      <div className={menuOpen?"hamburger active": "hamburger"} onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
          <ul className={menuOpen ? "list-item active": "list-item"}>
            <li className='navitem'><Link to="/About" >About me</Link></li>
            <li className='navitem'><Link to="/skill" >Skills</Link></li>
            <li className='navitem'><Link to="/project" >Project</Link></li>
            <li className='navitem'><Link to="/contact" >Contact</Link></li>
          </ul>
      </nav>
    </div>
  )
}
