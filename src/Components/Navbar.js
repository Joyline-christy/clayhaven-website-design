import React from 'react'
import image from '../assets/logo.png';
import '../App.css'
const Navbar = () => {
  return (
    <section>
        <nav>
      <div className="logo">
        <img src={image} alt=""/>
      </div>
      <div>
        <a href="index.html">Home</a>
        <a href="product.html">Products</a>
        <a href="about.html">About</a>
        <a href="service.html">Service</a>
        <a href="contact.html">Contact</a>
      </div>

      <div className="log-section">
        <p>Sign Up</p>
        <div className="login-box">
          <i className="fa-solid fa-user"></i>
          <p>Log In</p>
        </div>
      </div>
    </nav>
    </section>
    )
}

export default Navbar