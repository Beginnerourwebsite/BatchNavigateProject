import React from 'react'
import '../Assets/About.css'
export default function About() {
	return (
		<div className='AboutDetails'>
			<div className='ContactDetails'>
				<div className='ContactHeading'>Contact Us</div>
				<p className='ContactInfo'>
					Not sure what you need? the team at Square Events will be happy to listen to you and suggest event ideas you hadn't considered
				</p>
			</div>
			<div className='ContactForm'>
				<h4>We'd love to hear from you! <br /> Let's get in touch</h4>
				<div>
					<br />
					<table className='table table-borderless FormInputs'>
						<tr>
							<th>Full Name</th>
							<th>Company</th>
						</tr>

						<tr>
							<td><input className='form-control' type="text" name="" id="" /></td>
							<td><input className='form-control' type="text" name="" id="" /></td>

						</tr>
						<tr>
							<th>Email</th>
							<th>Phone Number</th>
						</tr>

						<tr>
							<td>
								<div class="input-group flex-nowrap">
									<span class="input-group-text" id="addon-wrapping">@</span>
									<input type="text" class="form-control" placeholder="Username" aria-label="Username" aria-describedby="addon-wrapping" />
								</div>
							</td>
							<td><input className='form-control' type="text" name="" id="" /></td>

						</tr>
					</table>

					<div className='row'>
						<div className='col-md-6'>
							<label for="exampleFormControlTextarea1" class="form-label">Your Message</label>
							<input type="text" className="form-control" id="" />
						</div>
						<div className='col-md-6'>
							<label for="exampleFormControlTextarea1" class="form-label">Your Message</label>
							<input type="text" className="form-control"  id="" />
						</div>
						<div class="input-group flex-nowrap">
									<span class="input-group-text" id="addon-wrapping">@</span>
									<input type="text" class="form-control" placeholder="Username" aria-label="Username" aria-describedby="addon-wrapping" />
								</div>
						
					</div>
				</div>
			</div>
		</div>
	)
}
