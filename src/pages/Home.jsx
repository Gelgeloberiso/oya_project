import NumberCounter from './components/NumberCounter';
import Footer from './footer/Footer';
import './home.css'
import { ImagesSlider } from './homesImageSlider/ImagesSlider';
export default function Home() {
  return (
    <div className="home-container">

      <div className="hero-section">
       <ImagesSlider />
      </div>
      <NumberCounter />
    </div>
  );
}