import React from 'react'
import './Navbar.css'
import { useLocation,Link } from 'react-router-dom'
const Navbar = () => {
  let location=useLocation();
  return (
    <>
    <div className="box">
       <li>
       <Link to="/business" style={(location.pathname=='/business')?{color:'white',textDecoration:'none'}:{color:'rgb(235, 235, 14)',textDecoration:'none'}}>Business</Link>
       </li>
       <li>
       <Link to="/entertainment" style={(location.pathname=='/entertainment')?{color:'white',textDecoration:'none'}:{color:'rgb(235, 235, 14)',textDecoration:'none'}}>Entertainment</Link>
       </li>
       <li>
       <Link to="/general" style={(location.pathname=='/general')?{color:'white',textDecoration:'none'}:{color:'rgb(235, 235, 14)',textDecoration:'none'}}>General</Link>
       </li>

       <li>
       <Link to="/health" style={(location.pathname=='/health')?{color:'white',textDecoration:'none'}:{color:'rgb(235, 235, 14)',textDecoration:'none'}}>Health</Link>
       </li>
       <li>
       <Link to="/science" style={(location.pathname=='/science')?{color:'white',textDecoration:'none'}:{color:'rgb(235, 235, 14)',textDecoration:'none'}}>Science</Link>
       </li>
       <li>
       <Link to="/sports" style={(location.pathname=='/sports')?{color:'white',textDecoration:'none'}:{color:'rgb(235, 235, 14)',textDecoration:'none'}}>Sports</Link>
       </li>

       <li>
       <Link to="/technology" style={(location.pathname=='/technology')?{color:'white',textDecoration:'none'}:{color:'rgb(235, 235, 14)',textDecoration:'none'}}>Technology</Link>
       </li>
    </div>
    </>
  )
}

export default Navbar
