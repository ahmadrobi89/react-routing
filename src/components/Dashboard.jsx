import Navbar from './Navbar'
import {Link} from 'react-router-dom'

export default function Dashboard() {

    const dashboardItems = [
        {id: 1, title: "My Profile"},
        {id: 2, title: "My Projects"},
        {id: 3, title: "My Teams"},
    ]

  return (
    <>
      {/* <Navbar /> */}
      <h1>Dashboard Page</h1>
      <ul>
        {dashboardItems.map((item) => (
            <li key={item}>
                <Link to={`/dashboard/${item.id}`}>
                    <h2>{item.title}</h2>
                </Link>
            </li>
        ))}
      </ul>
    </>
  )
}