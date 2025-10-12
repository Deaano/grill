import React, { useContext } from 'react'
import { ShopContext } from '../components/Context/ShopContext'
import { useParams } from 'react-router-dom';

import BlogPostItem from '../components/Blog/BlogPostItem';


const BlogPost = () => {

    const {blogData} = useContext(ShopContext);
    const {blogpostId} = useParams();
    const product = blogData.find((e)=> e.id === Number(blogpostId));
  
  return (
    <div>
        
        <BlogPostItem product={product} />
       
    </div>
  )
}

export default BlogPost