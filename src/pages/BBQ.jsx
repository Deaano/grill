import React from 'react'
import Item from '../components/Items/Item'
import bbqData from '../assets/Data/bbq'
import './CSS/products.css'
import bbqBanner from '../assets/images/bbqBanner.png'

const BBQ = (props) => {
  return (
    <div>
            <img className='banner' src={bbqBanner} alt="" />
            
        <div className='products'>
            {bbqData.map((item,i) => {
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

export default BBQ