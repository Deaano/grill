import React from 'react'
import './popular.css';
import data_product from '../../assets/Data/data';
import Item from '../Items/Item';

const popular = () => {
  return (
    <div class>
        
        <div className='top-rated-title'>
        <h1>Top Rated 2025</h1>
        <hr />
        </div>
        
        
        <div className="products top-rated">
            {data_product.map((Items)=>{
                return <Item 
                key={Items.id} 
                id={Items.id} 
                name={Items.name} 
                image={Items.image} 
                new_price={Items.new_price} 
                old_price={Items.old_price}
                />
            })}
        </div>
        
    </div>
    
  )
}

export default popular;