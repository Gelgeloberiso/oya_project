import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import partners from "../../data/partners";

export const PartersComp = () => {

    const partner = [...partners];

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        initialSlide: 0,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 3,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
              initialSlide: 2
            }
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1
            }
          }
        ]
      };

    return (
        <div className="about-section partners">
            <div className="top">
                <h1>Our Partners</h1>
            </div>
            <div className="bottom p-0 m-0  h-auto">
                <div className="slider-container grid justify-center items-center p-0 m-0 h-auto">
                    <Slider {...settings}>
                        {
                            partner.map((prtnr, index) => {
                                return (
                                    <div key={index} className='h-auto flex  m-0'>
                                        <div className="partner-container  p-0 ">
                                            <div className='partner-logo m-0'><img src={prtnr.logo} alt="" /></div>
                                            <p className='partner-name m-0 text-pretty text-center font-medium text-2xl'>{prtnr.title}</p>
                                        </div>

                                    </div>
                                )

                            })
                        }
                    </Slider>
                </div>
            </div>
        </div>
    )
}
