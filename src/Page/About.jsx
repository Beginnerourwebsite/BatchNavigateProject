import React, { useEffect, useRef, useState } from 'react'
import '../Assets/About.css'
export default function About() {
	let [Data, setData] = useState(JSON.parse(localStorage.getItem("MyData")) || [])
	let Name = useRef()
	let Email = useRef()
	let Company = useRef()
	let Address = useRef()
	let Phone = useRef()
	let Message = useRef()
	function HandalFormData() {
		let NameVal = Name.current.value//document.getElementById("Name").value//Name.current.value //React Method
		let EmailVal = Email.current.value
		let CompanyVal = Company.current.value
		let AddressVal = Address.current.value
		let PhoneVal = Phone.current.value
		let MessageVal = Message.current.value

		// console.log(Name)
		let obj = {
			Name: NameVal,
			Email: EmailVal,
			Company: CompanyVal,
			Address: AddressVal,
			Phone: PhoneVal,
			Message: MessageVal,
		}
		console.log(obj)
		setData([...Data, obj])
	}

	useEffect(function () {

		localStorage.setItem("MyData", JSON.stringify(Data))
	}, [Data])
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

					<div className='divcircel'></div>
					<br />
					{/* <table className='table table-borderless FormInputs'>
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
					</table> */}

					<div className='row'>
						<div class="mb-3 col-md-6">
							<label for="FullName" class="form-label">Full Name</label>
							<input type="email" ref={Name} class="form-control" id="FullName" aria-describedby="emailHelp" />

						</div>
						<div class="mb-3 col-md-6">
							<label for="CompanyTxt" class="form-label">Company</label>
							<input type="email" ref={Company} class="form-control" id="CompanyTxt" aria-describedby="emailHelp" />

						</div>

					</div>
					<div className="row">
						<div class="mb-3 col-md-6">
							<label for="FullName" class="form-label">Mail</label>
							<div class="input-group flex-nowrap">
								<span class="input-group-text" id="addon-wrapping">@</span>
								<input type="text" ref={Email} class="form-control" placeholder="Username" aria-label="Username" aria-describedby="addon-wrapping" />
							</div>
						</div>
						<div class="mb-3 col-md-6">
							<label for="FullName" class="form-label">Phone</label>
							<div class="input-group flex-nowrap">
								<span class="input-group-text" id="addon-wrapping">
									<select name="" id="NumberCode">
										<option value="+91">+91</option>
										<option value="+92">+92</option>
										<option value="+93">+93</option>
									</select>
								</span>
								<input type="text" ref={Phone} class="form-control" placeholder="Username" aria-label="Username" aria-describedby="addon-wrapping" />
							</div>
						</div>


					</div>
					<div className='row'>
						<div className="col-md-12">
							<label for="AddressTxt" class="form-label">Address</label>
							<textarea name="" ref={Address} className='form-control' id="AddressTxt"></textarea>

						</div>
						<div className="col-md-12">
							<label for="MessageTxt" class="form-label">Your Message</label>
							<textarea name="" ref={Message} rows={"4"} className='form-control' id="MessageTxt"></textarea>

						</div>
						<button onClick={HandalFormData} className='SendMessage'>Send Message</button>
					</div>
				</div>
			</div>
		</div>
	)
}


// data save in local storage with key name MyData
// hold
// stop overriding localStorage data on page refresh by form


//table show with action edit and delete in new Component Page


// React state/useeffect/porps/routes/localStorage(setItem)/useRef/a mini project

//Prams
//contaxt api // redux
//deploy on netlify/github pages/vercel
//form Optimization/validation
//CRUD operation with json server
//tamplate design


//custom hooks
//api calling with axios/fetch and diff methods (GET,POST,PUT,DELETE)
//



///how to download tempaltes and how to use in react project