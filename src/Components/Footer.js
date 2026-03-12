import React from 'react';

const Footer = () => {
  return (
    <div>
      <div className="footertext">
        <div>
          <p>CLAYHAVEN CERAMICS</p>
          <p>New Jail Road, Madurai</p>
        </div>

        <div>
          <p>Ph: 9988776645</p>
          <p>Email: query@clayhavenceramics.in</p>
        </div>

        <div>
          <p style={{ marginTop: '15px' }}>&copy; 2025 ClayHaven Ceramics</p>
        </div>

        <div>
          <div className="icons">
            <i className="fa-brands fa-instagram fa-xl"></i>
            <i className="fa-brands fa-twitter fa-xl"></i>
            <i className="fa-brands fa-linkedin fa-xl"></i>
            <i className="fa-brands fa-facebook fa-xl"></i>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
