import React from 'react'
import Hero from '../Hero/Hero';
import Popular from '../components/popular/popular';
import Offers from '../components/Offers/Offers';
import NewCollections from '../components/New Collections/NewCollections';



export const Shop = () => {
  return (
    <div>
      
      <Hero />
      <Popular />
      <Offers />
      <NewCollections />
      
    </div>
  )
}

export default Shop;
