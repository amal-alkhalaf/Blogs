import SignIn from "../components/SignInUp/SignInUp"

const SignUpPage = () => {
	return (
		<div>
			<SignIn address="Sign Up"
			descrip="Enter your email and username , password to sign up!"
			inputs={[
				{type:"text" , placeholder:"Enter your username"},
				{type:"email" , placeholder:"Enter your email"},
				{type:"password" , placeholder:"Enter your password"},
			]}
			btn="Sign Up"
			details="Have an account? " 
			url="/signin" 
			link="Log in"/>
		</div>
	)
}

export default SignUpPage
