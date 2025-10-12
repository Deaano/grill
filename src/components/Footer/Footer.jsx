import React from 'react'
import './Footer.css';
import leaf from '../../assets/leaf1.png'
import facebook from '../../assets/facebook.jpeg'
import insta from '../../assets/insta.jpg'
import whatsapp from '../../assets/whatsapp.jpeg'


const Footer = () => {
  return (
    
    <div className='footer'>
        
        <div className="footer-logo">
            <img src={leaf} alt="" />
            <p>Grill & Grove</p>
        </div>
        
        <div className="footer-social-icons">
            <div className="footer-icon-container">
                <img src={whatsapp} alt="" />
            </div>
            <div className="footer-icon-container">
                <img src={insta} alt="" />
            </div>
            <div className="footer-icon-container">
                <img src={facebook} alt="" />
            </div>
        </div>
        <div className="footer-copyright">
            <hr />
            <p>Copyright @ 2025 - all rights reserved</p>
        </div>
    </div>
  )
}

export default Footer