import { Outlet, NavLink } from "react-router-dom";
import { useState } from "react";
import './rootlayout.css';
import Footer from "../pages/footer/Footer";


export default function RootLayout() {

  const [Toggle, showMenu] = useState(false);

  return (
    <div className="root-layout">
      <header>
        <nav>
          <div className="nav-header">
            <div className="addres">
              <p><span>Icon</span> Mesqel Square, Finifine</p>
              <p><span>Icon</span> info@oromiayouthas.org</p>
              <p><span>Icon</span> +251115430430</p>

            </div>
            <div className="social-media">
              <ul>
                <li>tw</li>
                <li>fb</li>
                <li>ig</li>
                <li>li</li>
                <li>tg</li>
              </ul>
            </div>
          </div>
          <div className={Toggle ? " nav-menu show" : "nav-menu"}>
            <div className="company-name-logo"><h1>OYA</h1></div>
            <div className="nav-link">
              <NavLink to="/" onClick={() => showMenu(!Toggle)}>Home</NavLink>
              <NavLink to="about" onClick={() => showMenu(!Toggle)}>About</NavLink>
              <NavLink to="news" onClick={() => showMenu(!Toggle)}>News</NavLink>
              <NavLink to="donate" onClick={() => showMenu(!Toggle)}>Donate</NavLink>
              <NavLink to="gallery" onClick={() => showMenu(!Toggle)}>Gallery</NavLink>
              <NavLink to="join-us" onClick={() => showMenu(!Toggle)}>Join Us</NavLink>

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