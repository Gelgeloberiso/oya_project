
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider
} from 'react-router-dom'

// pages
import Home from './pages/Home'
import About from './pages/About'
import News from './pages/news/News'
import Gallery from './pages/gallery/Gallery'
import Events from './pages/news/Events'
// import partners from './data/partners'

// layouts
import RootLayout from './layouts/RootLayout';
import NewsLayout from './layouts/NewsLayout'
import Donate from './pages/donate/Donate'
import JoinUs from './pages/join-us/JoinUs'
import { ContactUs } from './pages/contactUs/ContactUs'


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path='gallery' element={<Gallery />} />
      <Route path="news" element={<News />} />
      <Route path='contact-us' element={<ContactUs />} />
      {/* <Route path="news" element={<NewsLayout/>}>
        <Route path="news" element={<News />} />
        <Route path="events" element={<Events />} />
      </Route> */}
      <Route path='donate' element={<Donate />} />
      <Route path='join-us' element={<JoinUs />} />
    </Route>
  )
)

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App
