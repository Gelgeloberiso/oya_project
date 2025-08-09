import vision from './../../../src/assets/icons/vision.png';
import mission from './../../../src/assets/icons/mission.png';
import goal from './../../../src/assets/icons/goal.png';

export const MissionVisionGoal = () => {
  return (
    <div className="about-section mission-vision-goal grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-5  justify-center">
      <div className="mvg bg-[#021C63] shadow-slate-500 rounded">
        <div className="icon"><img src={vision} alt="" /></div>
        <div className="mvg-body">
          <h className="text-2xl">Vision</h>
          <p>
            To witness youth who are healthy, productive, responsible, confident, 
            skilled, and capable of leading their nation. They are expected to 
            actively participate in and benefit from socio-economic and political
            activities within their region and country.
          </p>
        </div>
      </div>

      <div className="mvg bg-[#021C63] shadow-slate-500 rounded">
        <div className="icon"><img src={mission} alt="" /></div>
        <div className="mvg-body">
          <h className="text-2xl">Mission</h>
          <p>
            To organize youth and collaborate with all stakeholders to equip them with comprehensive skills, enabling them to excel in their endeavors, escape poverty, and become economically self-reliant and prosperous citizens.
          </p>
        </div>
      </div>

      <div className="mvg  bg-[#021C63] shadow-slate-500 rounded">
        <div className="icon"><img src={goal} alt="" /></div>
        <div className="mvg-body">
          <h className="text-2xl">Goal</h>
          <p>
            The Oromia Youth Association aims to empower Oromia's youth to become skilled and self-reliant individuals. This empowerment will be achieved by providing them with the necessary skills and resources to excel in their chosen endeavors, escape poverty, and achieve economic independence.
          </p>
        </div>
      </div>

    </div>
  )
}
