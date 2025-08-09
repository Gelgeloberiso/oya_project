import Faq from './faq/Faq';
import './about.css';
import { useState } from 'react';


import { MissionVisionGoal } from './components/MissionVisionGoal';
import { PartersComp } from './components/PartersComp';
import AboutComp from './components/AboutComp';
import ProgramsComp from './components/ProgramsComp';
import WorkingArea from './components/WorkingArea';
import ExperienceComp from './components/ExperienceComp';

import photo from './../../public/gallery/teaching-1.jpg'

// IPMORTING ICONS

import Networking from './../assets/icons/social-network.png';
import Integration from './../assets/icons/integration.png';
import whoWeAre from './../assets/icons/who-we-are.png';

export default function About() {

  // useState for number counter
  const [counterState, setCounterState] = useState(false);

  //partner slider

  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const isFirstIndex = currentIndex === 0;
    const newIndex = isFirstIndex ? Images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  }

  const goToNext = () => {
    const isLastIndex = currentIndex === Images.length - 1;
    const newIndex = isLastIndex ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  }


  return (
    <div className="about">

      <AboutComp />
      <ProgramsComp />

      <div className="about-section objectives">
        <div className="objective-card">
          <div className="o-card">
            <div className="image-container"><img src={Integration} alt="" /></div>
            <h1 className="title">Reintegration</h1>
            <p>Reintegrated into their communities, internally displaced people, refugees, and victims of gender-based violence, peace dividends foster a broad sense of trust in the process of establishing peace.</p>
            <div className="icon"><p><i class='bx bx-right-arrow-alt'></i></p></div>
          </div>
          <div className="o-card">
            <div className="image-container"><img src={Networking} alt="" /></div>
            <h1 className="title">Networking</h1>
            <p>Builds a network with other organizations and bodies that share our goals and provide the necessary contributions.</p>
            <div className="icon"><p><i class='bx bx-right-arrow-alt'></i></p></div>
          </div>
          <div className="o-card">
            <div className="image-container"><img src={whoWeAre} alt="" /></div>
            <h1 className="title">Direct Response</h1>
            <p>Executes any other things that are not stipulated but are related with the association’s objectives</p>
            <div className="icon"><p><i class='bx bx-right-arrow-alt'></i></p></div>
          </div>

        </div>
      </div>

      <div className="about-section who-we-are">
        <div className="left">
          <img src={photo} alt="" srcset="" />
        </div>
        <div className="right">
          
          <div className="rotating-icon"><img src={whoWeAre} alt="" /></div>
          <h3>Who We Are</h3>
          <h1>We are youth Based Civil Society Organization</h1>
          <p>The Oromia Youth Association was founded in 1993 and functions in accordance with Directive No. 32/1995 governing associations and Article 404 of the Ethiopian Civil Law of 1961. Its operations and activities have a defined framework because to this legal base. The Oromia Youth Association's dedication to neutrality is one of its guiding ideals. With the specific goal of being inclusive and representative of all young people in the Oromia region, it is devoid of any political, religious, or ethnic prejudices. The young people's own voluntary interests led to the creation of the association. The agency and initiative of young people in meeting their own needs and advancing the development of their communities are highlighted by this bottom-up approach.</p>

          <button className=''>Learn More</button>
          <h1>Let Us Create the Best Generation!</h1>
        </div>
      </div>

      <ExperienceComp />
      <WorkingArea />
      <MissionVisionGoal />
      <PartersComp />
      {/* <Faq /> */}


      {/* <div className="team-container">
        {team.map((tm) => (
          <div className='card'>
            <div className='image'>
              <img src={tm.photo} />
            </div>
            <div className='name'>
              <h1>{tm.name}</h1>
            </div>

            <div className='position'>
              <h3>{tm.position}</h3>
            </div>
            <div className='social-media-container'>
              {tm.socialMedia.map((sm) => (
                <div className='social-media'>
                  <div>
                    <h1>{sm.facebook}</h1>
                  </div>
                  <div>
                    <h1>{sm.linkden}</h1>
                  </div>

                  <div>
                    <h1>{sm.x}</h1>
                  </div>
                  <div>
                    <h1>{tm.name}</h1>
                  </div>

                  <div>
                    <h1>{sm.whatsapp}</h1>
                  </div>
                </div>
              ))}


            </div>

          </div>
        ))}
      </div> */}

    </div>

  )
}

const team = [
  {
    name: 'Gelgelo Beriso',
    photo: `./../team/image-1.jpeg`,
    // ./../../public/team/
    position: 'Team Leader',
    socialMedia: [
      {
        facebook: "facebook",
        linkden: "linkiden",
        x: "x or twiter",
        whatsapp: "whats App"
      }
    ]
  },
  {
    name: 'Geleta Beriso',
    photo: `./../team/image-1.jpeg`,
    position: 'Team Leader',
    socialMedia: [
      {
        facebook: "facebook",
        linkden: "linkiden",
        x: "x or twiter",
        whatsapp: "whats App"
      }
    ]
  },
  {
    name: 'Zeleke Beriso',
    photo: `./../team/image-7.jpg`,
    position: 'Team Leader',
    socialMedia: [
      {
        facebook: "facebook",
        linkden: "linkiden",
        x: "x or twiter",
        whatsapp: "whats App"
      }
    ]
  }
]
