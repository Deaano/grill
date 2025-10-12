import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './MobileNav.css'

const MobileNav = () => {

    const [menu,setMenu] = useState('home')

  return (
    <div>
        <div className="mobile-nav-menu-container">
                     <ul className="mobile-nav-menu">
                <li onClick={ () => {setMenu('home')}}><Link to='/' style={{textDecoration:'none', color:'#171717'}}>Shop</Link>{menu === 'home'?<hr />:<></>}</li>
                <li onClick={ () => {setMenu('Categorys')}}><Link to='/ShopCategory' style={{textDecoration:'none', color:'#171717'}}>Category</Link>{menu === 'Categorys'?<hr />:<></>}</li>
                <li onClick={ () => {setMenu('RandomBuys')}}><Link to='/ShopRandomBuys' style={{textDecoration:'none', color:'#171717'}}>Random Buys</Link>{menu === 'RandomBuys'?<hr />:<></>}</li>
                <li onClick={ () => {setMenu('Blogs')}}><Link to='/Blogs' style={{textDecoration:'none', color:'#171717'}}>Blogs</Link>{menu === 'Blogs'?<hr />:<></>}</li>
            </ul>
                </div>
    </div>
  )
}

export default MobileNav