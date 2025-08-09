import { Outlet, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import './rootlayout.css';
import Footer from "../pages/footer/Footer";
import oya_logo from '../assets/logo/oya-logo.png'
import SocialMedias from "../pages/components/SocialMedias";


export default function RootLayout() {

  useEffect(() => {
    const script = document.createElement('script');
    script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true; // Ensure asynchronous loading
    document.body.appendChild(script);

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement({
        pageLanguage: 'auto', // You can customize this (e.g., 'auto' for automatic detection)
        layout: google.translate.TranslateElement.InlineLayout.Menu, // Choose layout (SIMPLE, MENU, etc.)
        includedLanguages: 'en,om,am,so,aa,ti', // Include desired languages (comma-separated)
      }, 'google_translate_element');
    };

    // Optional: Handle script loading errors or delays gracefully (e.g., using a loading indicator)
    // script.onerror = () => {
    //   console.error('Error loading Google Translate script');
    // };

    return () => {
      // Clean up the script element on component unmount (prevents memory leaks)
      script.remove();
    };
  }, []);



  const [Toggle, showMenu] = useState(false);
  const [animateHamburger, setAnimateHamburger] = useState(false);

  return (
    <div className="root-layout">
      <header>
        <nav>
          <div className="nav-header">
            <div className="addres">
              <a href="https://maps.app.goo.gl/PFTSAUBRXx23Ah8c7"><span><i class='bx bxs-location-plus'></i></span> Lancha Krirkos, Finifine</a>
              <a href="mailto:info@oromiayouthas.org"><span><i class='bx bxs-envelope' ></i></span> info@oromiayouthas.org</a>
              <a href="tel:+251916128185"><span><i class='bx bxs-phone'></i></span> +251-916-128-185</a>
            </div>
            <SocialMedias />
          </div>
          <div className={Toggle ? " nav-menu show" : "nav-menu"}>
            <div className="company-name-logo"><img src={oya_logo} alt="Oromia Youth Association Logo"/></div>
            <div className="nav-link">
              <NavLink to="/" onClick={() => showMenu(!Toggle)}>Home</NavLink>
              <NavLink to="about" onClick={() => showMenu(!Toggle)}>About Us</NavLink>
              <NavLink to="news" onClick={() => showMenu(!Toggle)}>News</NavLink>
              <NavLink to="donate" onClick={() => showMenu(!Toggle)}>Donate</NavLink>
              <NavLink to="gallery" onClick={() => showMenu(!Toggle)}>Gallery</NavLink>
              {/* <NavLink to="join-us" onClick={() => showMenu(!Toggle)}>Join Us</NavLink> */}
              <a href='https://docs.google.com/forms/d/e/1FAIpQLSeMFKYLHLUKshFnKfLWRZYb3MzJJf8sPcm1oo-Gasi8agMMBQ/viewform?usp=sharing' className='btn join-us-btn' to="join-us">Join US</a>

            </div>
            <button className="open-close-btn" onClick={() => showMenu(!Toggle)}>
              <span></span><span></span><span></span>
            </button>
          </div>

        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}