import React from 'react'
import blogData from '../assets/Data/blogData.js'
import BlogTitleItem from '../components/Blog/BlogTitleItem'
import banner from '../assets/images/BlogBanner.png'
import './CSS/blogs.css'


const Blogs = (props) => {


    
  
  return (<div className='blog-title-page-container'>
  <img src={banner} alt="" className="banner" />
    <div className='blogTitle'>
        {blogData.map((item,i)=>{
            return(
                <BlogTitleItem 
                key={item.i} 
                id={item.id} 
                name={item.name}
                />
            )
        })}
    </div> 
</div> )
}

export default  Blogs