import React from 'react'
import './NewCollections.css';
import new_collections from '../../assets/Data/New_Collections';
import Item from '../Items/Item';

const NewCollections = () => {
  return (<div>
    <div className='highly-recommended'>
        <h1>Highly Recommended</h1>
        <hr />
        </div>
        <div className="products">
            {new_collections.map((item,i)=>{
                return(
                    <Item
                    key={item.id} 
                    id={item.id} 
                    name={item.name} 
                    image={item.image} 
                    new_price={item.new_price} 
                    old_price={item.old_price}
                    />
                )
            })}
        </div>


    </div>
  )
}

export default NewCollections