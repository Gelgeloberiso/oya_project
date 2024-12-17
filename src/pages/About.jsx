import Faq from './faq/Faq';
import './about.css';
// import img from './../assets/team'
export default function About() {
  return (
    <div className="about">
      <h2>About Us</h2>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui provident consequuntur vel omnis quisquam rem harum, maxime expedita, ullam ut dolore! Distinctio eos minima voluptatum totam id hic! Sapiente debitis quia illum officia obcaecati provident nulla odio molestiae suscipit quasi.</p>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui provident consequuntur vel omnis quisquam rem harum, maxime expedita, ullam ut dolore! Distinctio eos minima voluptatum totam id hic! Sapiente debitis quia illum officia obcaecati provident nulla odio molestiae suscipit quasi.</p>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure laboriosam fugit quidem quas labore nulla modi quis odio neque, esse, cupiditate officia! Cum id, ex, sunt maxime necessitatibus reprehenderit aliquid consequuntur facere officiis odio dignissimos sint iure cupiditate eos enim incidunt, minima molestiae magnam. Commodi, atque earum? Ex numquam tempore ipsum inventore at doloribus qui laboriosam et repellendus aspernatur id atque sint quia, exercitationem natus? Dolor illum maiores, doloribus a quibusdam, harum voluptatibus natus earum quo possimus optio quasi iusto, in qui. Deleniti est enim libero, iusto porro itaque minus, perspiciatis nisi rem dicta cumque dolor tempora, incidunt modi vitae voluptates neque sequi sit blanditiis omnis ad. Repellat soluta, atque fugit consectetur iure pariatur maiores esse, nesciunt ex sint rem assumenda saepe architecto tenetur! Quas voluptatum, vel dolores accusamus inventore accusantium animi saepe porro quidem quis eveniet, nihil corrupti modi. Eligendi nam quis maiores illum sequi dicta excepturi! Quos tempore, magnam quaerat nostrum, ea ullam adipisci aliquid praesentium neque labore ratione dolorum numquam facilis esse aliquam accusantium, saepe dolor tempora. Et libero quae nihil magni nulla quaerat a qui quisquam necessitatibus quia asperiores officia iusto explicabo cupiditate, iste provident numquam vero, ad distinctio ducimus quidem odit sed commodi soluta! In, ullam eveniet doloribus quia minima tempora ducimus aspernatur labore veniam modi laborum ipsam perferendis iure? Dolorem deserunt ducimus quae cum eveniet, obcaecati dolor nostrum aliquam nisi cumque illum voluptate repellendus esse corrupti tempora impedit quis ex libero sint architecto? Expedita voluptatum voluptates necessitatibus dolor nemo earum minus facilis, magnam quia corrupti qui eum, dicta quam praesentium velit vel ullam, nulla asperiores sit sequi voluptatem. Consequuntur aut maiores, rerum doloribus dolorum officiis vel perspiciatis fugiat atque architecto similique hic eveniet laudantium commodi recusandae! Minus nemo nostrum suscipit placeat amet dignissimos, quia minima similique repellat? Ut illum quaerat alias, ratione dolore at!Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui provident consequuntur vel omnis quisquam rem harum, maxime expedita, ullam ut dolore! Distinctio eos minima voluptatum totam id hic! Sapiente debitis quia illum officia obcaecati provident nulla odio molestiae suscipit quasi.</p>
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
