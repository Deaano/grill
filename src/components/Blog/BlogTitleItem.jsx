import React from 'react'
import { Link } from 'react-router-dom'
import './BlogTitleItem.css'

const BlogTitleItem = (props) => {

const scrollTo = () => {
  window.scrollTo({top:'0',left:'0'})
}
    
  return (
    

    <div className='title-container'>
      <Link onClick={scrollTo} to={`/blogpost/${props.id}`} style={{textDecoration:'none', color:'#171717'}}><h1 className='blog-title'>{props.name}</h1></Link>
    </div>
  )
}

export default BlogTitleItem