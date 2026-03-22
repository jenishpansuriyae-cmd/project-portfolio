import React from 'react'
import './Contact.css'
import face from '../assets/big-facebook.svg'
import insta from '../assets/big-insagram.svg'
import git from '../assets/big-github.svg'
export default function contact({mode}) {
  // const [Mode,setMode] = useState('light');
  return (
    <div >
      <div className='email-info-section'>
        <p className='email'>EMAIL INFO</p>
        <h1 className='contact-header'>CONTACT</h1>
        <div className="media-section">
            <p className='meadia-header'>SOCIAL MEADIA</p>
            <p className='meadia-header'>PHONE CONTACT </p>
            <p className='meadia-header'>EMAILING</p>
        </div>
        <div className="photo-section">
            <div className="photo-div">
                <img src={face} alt=""  className='insta'/>
                <p className='Jozuu-world'>Diamond Jozuu</p>
            </div>
            <div className="photo-div">
                <img src={git} alt=""  className='insta'/>
                <p className='Jozuu-world'>www.github/jeezyjo</p>
            </div>
            <div className="photo-div">
                <img src={insta} alt="" className='insta'/>
                <p className='Jozuu-world'>www.instagram/jee</p>
            </div>
        </div>

        <p className='llamo'>Jomz Llamo</p>
        <p className='designer'>UXUI Designer</p>
      </div>
    </div>
  )
}
