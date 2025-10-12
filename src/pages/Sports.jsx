import React from 'react'
import Item from '../components/Items/Item'
import sportsData from '../assets/Data/sports'
import './CSS/products.css'

const Sports = (props) => {
  return (
    <div>
        <img className='banner' src={props.banner} alt="" />
        <div className='products'>
            {sportsData.map((item,i) => {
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

export default Sports