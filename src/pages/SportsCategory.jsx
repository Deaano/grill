import React from 'react'
import { Link } from 'react-router-dom'
import footballCover from '../assets/images/football.jpg'
import basketballCover from '../assets/images/basketball.jpg'
import golfCover from '../assets/images/golf.jpg'
import fishingCover from '../assets/images/fishing.jpg'
import boxingCover from '../assets/images/boxing.jpg'
import tennisCover from '../assets/images/tennis.jpg'
import rugbyCover from '../assets/images/rugby.jpg'
import cyclingCover from '../assets/images/cyclingCover.jpg'
import banner from '../assets/images/sportsCategoryBanner.png'

const SportsCategory = (props) => {


  const scrollToTop = () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }
  return (
    <div className='shop-category'>
      <img className='banner' src={banner} alt="" />
      
      
      <div className="shopcategory-products">
        
        <Link onClick={scrollToTop} to='/football' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={footballCover} alt="" />
        <p>Football</p></div></Link>

        <Link onClick={scrollToTop} to='/basketball' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={basketballCover} alt="" />
        <p>Basketball</p></div></Link>

        <Link onClick={scrollToTop} to='/golf' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={golfCover} alt="" />
        <p>Golf</p></div></Link>

        <Link onClick={scrollToTop} to='/fishing' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={fishingCover} alt="" />
        <p>Fishing</p></div></Link>

        <Link onClick={scrollToTop} to='/rugby' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={rugbyCover} alt="" />
        <p>Rugby</p></div></Link>

        <Link onClick={scrollToTop} to='/tennis' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={tennisCover} alt="" />
        <p>Tennis</p></div></Link>

         <Link onClick={scrollToTop} to='/boxing' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={boxingCover} alt="" />
        <p>Boxing</p></div></Link>

         <Link onClick={scrollToTop} to='/cycling' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={cyclingCover} alt="" />
        <p>Cycling</p></div></Link>
        </div>
    </div>
  )
}

export default SportsCategory