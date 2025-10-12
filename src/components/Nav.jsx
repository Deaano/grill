import React, { useState } from 'react';
import './Nav.css';
import logo from '../assets/leaf1.png'; 
import { Link } from 'react-router-dom';





const Navbar = () => {
    
    
    const [menu,setMenu] = useState('home');
 


    return(
        <div className='navbar'>
            <div className="nav-logo">
                <img src={logo} alt="nav-logo" />
                <p>Grill & Grove</p>
                

            </div>
            <ul className="nav-menu">
                <li onClick={ () => {setMenu('home')}}><Link to='/' style={{textDecoration:'none', color:'#171717'}}>Shop</Link>{menu === 'home'?<hr />:<></>}</li>
                <li onClick={ () => {setMenu('Categorys')}}><Link to='/ShopCategory' style={{textDecoration:'none', color:'#171717'}}>Category</Link>{menu === 'Categorys'?<hr />:<></>}</li>
                <li onClick={ () => {setMenu('RandomBuys')}}><Link to='/ShopRandomBuys' style={{textDecoration:'none', color:'#171717'}}>Random Buys</Link>{menu === 'RandomBuys'?<hr />:<></>}</li>
                <li onClick={ () => {setMenu('Blogs')}}><Link to='/Blogs' style={{textDecoration:'none', color:'#171717'}}>Blogs</Link>{menu === 'Blogs'?<hr />:<></>}</li>
            </ul>
            <div className="partnership">
                <img src={logo} alt="" className="mobile-logo" />
                <h3>An Associate of<br/><span style={{margin:'0', marginLeft:'28px'}}>Amazon</span> </h3>
                </div>

               
                

               

        </div>
    )
}

export default Navbar; 


/*<div className={mobileMenu ? 'active-mobile-menu':'hidden-mobile-menu'}>
                    <ul className='mobile-nav'>
                        <li><Link to='/' style={{textDecoration:'none', color:'#171717'}}>Shop</Link></li>
                        <li><Link to='/ShopCategory' style={{textDecoration:'none', color:'#171717'}}>Category</Link></li>
                        <li><Link to='/ShopRandomBuys' style={{textDecoration:'none', color:'#171717'}}>Random Buys</Link></li>
                        <li><Link to='/Articles' style={{textDecoration:'none', color:'#171717'}}>Articles</Link></li>
                    </ul>
                </div>
                <div onClick={() => {
                    if(mobileMenu === 'false'){
                        setMobileMenu('true')
                    }else {
                        setMobileMenu('false')
                    }
                    }
                } className="burger-container" >
                    <div className="burger-bar1"></div>
                    <div className="burger-bar2"></div>
                    <div className="burger-bar3"></div>
                </div> */