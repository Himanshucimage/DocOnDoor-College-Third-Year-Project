import React from 'react'
import './Home3.css'
import Img from '../../Images/user.jpg'

const Home3 = (prop) => {
  return (
    <div className="home3-div1">
        <div className='imagediv'><img src={Img} alt="" /></div>
        <h1 className='gradient-text move-text'>{prop.name}</h1>
        <p>{prop.comment}</p>
    
    </div>
  )
}

export default Home3
