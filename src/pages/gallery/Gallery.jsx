import React from 'react';
import GallerysData from '../../data/GalleryData';
import './gallery.css'


const Gallery = () => {
  const Gallerys = [...GallerysData]
  return (
    <div className='gallery'>

      {
        Gallerys.map((gllry, index) => {

          return (
            <div key={index}>

              <div className="gallery-container">
                <div className="photo-container">
                  <img src={gllry.photo} alt="" />

                </div>
                <h2 className="caption">{gllry.caption}</h2>
              </div>

            </div>
          )
        })
      }


    </div>
  )
}

export default Gallery
