import { Outlet, NavLink } from "react-router-dom";
import { useState } from "react";

// function Toggler() {
//   const [isOn, setIsOn] = useState(false);

//   const toggle = () => {
//     setIsOn(!isOn);
//   };
// }

export default function RootLayout() {
  // const [isToggled, setToggled] = useState(false);

  // const toggle = () => {
  //   setToggled(!isToggled);
  // };
  // const buttonStyle = {
  //   backgroundColor: isToggled ? 'blue' : 'red',
  //   color: isToggled ? 'white' : 'black',
  //   padding: '10px 20px',
  //   border: 'none',
  //   borderRadius: '5px',
  //   cursor: 'pointer',
  // };

  // const [isToggled, setIsToggled] = useState(false);

  // const toggle = () => {
  //   setIsToggled(!isToggled);

  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);

  };

  return (
    <div className="root-layout">
      <header>
        <nav>

          <button className="navbar-toggler" onClick={toggleNav}>
            ☰
          </button>
          <ul className={`navbar-menu ${isNavOpen ? 'open' : ''}`}>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>

          {/* <h1>WDO</h1>
          <NavLink to="/">Home</NavLink>
          <NavLink to="about">About</NavLink>
          <NavLink to="news">News</NavLink>
          <NavLink to="donate">Donate</NavLink>
          <NavLink to="gallery">Gallery</NavLink>
          <NavLink to="join-us">Join Us</NavLink> */}
          {/* <button style={buttonStyle} onClick={toggle}>
            Toggle
          </button> */}
          {/* 
          <button
            className={`toggle-button ${isToggled ? 'toggled' : 'not-toggled'}`}
            onClick={toggle}
          >
            
          </button> */}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}