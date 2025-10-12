import React from 'react'
import './CSS/ShopCategory.css'
import {Link} from 'react-router-dom';
import campingCover from '../assets/images/campingCover.jpg'
import bbqCover from '../assets/images/bbqCover.jpg'
import gardenfurnitureCover from '../assets/images/gardenFurnitureCover.jpg'
import gardenlightingCover from '../assets/images/gardenLightingCover.jpg'
import gardentoolsCover from '../assets/images/gardenToolsCover.jpg'
import gazeboCover from '../assets/images/gazeboCover.jpg'
import lawnmowerCover from '../assets/images/lawnmowerCover.jpg'
import swingCover from '../assets/images/swingCover.jpg'
import shedCover from '../assets/images/shedCover.jpg'
import sportsCover from '../assets/images/sportsCover.jpg'
import swimmingCover from '../assets/images/swimmingpoolCover.jpg'
import trampolineCover from '../assets/images/trampolineCover.jpg'







const ShopCategory = (props) => {

  const scrollToTop = () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
};
  

  return (
    <div className='shop-category'>
   

      
      
      <div className="shopcategory-products">
        <Link onClick={scrollToTop} to='/lawnmowers' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={lawnmowerCover} alt="" />
        <p>Lawnmowers</p></div></Link>
        
        <Link onClick={scrollToTop} to='/gardenfurniture' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={gardenfurnitureCover} alt="" />
        <p>Garden Furniture</p></div></Link>
        
        <Link onClick={scrollToTop} to='/gardenlighting' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={gardenlightingCover} alt="" />
        <p>Garden Lighting</p></div></Link>
        
        <Link onClick={scrollToTop} to='/sheds' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={shedCover} alt="" />
        <p>Sheds</p></div></Link>

        <Link onClick={scrollToTop} to='/gazebos' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={gazeboCover} alt="" />
        <p>Gazebos</p></div></Link>

        <Link onClick={scrollToTop} to='/sportscategory' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={sportsCover} alt="" />
        <p>Sports</p></div></Link>

        <Link onClick={scrollToTop} to='/camping' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={campingCover} alt="" />
        <p>Camping <br/>& Equipment</p></div></Link>

        <Link onClick={scrollToTop} to='/swimmingpools' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={swimmingCover} alt="" />
        <p>Swimming Pools</p></div></Link>

        <Link onClick={scrollToTop} to='/bbqs' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={bbqCover} alt="" />
        <p>BBQ's</p></div></Link>

        <Link onClick={scrollToTop} to='/swings' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={swingCover} alt="" />
        <p>Swings,Slides,<br/>Climbing Frames</p></div></Link>

        <Link onClick={scrollToTop} to='/trampolines' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={trampolineCover} alt="" />
        <p>Trampolines</p></div></Link>

        <Link onClick={scrollToTop} to='/gardentools' style={{textDecoration:'none', color:'#171717'}}><div>
        <img src={gardentoolsCover} alt="" />
        <p>Garden Tools</p></div></Link>
        
        
      </div>
    </div>
  )
}

export default ShopCategory;