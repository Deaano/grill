import React, { createContext } from 'react'

import blogData from '../../assets/Data/blogData.js';



export const ShopContext = createContext(null);

const ShopContextProvider = (props)=> {

    const contextValue = {blogData}

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;