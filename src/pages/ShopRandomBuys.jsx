import React from 'react'
import './CSS//ShopRandomBuys.css'
import all_products from '../assets/Data/all_products'
import './CSS/products.css'
import Item from '../components/Items/Item'
import banner from '../assets/images/randomBanner.png'





const ShopRandomBuys = (props) => {
  

  return (
    <div className='shop-category'>
      <img className='banner' src={banner} alt="" />
      
    
      

    

      <div className="products">
        {all_products.map((item,i)=>{
          
            return <Item
                    key={item.i} 
                    id={item.id} 
                    name={item.name} 
                    image={item.image} 
                    new_price={item.new_price} 
                    old_price={item.old_price}
                    />
         
        })}
      </div>
      
    </div>
  )
}

export default ShopRandomBuys