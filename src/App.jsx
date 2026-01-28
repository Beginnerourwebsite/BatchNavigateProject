import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Page/Home'
import About from './Page/About'
import Services from './Page/Services'
import ReqProposal from './Page/ReqProposal'
import Event from './Page/Event'
import Nav from './Common/Nav'
import AdminHome from './Page/Admin/Admin.Home'
import Login from './Page/Login'

export default function App() {
	return (
		<div>
			{/* Roters */}
			<BrowserRouter>
			<Nav/>
				<Routes>

					<Route path='/' element={<Home />} />
					<Route path='/About' element={<About />} />
					<Route path='/Services' element={<Services />} />
					<Route path='/Event' element={<Event />} />
					<Route path='/User/Proposal' element={<ReqProposal />} />
					<Route path='/Login' element={<Login />} />
					<Route path='/AdminHome' element={<AdminHome />} />
				</Routes>

			</BrowserRouter>
		</div>
	)
}
