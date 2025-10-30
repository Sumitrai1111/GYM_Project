import "./Footer.css";
import logo2 from "../assets/logo2.png";

const Footer = () => {
  return (
    <div className="container">
      <footer className="footer">
        <div className="footer-container">
          {/* Left side */}
          <div className="footer-about">
            <div className="footer-logo">
              <img src={logo2} alt="SportX Logo" />
            </div>
            <p>
              Magento provides different payment methods in order to allow you
              to accept payments using different payment processors like Pay...
              Magento provides different payment mts using different payment
              processors like Pay...
            </p>
          </div>

          {/*Support */}
          <div className="footer-links">
            <h4>Support</h4>
            <ul>
              <li>
                <a href="#">Facebook</a>
              </li>
              <li>
                <a href="#">Twitter</a>
              </li>
              <li>
                <a href="#">Google+</a>
              </li>
              <li>
                <a href="#">Pinterest</a>
              </li>
              <li>
                <a href="#">LinkedIn</a>
              </li>
            </ul>
          </div>

          {/*My Account */}
          <div className="footer-links">
            <h4>My account</h4>
            <ul>
              <li>
                <a href="#">Sign In</a>
              </li>
              <li>
                <a href="#">View Cart</a>
              </li>
              <li>
                <a href="#">My Wishlist</a>
              </li>
              <li>
                <a href="#">Check out</a>
              </li>
              <li>
                <a href="#">Track My Order</a>
              </li>
            </ul>
          </div>

          {/*Categories */}
          <div className="footer-links">
            <h4>Categories</h4>
            <ul>
              <li>
                <a href="#">Men</a>
              </li>
              <li>
                <a href="#">Women</a>
              </li>
              <li>
                <a href="#">Accessories</a>
              </li>
              <li>
                <a href="#">Bags & Shoes</a>
              </li>
              <li>
                <a href="#">Lookbooks</a>
              </li>
            </ul>
          </div>

          {/*Categories duplicate */}
          <div className="footer-links">
            <h4>Categories</h4>
            <ul>
              <li>
                <a href="#">Men</a>
              </li>
              <li>
                <a href="#">Women</a>
              </li>
              <li>
                <a href="#">Accessories</a>
              </li>
              <li>
                <a href="#">Bags & Shoes</a>
              </li>
              <li>
                <a href="#">Lookbooks</a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
      {/*Bottom copyright */}
      <div className="footer-bottom">
        <p>
          Copyright © 2016 by <span>PSDFreebies.com</span>. All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
