import React from 'react'
import Item from '../components/Items/Item'
import campingData from '../assets/Data/camping'
import './CSS/products.css'
import banner from '../assets/images/campingBanner.png'


const Camping = (props) => {
  return (
    <div>
            <img className='banner' src={banner} alt="" />
        
        <div className='products'>
            {campingData.map((item,i) => {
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

export default Camping