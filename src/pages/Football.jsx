import React from 'react'
import Item from '../components/Items/Item'
import bbqData from '../assets/Data/bbq'
import './CSS/products.css'
import banner from '../assets/images/footballBanner.png'

const Football = (props) => {
  return (
    <div>
        <img className='banner' src={banner} alt="" />
        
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

export default Football