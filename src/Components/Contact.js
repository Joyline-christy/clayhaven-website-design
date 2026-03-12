import React from 'react'
import './Contact.css'
const Contact = () => {
  return (
    <div>
        <div class="bodypart">
    <div class="form-map">
     
      <div class="forms">
        <form>
          <div>
            <label for="name">Name:</label>
            <input type="text" id="name" placeholder="Enter your name" />
          </div>

          <div>
            <label for="email">Email:</label>
            <input type="email" id="email" placeholder="Enter your email" />
          </div>

          <div>
            <label for="password">mobile no:</label>
            <input type="number" id="password" placeholder="Enter your number" />
          </div>

          

          <div>
            <label for="message">Address:</label>
            <textarea id="message" placeholder="Write your Address here"></textarea>
          </div>
        </form>
      </div>

      
      <div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125766.1957731502!2d78.04042160662495!3d9.917826796728042!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c582b1189633%3A0xdc955b7264f63933!2sMadurai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1760591057780!5m2!1sen!2sin"
          width="400"
          height="300"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>

   
  </div>
    </div>
  )
}

export default Contact