import React, { useEffect, useState } from 'react'
import './Skill.css';
// import Navbar from './Navbar';
import human from '../assets/human-image.svg';
import pink from '../assets/pink-image-home.svg';
export default function Skill(){
  const [mode,setMode] = useState('light');
  // const [color,setColor] = useState('black');

  const darkmode = () =>{
      if(mode === 'light') {
        setMode('dark');
        // color('white');
          document.body.style.backgroundColor = '#060420';
          document.body.classList.add('dark-mode');
          document.body.classList.remove('light-mode');
          //  document.body.style.color = 'white';
      }
      else{
        setMode('light');
        // color('black');
          document.body.style.backgroundColor = 'white';
          document.body.classList.add('light-mode');
          document.body.classList.remove('dark-mode');
          // document.body.style.color = 'black';
      }
  }
  
  return (  
    <div >
      <div className="section-div"> 
        <div className="content">
            <p className='welcome-header'>Welcome to my sites</p>
            <h1 className='welcome-paragraph'>Hi! I’m Jomz UI UX <span>Designer</span></h1>
            <h1 className='welcome-paragraph-two'>A 22 year old aspiring web developer based in Iloilo City.</h1>
            <div className="btns">
                <button className='hire-btn'>Hire me!</button>
                <button className='project-btn'>See My Project</button>
            </div>
                {/* <button id="theme-toggle" aria-label="Toggle dark mode">
                <i className="fas fa-sun" id="light-icon"></i>
                <i className="fas fa-moon" id="dark-icon"></i>
    </button> */}
        </div>
        <div className='image-section-div'>
            <img src={human} alt="" className='human-img'/>
            <img src={pink} alt="" className='pink-img'/>      
        </div> 
        
      </div>
     <div className="toggle-div">
     <label className="switch">
     <input type="checkbox" onClick={darkmode}/>
     <span className="slider round"></span>
     </label>

      <p className='toggle-paragraph'>I also make digital arts, video editing and more on graphic designer</p>
     </div>
    </div>
  )
}