import AboutComp from './components/AboutComp';
import ExperienceComp from './components/ExperienceComp';
import { MissionVisionGoal } from './components/MissionVisionGoal';
import { PartersComp } from './components/PartersComp';
import ProgramsComp from './components/ProgramsComp';
import WorkingArea from './components/WorkingArea';
import './home.css'

import { ImagesSlider } from './homesImageSlider/ImagesSlider';

export default function Home() {
  return (
    <div className="home-container">
      <div className="hero-section">
        <ImagesSlider />
      </div>

      <AboutComp />
      <WorkingArea />
      <ProgramsComp />
      <ExperienceComp />
      <MissionVisionGoal />
      <PartersComp />

    </div>
  );
}