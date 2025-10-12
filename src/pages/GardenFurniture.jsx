import React from 'react'

import gardenFurniture_data from '../assets/Data/gardenFurniture'
import Item from '../components/Items/Item';
import './CSS/products.css'
import banner from '../assets/images/gardenFurnitureBanner.png'


const GardenFurniture = (props) => {
  return (
    <div>
        <img className='banner' src={banner} alt="" />
       
        <div className='products'>
            {gardenFurniture_data.map((item,i) => {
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

export default GardenFurniture