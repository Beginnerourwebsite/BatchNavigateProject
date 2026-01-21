import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Page/Home'
import About from './Page/About'
import Services from './Page/Services'
import ReqProposal from './Page/ReqProposal'
import Event from './Page/Event'

export default function App() {
	return (
		<div>
			{/* Roters */}
			<BrowserRouter>
				<Routes>

					<Route path='/' element={<Home />} />
					<Route path='/About' element={<About />} />
					<Route path='/Services' element={<Services />} />
					<Route path='/Event' element={<Event />} />
					<Route path='/User/Proposal' element={<ReqProposal />} />
				</Routes>

			</BrowserRouter>
		</div>
	)
}
