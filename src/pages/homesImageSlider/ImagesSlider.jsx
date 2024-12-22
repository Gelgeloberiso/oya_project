import { useState } from 'react';
import image1 from './../../../src/assets/images/photo-1.jpg';
import image2 from './../../../src/assets/images/photo-2.jpg';
import image3 from './../../../src/assets/images/photo-3.jpg';
import image4 from './../../../src/assets/images/photo-4.jpg';

const Images = [image1, image2, image3, image4];
export const ImagesSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0)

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

    let autoSlider = setInterval(() => {
        goToNext();
        clearInterval(autoSlider);
    }, 3000);



    // clearInterval(autoSlider);
    return (

        <div className='hero-section'>
            <div className="hero-image-slider">
                <div className="hero-title">
                    <div className="left">
                        <h1>OYA</h1>
                        <h3>Oromia Youth Association</h3>
                        <div className="social-media">
                            <ul>
                                <li><a href="#"> <i class='bx bxl-facebook-circle'></i></a></li>
                                <li><a href="#"> <i class='bx bxl-instagram-alt'></i></a></li>
                                <li><a href="#"> <i class='bx bxl-twitter'></i></a></li>
                                <li><a href="#"> <i class='bx bxl-whatsapp'></i></a></li>
                            </ul>
                        </div>
                        <div className="cta-btn">
                            <button className='btn contact-btn'>Contact Us</button>
                            <button className='btn join-us-btn'>Join Us</button>
                        </div>

                    </div>
                    <div className="right">

                    </div>
                </div>


                <img src={Images[currentIndex]} alt="" />
                <div className="slider">
                    <div className="pre" onClick={goToPrevious}>Pre</div>
                    <div className="dot-slider">{Images.map((_, index) => (
                        <button
                            key={index}
                            className='img-slider-dot-btn'
                            onClick={() => setCurrentIndex(index)}
                        >
                            {index === currentIndex ? "x" : "O"}
                        </button>
                    ))}</div>
                    <div className="next" onClick={goToNext}>Next</div>
                </div>
            </div>
        </div>

    )
}
