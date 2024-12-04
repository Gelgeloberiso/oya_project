import './home.css'
import heroImage from './../assets/images/youth.png'
export default function Home() {
  return (
    <div className="container home-container">
      <div className="hero-section">
        <div className="hero-title">
          <h1>Oromia Youth Association</h1>
          <h3>Get Involved, Make a Difference.</h3>
        </div>
        <div className="hero-image">
        <img src={heroImage} alt="" srcset="" />
        </div>
      </div>
      
    </div>
  );
}