import React from 'react'
import './BlogPostItem.css'
import { Link } from 'react-router-dom';


const BlogPostItem = (props) => {
  
    const {product} = props;

    const scrollToTop = () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
};

  return (

    <div>
       <h1 className='blog-post-title'>{product.name}</h1>
       
       <div className='paragraph-container'>
        <p>{product.paragraph1}</p>
        <p>{product.paragraph2}</p>
        <p>{product.paragraph3}</p>
       </div> 

       <div className="blog-product-container">
        
        <div className="blog-product">
        <img src={product.img1} alt=""/>
        <p>{product.item1}</p>
        <a href={product.link1}>Check It Out</a>          
        </div>

        <div className="blog-product blog-product-right">
        <img src={product.img2} alt=""/>
        <p>{product.item2}</p>
        <a href={product.link2}>Check It Out</a>          
        </div>
</div>
    <div className="check-container">
       <Link onClick={scrollToTop} to={'/ShopCategory'} style={{textDecoration:'none', color:'#171717'}} ><div className='check-shop-container'>
          <img src={product.arrow1} alt="" />
          <p>{product.checkShop}</p>
        </div> </Link>
        <Link onClick={scrollToTop} to={'/ShopRandomBuys'} style={{textDecoration:'none', color:'#171717'}}><div className="check-rb-container">
          <p>{product.checkrb}</p>
          <img src={product.arrow2} alt="" />
        </div></Link>
</div>
       </div>
        
    
  )
}

export default BlogPostItem