import { NavLink, Outlet } from "react-router-dom"

export default function NewsLayout() {
  return (
    <div className="news-layout">

      <main>

        <NavLink to="news">News </NavLink>
        <NavLink to="events">Events</NavLink>

      </main>

      <Outlet />

    </div>
  )
}