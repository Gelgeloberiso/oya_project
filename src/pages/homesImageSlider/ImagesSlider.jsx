import { useState } from 'react';
import image1 from './../../../src/assets/images/image-1.jpeg';
import image2 from './../../../src/assets/images/image-2.png';
import image3 from './../../../src/assets/images/image-3.jpg';
import image4 from './../../../src/assets/images/image-4.jpg';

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
                                <li>facebook</li>
                                <li>Instagram</li>
                                <li>X</li>
                                <li>Linkden</li>
                                <li>Telegram</li>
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
