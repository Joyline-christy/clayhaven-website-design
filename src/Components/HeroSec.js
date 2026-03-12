import React from 'react'
import './HeroSec.css'
import bg from '../assets/finalbg.jpg'
import dinner1 from '../assets/dinner01.jpg'
import dinner2 from "../assets/dinner2.jpeg"
import dinner3 from '../assets/dinner3.avif'
import dinner4 from '../assets/dinner4.jpeg'
const HeroSec = () => {
  return (
    <div>
      <section>
      <div className="main">
      <div className="textarea">
        <p>Handcrafted Ceramics that Bring Warmth to Your Home</p>
        <p>Each piece tells a story — made with love, clay, and creativity.</p>
      </div>
      <div className="search-container">
        <input  type="search" placeholder="Search products"/>
      </div>
      <img src={bg} alt="Ceramic Background" />
      
    </div>
    <div className="main02">
      
  <h2>bringing to you only the finest</h2>
  <h1>DINNERWARE</h1>
  <div><button><a href="./product.html">shop now</a></button></div>
 
  <div className="dinnerimg">
   
     <img src={dinner1} alt=""/>
    <img src={dinner2} alt=""/>
     <img src={dinner3} alt=""/>
     <img src={dinner4} alt=""/>
      </div>
   
</div></section>
    </div>
  )
}

export default HeroSec