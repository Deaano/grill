import React from 'react'
import gazeboData from '../assets/Data/gazebo'
import Item from '../components/Items/Item'
import './CSS/products.css'
import banner from '../assets/images/gazeboBanner.png'

const Gazebo = (props) => {
  return (
    <div>
            <img className='banner' src={banner} alt="" />
            
        <div className='products'>
            {gazeboData.map((item,i) => {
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

export default Gazebo