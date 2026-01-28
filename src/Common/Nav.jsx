import React from 'react'
import { Link } from 'react-router-dom'
import '../Assets/Nav.css'
export default function Nav() {
  return (
    <div>
      <div className='d-flex justify-content-center gap-4 NavBar' >
        <div> <Link to='/'> Home</Link></div>
        <div> <Link to='/About'> About</Link></div>
        <div> <Link to='/Event'> Event</Link></div>
        <div> <Link to='/User/Proposal'> ReqProposal</Link></div>
        <div> <Link to='/Services'> Services</Link></div>
        <div> <Link to='/Login'> Login</Link></div>
      </div>
    </div>
  )
}
