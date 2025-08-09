import { useEffect, useState } from 'react';
import CountUp from 'react-countup';
import ScrollTrigger from 'react-scroll-trigger';
import ExpIcon from './../../assets/icons/user-experience.png';

import houseBuilding from './../../assets/images/ijarsa-mana.jpg'


const ExperienceComp = () => {

    const establishedYear = 2000;
    const [experienceYear, setExperienceYear] = useState(0);

    useEffect(() => {
        const currentYear = new Date().getFullYear();
        setExperienceYear(currentYear - establishedYear);
    }, [establishedYear])

    // useState for number counter
    const [counterState, setCounterState] = useState(false);
    return (
        <div className="about-section past-experience">
            <div className='top'>
                <div className="left">
                    <ScrollTrigger
                        onEnter={() => setCounterState(true)}
                        onExit={() => setCounterState(false)}>
                        <div className='counter'>
                            <h2 className='text-4xl font-bold  overflow-hidden'>
                                {counterState &&
                                    <CountUp
                                        start={0}
                                        end={experienceYear}>
                                        duration={2.75}
                                    </CountUp>}

                                + Years
                            </h2>
                            <p className='py-2 text-4xl  font-medium'>Experience</p>
                        </div>


                    </ScrollTrigger>

                </div>
                <div className="right">
                    <img src={houseBuilding} alt="" />
                </div>
            </div>
            <div className="bottom">
                <div className="xp-card">
                    <div className="icon-container">
                        <img src={ExpIcon} alt="" />
                    </div>
                    <div className="xp-card-body">
                        <h2>Strengthen human rights and good governance</h2>
                        <p>We have a strong background in supporting human rights and advancing good governance. We'd worked on it extensively.</p>
                    </div>
                </div>

                <div className="xp-card">
                    <div className="icon-container">
                        <img src={ExpIcon} alt="" />
                    </div>
                    <div className="xp-card-body">
                        <h2>Mobilization of Youth</h2>
                        <p>We have a solid experience on promoting good governance and advocating for human rights. We had deeply worked on it.</p>
                    </div>
                </div>

                <div className="xp-card">
                    <div className="icon-container">
                        <img src={ExpIcon} alt="" />
                    </div>
                    <div className="xp-card-body">
                        <h2>Promote Good governance, human rights:</h2>
                        <p>We have a solid experience on promoting good governance and advocating for human rights. We had deeply worked on it.</p>
                    </div>
                </div>

                <div className="xp-card">
                    <div className="icon-container">
                        <img src={ExpIcon} alt="" />
                    </div>
                    <div className="xp-card-body">
                        <h2>Capacity Enhancing</h2>
                        <p>We Had Worked On Youth Capacity Building To Strengthening 
                            The Abilities, Skills, Knolwledge And Rescource of Youth</p>
                    </div>
                </div>
            </div>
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


export default ExperienceComp
