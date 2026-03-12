import React from 'react';
import './About.css'

const About = () => {
  return (
    <div>
        <section>
        <div className="about-section">
    <h1>About Our Store</h1>
    <p>
      At <strong>ClayHaven Ceramics</strong>, we celebrate the timeless beauty of handmade artistry.
      Each piece in our collection is carefully crafted by skilled artisans using
      traditional pottery techniques, natural clay, and a deep passion for design.
      From mugs and planters to elegant vases and décor, every creation brings warmth,
      character, and a personal touch to your home.
    </p>

    <h2>Our Mission</h2>
    <p>
      Our mission is to keep the art of pottery alive by blending tradition with modern aesthetics.
      We aim to create sustainable, eco-friendly ceramics that connect people to the earth and
      add soulful beauty to everyday living. Every product we make carries a story of creativity,
      craftsmanship, and care — turning simple clay into cherished art.
    </p>
    <div className="reviews-section">
        <h2>Customer Reviews</h2>
        <div className="reviews">
          <div className="review-card">
            <p>"Absolutely love the handmade touch! The ceramic mugs I bought feel so warm and unique."</p>
            <h4>- Priya S.</h4>
          </div>
          <div className="review-card">
            <p>"ClayHaven products are elegant and sustainable. The designs blend perfectly with my home décor."</p>
            <h4>- Rahul M.</h4>
          </div>
          <div className="review-card">
            <p>"Beautiful craftsmanship! Every piece feels like it was made with love and care."</p>
            <h4>- Meera T.</h4>
          </div>
        </div>
      </div>
  </div>
        </section>
    </div>
  )
}

export default About