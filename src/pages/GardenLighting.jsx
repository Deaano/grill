import React from 'react'
import gardenLighting_data from '../assets/Data/gardenLighting'
import Item from '../components/Items/Item'
import './CSS/products.css'
import gardenLightsBanner from '../assets/images/gardenLightsBanner.png'

const GardenLighting = (props) => {
  return (
    <div>
        <img className='banner' src={gardenLightsBanner} alt="" />
        
        <div className='products'>
            {gardenLighting_data.map((item,i) => {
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

export default GardenLighting