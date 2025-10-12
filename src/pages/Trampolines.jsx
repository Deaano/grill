import React from 'react'
import Item from '../components/Items/Item'
import trampolineData from '../assets/Data/trampolines'
import './CSS/products.css'
import banner from '../assets/images/trampolineBanner.png'



const Trampolines = (props) => {
  return (
    <div>
        <img className='banner' src={banner} alt="" />
     
       
        <div className='products'>
            {trampolineData.map((item,i) => {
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

export default Trampolines