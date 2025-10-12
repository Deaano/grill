import React from 'react'
import Item from '../components/Items/Item'
import gardenToolsData from '../assets/Data/gardentools'
import './CSS/products.css'
import gardentoolsBanner from '../assets/images/gardentoolsBanner.png'


const GardenTools = (props) => {
  return (
    <div>
            <img className='banner' src={gardentoolsBanner} alt="" />
            
        <div className='products'>
            {gardenToolsData.map((item,i) => {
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

export default GardenTools