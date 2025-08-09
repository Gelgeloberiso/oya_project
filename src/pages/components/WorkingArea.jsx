import NumberCounter from "./NumberCounter"
import workingArea from './../../assets/images/oromia-location-map.jpg'
const WorkingArea = () => {
  return (
    
          <div className="about-section working-area">
            <div className="top">
              <div className="left">
                <h2>Our Working Areas </h2>
                <h1>
                  OYA have operational presence in
                </h1>
    
              </div>
              <div className="right"><img src={workingArea} alt="" /></div>
            </div>
            <NumberCounter />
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
  

export default WorkingArea
