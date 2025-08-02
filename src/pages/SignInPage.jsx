import SignIn from "../components/SignInUp/SignInUp"

const SignInPage = () => {
	return (
		<div>
			<SignIn address="Sign In"
			descrip="Enter your email and password to sign in !"
			inputs={[
				{type:"email" , placeholder:"Enter your email"},
				{type:"password" , placeholder:"Enter your Password"}
			]}
			btn="Sign In"
			details="Don't have an account?" 
			url="/signup" 
			link="Sign up"/>
		</div>
	)
}

export default SignInPage
