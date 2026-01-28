import React, { useRef } from 'react'
import '../Assets/Login.css'
import { redirect, useNavigate } from 'react-router-dom'
export default function Login() {

	let Email = useRef()
	let Password = useRef()
	let Redirect = useNavigate()//when u go in another page of same website


	// window.location.assign('/AdminHome')/when u .go in another page or another website 

	function SubmitPassword() {
		let UserEmail = Email.current.value
		let UserPassword = Password.current.value
		if (UserEmail == "pankaj123@goyal.com" && UserPassword == '98pankaj75goyal') {
			alert('Login Successful')
			Redirect('/AdminHome')
			// redirect("/AdminHome")

		}
		else {
			alert('Worng User')
		}
	}
	return (
		<div>
			<div className='login'>
				<div class="mb-3">
					<label for="exampleInputEmail1" class="form-label">Email address</label>
					<input ref={Email} type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
					<div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
				</div>
				<div class="mb-3">
					<label for="exampleInputPassword1" class="form-label">Password</label>
					<input ref={Password} type="password" class="form-control" id="exampleInputPassword1" />
				</div>
				<div class="mb-3 form-check">
					<input type="checkbox" class="form-check-input" id="exampleCheck1" />
					<label class="form-check-label" for="exampleCheck1">Check me out</label>
				</div>
				<button onClick={SubmitPassword} type="submit" class="btn btn-primary">Submit</button>
			</div>
		</div>
	)
}
