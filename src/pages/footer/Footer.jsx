import './footer.css';
import { Outlet, NavLink } from "react-router-dom";
import logo from './../../assets/logo/oya-logo.png';

const Footer = () => {
  return (
    <div className='footer'>
      <div className="link-container">
        <div className='footer-1'>
          <div className="logo"><img src={logo} alt="oromia youth association logo" /></div><hr />
          <div className="contact-addr">

            <ul>
              <li><h1>Get In Touch</h1></li>

              <li>
                <h3>Address</h3>
                <p><i class='bx bxs-location-plus'></i> Finfine, Ethiopia</p>
                <hr />
              </li>

              <li>
                <h3>Working Hours</h3>
                <p>Monday - Friday:  8:00 AM - 5:00 PM</p>
                <p>Saturday:  8:00 AM -11:30 AM</p>
                <p>Sunday:  Closed</p>
                <hr />
              </li>

              <li>
                <h3>Contact</h3>
                <p><i className="uil uil-phone"></i> +251911-33-03-31</p>
                <p><i className='bx bx-envelope'></i> info@oromiayouthas.org</p>
                <hr />
              </li>


            </ul>
          </div>
        </div>
        <div className='footer-2'>
          <ul>
            <h2>Quick Links</h2>
            <li>
              <NavLink to="/">Home</NavLink>
              <NavLink to="about">About</NavLink>
              <NavLink to="news">News</NavLink>
              <NavLink to="donate">Donate</NavLink>
              <NavLink to="gallery">Gallery</NavLink>
              <NavLink to="join-us">Join Us</NavLink>
            </li>
          </ul>
        </div>
        <div className='footer-3'>

          <div className="social-media">
            <ul>
              <li><a href="#"> <i class='bx bxl-facebook-circle'></i></a></li>
              <li><a href="#"> <i class='bx bxl-instagram-alt'></i></a></li>
              <li><a href="#"> <i class='bx bxl-twitter'></i></a></li>
              <li><a href="#"> <i class='bx bxl-whatsapp'></i></a></li>
            </ul>
          </div>

          <div className="footer-form">
            <input type="email" placeholder='email' />
            <input type="submit" value="subscribe" />
          </div>

        </div>
      </div>
      <div className="copyright">
        OYA 2024 all right reserved
      </div>

    </div>
  )
}

export default Footer
