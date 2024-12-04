import { NavLink, Outlet } from "react-router-dom"

export default function NewsLayout() {
  return (
    <div className="news-layout">

      <h2>News </h2>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eaque quas debitis quibusdam deserunt repellat hic molestias ipsum commodi aut odit!</p>

      <nav>
        <NavLink to="news">News </NavLink>
        <NavLink to="events">Events</NavLink>
      </nav>

      <Outlet />

    </div>
  )
}