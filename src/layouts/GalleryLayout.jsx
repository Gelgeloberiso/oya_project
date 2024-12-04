import { Outlet } from 'react-router-dom'

const GalleryLayout = () => {
  return (
    <div className='gallery-layout'>
      <h1>this i gallery layout</h1>
      <Outlet/>
    </div>
  )
}

export default GalleryLayout
