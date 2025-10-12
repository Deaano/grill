import React from 'react'
import Item from '../components/Items/Item'
import swimmingpoolData from '../assets/Data/swimmingpools'
import './CSS/products.css'
import banner from '../assets/images/swimmingPoolBanner.png'

const Swimmingpools = (props) => {
  return (
    <div>
        <img className='banner' src={banner} alt="" />
        <div className='products'>
            {swimmingpoolData.map((item,i) => {
                return (<Item
                    key={item.i} 
                    id={item.id} 
                    name={item.name} 
                    image={item.image} 
                    new_price={item.new_price} 
                    old_price={item.old_price}
                    />
            )})}
        </div>
    </div>
  )
}

export default Swimmingpools