import React from 'react'

import './CSS/products.css'
import banner from '../assets/images/swingsBanner.png'
import { Link } from 'react-router-dom'
import gardenSwingCover from '../assets/images/gardenSwingCover.jpg'
import SlideCover from '../assets/images/SlideCover.jpg'
import climbingFrameCover from '../assets/images/climbingFrameCover.jpg'

const Swings = (props) => {

  const scrollToTop = () => {
    window.scrollTo({top:0,left:0, behaviour:'auto'})
  }

  return (
    <div>
            <img className='banner' src={banner} alt="" />
            
        <div className="shopcategory-products" style={{gridTemplateColumns: '1fr 1fr 1fr ', marginLeft:'250px'}}>
        <Link onClick={scrollToTop} to='/GardenSwings' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={gardenSwingCover} alt="" />
        <p>Garden Swings</p></div></Link>
        
        <Link onClick={scrollToTop} to='/slides' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={SlideCover} alt="" />
        <p>Slides</p></div></Link>
        
        <Link onClick={scrollToTop} to='/climbingframes' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={climbingFrameCover} alt="" />
        <p>Climbing Frames</p></div></Link>
        </div>
    </div>
  )
}

export default Swings