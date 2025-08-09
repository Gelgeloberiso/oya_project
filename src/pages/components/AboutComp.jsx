import meetingPhoto from './../../assets/images/oya-meeting.jpg'
const AboutComp = () => {
    return (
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
                    <img src={meetingPhoto} alt="" />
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
  

export default AboutComp
