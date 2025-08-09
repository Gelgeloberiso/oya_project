import './footer.css';
import { Outlet, NavLink } from "react-router-dom";
import logo from './../../assets/logo/oya-logo.png';
import { useEffect, useState } from 'react';
import SocialMedias from '../components/SocialMedias';

const Footer = () => {
  const [current, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear())
  }, []);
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
                <a href="https://maps.app.goo.gl/PFTSAUBRXx23Ah8c7"><i class='bx bxs-location-plus'></i> Finfine, Ethiopia</a>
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
                <a href="tel:+251916128185"><i className="uil uil-phone"></i> +251-916-128-185</a>
                <a href="mailto:info@oromiayouthas.org"><i className='bx bx-envelope'></i> info@oromiayouthas.org</a>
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
           <SocialMedias />
          <div className="footer-form">
            <input type="email" placeholder='email' />
            <input type="submit" value="subscribe" />
          </div>

        </div>
      </div>
      <div className="copyright">
        OYA &copy; {current} all right reserved
      </div>

    </div>
  )
}

export default Footer
