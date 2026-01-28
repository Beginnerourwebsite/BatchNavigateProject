import React, { useEffect, useState } from 'react'

export default function AdminHome() {
	let [LocalData, setLocalData] = useState([])
	useEffect(() => {
		setLocalData(JSON.parse(localStorage.getItem("MyData")))
	},[])
	return (
		<div>

			<table className='table table-hover table-striped table-dark'>
				<thead>
					<tr>
						<th>Name</th>
						<th>Address</th>
						<th>Email</th>
						<th>Phone</th>
						<th>Company</th>
						<th>Message</th>
					</tr>
				</thead>
				<tbody>
					{
						LocalData.map(function(values,index){
							return(
								<tr>
									<td>{values.Name}</td>
									<td>{values.Address}</td>
									<td>{values.Email}</td>
									<td>{values.Phone}</td>
									
									<td>{values.Company}</td>
									<td>{values.Message}</td>
								</tr>
							)
						})

						//map=>return
					}
				</tbody>
			</table>
		</div>
	)
}
