import NewsData from "../../data/NewsData"
import './news.css'

export default function News() {

  const news = [...NewsData]

  return (
    <div className="news">

      <div className="news-container">
        {
          news.map((nw, index) => {
            return (
              <div className="nws" key={index}>
                <h1 className="headline">{nw.heading}</h1>
                <div className="news-image-container">
                  <img src={nw.photo} alt="" />
                </div>
                <h2 className="sub-heading">{nw.subHeader}</h2>
                <p className="news-body">{nw.body}</p>
                <div className="social-media">
                  {
                    nw.socialMedias.map((sm, i) => {

                      return (
                        <div className="sm" key={i}>
                          <span>{sm.facebook}</span>
                          <span>{sm.instagram}</span>
                          <span>{sm.x}</span>
                          <span>{sm.linkdin}</span>
                        </div>
                      )

                    })
                  }
                </div>
                <div className="author-date">
                  <div className="author"><p>Author {" : " +nw.author}</p></div>
                  <div className="date">posted {nw.date}</div>
                </div>
              </div>
            )
          })
        }

      </div>



    </div>
  )
}