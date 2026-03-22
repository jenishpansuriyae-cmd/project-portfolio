import './About.css'
import line from  '../assets/line.svg'
import second from '../assets/image-second.svg'
import box  from '../assets/blue-background-image-2.svg'
import column from '../assets/line-column.svg'
import facebook from '../assets/small-facebook.svg'
import github from '../assets/small-github.svg'
import instagram from '../assets/instagram.svg'
export default function About({mode}) {
  
  return (
    <div>
      <div className="About-section" >
        <div className="About-content" >
            <div className="self">
                <h1>Self identity</h1>
                <img src={line} alt="" className='line-image' />
            </div>
            <h1 className='About-header'>ABOUT <span>ME</span></h1>
            <p className='About-paragraph'>Im  Jomar Llamo, 22 years old from Balabago Jaro Iloilo City, 3rd year college
                 student of ACSI College Iloilo inc. Bachelor of science in Information system. 
                 I make  digital arts online, Photography and video editing with cheap commission.
                  Self studying  roadmap course to fulfill my goals of becoming a web designer/web developer/
                  programmer. </p>
        </div>
        <div className="image-section"> 
            <img src={box} alt="" className='image-one' />
            <img src={second} alt="" className='image-second' />
            <img src={second} alt="" className='image-three' />
            <img src={second} alt="" className='image-four'/>
        </div>
      </div>
      <div className="skill-section" >
        <p className='About-header skill-secition-header'>SKILLS AND <span>EXPERIENCE</span></p>
        <div className="skill-content" >
           <div className="exeprience" >
                <div className="photoshop">
                    <p className='photo'>Adobe Photoshop </p>
                    <p className='photo'>Figma</p>
                    <p className='photo'>Infinite design</p>
                </div>
                <img src={column} alt=""  className='column'/>
                <div className='photoshop' >
                    <p className='photo'>LBC Data encoder</p>
                    <p className='photo'>Moderator at streamer</p>
                    <p className='photo'>DITO Comm. Cellsite Helper </p>
                </div>

        </div>
        <div className="icon-section">
            <img src={facebook} alt="" />
            <img src={github} alt="" />
            <img src={instagram} alt="" />
        </div>
        </div>
        
      </div>
    </div>
  )
}
