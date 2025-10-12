import React from 'react'
import lawnmowersData from '../assets/Data/lawnmowers';
import Item from '../components/Items/Item'
import './CSS/products.css'
import lawnBanner from '../assets/images/lawnmowerBanner.png'





const lawnmowers = (props) => {

  return (
    <div>
        <img className='banner' src={lawnBanner} alt="" />
       
        
        <div className='products'>
            {lawnmowersData.map((item,i) => {
                return (<Item
                    key={item.i} 
                    id={item.id} 
                    name={item.name} 
                    image={item.image} 
                    new_price={item.new_price} 
                    
                    />
                    
                    
              
            )})}
            
        </div>

    </div>
  )
}

export default lawnmowers