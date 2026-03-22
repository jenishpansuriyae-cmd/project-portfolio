import React from 'react'
import '../components/Project.css'
import box  from '../assets/blue-background-image-2.svg'
import second from '../assets/image-second.svg'
import facebook from '../assets/small-facebook.svg'
import github from '../assets/small-github.svg'
import instagram from '../assets/instagram.svg'
export default function Project({mode}) {
  // const [Mode,setMode] = useState('light');
  return (
    <div>
      <div className='protfolio-div'>   
        <p className='portfolio-header'>Portfolio</p>
        <h1 className='project-header'>PROJECT</h1>
        <p className='project-paragraph'>All these projects were 100% done and paid. These projects were created by using third party apps on mobile phone/laptop which has been mentioned on my skills. each photo  has details and links.</p>
        <div className="project-image-div" >
            <img src={second} alt="" className='project-second-img' />
            <img src={box} alt="" className='project-first-img'/>
            <img src={second} alt="" className='project-three-img'/>
        </div>
         <div className="project-icon-section">
                    <img src={facebook} alt="" />
                    <img src={github} alt="" />
                    <img src={instagram} alt="" />
        </div>
      </div>
    </div>
  )
}
