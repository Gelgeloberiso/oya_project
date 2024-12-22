import Faq from './faq/Faq';
import './about.css';
import { useState } from 'react';
import CountUp from 'react-countup';
import ScrollTrigger from 'react-scroll-trigger';
import NumberCounter from './components/NumberCounter';

//PARTNERS 
import partners from '../data/partners';
// import { key } from 'localforage';


// import img from './../assets/team'
export default function About() {

  const partner = [...partners];

  console.log(partners);

  // useState for no counter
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

  // const img = team[0].photo
  return (
    <div className="about">
      <div className="about-section about-section-1">
        <div className="left">
          <h1 className='title'>Oromia Youth Association</h1>
          <p>
            The Oromia Youth Association was established in 1993, operating under the legal framework of Article 404 of the 1961 Ethiopian Civil Law and Directive No. 32/1995 concerning associations. This legal foundation provides a structured basis for its activities and operations.

            A key principle of the Oromia Youth Association is its commitment to neutrality. It is explicitly free from any political, religious, or ethnic biases, aiming to be inclusive and representative of all youth within the Oromia region.

            The association's formation stemmed from the voluntary interests of young people themselves. This bottom-up approach emphasizes the agency and initiative of youth in addressing their own needs and contributing to their community's development.  </p>
        </div>
        <div className="right">
          <div className="image-container">
            <img src={team[0].photo} alt="" />
          </div>
        </div>
      </div>

      <div className="about-section programs">
        <div className="top">
          <h3>we OYA</h3>
          <h1 className="title">Our Programs</h1>
        </div>
        <div className="bottom">

          <div className="circle">
            <h4>1</h4>
            <h1>our program</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam ea est delectus.</p>
          </div>

          <div className="circle">
            <h4>1</h4>
            <h1>our program</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam ea est delectus.</p>
          </div>

          <div className="circle">
            <h4>1</h4>
            <h1>our program</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam ea est delectus.</p>
          </div>


          <div className="circle">
            <h4>1</h4>
            <h1>our program</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam ea est delectus.</p>
          </div>


          <div className="circle">
            <h4>1</h4>
            <h1>our program</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam ea est delectus.</p>
          </div>


          <div className="circle">
            <h4>1</h4>
            <h1>our program</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam ea est delectus.</p>
          </div>


        </div>

      </div>

      <div className="about-section objectives">
        <div className="objective-card">
          <div className="o-card">
            <div className="image-container"><img src={team[2].photo} alt="" /></div>
            <h1 className="title">Reintegration</h1>
            <p>Reintegrated in the communities, IDP, refugees and victims of GBV; peace dividends generate general confidence in the peace- building process.</p>
            <div className="icon"><p><i class='bx bx-right-arrow-alt'></i></p></div>
          </div>
          <div className="o-card">
            <div className="image-container"><img src={team[2].photo} alt="" /></div>
            <h1 className="title">Reintegration</h1>
            <p>Reintegrated in the communities, IDP, refugees and victims of GBV; peace dividends generate general confidence in the peace- building process.</p>
            <div className="icon"><p><i class='bx bx-right-arrow-alt'></i></p></div>
          </div>
          <div className="o-card">
            <div className="image-container"><img src={team[2].photo} alt="" /></div>
            <h1 className="title">Reintegration</h1>
            <p>Reintegrated in the communities, IDP, refugees and victims of GBV; peace dividends generate general confidence in the peace- building process.</p>
            <div className="icon"><p><i class='bx bx-right-arrow-alt'></i></p></div>
          </div>

        </div>
      </div>

      <div className="about-section who-we-are">
        <div className="left"></div>
        <div className="right">
          <div className="blured"></div>
          <div className="rotating-icon"><img src={team[2].photo} alt="" /></div>
          <h3>Who We Are</h3>
          <h1>We are youth Based Civil Society Organization</h1>
          <p>We are youth based Association that we have more than 420,000 members
            (30 % girls and 70 % boys), 143 highly motivated and dedicated working
            paid staffs, working with more than 15 local and international partners
            . TYA is a change-orientated youth based working for youth to youth
            and undoubtedly is the strongest youth based institutions in Ethiopia.</p>

          <button className=''>Learn More</button>
          <h1>Let Us Create the Best Generation!</h1>
        </div>
      </div>

      <div className="about-section past-experience">
        <div className='top'>
          <div className="left">
            <ScrollTrigger
              onEnter={() => setCounterState(true)}
              onExit={() => setCounterState(false)}>
              <div className='counter'>
                <h2 className='text-5xl font-bold  overflow-hidden'>
                  {counterState &&
                    <CountUp
                      start={0}
                      end={24}>
                      duration={2.75}
                    </CountUp>}

                  +
                </h2>
                <p className='py-2 text-5xl  font-medium'>Experience</p>
              </div>


            </ScrollTrigger>

          </div>
          <div className="right">
            <img src={team[1].photo} alt="" />
          </div>
        </div>
        <div className="bottom">
          <div className="xp-card">
            <div className="icon-container">
              <img src={team[2].photo} alt="" />
            </div>
            <div className="xp-card-body">
              <h2>Promote Good governance, human rights:</h2>
              <p>We have a solid experience on promoting good governance and advocating for human rights. We had deeply worked on it.</p>
            </div>
          </div>

          <div className="xp-card">
            <div className="icon-container">
              <img src={team[2].photo} alt="" />
            </div>
            <div className="xp-card-body">
              <h2>Promote Good governance, human rights:</h2>
              <p>We have a solid experience on promoting good governance and advocating for human rights. We had deeply worked on it.</p>
            </div>
          </div>

          <div className="xp-card">
            <div className="icon-container">
              <img src={team[2].photo} alt="" />
            </div>
            <div className="xp-card-body">
              <h2>Promote Good governance, human rights:</h2>
              <p>We have a solid experience on promoting good governance and advocating for human rights. We had deeply worked on it.</p>
            </div>
          </div>

          <div className="xp-card">
            <div className="icon-container">
              <img src={team[2].photo} alt="" />
            </div>
            <div className="xp-card-body">
              <h2>Promote Good governance, human rights:</h2>
              <p>We have a solid experience on promoting good governance and advocating for human rights. We had deeply worked on it.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="about-section working-area">
        <div className="top">
          <div className="left">
            <h2>Our Working Areas </h2>
            <h1>
              OYA have operational presence in
            </h1>

          </div>
          <div className="right"><img src={team[1].photo} alt="" /></div>
        </div>
        <NumberCounter />
      </div>

      <div className="about-section partners">
        <div className="top">
          <h1>Our Partners</h1>
        </div>
        <div className="bottom">
          <div className="slider">
            {
              partner.map((prtnr, index) => {
                return (
                  <div key={index}>
                    <div className="partner-container">
                      <div className='partner-logo'>{prtnr.logo}</div>
                      <div className='partner-name'>{prtnr.title}</div>
                    </div>
                  </div>
                )

              })
            }

          </div>
        </div>
      </div>
      <Faq />


      <div className="team-container">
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
      </div>

    </div>

  )
}

const team = [
  {
    name: 'Gelgelo Beriso',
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
