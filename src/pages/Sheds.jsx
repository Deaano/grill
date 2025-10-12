import React from 'react'
import shed_data from '../assets/Data/sheds'
import Item from '../components/Items/Item'
import './CSS/products.css'
import shedBanner from '../assets/images/shedBanner.png'


const sheds = (props) => {
  return (
    <div>
        <img className='banner' src={shedBanner} alt="" />
        
        <div className='products'>
            {shed_data.map((item,i) => {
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

export default sheds;